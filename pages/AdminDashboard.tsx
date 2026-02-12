import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Upload, Image as ImageIcon, Plus, MessageSquare, LogOut, Check, Link as LinkIcon } from 'lucide-react';
import { DataService } from '../services/dataService';
import { Suggestion } from '../types';

const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'create' | 'suggestions'>('create');
  
  // Create Post State
  const [postType, setPostType] = useState<'social' | 'goal'>('social');
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  
  // Image handling
  const [imageMode, setImageMode] = useState<'url' | 'upload'>('url');
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  const [tags, setTags] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Suggestions State
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);

  useEffect(() => {
    if (activeTab === 'suggestions') {
      DataService.getSuggestions().then(setSuggestions);
    }
  }, [activeTab]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setImageMode('upload');
    }
  };

  const handleImageUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImageUrl(e.target.value);
    setPreviewUrl(e.target.value);
    setImageMode('url');
  };

  const handlePostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);

    // If using 'upload' mode without real storage, we warn or fallback.
    // Ideally, we prefer the URL mode for this setup.
    let finalImageUrl = 'https://picsum.photos/seed/newpost/800/600'; 
    
    if (imageMode === 'url' && imageUrl) {
      finalImageUrl = imageUrl;
    } else if (imageMode === 'upload' && previewUrl) {
      // Note: Blob URLs don't persist in Supabase. 
      // This is a fallback for the session, but won't work well across devices without Storage bucket.
      console.warn("Using blob URL. For persistent images, use Image URL option or setup Supabase Storage.");
      finalImageUrl = previewUrl; 
    }

    try {
      if (postType === 'social') {
        await DataService.addPost({
          id: Date.now().toString(),
          title,
          description: desc,
          imageUrl: finalImageUrl,
          date: new Date().toISOString(),
          tags: tags.split(',').map(t => t.trim()).filter(t => t.length > 0)
        });
      } else {
        await DataService.addGoal({
           id: Date.now().toString(),
           title,
           description: desc,
           summary: desc.substring(0, 50) + '...',
           imageUrl: finalImageUrl,
           date: new Date().toISOString()
        });
      }
      setUploadSuccess(true);
      // Reset form
      setTitle('');
      setDesc('');
      setImageFile(null);
      setImageUrl('');
      setPreviewUrl(null);
      setTags('');
      
      setTimeout(() => setUploadSuccess(false), 3000);
    } catch (error) {
      console.error(error);
      alert("Error saving to database. Check console for details.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome, {user.username}</h1>
            <p className="text-gray-500">Manage your website content here.</p>
          </div>
          <button 
            onClick={logout}
            className="flex items-center px-4 py-2 bg-white text-red-600 rounded-md shadow-sm border border-gray-200 hover:bg-red-50 text-sm font-medium"
          >
            <LogOut className="h-4 w-4 mr-2" /> Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('create')}
              className={`flex-1 py-4 text-center text-sm font-medium ${
                activeTab === 'create' 
                  ? 'bg-emerald-50 text-emerald-600 border-b-2 border-emerald-500' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Plus className="h-4 w-4 inline mr-2" /> Create Post
            </button>
            <button
              onClick={() => setActiveTab('suggestions')}
              className={`flex-1 py-4 text-center text-sm font-medium ${
                activeTab === 'suggestions' 
                  ? 'bg-emerald-50 text-emerald-600 border-b-2 border-emerald-500' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <MessageSquare className="h-4 w-4 inline mr-2" /> View Suggestions
            </button>
          </div>
        </div>

        {/* Content Area */}
        {activeTab === 'create' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-8">
              <h2 className="text-xl font-bold mb-6">Create New Post</h2>
              
              {uploadSuccess && (
                <div className="mb-4 p-4 bg-green-50 text-green-700 rounded-md flex items-center">
                  <Check className="h-5 w-5 mr-2" /> Post published to Supabase!
                </div>
              )}

              <form onSubmit={handlePostSubmit} className="space-y-6">
                 {/* Post Type Selector */}
                 <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Post Type</label>
                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={() => setPostType('social')}
                      className={`px-4 py-2 rounded-md text-sm font-medium border ${
                        postType === 'social' 
                          ? 'bg-emerald-600 text-white border-emerald-600' 
                          : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      Social Work
                    </button>
                    <button
                      type="button"
                      onClick={() => setPostType('goal')}
                      className={`px-4 py-2 rounded-md text-sm font-medium border ${
                        postType === 'goal' 
                          ? 'bg-emerald-600 text-white border-emerald-600' 
                          : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      Our Idea/Goal
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Title</label>
                  <input
                    type="text"
                    required
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <textarea
                    rows={6}
                    required
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="Write details about the work or idea..."
                  />
                </div>

                {/* Image Section */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Post Image</label>
                  
                  {/* Toggle Mode */}
                  <div className="flex text-xs mb-3 border-b border-gray-200">
                    <button 
                      type="button"
                      onClick={() => setImageMode('url')}
                      className={`mr-4 pb-2 ${imageMode === 'url' ? 'text-emerald-600 border-b-2 border-emerald-600 font-bold' : 'text-gray-500'}`}
                    >
                      Image Link (Recommended)
                    </button>
                    <button 
                      type="button"
                      onClick={() => setImageMode('upload')}
                      className={`pb-2 ${imageMode === 'upload' ? 'text-emerald-600 border-b-2 border-emerald-600 font-bold' : 'text-gray-500'}`}
                    >
                      Upload File
                    </button>
                  </div>

                  {imageMode === 'url' ? (
                     <div className="flex rounded-md shadow-sm">
                       <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
                         <LinkIcon className="h-4 w-4" />
                       </span>
                       <input
                         type="text"
                         className="flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-r-md border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                         placeholder="https://example.com/image.jpg"
                         value={imageUrl}
                         onChange={handleImageUrlChange}
                       />
                     </div>
                  ) : (
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-emerald-500 transition-colors">
                      <div className="space-y-1 text-center">
                        <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                        <div className="flex text-sm text-gray-600 justify-center">
                          <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-emerald-600 hover:text-emerald-500 focus-within:outline-none">
                            <span>Upload from Computer</span>
                            <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
                          </label>
                        </div>
                        <p className="text-xs text-gray-500">Note: Without a storage bucket, uploads are temporary.</p>
                      </div>
                    </div>
                  )}
                </div>

                {postType === 'social' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Tags (comma separated)</label>
                    <input
                      type="text"
                      placeholder="Education, Medical, Help"
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                      value={tags}
                      onChange={(e) => setTags(e.target.value)}
                    />
                  </div>
                )}

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={uploading}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-70 transition-colors"
                  >
                    {uploading ? 'Saving to Database...' : 'Publish Post'}
                  </button>
                </div>
              </form>
            </div>

            {/* Preview */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Live Preview</h3>
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                {previewUrl ? (
                   <img src={previewUrl} alt="Preview" className="w-full h-48 object-cover" onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/800x600?text=Invalid+Image+URL')} />
                ) : (
                   <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-400">No Image</div>
                )}
                
                <div className="p-4">
                   <h4 className="font-bold text-lg mb-2">{title || 'Post Title'}</h4>
                   <p className="text-sm text-gray-600 line-clamp-3">{desc || 'Description will appear here...'}</p>
                   {postType === 'social' && tags && (
                     <div className="mt-3 flex flex-wrap gap-2">
                       {tags.split(',').map((t, i) => (
                         <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600">{t}</span>
                       ))}
                     </div>
                   )}
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">This is how it will look to visitors.</p>
            </div>
          </div>
        )}

        {activeTab === 'suggestions' && (
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-xl font-bold mb-6">Received Suggestions</h2>
            {suggestions.length === 0 ? (
              <p className="text-gray-500 text-center py-10">No suggestions received yet.</p>
            ) : (
              <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                <table className="min-w-full divide-y divide-gray-300">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">Name</th>
                      <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Email</th>
                      <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Message</th>
                      <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {suggestions.map((s) => (
                      <tr key={s.id}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">{s.name}</td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{s.email || '-'}</td>
                        <td className="px-3 py-4 text-sm text-gray-500 max-w-xs truncate" title={s.message}>{s.message}</td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{new Date(s.timestamp).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;