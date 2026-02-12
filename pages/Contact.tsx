import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { DataService } from '../services/dataService';
import { Suggestion } from '../types';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    const newSuggestion: Suggestion = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      message: formData.message,
      timestamp: Date.now()
    };

    await DataService.addSuggestion(newSuggestion);
    
    setSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    // Reset success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900">Contact Us & Suggestions</h1>
          <p className="mt-4 text-gray-500">
            Reach out to us for help or share your valuable ideas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info & Map */}
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-sm p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Get In Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <MapPin className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-base font-medium text-gray-900">Our Location</h3>
                    <p className="mt-1 text-gray-500">
                      Moksh Library, Block 10,<br />
                      Ashiyana Housing Society,<br />
                      Jajmau, Kanpur, UP, 208010
                    </p>
                    <a href="https://www.google.com/maps/search/?api=1&query=Moksh+Library+Ashiyana+Housing+Society+Jajmau+Kanpur" target="_blank" rel="noreferrer" className="mt-2 text-sm text-emerald-600 hover:text-emerald-500 font-medium inline-block">
                      View on Google Maps &rarr;
                    </a>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Phone className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-base font-medium text-gray-900">Phone</h3>
                    <p className="mt-1 text-gray-500">8858272425, 7007397430</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Mail className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-base font-medium text-gray-900">Email</h3>
                    <p className="mt-1 text-gray-500 break-all">mokshthemagfiratfoundation@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="bg-gray-200 rounded-xl h-80 w-full overflow-hidden relative shadow-inner">
               <iframe 
                 title="Moksh Library Location"
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3573.0134239947106!2d80.4015337754226!3d26.423043376942484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c41d018762b59%3A0xc95c2f64be23177e!2sMoksh%20Library!5e0!3m2!1sen!2sin!4v1770843427824!5m2!1sen!2sin" 
                 width="100%" 
                 height="100%" 
                 style={{ border: 0 }} 
                 allowFullScreen={true} 
                 loading="lazy" 
                 referrerPolicy="no-referrer-when-downgrade">
               </iframe>
            </div>
          </div>

          {/* Suggestion Form */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Suggestion Box</h2>
            <p className="text-sm text-gray-500 mb-8">
              Your feedback helps us serve better. Help us identify areas where we can improve.
            </p>

            {submitted ? (
              <div className="flex flex-col items-center justify-center h-64 text-center animate-fade-in">
                <CheckCircle2 className="h-16 w-16 text-emerald-500 mb-4" />
                <h3 className="text-2xl font-bold text-gray-900">Thank You!</h3>
                <p className="text-gray-500 mt-2">Your suggestion has been received successfully.</p>
                <button onClick={() => setSubmitted(false)} className="mt-6 text-emerald-600 hover:text-emerald-800 font-medium text-sm">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email (Optional)</label>
                  <input
                    type="email"
                    id="email"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">Your Suggestion / Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Write your suggestions here..."
                  ></textarea>
                  <p className="text-xs text-gray-400 mt-1">You can write in any language.</p>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
                >
                  {submitting ? 'Sending...' : (
                    <span className="flex items-center">
                      Send Suggestion <Send className="ml-2 h-4 w-4" />
                    </span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;