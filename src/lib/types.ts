export interface Service {
  label: string;
  image: string;
}

export interface SiteMetadata {
  title: string;
  description: string;
  canonical: string;
  keywords: string[];
  umamiId: string;
  openGraph: {
    title: string;
    description: string;
    siteName: string;
    images: {
      url: string;
      type: string;
      alt: string;
      width: number;
      height: number;
    };
  };
}
