import { IProfileService } from '../../domain/services/ProfileService';
import { IProfileRepository } from '../repositories/ProfileRepository';

export class ProfileServiceAdapter implements IProfileService {
  constructor(private profileRepository: IProfileRepository) {}

  async getProfileData(profileId: string) {
    return await this.profileRepository.getProfileData(profileId);
  }

  async toggleStar(profileId: string): Promise<boolean> {
    return await this.profileRepository.toggleStar(profileId);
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
