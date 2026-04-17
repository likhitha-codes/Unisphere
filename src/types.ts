export interface College {
  id: string;
  name: string;
  location: string;
  rating: number;
  fees: number; // yearly in INR
  ranking: number;
  image: string;
  courses: string[];
  description: string;
  placementStats: {
    averagePackage: string; // e.g. "6.5 LPA"
    highestPackage: string; // e.g. "45 LPA"
    placementRate: string;
  };
  facilities: string[];
  reviews: {
    user: string;
    comment: string;
    rating: number;
  }[];
  verified?: boolean;
}

export interface ShortlistStore {
  shortlisted: string[];
}
