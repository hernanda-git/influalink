import { SocialMediaAccount, FeaturedPost, Collaboration, FAQ, ProfileData } from '../../domain/entities/Profile';

export class ProfileDTO {
  constructor(
    public id: string,
    public name: string,
    public profileImageUrl: string,
    public tags: string[],
    public bio: string,
    public isAvailable: boolean,
    public starCount: number,
    public socialMedia: SocialMediaAccountDTO[],
    public featuredPosts: FeaturedPostDTO[],
    public collaborations: CollaborationDTO[],
    public faqs: FAQDTO[],
    public otherLinks: LinkDTO[]
  ) {}

  static fromDomain(profileData: ProfileData, otherLinks: { id: string; title: string; url: string; description?: string }[]): ProfileDTO {
    return new ProfileDTO(
      profileData.profile.id,
      profileData.profile.name,
      profileData.profile.profileImageUrl,
      profileData.profile.tags,
      profileData.profile.bio,
      profileData.profile.isAvailable,
      profileData.profile.starCount,
      profileData.socialMedia.map(sm => SocialMediaAccountDTO.fromDomain(sm)),
      profileData.featuredPosts.map(fp => FeaturedPostDTO.fromDomain(fp)),
      profileData.collaborations.map(c => CollaborationDTO.fromDomain(c)),
      profileData.faqs.map(faq => FAQDTO.fromDomain(faq)),
      otherLinks.map(link => LinkDTO.fromDomain(link))
    );
  }
}

export class SocialMediaAccountDTO {
  constructor(
    public id: string,
    public platform: string,
    public username: string,
    public followerCount: number,
    public url?: string
  ) {}

  static fromDomain(socialMedia: SocialMediaAccount): SocialMediaAccountDTO {
    return new SocialMediaAccountDTO(
      socialMedia.id,
      socialMedia.platform,
      socialMedia.username,
      socialMedia.followerCount,
      socialMedia.url
    );
  }
}

export class FeaturedPostDTO {
  constructor(
    public id: string,
    public imageUrl: string,
    public altText: string
  ) {}

  static fromDomain(featuredPost: FeaturedPost): FeaturedPostDTO {
    return new FeaturedPostDTO(
      featuredPost.id,
      featuredPost.imageUrl,
      featuredPost.altText
    );
  }
}

export class CollaborationDTO {
  constructor(
    public id: string,
    public imageUrl: string,
    public title: string,
    public description: string,
    public timestamp: string
  ) {}

  static fromDomain(collaboration: Collaboration): CollaborationDTO {
    return new CollaborationDTO(
      collaboration.id,
      collaboration.imageUrl,
      collaboration.title,
      collaboration.description,
      collaboration.timestamp
    );
  }
}

export class FAQDTO {
  constructor(
    public id: string,
    public question: string,
    public answer: string
  ) {}

  static fromDomain(faq: FAQ): FAQDTO {
    return new FAQDTO(
      faq.id,
      faq.question,
      faq.answer
    );
  }
}

export class LinkDTO {
  constructor(
    public id: string,
    public title: string,
    public url: string,
    public description?: string
  ) {}

  static fromDomain(link: { id: string; title: string; url: string; description?: string }): LinkDTO {
    return new LinkDTO(
      link.id,
      link.title,
      link.url,
      link.description
    );
  }
}
