import type { User } from "firebase/auth";

// Auth Context
export interface AuthContextType {
  user: User | null;
  loading: boolean;
}

// Project Types
export interface Project {
  id: string;
  name: string;
  description: string;
  status: "active" | "paused" | "completed";
  userId: string;
  createdAt: any;
}

// API Response Types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  success: boolean;
}
