export interface ServiceCategory {
  id: string;
  title: string;
  tagline: string;
  iconName: string;
  image: string;
  badge?: string;
  popularFor: string[];
  description: string;
  estimatedLeadTime: string; // e.g. "2-4 hours setup", "1-2 days advance"
  features: string[];
}

export interface OccasionCategory {
  id: string;
  name: string;
  subtitle: string;
  iconName: string;
  popularServiceIds: string[];
}
