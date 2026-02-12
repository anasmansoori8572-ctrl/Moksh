import React, { useEffect, useState } from 'react';
import { DataService } from '../services/dataService';
import { SocialWorkPost } from '../types';
import TranslationToggle from '../components/TranslationToggle';
import { Calendar, Tag, Loader2 } from 'lucide-react';

const SocialWork: React.FC = () => {
  const [posts, setPosts] = useState<SocialWorkPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await DataService.getPosts();
        setPosts(data);
      } catch (error) {
        console.error("Failed to load posts", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <Loader2 className="h-8 w-8 text-emerald-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Our Social Work</h1>
        <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
          A glimpse into our ground-level activities, helping the underprivileged and promoting education.
        </p>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {posts.map((post) => (
          <div key={post.id} className="break-inside-avoid bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100">
            <div className="relative">
              <img 
                src={post.imageUrl} 
                alt={post.title} 
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute top-0 right-0 m-3">
                 <span className="bg-white/90 backdrop-blur-sm text-xs font-bold px-2 py-1 rounded text-gray-800 shadow-sm">
                   {post.tags[0]}
                 </span>
              </div>
            </div>
            
            <div className="p-5">
              <div className="flex items-center text-xs text-gray-400 mb-3">
                <Calendar className="h-3 w-3 mr-1" />
                <span>{new Date(post.date).toLocaleDateString()}</span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">
                {post.title}
              </h3>
              
              {/* Description with Translation Toggle */}
              <TranslationToggle originalText={post.description} />

              <div className="mt-4 flex flex-wrap gap-2">
                {post.tags.map(tag => (
                  <span key={tag} className="inline-flex items-center text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                    <Tag className="h-3 w-3 mr-1" /> {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SocialWork;