export type Screen = 'home' | 'orders' | 'money' | 'help';

export type OrderStatus = 'pending' | 'accepted' | 'rejected';

export type Order = {
  id: string;
  crop: string;
  kg: number;
  payout: number;
  time: string;
  shop: string;
  status: OrderStatus;
};
