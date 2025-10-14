import { ProfileDTO } from '../dto/ProfileDTO';
import { IGetProfileDataUseCase } from '../../domain/use-cases/GetProfileData';
import { IToggleStarUseCase } from '../../domain/use-cases/ToggleStarUseCase';
import { ILinkOperationsUseCase } from '../../domain/use-cases/LinkOperationsUseCase';
import { Link } from '../../domain/entities/Link';

export interface IProfileApplicationService {
  getProfileData(profileId: string): Promise<ProfileDTO>;
  toggleStar(profileId: string): Promise<boolean>;
  copyLinkToClipboard(link: string): Promise<void>;
  openExternalLink(url: string): void;
  getOtherLinks(): Link[];
}

export class ProfileApplicationService implements IProfileApplicationService {
  constructor(
    private getProfileDataUseCase: IGetProfileDataUseCase,
    private toggleStarUseCase: IToggleStarUseCase,
    private linkOperationsUseCase: ILinkOperationsUseCase,
    private otherLinksData: Link[]
  ) {}

  async getProfileData(profileId: string): Promise<ProfileDTO> {
    const profileData = await this.getProfileDataUseCase.execute(profileId);
    return ProfileDTO.fromDomain(profileData, this.otherLinksData);
  }

  async toggleStar(profileId: string): Promise<boolean> {
    return await this.toggleStarUseCase.execute(profileId);
  }

  async copyLinkToClipboard(link: string): Promise<void> {
    return await this.linkOperationsUseCase.copyLinkToClipboard(link);
  }

  openExternalLink(url: string): void {
    this.linkOperationsUseCase.openExternalLink(url);
  }

  getOtherLinks(): Link[] {
    return this.otherLinksData;
  }
}
