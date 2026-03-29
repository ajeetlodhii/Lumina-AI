export interface Project {
  id: string;
  userId: string;
  title: string;
  description: string;
  prompt: string;
  code: string;
  jsonStructure: any;
  theme: 'light' | 'dark' | 'custom';
  framework: 'react' | 'html' | 'vue';
  complexity: 'basic' | 'intermediate' | 'advanced';
  deviceType: 'mobile' | 'tablet' | 'desktop';
  createdAt: number;
  updatedAt: number;
  thumbnail?: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  createdAt: number;
}
