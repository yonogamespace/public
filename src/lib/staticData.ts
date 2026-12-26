// No secureStorage import to avoid Vercel build errors when secureStorage is stripped

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
}

export interface GlobalSettings {
  site_title: string;
  seo_title?: string;
  seo_description?: string;
  meta_description: string;
  logo_url: string;
  favicon_url: string;
  helpline_whatsapp: string;
  helpline_telegram: string;
  support_email: string;
  disclaimer_text: string;
  disclaimer_heading?: string;
  ethics_discrimination_text: string;
  ethics_heading?: string;
  portal_heading?: string;
  important_notice_heading?: string;
  ticker_text: string;
  animations_enabled: boolean;
  seo_keywords?: string;
  about_content?: string;
  contact_content?: string;
  privacy_content?: string;
  terms_content?: string;
  responsibility_content?: string;
  report_removal_content?: string;
  important_notice?: string;
  categories: string[];
  category_metadata?: Record<string, { meta_title?: string; meta_description?: string; heading?: string; description?: string }>;
  banners: Banner[];
  last_updated?: string;
  secure_index_title?: string;
  secure_index_subtitle?: string;
  trending_searches?: string[];
  hero_title_text?: string;
  hero_title_color?: string;
  hero_title_style?: string;
  hero_title_animation?: string;
  hero_title_subtitle?: string;
  hero_title_visible?: boolean;
  ga_tracking_id?: string;
  quick_links?: Array<{ title: string; subtitle?: string; icon?: string; color?: string; url: string }>;
  social_links?: { facebook?: string; instagram?: string; twitter?: string; linkedin?: string; youtube?: string; };
  website_faqs?: Array<{ question: string; answer: string }>;
  developers?: Array<{ id?: string; name: string; role: string; bio?: string; image_url?: string; github?: string; twitter?: string; avatar_url?: string; social?: any }>;
  // Static Pages Custom SEO
  disclaimer_meta_title?: string;
  disclaimer_meta_description?: string;
  ethics_meta_title?: string;
  ethics_meta_description?: string;
  about_meta_title?: string;
  about_meta_description?: string;
  contact_meta_title?: string;
  contact_meta_description?: string;
  privacy_meta_title?: string;
  privacy_meta_description?: string;
  terms_meta_title?: string;
  terms_meta_description?: string;
  responsibility_meta_title?: string;
  responsibility_meta_description?: string;
  report_removal_meta_title?: string;
  report_removal_meta_description?: string;
  notice_meta_title?: string;
  notice_meta_description?: string;
  developers_meta_title?: string;
  developers_meta_description?: string;
  news_meta_title?: string;
  news_meta_description?: string;
  videos_meta_title?: string;
  videos_meta_description?: string;
  categories_meta_title?: string;
  categories_meta_description?: string;
  new_apps_meta_title?: string;
  new_apps_meta_description?: string;
}

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  logo_url: string;
  image_url?: string;
  description: string;
  ceo_name: string;
  ceo_description: string;
  seo_title: string;
  seo_description: string;
  seo_keywords?: string;
  category?: string;
  og_image_url?: string;
  canonical_url?: string;
  target_region?: string;
  content: string;
  published_at?: string;
  link: string;
  read_time?: string;
  author?: string;
  description_html?: string;
  date?: string;
  tags?: string[];
  related_app_id?: string;
  created_at?: string;
  updated_at?: string;
  is_breaking?: boolean;
  is_new?: boolean;
  is_pinned?: boolean;
  sync_to_public?: boolean;
  is_published?: boolean;
  is_draft?: boolean;
}

export interface AppConfig {
  id: string;
  name: string;
  slug: string;
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string;
  og_image_url?: string;
  canonical_url?: string;
  target_region?: string;
  category: string;
  is_coming_soon?: boolean;
  publish_date?: string;
  version: string;
  file_size: string;
  developer: string;
  icon_url: string;
  screenshots: string[];
  description_html: string;
  red_box_msg: string;
  yellow_box_msg: string;
  idea_box_msg: string;
  safety_status: 'Verified' | 'Caution' | 'Unsafe';
  serial_number?: number;
  is_featured?: boolean;
  is_new?: boolean;
  is_hot?: boolean;
  release_notes?: string;
  rating?: number;
  created_at?: string;
  custom_admin_box_html?: string;
  custom_admin_box_heading?: string;
  features_html?: string;
  faqs?: {question: string; answer: string}[];
  link_configured?: boolean;
  
  video_url?: string;
  is_top_chart?: boolean;
  top_chart_category?: string;
  has_secure_link?: boolean;
  sync_to_public?: boolean;
}

export interface Review {
  id: string;
  app_id: string;
  username: string;
  rating: number;
  comment: string;
  is_approved: boolean;
}

export interface VideoItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  youtube_url: string;
  thumbnail_url?: string;
  image_url?: string;
  seo_title: string;
  meta_title?: string;
  seo_description: string;
  meta_description?: string;
  seo_keywords?: string;
  canonical_url?: string;
  og_image_url?: string;
  created_at: string;
  sync_to_public?: boolean;
  is_published?: boolean;
  is_draft?: boolean;
}

