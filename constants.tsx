
import React from 'react';
import { Project, Service, TeamMember, BlogPost } from './types';

export const SERVICES: Service[] = [
  {
    id: 'power-systems',
    title: 'Power Systems Engineering',
    description: 'Grid design, substation automation, and transmission lines.',
    icon: 'Zap',
    details: ['Grid Stability Analysis', 'Substation Design', 'Transmission Line Optimization']
  },
  {
    id: 'renewable',
    title: 'Renewable Energy',
    description: 'Solar plants, Micro-hydro consultancy, and EV charging infrastructure.',
    icon: 'Sun',
    details: ['Solar PV Systems', 'Micro-hydro Feasibility', 'EV Charging Networks']
  },
  {
    id: 'auditing',
    title: 'Electrical Auditing',
    description: 'Safety audits, energy efficiency consulting for industries.',
    icon: 'CheckSquare',
    details: ['Safety Compliance', 'Energy Load Audits', 'Efficiency Recommendations']
  },
  {
    id: 'project-mgmt',
    title: 'Project Management',
    description: 'Turnkey solutions from feasibility to commissioning.',
    icon: 'Layout',
    details: ['Feasibility Studies', 'Tender Management', 'Construction Supervision']
  },
  {
    id: 'maintenance',
    title: 'Maintenance & Support',
    description: '24/7 technical support for industrial power systems.',
    icon: 'Settings',
    details: ['Emergency Response', 'Predictive Maintenance', 'Asset Management']
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: '132kV Substation Design',
    category: 'Industrial',
    client: 'Nepal Electricity Authority',
    location: 'Butwal',
    imageUrl: 'https://picsum.photos/seed/substation/800/600',
    description: 'A flagship grid reinforcement project ensuring stable power for the Lumbini region.'
  },
  {
    id: '2',
    title: '500kW Solar Farm',
    category: 'Solar',
    client: 'Himalayan Power Co.',
    location: 'Nepalgunj',
    imageUrl: 'https://picsum.photos/seed/solar/800/600',
    description: 'Large scale solar implementation integrated into the local distribution network.'
  },
  {
    id: '3',
    title: 'Industrial Energy Audit',
    category: 'Industrial',
    client: 'Arghakhanchi Cement',
    location: 'Bhairahawa',
    imageUrl: 'https://picsum.photos/seed/factory/800/600',
    description: 'Comprehensive energy audit leading to 15% reduction in annual electricity costs.'
  },
  {
    id: '4',
    title: 'Micro-Hydro Restoration',
    category: 'Hydro',
    client: 'Goshainkunda Local Body',
    location: 'Langtang',
    imageUrl: 'https://picsum.photos/seed/river/800/600',
    description: 'Restoring energy access to remote rural communities after natural disasters.'
  }
];

export const TEAM: TeamMember[] = [
  {
    name: 'Engr. Rajesh Sharma',
    role: 'Managing Director / CEO',
    bio: 'Over 20 years of experience in high-voltage engineering across South Asia.',
    imageUrl: 'https://picsum.photos/seed/rajesh/400/400',
    linkedin: 'https://linkedin.com'
  },
  {
    name: 'Engr. Sita Poudel',
    role: 'Operations Director',
    bio: 'Specialist in renewable energy integration and rural electrification.',
    imageUrl: 'https://picsum.photos/seed/sita/400/400',
    linkedin: 'https://linkedin.com'
  },
  {
    name: 'Engr. Bikash Thapa',
    role: 'Technical Lead',
    bio: 'Expert in grid automation and protection systems.',
    imageUrl: 'https://picsum.photos/seed/bikash/400/400',
    linkedin: 'https://linkedin.com'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'The Future of Smart Grids in Nepal',
    excerpt: 'How digital twins and IoT are transforming our traditional power grid infrastructure...',
    date: 'Oct 12, 2024',
    imageUrl: 'https://picsum.photos/seed/grid/600/400'
  },
  {
    id: 'b2',
    title: 'How to Optimize Industrial Energy Consumption',
    excerpt: 'Practical steps for factory managers to reduce peak demand charges and improve efficiency...',
    date: 'Sep 28, 2024',
    imageUrl: 'https://picsum.photos/seed/factory2/600/400'
  },
  {
    id: 'b3',
    title: 'Powertect’s Role in Rural Electrification',
    excerpt: 'Deep dive into our latest project in the Karnali region bringing light to 500 households...',
    date: 'Aug 15, 2024',
    imageUrl: 'https://picsum.photos/seed/light/600/400'
  }
];

export const TRANSLATIONS = {
  EN: {
    heroTitle: "Engineering the Future of Nepal",
    heroSub: "Innovative solutions, sustainable power, and technical excellence since 2078.",
    viewProjects: "View Our Projects",
    letsTalk: "Let's Talk",
    navHome: "Home",
    navAbout: "About Us",
    navServices: "Services",
    navPortfolio: "Portfolio",
    navCompany: "Company",
    navBlog: "Insights",
    navContact: "Contact",
    statsProjects: "Projects Completed",
    statsEngineers: "Expert Engineers",
    statsProvinces: "Provinces Covered"
  },
  NE: {
    heroTitle: "नेपालको भविष्य निर्माण गर्दै।",
    heroSub: "२०७८ देखि नवीन समाधान, दिगो ऊर्जा र प्राविधिक उत्कृष्टता।",
    viewProjects: "हाम्रा परियोजनाहरू",
    letsTalk: "कुरा गरौं",
    navHome: "गृह",
    navAbout: "हाम्रो बारेमा",
    navServices: "सेवाहरू",
    navPortfolio: "पोर्टफोलियो",
    navCompany: "कम्पनी",
    navBlog: "अन्तरदृष्टि",
    navContact: "सम्पर्क",
    statsProjects: "सम्पन्न परियोजनाहरु",
    statsEngineers: "विशेषज्ञ इन्जिनियरहरू",
    statsProvinces: "ढाकिएका प्रदेशहरु"
  }
};
