import React, { useEffect, useState } from 'react';
import { DataService } from '../services/dataService';
import { GoalPost } from '../types';
import TranslationToggle from '../components/TranslationToggle';
import { Lightbulb, Loader2 } from 'lucide-react';

const OurGoals: React.FC = () => {
  const [goals, setGoals] = useState<GoalPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGoals = async () => {
      try {
        const data = await DataService.getGoals();
        setGoals(data);
      } catch (error) {
        console.error("Failed to load goals", error);
      } finally {
        setLoading(false);
      }
    };
    fetchGoals();
  }, []);

  if (loading) {
     return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <Loader2 className="h-8 w-8 text-emerald-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Our Ideas & Goals</h1>
        <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
          Low cost, high impact strategies to make the world a better place. Here is how you can contribute with minimal effort.
        </p>
      </div>

      <div className="space-y-12">
        {goals.map((goal, index) => (
          <div key={goal.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row hover:shadow-lg transition-shadow duration-300">
             <div className="w-full md:w-48 h-48 md:h-auto flex-shrink-0 bg-gray-100">
                {goal.imageUrl ? (
                  <img src={goal.imageUrl} alt={goal.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-emerald-600">
                    <Lightbulb className="h-12 w-12 text-white opacity-90" />
                  </div>
                )}
             </div>
             
             <div className="p-8 flex-grow">
               <div className="flex justify-between items-start mb-4">
                 <div>
                   <h2 className="text-2xl font-bold text-gray-900">{goal.title}</h2>
                   <p className="text-sm text-emerald-600 font-medium mt-1">{goal.summary}</p>
                 </div>
                 <span className="text-xs text-gray-400 whitespace-nowrap hidden sm:block">
                   {new Date(goal.date).toLocaleDateString()}
                 </span>
               </div>
               
               <TranslationToggle originalText={goal.description} className="text-gray-600 text-base" />
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurGoals;