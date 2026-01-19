
export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  content: string;
  rating: number;
}

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface SiteContent {
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  companyName: string;
  portfolios: PortfolioItem[];
  reviews: ReviewItem[];
  services: ServiceItem[];
  contactEmail: string;
  address: string;
}
