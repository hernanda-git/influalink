import { ProfileData, InfluencerStatus } from '../../domain/entities/Profile';

export interface IProfileRepository {
  getProfileData(profileId: string): Promise<ProfileData>;
  toggleStar(profileId: string): Promise<boolean>;
}

// Example Database Repository Implementation:
/*
// export class DatabaseProfileRepository implements IProfileRepository {
//   constructor(private dbConnection: DatabaseConnection) {}
//
//   async getProfileData(profileId: string): Promise<ProfileData> {
//     // Database query implementation
//     const profile = await this.dbConnection.query('SELECT * FROM profiles WHERE id = ?', [profileId]);
//     const socialMedia = await this.dbConnection.query('SELECT * FROM social_media WHERE profile_id = ?', [profileId]);
//     const featuredPosts = await this.dbConnection.query('SELECT * FROM featured_posts WHERE profile_id = ?', [profileId]);
//     const collaborations = await this.dbConnection.query('SELECT * FROM collaborations WHERE profile_id = ?', [profileId]);
//     const faqs = await this.dbConnection.query('SELECT * FROM faqs WHERE profile_id = ?', [profileId]);
//     const otherLinks = await this.dbConnection.query('SELECT * FROM other_links WHERE profile_id = ?', [profileId]);
//
//     return {
//       profile: profile[0],
//       socialMedia,
//       featuredPosts,
//       collaborations,
//       faqs,
//       otherLinks
//     };
//   }
//
//   async toggleStar(profileId: string): Promise<boolean> {
//     // Database update implementation
//     await this.dbConnection.query('UPDATE profiles SET star_count = star_count + 1 WHERE id = ?', [profileId]);
//     return true;
//   }
// }
*/

