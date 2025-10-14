import { ProfileDTO } from '../../application/dto/ProfileDTO';
import { IProfileApplicationService } from '../../application/services/ProfileApplicationService';
import { Link } from '../../domain/entities/Link';

export interface ProfileViewModelState {
  profileData: ProfileDTO | null;
  isLoading: boolean;
  error: string | null;
  copiedLink: string | null;
  isStarred: boolean;
  openFAQ: number | null;
}

export class ProfileViewModel {
  private state: ProfileViewModelState = {
    profileData: null,
    isLoading: false,
    error: null,
    copiedLink: null,
    isStarred: false,
    openFAQ: null
  };

  private listeners: ((state: ProfileViewModelState) => void)[] = [];

  constructor(
    private profileApplicationService: IProfileApplicationService,
    private profileId: string = 'jane-doe'
  ) {}

  // State management
  getState(): ProfileViewModelState {
    return { ...this.state };
  }

  subscribe(listener: (state: ProfileViewModelState) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener(this.getState()));
  }

  private updateState(updates: Partial<ProfileViewModelState>): void {
    this.state = { ...this.state, ...updates };
    this.notifyListeners();
  }

  // Data loading
  async loadProfileData(): Promise<void> {
    try {
      this.updateState({ isLoading: true, error: null });

      const profileData = await this.profileApplicationService.getProfileData(this.profileId);

      this.updateState({
        profileData,
        isLoading: false
      });
    } catch (error) {
      this.updateState({
        error: error instanceof Error ? error.message : 'Failed to load profile data',
        isLoading: false
      });
    }
  }

  // Actions
  async copyToClipboard(link: string, identifier: string): Promise<void> {
    try {
      await this.profileApplicationService.copyLinkToClipboard(link);
      this.updateState({ copiedLink: identifier });

      // Clear copied state after 2 seconds
      setTimeout(() => {
        this.updateState({ copiedLink: null });
      }, 2000);
    } catch (error) {
      console.error('Failed to copy link:', error);
      this.updateState({
        error: 'Failed to copy link to clipboard'
      });
    }
  }

  redirectToLink(url: string): void {
    this.profileApplicationService.openExternalLink(url);
  }

  toggleFAQ(index: number): void {
    const newOpenFAQ = this.state.openFAQ === index ? null : index;
    this.updateState({ openFAQ: newOpenFAQ });
  }

  async toggleStar(): Promise<void> {
    try {
      const newStarredState = await this.profileApplicationService.toggleStar(this.profileId);
      this.updateState({ isStarred: newStarredState });
    } catch (error) {
      console.error('Failed to toggle star:', error);
      this.updateState({
        error: 'Failed to update star status'
      });
    }
  }

  // Computed properties
  get profile(): ProfileDTO | null {
    return this.state.profileData;
  }

  get socialMediaAccounts() {
    return this.state.profileData?.socialMedia || [];
  }

  get featuredPosts() {
    return this.state.profileData?.featuredPosts || [];
  }

  get collaborations() {
    return this.state.profileData?.collaborations || [];
  }

  get faqs() {
    return this.state.profileData?.faqs || [];
  }

  get otherLinks(): Link[] {
    return this.profileApplicationService.getOtherLinks();
  }

  get isLoading(): boolean {
    return this.state.isLoading;
  }

  get error(): string | null {
    return this.state.error;
  }

  get copiedLink(): string | null {
    return this.state.copiedLink;
  }

  get isStarred(): boolean {
    return this.state.isStarred;
  }

  get openFAQ(): number | null {
    return this.state.openFAQ;
  }

  // Utility methods for formatting
  formatFollowerCount(count: number): string {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  }

  getSocialMediaIcon(platform: string): string {
    const iconMap: { [key: string]: string } = {
      'TikTok': 'tiktok',
      'Instagram': 'instagram',
      'YouTube': 'youtube',
      'Threads': 'threads',
      'X (Twitter)': 'twitter'
    };
    return iconMap[platform] || 'globe';
  }

  // Cleanup
  destroy(): void {
    this.listeners = [];
  }
}
