export type Condition = 'new' | 'like-new' | 'good' | 'fair';
export type Category = 'sneakers' | 'hoodies' | 'tees' | 'jackets' | 'pants' | 'accessories';

export interface User {
  id: string;
  username: string;
  avatar: string;
  location: string;
  rating: number;
  reviewCount: number;
  joinedDate: string;
  bio: string;
  totalSales: number;
  followers: number;
  following: number;
  verified: boolean;
}

export interface Listing {
  id: string;
  title: string;
  brand: string;
  price: number;
  originalPrice?: number;
  condition: Condition;
  size: string;
  category: Category;
  description: string;
  images: string[];
  seller: User;
  likes: number;
  views: number;
  listedDate: string;
  sold: boolean;
  tags: string[];
  colorway?: string;
  sku?: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participant: User;
  listing: Pick<Listing, 'id' | 'title' | 'price' | 'images'>;
  messages: Message[];
  lastMessage: string;
  lastMessageTime: string;
  unread: number;
}
