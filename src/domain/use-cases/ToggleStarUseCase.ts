export interface IToggleStarUseCase {
  execute(profileId: string): Promise<boolean>;
}

export class ToggleStarUseCase implements IToggleStarUseCase {
  constructor(private profileService: import('../services/ProfileService').IProfileService) {}

  async execute(profileId: string): Promise<boolean> {
    return await this.profileService.toggleStar(profileId);
  }
}
