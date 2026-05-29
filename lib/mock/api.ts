import { colleges } from './data';
import type { College, FilterState } from '../../types';

const simulateDelay = (timeout = 900) =>
  new Promise((resolve) => setTimeout(resolve, timeout));

const randomFailure = () => Math.random() < 0.08;

const isMatch = (college: College, filters: FilterState) => {
  const query = filters.query.toLowerCase();
  const matchesName = college.name.toLowerCase().includes(query) || college.tagline.toLowerCase().includes(query);
  const matchesLocation = filters.location === 'All' || college.location === filters.location;
  const matchesFees = college.fees >= filters.feeRange[0] && college.fees <= filters.feeRange[1];
  const matchesRating = college.rating >= filters.rating;
  const matchesCourse = filters.courseType === 'All' || college.courseTypes.includes(filters.courseType);

  return matchesName && matchesLocation && matchesFees && matchesRating && matchesCourse;
};

export async function fetchColleges(filters: FilterState) {
  await simulateDelay(900);
  if (randomFailure()) {
    throw new Error('Unable to fetch college listings. Please try again.');
  }

  return colleges.filter((college) => isMatch(college, filters));
}

export async function fetchCollegeById(id: string) {
  await simulateDelay(700);
  if (randomFailure()) {
    throw new Error('Unable to load college details. Please try again.');
  }

  const college = colleges.find((item) => item.id === id);
  if (!college) {
    throw new Error('College not found');
  }

  return college;
}

export async function fetchComparison(ids: string[]) {
  await simulateDelay(650);
  const results = colleges.filter((college) => ids.includes(college.id));
  if (results.length === 0) {
    throw new Error('No colleges selected for comparison');
  }
  return results;
}
