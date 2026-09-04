export interface Course {
  id: string;
  wing: string;
  title: string;
  description: string;
  icon: string;
  span?: string;
  eligibility: string;
  duration: string;
  batchTimings: string;
  highlights: string[];
}

export interface ResultItem {
  id: string;
  category: 'JEE' | 'NEET' | 'CUET' | 'CLAT' | 'NDA' | 'School Results';
  examLabel: string;
  studentName: string;
  scoreRank: string;
  batchYear: string;
}

export interface FacultyMember {
  id: string;
  department: string;
  name: string;
  qualification: string;
  experience: string;
  specialization: string;
}

export interface GalleryItem {
  id: string;
  category: 'Classrooms' | 'Faculty' | 'Students' | 'Events' | 'Test Sessions' | 'Institute';
  title: string;
  subtitle: string;
  imageUrl: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  initial: string;
  initialBg: string;
  comment: string;
  rating: number;
}
