
export enum AppView {
  LANDING = 'landing',
  AUTH = 'auth',
  CHAT = 'chat',
  ADMIN = 'admin',
  SETTINGS = 'settings',
  VOICE = 'voice',
  HISTORY = 'history'
}

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin'
}

export interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export interface ChatSession {
  id: string;
  title: string;
  lastMessage: string;
  date: Date;
}

export interface User {
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface AnalyticsData {
  totalChats: number;
  activeUsers: number;
  botAccuracy: number;
  avgResponseTime: number;
}
