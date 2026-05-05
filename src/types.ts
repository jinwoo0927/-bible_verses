export interface Notice {
  id: string;
  title: string;
  content: string;
  created_at: string;
}

export interface Inquiry {
  id: string;
  type: string;
  content: string;
  user_email: string;
  status: string;
  created_at: string;
}

export interface Verse {
  id: string;
  text: string;
  ref: string;
  engText: string;
  engRef: string;
  img: string;
  order: number;
  created_at?: string;
}

export interface Ad {
  id: string;
  title: string;
  image_url: string;
  link_url: string;
  active: boolean;
  click_count: number;
  view_count: number;
  created_at: any;
}
