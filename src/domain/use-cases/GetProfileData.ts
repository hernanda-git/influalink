import { ProfileData } from '../entities/Profile';
import { IProfileService } from '../services/ProfileService';

export interface IGetProfileDataUseCase {
  execute(profileId: string): Promise<ProfileData>;
}

export class GetProfileDataUseCase implements IGetProfileDataUseCase {
  constructor(private profileService: IProfileService) {}

  async execute(profileId: string): Promise<ProfileData> {
    return await this.profileService.getProfileData(profileId);
  }
}
