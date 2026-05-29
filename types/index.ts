export type CollegeCourse = {
  id: string;
  name: string;
  duration: string;
  type: 'Undergraduate' | 'Postgraduate' | 'Diploma' | 'Certificate';
};

export type CollegeReview = {
  id: string;
  author: string;
  score: number;
  date: string;
  comment: string;
};

export type CollegePlacement = {
  year: number;
  highestPackage: string;
  averagePackage: string;
  placementRate: number;
 };

export type CollegeStats = {
  students: number;
  faculty: number;
  placementRate: number;
  internationalStudents: number;
};

export type College = {
  id: string;
  name: string;
  tagline: string;
  rating: number;
  location: string;
  fees: number;
  courseTypes: Array<CollegeCourse['type']>;
  rankings: {
    national: number;
    regional: number;
  };
  description: string;
  courses: CollegeCourse[];
  placements: CollegePlacement[];
  reviews: CollegeReview[];
  stats: CollegeStats;
  gallery: string[];
  amenities: string[];
};

export type FilterState = {
  query: string;
  location: string;
  feeRange: [number, number];
  rating: number;
  courseType: CollegeCourse['type'] | 'All';
};
