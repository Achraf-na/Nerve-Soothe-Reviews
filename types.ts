
export interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  logoUrl: string;
  affiliateUrl: string;
  rating?: number;
  badges?: string[];
  isSponsored?: boolean;
  // Fix: Add optional properties used in ProductDetailModal
  imageUrl?: string;
  longDescription?: string;
  tags?: string[];
}

export type Category = string;

// Fix: Add BlogPost interface for BlogCard component
export interface BlogPost {
  id: number;
  title: string;
  summary: string;
  imageUrl: string;
  date: string;
  author: string;
}
