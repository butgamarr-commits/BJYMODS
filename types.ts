
export interface AppItem {
  id: string;
  name: string;
  url: string;
  logoUrl: string;
  createdAt: number;
  iconColor: string;
}

export type ViewState = 'USER' | 'ADMIN';
