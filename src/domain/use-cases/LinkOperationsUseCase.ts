export interface ILinkOperationsUseCase {
  copyLinkToClipboard(link: string): Promise<void>;
  openExternalLink(url: string): void;
}

export class LinkOperationsUseCase implements ILinkOperationsUseCase {
  constructor(private profileService: import('../services/ProfileService').IProfileService) {}

  async copyLinkToClipboard(link: string): Promise<void> {
    return await this.profileService.copyLinkToClipboard(link);
  }

  openExternalLink(url: string): void {
    this.profileService.openExternalLink(url);
  }
}
