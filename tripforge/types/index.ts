export interface User {
  id: string;
  email: string;
  full_name?: string;
  home_location?: Location;
  preferences?: UserPreferences;
  created_at: string;
}

export interface UserPreferences {
  travel_style?: 'budget' | 'midrange' | 'luxury' | 'backpacker' | 'family';
  interests?: string[];
  budget_range?: {
    min: number;
    max: number;
    currency: string;
  };
}

export interface Location {
  name: string;
  lat: number;
  lng: number;
  country?: string;
}

export interface Trip {
  id: string;
  user_id: string;
  destination: string;
  start_date: string;
  end_date: string;
  budget: number;
  interests: string[];
  trip_data: TripData;
  total_cost: number;
  mode: 'standard' | 'cheap';
  created_at: string;
  updated_at: string;
}

export interface TripData {
  blocks: TimelineBlock[];
  route?: Route;
  alternatives?: Alternative[];
}

export interface TimelineBlock {
  id: string;
  type: BlockType;
  title: string;
  description: string;
  start_time: string;
  end_time: string;
  cost: number;
  location: Location;
  booking_url?: string;
  provider?: string;
  metadata?: Record<string, any>;
}

export type BlockType =
  | 'flight'
  | 'drive'
  | 'train'
  | 'bus'
  | 'stay'
  | 'activity'
  | 'meal'
  | 'free';

export interface Route {
  waypoints: Location[];
  distance: number;
  duration: number;
  mode: 'driving' | 'walking' | 'transit' | 'flying';
}

export interface Alternative {
  block_id: string;
  options: TimelineBlock[];
}

export interface Deal {
  id: string;
  category: 'flight' | 'hotel' | 'car' | 'activity' | 'relocation';
  title: string;
  description: string;
  origin?: string;
  destination: string;
  price: number;
  original_price?: number;
  currency: string;
  url: string;
  image_url?: string;
  expires_at?: string;
  provider: string;
  metadata?: Record<string, any>;
  created_at: string;
}

export interface ApiKey {
  id: string;
  user_id: string;
  service: string;
  key: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface TripGenerationRequest {
  destination: string;
  start_date: string;
  end_date?: string;
  days?: number;
  budget: number;
  interests: string[];
  travel_style?: string;
  origin?: Location;
  mode: 'standard' | 'cheap';
}

export interface TripGenerationResponse {
  trips: Trip[];
  alternatives?: Alternative[];
  metadata?: {
    generation_time: number;
    api_calls: number;
  };
}
