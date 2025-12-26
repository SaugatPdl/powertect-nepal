
export interface Project {
  id: string;
  title: string;
  category: 'Hydro' | 'Solar' | 'Industrial' | 'Government';
  client: string;
  location: string;
  imageUrl: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  linkedin: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  imageUrl: string;
}

export type Language = 'EN' | 'NE';