export const mockApps: any[] = [
  {
    "custom_admin_box_html": "",
    "seo_description": "",
    "custom_admin_box_heading": "",
    "is_coming_soon": false,
    "name": "Alamin laskar",
    "features_html": "",
    "meta_description": "",
    "video_url": "",
    "safety_status": "Verified",
    "reviews": 0,
    "review_count": 0,
    "is_new": true,
    "sync_to_public": true,
    "seo_keywords": "",
    "og_image_url": "",
    "icon_url": "https://res.cloudinary.com/k704m5ia/image/upload/v1798218996/uploads/xto4yimtmv2rpp2ujtpl.webp",
    "category": "General",
    "slug": "alamin-laskar",
    "rating": 5,
    "idea_box_msg": "",
    "red_box_msg": "",
    "version": "1.0",
    "faqs_json": "[]",
    "created_at": "2026-12-25T13:05:57.858Z",
    "seo_title": "",
    "screenshots_json": "[]",
    "faqs": [],
    "yellow_box_msg": "",
    "publish_date": "",
    "developer": "Admin",
    "release_notes": "",
    "updated_at": "2026-12-25T17:16:39.799Z",
    "target_region": "",
    "is_hot": false,
    "serial_number": 1,
    "screenshots": [],
    "file_size": "Unknown",
    "id": "lcaw2u343",
    "canonical_url": "/app/alamin-laskar",
    "description_html": "",
    "meta_title": "",
    "has_secure_link": false
  }
];

export const saveMockApps = (apps: any[]) => {
  try {
    localStorage.setItem('store_apps', JSON.stringify(apps));
  } catch (e) {
    console.warn('saveMockApps storage failed:', e);
  }
  mockApps.splice(0, mockApps.length, ...apps);
};

export const mockSettings: any = {
  "site_title": "YonoGameSpace",
  "meta_description": "",
  "logo_url": "https://res.cloudinary.com/k704m5ia/image/upload/v1798267665/uploads/amwxrglblbx6hygpamp4.png",
  "favicon_url": "https://res.cloudinary.com/k704m5ia/image/upload/v1798267665/uploads/amwxrglblbx6hygpamp4.png",
  "helpline_whatsapp": "",
  "helpline_telegram": "",
  "support_email": "",
  "disclaimer_text": "",
  "ethics_discrimination_text": "",
  "ticker_text": "",
  "animations_enabled": true,
  "categories": [],
  "category_metadata": {},
  "banners": [],
  "quick_links": [],
  "website_faqs": [],
  "developers": [],
  "cloudinary_upload_preset": "uploads",
  "hero_title_style": "modern",
  "disclaimer_meta_title": "",
  "categories_meta_title": "",
  "developers_meta_description": "",
  "contact_meta_description": "",
  "contact_meta_title": "",
  "terms_meta_title": "",
  "videos_meta_title": "",
  "about_content": "",
  "terms_meta_description": "",
  "faq_meta_description": "",
  "hero_title_visible": true,
  "videos_meta_description": "",
  "ethics_heading": "",
  "cloudinary_env_cloud_name": "k704m5ia",
  "report_removal_content": "",
  "ethics_meta_description": "",
  "disclaimer_meta_description": "",
  "about_meta_description": "",
  "privacy_meta_description": "",
  "faq_meta_title": "",
  "contact_response_time_text": "",
  "notice_meta_title": "",
  "terms_content": "",
  "news_meta_description": "",
  "contact_directory_disclaimer_text": "",
  "developers_meta_title": "",
  "important_notice": "",
  "gemini_model": "gemini-2.5-flash",
  "report_removal_meta_description": "",
  "responsibility_content": "",
  "responsibility_meta_title": "",
  "responsibility_meta_description": "",
  "new_apps_meta_description": "",
  "news_meta_title": "",
  "disclaimer_heading": "",
  "contact_telegram_warning": "",
  "categories_meta_description": "",
  "hero_title_color": "classic-dark",
  "cloudinary_cloud_name": "k704m5ia",
  "about_meta_title": "",
  "ethics_meta_title": "",
  "report_removal_meta_title": "",
  "hero_title_animation": "fade-in",
  "new_apps_meta_title": "",
  "important_notice_heading": "",
  "last_updated": "2026-12-26T06:47:54.789Z",
  "social_links": {
    "youtube": "",
    "instagram": "",
    "linkedin": "",
    "twitter": "",
    "facebook": ""
  },
  "privacy_meta_title": "",
  "cloudinary_env_configured": true,
  "notice_meta_description": "",
  "privacy_content": "",
  "seo_keywords": "",
  "secure_index_title": "",
  "secure_index_subtitle": "",
  "hero_title_subtitle": "",
  "canonical_domain": "",
  "trending_searches": "",
  "hero_title_text": "",
  "seo_title": "",
  "ga_tracking_id": "",
  "portal_heading": ""
};

export const saveMockSettings = (settings: any) => {
  try {
    localStorage.setItem('store_settings', JSON.stringify(settings));
  } catch (e) {
    console.warn('saveMockSettings storage failed:', e);
  }
  Object.assign(mockSettings, settings);
};

export const mockNews: any[] = [];

export const saveMockNews = (newsList: any[]) => {
  try {
    localStorage.setItem('store_news', JSON.stringify(newsList));
  } catch (e) {
    console.warn('saveMockNews storage failed:', e);
  }
  mockNews.splice(0, mockNews.length, ...newsList);
};

export const mockVideos: any[] = [];

export const saveMockVideos = (videos: VideoItem[]) => {
  try {
    localStorage.setItem('store_videos', JSON.stringify(videos));
  } catch (e) {
    console.warn('saveMockVideos storage failed:', e);
  }
  mockVideos.splice(0, mockVideos.length, ...videos);
};
