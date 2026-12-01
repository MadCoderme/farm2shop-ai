import { ImageSourcePropType } from 'react-native';

export type UserRole = 'farmer' | 'buyer';

export type Screen = 'home' | 'orders' | 'money' | 'help';

export type BuyerTab = 'home' | 'orders' | 'insights' | 'store';

export type BuyerOrderFlow =
  | 'list'
  | 'request'
  | 'match'
  | 'track'
  | 'receive'
  | 'supplier';

export type Language = 'en' | 'bn';

export type OrderStatus = 'pending' | 'accepted' | 'rejected';

export type ProductId = 'potato' | 'tomato' | 'onion' | 'eggplant';

export type ProductItem = {
  id: ProductId;
  number: number;
  name: string;
  nameBn: string;
  pricePerKg: number;
  image: ImageSourcePropType;
};

export type Order = {
  id: string;
  productId: ProductId;
  crop: string;
  cropBn: string;
  kg: number;
  payout: number;
  time: string;
  timeBn: string;
  shop: string;
  shopBn: string;
  status: OrderStatus;
};

export type BuyerDeliveryStatus = 'active' | 'completed' | 'cancelled';

export type BuyerOrderStage = 'on_the_way' | 'preparing' | 'scheduled' | 'delivered' | 'cancelled';

export type BuyerOrder = {
  id: string;
  code: string;
  title: string;
  titleBn: string;
  kg: number;
  total: number;
  slot: string;
  slotBn: string;
  status: BuyerDeliveryStatus;
  stage: BuyerOrderStage;
  farmerName: string;
  farmerNameBn: string;
  etaMins: number;
  productId: ProductId;
};

export type FarmerMatch = {
  id: string;
  name: string;
  nameBn: string;
  rating: number;
  deliveries: number;
  distanceKm: number;
  crop: string;
  cropBn: string;
  kg: number;
  pricePerKg: number;
  selected: boolean;
};
