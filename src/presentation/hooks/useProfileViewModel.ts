import { useEffect, useState } from 'react';
import { ProfileViewModel, ProfileViewModelState } from '../view-models/ProfileViewModel';
import { ProfileApplicationService } from '../../application/services/ProfileApplicationService';
import { GetProfileDataUseCase } from '../../domain/use-cases/GetProfileData';
import { ToggleStarUseCase } from '../../domain/use-cases/ToggleStarUseCase';
import { LinkOperationsUseCase } from '../../domain/use-cases/LinkOperationsUseCase';
import { ProfileServiceAdapter } from '../../infrastructure/adapters/ProfileServiceAdapter';
import { MockProfileRepository } from '../../infrastructure/repositories/ProfileRepository';
import { OTHER_LINKS_DATA } from '../../shared/constants/links';

export function useProfileViewModel(profileId: string = 'jane-doe') {
  // Dependency injection setup
  const profileRepository = new MockProfileRepository();
  const profileServiceAdapter = new ProfileServiceAdapter(profileRepository);

  const getProfileDataUseCase = new GetProfileDataUseCase(profileServiceAdapter);
  const toggleStarUseCase = new ToggleStarUseCase(profileServiceAdapter);
  const linkOperationsUseCase = new LinkOperationsUseCase(profileServiceAdapter);

  const profileApplicationService = new ProfileApplicationService(
    getProfileDataUseCase,
    toggleStarUseCase,
    linkOperationsUseCase,
    OTHER_LINKS_DATA.links
  );

  const [viewModel] = useState(() => new ProfileViewModel(profileApplicationService, profileId));
  const [state, setState] = useState<ProfileViewModelState>(viewModel.getState());

  useEffect(() => {
    const unsubscribe = viewModel.subscribe(setState);

    // Load initial data
    viewModel.loadProfileData();

    return () => {
      unsubscribe();
      viewModel.destroy();
    };
  }, [viewModel]);

  return {
    // State
    ...state,

    // Actions
    copyToClipboard: viewModel.copyToClipboard.bind(viewModel),
    redirectToLink: viewModel.redirectToLink.bind(viewModel),
    toggleFAQ: viewModel.toggleFAQ.bind(viewModel),
    toggleStar: viewModel.toggleStar.bind(viewModel),

    // Computed properties
    profile: viewModel.profile,
    socialMediaAccounts: viewModel.socialMediaAccounts,
    featuredPosts: viewModel.featuredPosts,
    collaborations: viewModel.collaborations,
    faqs: viewModel.faqs,
    otherLinks: viewModel.otherLinks,

    // Utility methods
    formatFollowerCount: viewModel.formatFollowerCount.bind(viewModel),
    getSocialMediaIcon: viewModel.getSocialMediaIcon.bind(viewModel)
  };
}
