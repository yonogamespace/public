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
    "publish_date": "",
    "screenshots_json": "[]",
    "serial_number": 1,
    "seo_keywords": "",
    "rating": 5,
    "slug": "alamin-laskar",
    "meta_title": "",
    "canonical_url": "/app/alamin-laskar",
    "video_url": "",
    "custom_admin_box_heading": "",
    "custom_admin_box_html": "",
    "icon_url": "https://res.cloudinary.com/k704m5ia/image/upload/v1798218996/uploads/xto4yimtmv2rpp2ujtpl.webp",
    "release_notes": "",
    "version": "1.0",
    "updated_at": "2026-12-25T17:16:39.799Z",
    "safety_status": "Verified",
    "sync_to_public": true,
    "seo_title": "",
    "is_coming_soon": false,
    "reviews": 0,
    "name": "Alamin laskar",
    "review_count": 0,
    "seo_description": "",
    "is_hot": false,
    "yellow_box_msg": "",
    "is_new": true,
    "faqs": [],
    "file_size": "Unknown",
    "description_html": "",
    "developer": "Admin",
    "meta_description": "",
    "idea_box_msg": "",
    "screenshots": [],
    "red_box_msg": "",
    "category": "General",
    "target_region": "",
    "created_at": "2026-12-25T13:05:57.858Z",
    "og_image_url": "",
    "features_html": "",
    "faqs_json": "[]",
    "id": "lcaw2u343",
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
  "logo_url": "https://res.cloudinary.com/k704m5ia/image/upload/v1798281912/uploads/t5ej78fvzkbgmqaomnxt.png",
  "favicon_url": "https://res.cloudinary.com/k704m5ia/image/upload/v1798281912/uploads/t5ej78fvzkbgmqaomnxt.png",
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
  "report_removal_meta_description": "",
  "privacy_content": "",
  "hero_title_style": "modern",
  "faq_meta_description": "",
  "disclaimer_meta_title": "",
  "about_meta_description": "",
  "gemini_model": "gemini-2.5-flash",
  "disclaimer_meta_description": "",
  "hero_title_animation": "fade-in",
  "contact_directory_disclaimer_text": "",
  "report_removal_meta_title": "",
  "terms_meta_description": "",
  "terms_meta_title": "",
  "notice_meta_description": "",
  "contact_meta_title": "",
  "important_notice": "",
  "new_apps_meta_description": "",
  "notice_meta_title": "",
  "categories_meta_title": "",
  "news_meta_title": "",
  "faq_meta_title": "",
  "cloudinary_env_cloud_name": "k704m5ia",
  "ethics_heading": "",
  "videos_meta_description": "",
  "categories_meta_description": "",
  "about_meta_title": "",
  "terms_content": "",
  "social_links": {
    "youtube": "",
    "linkedin": "",
    "twitter": "",
    "instagram": "",
    "facebook": ""
  },
  "last_updated": "2026-12-26T10:45:35.137Z",
  "contact_response_time_text": "",
  "hero_title_visible": true,
  "news_meta_description": "",
  "report_removal_content": "",
  "responsibility_meta_description": "",
  "developers_meta_title": "",
  "disclaimer_heading": "",
  "cloudinary_cloud_name": "k704m5ia",
  "privacy_meta_description": "",
  "important_notice_heading": "",
  "ethics_meta_title": "",
  "ethics_meta_description": "",
  "hero_title_color": "classic-dark",
  "responsibility_meta_title": "",
  "about_content": "",
  "new_apps_meta_title": "",
  "cloudinary_upload_preset": "uploads",
  "contact_meta_description": "",
  "contact_telegram_warning": "",
  "videos_meta_title": "",
  "responsibility_content": "",
  "privacy_meta_title": "",
  "developers_meta_description": "",
  "cloudinary_env_configured": true,
  "secure_index_title": "",
  "hero_title_text": "",
  "secure_index_subtitle": "",
  "trending_searches": "",
  "hero_title_subtitle": "",
  "seo_title": "",
  "seo_keywords": "",
  "ga_tracking_id": "",
  "canonical_domain": "",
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
