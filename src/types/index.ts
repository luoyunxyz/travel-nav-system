export interface City {
  id: number;
  name: string;
  name_en?: string;
  province?: string;
  description: string;
  best_season: string;
  avg_cost: number;
  image_url: string;
  tags: string[];
  theme: string[];
  latitude: number;
  longitude: number;
  created_at: string;
}

export interface Attraction {
  id: number;
  name: string;
  description: string;
  address: string;
  latitude: number;
  longitude: number;
  type: string;
  rating: number;
  open_time: string;
  ticket_price: number;
  image_urls: string[];
  city_id: number;
  city_name?: string;
  created_at: string;
}

export interface Review {
  id: number;
  content: string;
  rating: number;
  user_id: number;
  user_name: string;
  user_avatar?: string;
  attraction_id: number;
  created_at: string;
}

export interface Food {
  id: number;
  name: string;
  description: string;
  address?: string;
  image_url: string;
  city_id: number;
}

export interface Accommodation {
  id: number;
  name: string;
  type: string;
  price: number;
  address?: string;
  rating: number;
  image_url: string;
  city_id: number;
}

export interface DaySchedule {
  day: number;
  items: RouteItem[];
}

export interface RouteItem {
  id: number;
  attraction_id: number;
  attraction_name: string;
  attraction_image: string;
  order: number;
  duration: number;
  start_time: string;
}

export interface TransportationInfo {
  bus: string[];
  subway: string[];
  driving: string;
}

export interface SearchFilters {
  keyword?: string;
  cityId?: number;
  type?: string;
  minRating?: number;
  maxRating?: number;
}

export interface AttractionType {
  id: string;
  name: string;
  icon: string;
}

export interface ThemeCategory {
  id: string;
  name: string;
  icon: string;
}

export const ATTRACTION_TYPES: AttractionType[] = [
  { id: 'natural', name: '自然风光', icon: 'Mountain' },
  { id: 'historic', name: '历史古迹', icon: 'Landmark' },
  { id: 'theme-park', name: '主题乐园', icon: 'Castle' },
  { id: 'food', name: '美食街区', icon: 'UtensilsCrossed' },
  { id: 'shopping', name: '购物商圈', icon: 'ShoppingBag' },
  { id: 'cultural', name: '文化艺术', icon: 'Palette' },
  { id: 'beach', name: '海滨度假', icon: 'Sun' },
  { id: 'forest', name: '森林公园', icon: 'TreePine' },
];

export const THEME_CATEGORIES: ThemeCategory[] = [
  { id: 'beach', name: '海滨度假', icon: 'Umbrella' },
  { id: 'history', name: '历史文化', icon: 'BookOpen' },
  { id: 'nature', name: '自然探险', icon: 'Compass' },
  { id: 'food', name: '美食之旅', icon: 'ChefHat' },
  { id: 'family', name: '亲子游', icon: 'Users' },
  { id: 'shopping', name: '购物天堂', icon: 'ShoppingCart' },
  { id: 'winter', name: '冰雪世界', icon: 'Snowflake' },
  { id: 'spring', name: '赏花踏青', icon: 'Flower2' },
];

export const SEASONS = ['春季', '夏季', '秋季', '冬季'];

export const BUDGET_RANGES = [
  { id: 'low', name: '经济型', min: 0, max: 1000 },
  { id: 'medium', name: '舒适型', min: 1000, max: 3000 },
  { id: 'high', name: '豪华型', min: 3000, max: 5000 },
  { id: 'luxury', name: '奢华型', min: 5000, max: Infinity },
];

export const TRAVEL_STYLES = [
  '休闲放松',
  '文化探索',
  '自然风光',
  '美食体验',
  '亲子游乐',
  '户外运动',
  '购物血拼',
  '历史古迹',
];


