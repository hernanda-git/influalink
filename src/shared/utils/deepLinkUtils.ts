export interface SocialMediaProfile {
  platform: string;
  username: string;
  webUrl?: string;
}

/**
 * Generates deep links for social media platforms that attempt to open the app first,
 * with fallback to web URLs if the app is not available
 */
export const getDeepLink = (platform: string, username: string): string => {
  const cleanUsername = username.replace('@', ''); // Remove @ if present

  switch (platform.toLowerCase()) {
    case 'instagram':
      return `instagram://user?username=${cleanUsername}`;

    case 'tiktok':
      return `tiktok://user/@${cleanUsername}`;

    case 'twitter':
    case 'x':
      return `twitter://user?screen_name=${cleanUsername}`;

    case 'youtube':
      // YouTube deep link format: youtube://user/{username}
      return `youtube://user/${cleanUsername}`;

    case 'threads':
      return `threads://user?username=${cleanUsername}`;

    default:
      // Fallback to web URL if platform not recognized
      return `https://${platform.toLowerCase()}.com/${cleanUsername}`;
  }
};

/**
 * Generates fallback web URLs for social media platforms
 */
export const getWebUrl = (platform: string, username: string): string => {
  const cleanUsername = username.replace('@', '');

  switch (platform.toLowerCase()) {
    case 'instagram':
      return `https://instagram.com/${cleanUsername}`;

    case 'tiktok':
      return `https://tiktok.com/@${cleanUsername}`;

    case 'twitter':
    case 'x':
      return `https://twitter.com/${cleanUsername}`;

    case 'youtube':
      return `https://youtube.com/${cleanUsername}`;

    case 'threads':
      return `https://threads.net/${cleanUsername}`;

    default:
      return `https://${platform.toLowerCase()}.com/${cleanUsername}`;
  }
};

/**
 * Opens a social media profile, attempting deep link first, then falling back to web
 */
export const openSocialMediaProfile = (platform: string, username: string) => {
  const deepLink = getDeepLink(platform, username);
  const webUrl = getWebUrl(platform, username);

  // Create a temporary anchor element to try the deep link
  const link = document.createElement('a');
  link.href = deepLink;
  link.target = '_blank';

  // For mobile devices, try deep link first
  if (/Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
    // Try deep link
    window.location.href = deepLink;

    // Fallback to web URL after a short delay if deep link doesn't work
    setTimeout(() => {
      window.open(webUrl, '_blank', 'noopener,noreferrer');
    }, 1000);
  } else {
    // On desktop, open web URL directly
    window.open(webUrl, '_blank', 'noopener,noreferrer');
  }
};
