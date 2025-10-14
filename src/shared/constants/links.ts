import { LinkData } from '../../domain/entities/Link';

export const OTHER_LINKS_DATA: LinkData = {
  links: [
    {
      id: 'website',
      title: 'Personal Website',
      url: 'https://janedoe.com',
      description: 'janedoe.com'
    },
    {
      id: 'email',
      title: 'Email Contact',
      url: 'mailto:hello@janedoe.com',
      description: 'hello@janedoe.com'
    },
    {
      id: 'merch',
      title: 'Merch Store',
      url: 'https://shop.janedoe.com',
      description: 'shop.janedoe.com'
    },
    {
      id: 'patreon',
      title: 'Patreon',
      url: 'https://patreon.com/janedoe',
      description: 'Exclusive content & early access'
    }
  ]
};
