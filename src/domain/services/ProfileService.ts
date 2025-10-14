import { ProfileData } from '../entities/Profile';

export interface IProfileService {
  getProfileData(profileId: string): Promise<ProfileData>;
  toggleStar(profileId: string): Promise<boolean>;
  copyLinkToClipboard(link: string): Promise<void>;
  openExternalLink(url: string): void;
  toggleFAQItem(currentOpenIndex: number | null, clickedIndex: number): number | null;
}

export class ProfileService implements IProfileService {
  async getProfileData(_profileId: string): Promise<ProfileData> {
    // This would typically call a repository or external service
    // For now, returning mock data structure
    throw new Error('Method not implemented - should be implemented by infrastructure layer');
  }

  async toggleStar(_profileId: string): Promise<boolean> {
    // Business logic for toggling star status
    throw new Error('Method not implemented - should be implemented by infrastructure layer');
  }

  async copyLinkToClipboard(link: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      throw new Error('Failed to copy link to clipboard');
    }
  }

  openExternalLink(url: string): void {
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  toggleFAQItem(currentOpenIndex: number | null, clickedIndex: number): number | null {
    return currentOpenIndex === clickedIndex ? null : clickedIndex;
  }
}
