export interface Link {
  id: string;
  title: string;
  url: string;
  description?: string;
}

export interface LinkData {
  links: Link[];
}
