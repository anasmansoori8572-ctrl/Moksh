import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Scale, HeartHandshake, ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/ngohero/1920/1080" 
            alt="Social Work" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-48 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            <span className="block text-emerald-400">Moksh: The Magfirat</span>
            <span className="block text-2xl md:text-3xl mt-2 font-medium text-gray-300">Need Of Every Soul</span>
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-gray-300">
            Bridging the gap between privilege and need. We provide education, career counselling, and legal aid to empower the underserved.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link to="/social-work" className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-gray-900 bg-emerald-500 hover:bg-emerald-600 md:text-lg md:px-10 transition-colors">
              See Our Work
            </Link>
            <Link to="/contact" className="px-8 py-3 border border-gray-500 text-base font-medium rounded-md text-white hover:bg-gray-800 md:text-lg md:px-10 transition-colors">
              Join Our Mission
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-base text-emerald-600 font-semibold tracking-wide uppercase">What We Do</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Empowering Communities
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
              We focus on sustainable development through education, healthcare, and legal awareness.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Service 1 */}
            <div className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow duration-300">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 text-emerald-600 mb-6">
                <BookOpen className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Education & Library</h3>
              <p className="text-gray-500 text-sm">
                Pin-drop silent libraries for competitive exam aspirants and public libraries for all.
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow duration-300">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mb-6">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Career Counselling</h3>
              <p className="text-gray-500 text-sm">
                Free guidance for Medical, Engineering, Law, CA/CS, and Government exams.
              </p>
            </div>

            {/* Service 3 */}
            <div className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow duration-300">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-purple-100 text-purple-600 mb-6">
                <Scale className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Legal Aid</h3>
              <p className="text-gray-500 text-sm">
                Assistance with voter IDs, PAN cards, and other essential legal documents.
              </p>
            </div>

            {/* Service 4 */}
            <div className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow duration-300">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-yellow-100 text-yellow-600 mb-6">
                <HeartHandshake className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Skill Development</h3>
              <p className="text-gray-500 text-sm">
                Courses for students after 10th/12th and opportunities for Madarsa background students.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="bg-emerald-600 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-serif italic text-white leading-relaxed">
            "The best way to find yourself is to lose yourself in the service of others."
          </h2>
          <p className="mt-4 text-emerald-200 font-medium">— Mahatma Gandhi</p>
        </div>
      </section>

       {/* CTA */}
       <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Have an idea for us?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            We believe that collective wisdom drives change. Share your suggestions on how we can improve or help more people.
          </p>
          <Link to="/contact" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gray-900 hover:bg-gray-800 transition-colors">
            Share Suggestion <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
       </section>
    </div>
  );
};

export default Home;