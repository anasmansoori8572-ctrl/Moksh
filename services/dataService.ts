import { supabase } from './supabaseClient';
import { SocialWorkPost, GoalPost, Suggestion } from '../types';

export const DataService = {
  getPosts: async (): Promise<SocialWorkPost[]> => {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('date', { ascending: false });

      if (error) {
        console.error('Supabase error fetching posts:', error);
        return [];
      }
      return data || [];
    } catch (err) {
      console.error('Unexpected error fetching posts:', err);
      return [];
    }
  },

  addPost: async (post: SocialWorkPost): Promise<void> => {
    const { error } = await supabase
      .from('posts')
      .insert([post]);

    if (error) {
      console.error('Supabase error adding post:', error);
      throw error;
    }
  },

  getGoals: async (): Promise<GoalPost[]> => {
    try {
      const { data, error } = await supabase
        .from('goals')
        .select('*')
        .order('date', { ascending: false });

      if (error) {
        console.error('Supabase error fetching goals:', error);
        return [];
      }
      return data || [];
    } catch (err) {
      console.error('Unexpected error fetching goals:', err);
      return [];
    }
  },

  addGoal: async (goal: GoalPost): Promise<void> => {
    const { error } = await supabase
      .from('goals')
      .insert([goal]);

    if (error) {
      console.error('Supabase error adding goal:', error);
      throw error;
    }
  },

  addSuggestion: async (suggestion: Suggestion): Promise<void> => {
    const { error } = await supabase
      .from('suggestions')
      .insert([suggestion]);

    if (error) {
      console.error('Supabase error adding suggestion:', error);
      throw error;
    }
  },
  
  getSuggestions: async (): Promise<Suggestion[]> => {
    try {
      const { data, error } = await supabase
        .from('suggestions')
        .select('*')
        .order('timestamp', { ascending: false });

      if (error) {
        console.error('Supabase error fetching suggestions:', error);
        return [];
      }
      return data || [];
    } catch (err) {
      console.error('Unexpected error fetching suggestions:', err);
      return [];
    }
  }
};