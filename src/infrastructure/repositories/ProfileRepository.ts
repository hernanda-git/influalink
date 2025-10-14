import { ProfileData } from '../../domain/entities/Profile';

export interface IProfileRepository {
  getProfileData(profileId: string): Promise<ProfileData>;
  toggleStar(profileId: string): Promise<boolean>;
}

export class MockProfileRepository implements IProfileRepository {
  async getProfileData(_profileId: string): Promise<ProfileData> {
    // Mock data - in real implementation this would come from an API or database
    return {
      profile: {
        id: 'jane-doe',
        name: 'Jane Doe',
        profileImageUrl: '/images/dummy_profile_pic.jpg',
        tags: ['Fashion', 'Beauty', 'Lifestyle', 'Travel'],
        bio: 'Fashion and lifestyle influencer sharing daily inspirations and tips.',
        isAvailable: true,
        starCount: 3
      },
      socialMedia: [
        {
          id: 'tiktok',
          platform: 'TikTok',
          username: '@janedoe',
          followerCount: 2500000,
          url: '#'
        },
        {
          id: 'instagram',
          platform: 'Instagram',
          username: '@janedoe',
          followerCount: 850000,
          url: '#'
        },
        {
          id: 'youtube',
          platform: 'YouTube',
          username: 'Jane Doe',
          followerCount: 1200000,
          url: '#'
        },
        {
          id: 'threads',
          platform: 'Threads',
          username: '@janedoe',
          followerCount: 95000,
          url: '#'
        },
        {
          id: 'twitter',
          platform: 'X (Twitter)',
          username: '@janedoe',
          followerCount: 320000,
          url: '#'
        }
      ],
      featuredPosts: [
        { id: '1', imageUrl: 'https://picsum.photos/280/200?random=1', altText: 'Featured Post 1' },
        { id: '2', imageUrl: 'https://picsum.photos/280/200?random=2', altText: 'Featured Post 2' },
        { id: '3', imageUrl: 'https://picsum.photos/280/200?random=3', altText: 'Featured Post 3' },
        { id: '4', imageUrl: 'https://picsum.photos/280/200?random=6', altText: 'Featured Post 4' },
        { id: '5', imageUrl: 'https://picsum.photos/280/200?random=7', altText: 'Featured Post 5' }
      ],
      collaborations: [
        {
          id: '1',
          imageUrl: 'https://picsum.photos/280/200?random=4',
          title: "Nike Women's Collection Campaign",
          description: "Featured in Nike's latest women's activewear launch, showcasing their sustainable Dri-FIT collection with 850K+ reach and 45K+ engagements across Instagram and TikTok",
          timestamp: '15-10-2024'
        },
        {
          id: '2',
          imageUrl: 'https://picsum.photos/280/200?random=5',
          title: 'Fenty Beauty x Jane Doe Collaboration',
          description: "Exclusive partnership for Fenty Beauty's Pro Filt'r Soft Matte Longwear Foundation launch, including authentic reviews, tutorials, and a limited-time discount code for followers",
          timestamp: '20-09-2024'
        },
        {
          id: '3',
          imageUrl: 'https://picsum.photos/280/200?random=8',
          title: 'Airbnb Luxe Experiences',
          description: "Curated luxury travel content featuring Airbnb's premium experiences in Europe, including private chef dinners and yacht charters with 2.1M total impressions",
          timestamp: '25-08-2024'
        },
        {
          id: '4',
          imageUrl: 'https://picsum.photos/280/200?random=9',
          title: 'Starbucks Red Cup Campaign',
          description: "Holiday season partnership with Starbucks featuring their iconic red cup collection, custom holiday recipes, and behind-the-scenes content from their roasting facilities",
          timestamp: '10-07-2024'
        },
        {
          id: '5',
          imageUrl: 'https://picsum.photos/280/200?random=10',
          title: 'Lululemon Align Collection',
          description: "Six-month ambassador program with Lululemon showcasing their Align leggings and sports bras, including workout tutorials, size inclusivity content, and community challenges",
          timestamp: '05-06-2024'
        }
      ],
      faqs: [
        {
          id: '1',
          question: "What types of collaborations are you interested in?",
          answer: "I'm open to fashion brands, beauty products, lifestyle brands, and travel experiences that align with my authentic style and values."
        },
        {
          id: '2',
          question: "What's your typical collaboration process?",
          answer: "Initial outreach → Brand brief review → Content planning → Content creation → Posting schedule → Performance reporting."
        },
        {
          id: '3',
          question: "Do you work with international brands?",
          answer: "Yes! I work with brands worldwide and have experience with shipping, customs, and international collaboration logistics."
        },
        {
          id: '4',
          question: "What's your response time for inquiries?",
          answer: "I typically respond to collaboration inquiries within 24-48 hours during business days."
        },
        {
          id: '5',
          question: "Do you offer exclusive content or limited-time promotions?",
          answer: "Absolutely! I can create exclusive content, behind-the-scenes footage, and special discount codes for your brand's audience."
        }
      ]
    };
  }

  async toggleStar(profileId: string): Promise<boolean> {
    // Mock implementation - in real app this would persist to backend
    console.log(`Toggling star for profile: ${profileId}`);
    return true;
  }
}
