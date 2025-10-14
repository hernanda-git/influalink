export interface Profile {
  id: string;
  name: string;
  profileImageUrl: string;
  tags: string[];
  bio: string;
  isAvailable: boolean;
  starCount: number;
}

export interface SocialMediaAccount {
  id: string;
  platform: string;
  username: string;
  followerCount: number;
  url?: string;
}

export interface FeaturedPost {
  id: string;
  imageUrl: string;
  altText: string;
}

export interface Collaboration {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
  timestamp: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface ProfileData {
  profile: Profile;
  socialMedia: SocialMediaAccount[];
  featuredPosts: FeaturedPost[];
  collaborations: Collaboration[];
  faqs: FAQ[];
  otherLinks: Link[];
}