// Mock data for multiple influencers
const mockProfilesData: Record<string, ProfileData> = {
  'maya-sari': {
    profile: {
      id: 'maya-sari',
      name: 'Maya Sari',
      profileImageUrl: '/images/dummy_profile_pic.jpg',
      tags: ['Beauty', 'Skincare', 'Lifestyle', 'Indonesian Culture'],
      bio: 'Beauty enthusiast sharing authentic skincare routines and Indonesian beauty secrets with a modern twist.',
      status: 'Available' as InfluencerStatus,
      starCount: 4
    },
    socialMedia: [
      {
        id: 'tiktok',
        platform: 'TikTok',
        username: '@mayasari_beauty',
        followerCount: 3200000,
        url: '#'
      },
      {
        id: 'instagram',
        platform: 'Instagram',
        username: '@mayasari_beauty',
        followerCount: 1200000,
        url: '#'
      },
      {
        id: 'youtube',
        platform: 'YouTube',
        username: 'Maya Sari Beauty',
        followerCount: 850000,
        url: '#'
      },
      {
        id: 'threads',
        platform: 'Threads',
        username: '@mayasari_beauty',
        followerCount: 150000,
        url: '#'
      },
      {
        id: 'twitter',
        platform: 'X (Twitter)',
        username: '@mayasari_beauty',
        followerCount: 280000,
        url: '#'
      }
    ],
    featuredPosts: [
      { id: '1', imageUrl: 'https://picsum.photos/280/200?random=1', altText: 'Traditional Jamu Routine' },
      { id: '2', imageUrl: 'https://picsum.photos/280/200?random=2', altText: 'Natural Face Masks' },
      { id: '3', imageUrl: 'https://picsum.photos/280/200?random=3', altText: 'Skincare Haul' },
      { id: '4', imageUrl: 'https://picsum.photos/280/200?random=6', altText: 'Morning Beauty Ritual' },
      { id: '5', imageUrl: 'https://picsum.photos/280/200?random=7', altText: 'Indonesian Beauty Tips' }
    ],
    collaborations: [
      {
        id: '1',
        imageUrl: 'https://picsum.photos/280/200?random=4',
        title: "Wardah Beauty Ramadan Collection",
        description: "Exclusive partnership with Wardah for their premium halal skincare line, featuring Ramadan beauty routines and natural ingredient spotlights with 1.2M+ reach",
        timestamp: '15-10-2024'
      },
      {
        id: '2',
        imageUrl: 'https://picsum.photos/280/200?random=5',
        title: 'The Body Shop Indonesia Campaign',
        description: "Authentic reviews of The Body Shop's natural skincare products, sharing how traditional Indonesian ingredients complement modern beauty",
        timestamp: '20-09-2024'
      },
      {
        id: '3',
        imageUrl: 'https://picsum.photos/280/200?random=8',
        title: 'Indo Beauty Brand Discovery',
        description: "Showcasing emerging Indonesian beauty brands and traditional beauty remedies, from jamu to modern adaptations with 950K+ total impressions",
        timestamp: '25-08-2024'
      }
    ],
    faqs: [
      {
        id: '1',
        question: "What types of beauty brands do you collaborate with?",
        answer: "I work with halal-certified brands, natural skincare companies, and traditional Indonesian beauty products that align with clean beauty principles."
      },
      {
        id: '2',
        question: "Do you share traditional Indonesian beauty secrets?",
        answer: "Absolutely! I love combining traditional Indonesian remedies like jamu and turmeric masks with modern skincare science."
      }
    ],
    otherLinks: [
      {
        id: 'website',
        title: 'Beauty Blog',
        url: 'https://mayasari.id',
        description: 'mayasari.id'
      },
      {
        id: 'email',
        title: 'Business Inquiries',
        url: 'mailto:hello@mayasari.id',
        description: 'hello@mayasari.id'
      }
    ]
  },
  'ahmad-tech': {
    profile: {
      id: 'ahmad-tech',
      name: 'Ahmad Tech',
      profileImageUrl: 'https://picsum.photos/200/200?random=11',
      tags: ['Tech', 'Gaming', 'Mobile Legends', 'PUBG Mobile'],
      bio: 'Tech reviewer and esports enthusiast covering Indonesian gaming scene, smartphone reviews, and tech tutorials.',
      status: 'Full' as InfluencerStatus,
      starCount: 5
    },
    socialMedia: [
      {
        id: 'youtube',
        platform: 'YouTube',
        username: 'Ahmad Tech Indonesia',
        followerCount: 2100000,
        url: '#'
      },
      {
        id: 'tiktok',
        platform: 'TikTok',
        username: '@ahmadtech_id',
        followerCount: 1800000,
        url: '#'
      },
      {
        id: 'instagram',
        platform: 'Instagram',
        username: '@ahmadtech_id',
        followerCount: 650000,
        url: '#'
      },
      {
        id: 'twitter',
        platform: 'X (Twitter)',
        username: '@ahmadtech_id',
        followerCount: 320000,
        url: '#'
      }
    ],
    featuredPosts: [
      { id: '1', imageUrl: 'https://picsum.photos/280/200?random=12', altText: 'Mobile Legends Pro Tips' },
      { id: '2', imageUrl: 'https://picsum.photos/280/200?random=13', altText: 'Budget Gaming Phone Review' },
      { id: '3', imageUrl: 'https://picsum.photos/280/200?random=14', altText: 'PUBG Mobile Strategies' },
      { id: '4', imageUrl: 'https://picsum.photos/280/200?random=15', altText: 'Gaming Setup Budget' }
    ],
    collaborations: [
      {
        id: '1',
        imageUrl: 'https://picsum.photos/280/200?random=16',
        title: 'Redmi Gaming Phone Series',
        description: 'Comprehensive review of Redmi gaming smartphones popular in Indonesia, benchmark testing and Mobile Legends performance analysis',
        timestamp: '12-10-2024'
      },
      {
        id: '2',
        imageUrl: 'https://picsum.photos/280/200?random=17',
        title: 'Razer Indonesia Partnership',
        description: 'Gaming peripherals review focusing on affordable gaming gear for Indonesian gamers, with esports community insights',
        timestamp: '28-09-2024'
      }
    ],
    faqs: [
      {
        id: '1',
        question: "Do you cover Indonesian mobile games?",
        answer: "Absolutely! I specialize in Mobile Legends, PUBG Mobile, and Free Fire strategies, plus reviews of Indonesian game developers."
      },
      {
        id: '2',
        question: "What gaming phones do you recommend for Indonesian gamers?",
        answer: "I focus on budget-friendly options from brands like Redmi, Realme, and Infinix that perform well with popular Indonesian games."
      }
    ],
    otherLinks: [
      {
        id: 'website',
        title: 'Tech & Gaming Blog',
        url: 'https://ahmadtech.id',
        description: 'ahmadtech.id'
      },
      {
        id: 'discord',
        title: 'Gaming Community',
        url: 'https://discord.gg/ahmadtech',
        description: 'Join Indonesian gaming discussions'
      }
    ]
  },
  'fitri-healthy': {
    profile: {
      id: 'fitri-healthy',
      name: 'Fitri Healthy',
      profileImageUrl: 'https://picsum.photos/200/200?random=18',
      tags: ['Fitness', 'Health', 'Wellness', 'Indonesian Food'],
      bio: 'Fitness coach combining traditional Indonesian wellness practices with modern fitness for sustainable healthy living.',
      status: 'Inactive' as InfluencerStatus,
      starCount: 4
    },
    socialMedia: [
      {
        id: 'instagram',
        platform: 'Instagram',
        username: '@fitrihealthy_id',
        followerCount: 950000,
        url: '#'
      },
      {
        id: 'tiktok',
        platform: 'TikTok',
        username: '@fitrihealthy_id',
        followerCount: 2800000,
        url: '#'
      },
      {
        id: 'youtube',
        platform: 'YouTube',
        username: 'Fitri Healthy Indonesia',
        followerCount: 620000,
        url: '#'
      },
      {
        id: 'threads',
        platform: 'Threads',
        username: '@fitrihealthy_id',
        followerCount: 120000,
        url: '#'
      }
    ],
    featuredPosts: [
      { id: '1', imageUrl: 'https://picsum.photos/280/200?random=19', altText: 'Jogja Morning Run' },
      { id: '2', imageUrl: 'https://picsum.photos/280/200?random=20', altText: 'Healthy Indonesian Meals' },
      { id: '3', imageUrl: 'https://picsum.photos/280/200?random=21', altText: 'Traditional Yoga Adaptation' },
      { id: '4', imageUrl: 'https://picsum.photos/280/200?random=22', altText: 'Jamu for Fitness Recovery' }
    ],
    collaborations: [
      {
        id: '1',
        imageUrl: 'https://picsum.photos/280/200?random=23',
        title: 'Decathlon Indonesia Fitness Campaign',
        description: 'Six-month partnership promoting affordable fitness gear for Indonesian consumers, featuring local workout challenges and sustainable activewear',
        timestamp: '08-10-2024'
      },
      {
        id: '2',
        imageUrl: 'https://picsum.photos/280/200?random=24',
        title: 'Herbalife Nutrition Indonesia',
        description: 'Nutrition education series combining modern supplements with traditional Indonesian superfoods like turmeric and ginger',
        timestamp: '15-09-2024'
      }
    ],
    faqs: [
      {
        id: '1',
        question: "Do you offer online fitness coaching?",
        answer: "Yes, I provide personalized online training programs that incorporate Indonesian cultural elements and traditional wellness practices."
      },
      {
        id: '2',
        question: "How do you balance modern fitness with Indonesian traditions?",
        answer: "I combine evidence-based fitness science with traditional practices like jamu consumption, meditation, and incorporating local superfoods into nutrition plans."
      }
    ],
    otherLinks: [
      {
        id: 'website',
        title: 'Healthy Living Blog',
        url: 'https://fitrihealthy.id',
        description: 'fitrihealthy.id'
      },
      {
        id: 'app',
        title: 'Fitness Tracker App',
        url: 'https://apps.apple.com/app/fitri-fitness',
        description: 'Download Indonesian fitness plans'
      }
    ]
  },
  'chef-ardi': {
    profile: {
      id: 'chef-ardi',
      name: 'Chef Ardi',
      profileImageUrl: 'https://picsum.photos/200/200?random=25',
      tags: ['Cooking', 'Food', 'Indonesian Cuisine', 'Street Food'],
      bio: 'Culinary explorer showcasing Indonesia\'s diverse regional cuisines, from Padang to Betawi, with modern twists.',
      status: 'Available' as InfluencerStatus,
      starCount: 3
    },
    socialMedia: [
      {
        id: 'instagram',
        platform: 'Instagram',
        username: '@chefardi_id',
        followerCount: 890000,
        url: '#'
      },
      {
        id: 'tiktok',
        platform: 'TikTok',
        username: '@chefardi_id',
        followerCount: 2200000,
        url: '#'
      },
      {
        id: 'youtube',
        platform: 'YouTube',
        username: 'Chef Ardi Nusantara',
        followerCount: 580000,
        url: '#'
      }
    ],
    featuredPosts: [
      { id: '1', imageUrl: 'https://picsum.photos/280/200?random=26', altText: 'Authentic Rendang Recipe' },
      { id: '2', imageUrl: 'https://picsum.photos/280/200?random=27', altText: 'Jakarta Street Food Tour' },
      { id: '3', imageUrl: 'https://picsum.photos/280/200?random=28', altText: 'Fusion Indonesian-Japanese' },
      { id: '4', imageUrl: 'https://picsum.photos/280/200?random=29', altText: 'Spice Blending Tutorial' }
    ],
    collaborations: [
      {
        id: '1',
        imageUrl: 'https://picsum.photos/280/200?random=30',
        title: 'Bango Kecap Manis Campaign',
        description: 'Showcasing traditional Indonesian sweet soy sauce in modern recipes, from classic dishes to contemporary fusions with 980K+ reach',
        timestamp: '22-10-2024'
      },
      {
        id: '2',
        imageUrl: 'https://picsum.photos/280/200?random=31',
        title: 'Indomie Culinary Series',
        description: 'Creative instant noodle transformations featuring authentic Indonesian spices and regional cooking techniques',
        timestamp: '05-09-2024'
      }
    ],
    faqs: [
      {
        id: '1',
        question: "Do you teach Indonesian cooking classes?",
        answer: "Yes! I offer both virtual cooking workshops and in-person classes covering different Indonesian regional cuisines and cooking techniques."
      },
      {
        id: '2',
        question: "Can you adapt recipes for dietary needs?",
        answer: "Definitely! I can modify traditional Indonesian recipes for vegetarian, vegan, halal, and gluten-free diets while preserving authentic flavors and cultural significance."
      }
    ],
    otherLinks: [
      {
        id: 'website',
        title: 'Indonesian Food Blog',
        url: 'https://chefardi.id',
        description: 'chefardi.id'
      },
      {
        id: 'ebook',
        title: 'Regional Cuisine Guide',
        url: 'https://chefardi.id/ebook',
        description: 'Free Indonesian cooking eBook'
      }
    ]
  },
  'sarah-travel': {
    profile: {
      id: 'sarah-travel',
      name: 'Sarah Travel',
      profileImageUrl: 'https://picsum.photos/200/200?random=32',
      tags: ['Travel', 'Adventure', 'Photography', 'Indonesian Tourism'],
      bio: 'Adventure seeker exploring Indonesia\'s hidden gems and sharing authentic travel experiences from remote islands to bustling cities.',
      status: 'Full' as InfluencerStatus,
      starCount: 5
    },
    socialMedia: [
      {
        id: 'instagram',
        platform: 'Instagram',
        username: '@sarah_travel_id',
        followerCount: 1200000,
        url: '#'
      },
      {
        id: 'tiktok',
        platform: 'TikTok',
        username: '@sarah_travel_id',
        followerCount: 2500000,
        url: '#'
      },
      {
        id: 'youtube',
        platform: 'YouTube',
        username: 'Sarah Travel Indonesia',
        followerCount: 720000,
        url: '#'
      },
      {
        id: 'threads',
        platform: 'Threads',
        username: '@sarah_travel_id',
        followerCount: 180000,
        url: '#'
      },
      {
        id: 'twitter',
        platform: 'X (Twitter)',
        username: '@sarah_travel_id',
        followerCount: 350000,
        url: '#'
      }
    ],
    featuredPosts: [
      { id: '1', imageUrl: 'https://picsum.photos/280/200?random=33', altText: 'Bali Hidden Waterfalls' },
      { id: '2', imageUrl: 'https://picsum.photos/280/200?random=34', altText: 'Komodo Island Adventure' },
      { id: '3', imageUrl: 'https://picsum.photos/280/200?random=35', altText: 'Toraja Cultural Journey' },
      { id: '4', imageUrl: 'https://picsum.photos/280/200?random=36', altText: 'Sumatra Jungle Trek' },
      { id: '5', imageUrl: 'https://picsum.photos/280/200?random=37', altText: 'Jakarta Street Photography' }
    ],
    collaborations: [
      {
        id: '1',
        imageUrl: 'https://picsum.photos/280/200?random=38',
        title: 'Wonderful Indonesia Campaign',
        description: "Official tourism ambassador showcasing Indonesia's biodiversity and cultural heritage, from Raja Ampat to Borobudur with 1.8M+ total impressions",
        timestamp: '18-10-2024'
      },
      {
        id: '2',
        imageUrl: 'https://picsum.photos/280/200?random=39',
        title: 'Pertamina Energy Travel Series',
        description: 'Sustainable travel initiative highlighting eco-friendly destinations and responsible tourism practices across Indonesian archipelagos',
        timestamp: '02-10-2024'
      },
      {
        id: '3',
        imageUrl: 'https://picsum.photos/280/200?random=40',
        title: 'Local Homestay Experiences',
        description: 'Authentic cultural immersion programs featuring traditional Indonesian hospitality and community-based tourism initiatives',
        timestamp: '12-09-2024'
      }
    ],
    faqs: [
      {
        id: '1',
        question: "What makes Indonesian travel unique?",
        answer: "Indonesia offers incredible biodiversity, 17,000+ islands, diverse cultures, and affordable luxury experiences that few other destinations can match."
      },
      {
        id: '2',
        question: "Do you focus on sustainable tourism?",
        answer: "Absolutely! I prioritize eco-friendly travel, support local communities, and promote responsible tourism practices throughout Indonesia."
      }
    ],
    otherLinks: [
      {
        id: 'website',
        title: 'Travel Blog',
        url: 'https://sarahtravel.id',
        description: 'sarahtravel.id'
      },
      {
        id: 'booking',
        title: 'Travel Planning',
        url: 'https://sarahtravel.id/booking',
        description: 'Custom Indonesian itineraries'
      }
    ]
  },
  'rini-fashion': {
    profile: {
      id: 'rini-fashion',
      name: 'Rini Fashion',
      profileImageUrl: 'https://picsum.photos/200/200?random=41',
      tags: ['Fashion', 'Style', 'Indonesian Fashion', 'Streetwear'],
      bio: 'Fashion curator blending traditional Indonesian batik with contemporary streetwear, showcasing diverse Indonesian style culture.',
      status: 'Available' as InfluencerStatus,
      starCount: 4
    },
    socialMedia: [
      {
        id: 'instagram',
        platform: 'Instagram',
        username: '@rini_fashion_id',
        followerCount: 1100000,
        url: '#'
      },
      {
        id: 'tiktok',
        platform: 'TikTok',
        username: '@rini_fashion_id',
        followerCount: 1900000,
        url: '#'
      },
      {
        id: 'youtube',
        platform: 'YouTube',
        username: 'Rini Fashion Indonesia',
        followerCount: 450000,
        url: '#'
      },
      {
        id: 'threads',
        platform: 'Threads',
        username: '@rini_fashion_id',
        followerCount: 95000,
        url: '#'
      }
    ],
    featuredPosts: [
      { id: '1', imageUrl: 'https://picsum.photos/280/200?random=42', altText: 'Modern Batik Collection' },
      { id: '2', imageUrl: 'https://picsum.photos/280/200?random=43', altText: 'Jakarta Street Style' },
      { id: '3', imageUrl: 'https://picsum.photos/280/200?random=44', altText: 'Traditional-Inspired Outfits' },
      { id: '4', imageUrl: 'https://picsum.photos/280/200?random=45', altText: 'Indonesian Designer Showcase' }
    ],
    collaborations: [
      {
        id: '1',
        imageUrl: 'https://picsum.photos/280/200?random=46',
        title: 'Indonesian Fashion Week',
        description: "Showcasing emerging Indonesian designers and traditional textile innovations at Jakarta Fashion Week, highlighting sustainable fashion movement",
        timestamp: '25-10-2024'
      },
      {
        id: '2',
        imageUrl: 'https://picsum.photos/280/200?random=47',
        title: 'Uniqlo Indonesia Collaboration',
        description: 'Modern interpretations of traditional Indonesian patterns using contemporary fabrics, bridging heritage with global fashion trends',
        timestamp: '08-10-2024'
      }
    ],
    faqs: [
      {
        id: '1',
        question: "Do you incorporate traditional Indonesian elements?",
        answer: "Definitely! I love blending batik, tenun, and other traditional Indonesian textiles with modern silhouettes and contemporary fashion."
      },
      {
        id: '2',
        question: "What fashion brands do you collaborate with?",
        answer: "I work with both established Indonesian brands and emerging designers who focus on sustainable fashion and cultural preservation."
      }
    ],
    otherLinks: [
      {
        id: 'website',
        title: 'Fashion Portfolio',
        url: 'https://rini-fashion.id',
        description: 'rini-fashion.id'
      },
      {
        id: 'shop',
        title: 'Online Store',
        url: 'https://rini-fashion.id/shop',
        description: 'Indonesian-inspired fashion pieces'
      }
    ]
  }
};

export class MockProfileRepository implements IProfileRepository {
  async getProfileData(profileId: string): Promise<ProfileData> {
    const profileData = mockProfilesData[profileId];
    if (!profileData) {
      throw new Error(`Profile with id ${profileId} not found`);
    }
    return profileData;
  }

  getAllProfileSummaries(): Array<{id: string, name: string, profileImageUrl: string, tags: string[], bio: string, starCount: number, status: InfluencerStatus}> {
    return Object.values(mockProfilesData).map(data => ({
      id: data.profile.id,
      name: data.profile.name,
      profileImageUrl: data.profile.profileImageUrl,
      tags: data.profile.tags,
      bio: data.profile.bio,
      starCount: data.profile.starCount,
      status: data.profile.status
    }));
  }

  async toggleStar(profileId: string): Promise<boolean> {
    // Mock implementation - in real app this would persist to backend
    console.log(`Toggling star for profile: ${profileId}`);
    return true;
  }
}
