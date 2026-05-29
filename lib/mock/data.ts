import type { College } from '../../types';

const collegeImages = [
  '/images/colleges/cambridge-hills-students.jpg',
  '/images/colleges/sunrise-university-students.jpg',
  '/images/colleges/ocean-view-college-students.jpg',
  '/images/colleges/royal-tech-academy-students.jpg'
];

const sampleCourses = [
  { id: 'cs', name: 'Computer Science', duration: '4 years', type: 'Undergraduate' as const },
  { id: 'business', name: 'Business Management', duration: '3 years', type: 'Undergraduate' as const },
  { id: 'design', name: 'Design & Innovation', duration: '2 years', type: 'Postgraduate' as const },
  { id: 'data', name: 'Data Science', duration: '2 years', type: 'Postgraduate' as const },
  { id: 'cyber', name: 'Cyber Security', duration: '1 year', type: 'Certificate' as const }
];

const sampleReviews = [
  {
    id: 'r1',
    author: 'Aditi',
    score: 4.7,
    date: '2026-05-05',
    comment: 'Campus life is vibrant and the placement support team is excellent.'
  },
  {
    id: 'r2',
    author: 'Ravi',
    score: 4.4,
    date: '2026-04-21',
    comment: 'Strong faculty and modern labs, but can get busy during exam week.'
  },
  {
    id: 'r3',
    author: 'Meera',
    score: 4.9,
    date: '2026-04-07',
    comment: 'A reliable college with amazing entrepreneurship support.'
  }
];

const placements = [
  { year: 2026, highestPackage: '₹58 LPA', averagePackage: '₹18 LPA', placementRate: 92 },
  { year: 2025, highestPackage: '₹54 LPA', averagePackage: '₹16 LPA', placementRate: 89 },
  { year: 2024, highestPackage: '₹49 LPA', averagePackage: '₹15 LPA', placementRate: 87 }
];

export const colleges: College[] = [
  {
    id: 'cambridge-hills',
    name: 'Cambridge Hills Institute',
    tagline: 'Engineering. Design. Future-ready careers.',
    rating: 4.8,
    location: 'Bengaluru, India',
    fees: 1560000,
    courseTypes: ['Undergraduate', 'Postgraduate', 'Certificate'],
    rankings: { national: 16, regional: 4 },
    description:
      'A research-driven campus focused on immersive project learning, career coaching, and global partnerships.',
    courses: sampleCourses,
    placements,
    reviews: sampleReviews,
    stats: { students: 3800, faculty: 280, placementRate: 92, internationalStudents: 14 },
    gallery: collegeImages,
    amenities: ['WiFi campus', 'Innovation lab', 'Career services', 'Hostel']
  },
  {
    id: 'sunrise-university',
    name: 'Sunrise University',
    tagline: 'Industry-backed learning for the next generation.',
    rating: 4.3,
    location: 'Pune, India',
    fees: 1130000,
    courseTypes: ['Undergraduate', 'Postgraduate'],
    rankings: { national: 28, regional: 7 },
    description:
      'A high-growth university with strong outcomes in business analytics, design, and technology.',
    courses: [sampleCourses[0], sampleCourses[1], sampleCourses[3]],
    placements,
    reviews: sampleReviews.slice(0, 2),
    stats: { students: 5200, faculty: 310, placementRate: 88, internationalStudents: 11 },
    gallery: ['/images/colleges/sunrise-university.jpg'],
    amenities: ['Industry mentors', 'Startup studio', 'Sports arena']
  },
  {
    id: 'ocean-view-college',
    name: 'Ocean View College',
    tagline: 'Creative culture, professional results.',
    rating: 4.5,
    location: 'Chennai, India',
    fees: 980000,
    courseTypes: ['Undergraduate', 'Diploma', 'Certificate'],
    rankings: { national: 35, regional: 12 },
    description:
      'A coastal campus balancing creativity, technology, and placement-driven courses.',
    courses: [sampleCourses[1], sampleCourses[2], sampleCourses[4]],
    placements,
    reviews: sampleReviews.slice(1),
    stats: { students: 2600, faculty: 190, placementRate: 85, internationalStudents: 8 },
    gallery: ['/images/colleges/ocean-view-college.jpg'],
    amenities: ['Design studio', 'Media lab', 'Counseling center']
  },
  {
    id: 'royal-tech-academy',
    name: 'Royal Tech Academy',
    tagline: 'Technology education with real-world outcomes.',
    rating: 4.6,
    location: 'Hyderabad, India',
    fees: 1350000,
    courseTypes: ['Undergraduate', 'Postgraduate'],
    rankings: { national: 22, regional: 5 },
    description:
      'A high-performance environment with strong industry connections and placement-focused learning.',
    courses: [sampleCourses[0], sampleCourses[3], sampleCourses[4]],
    placements,
    reviews: sampleReviews,
    stats: { students: 4100, faculty: 250, placementRate: 90, internationalStudents: 10 },
    gallery: ['/images/colleges/royal-tech-academy.jpg'],
    amenities: ['Research labs', 'Coding bootcamp', 'Student clubs']
  }
];
