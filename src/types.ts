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
  userEmail: string;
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
  imageUrl: string;
  linkUrl: string;
  active: boolean;
  click_count: number;
  view_count: number;
  created_at: any;
}
