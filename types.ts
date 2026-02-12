export interface SocialWorkPost {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
  tags: string[];
}

export interface GoalPost {
  id: string;
  title: string;
  description: string;
  summary: string; // Short version for cards
  imageUrl: string;
  date: string;
}

export interface Suggestion {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: number;
}

export interface User {
  username: string;
  isAuthenticated: boolean;
}

// For mock database
export interface DbSchema {
  posts: SocialWorkPost[];
  goals: GoalPost[];
  suggestions: Suggestion[];
}