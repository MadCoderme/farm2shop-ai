import { ImageSourcePropType } from 'react-native';
import { Order, ProductId, ProductItem } from '../types';

export const PRODUCT_IMAGES: Record<ProductId, ImageSourcePropType> = {
  potato: require('../../assets/products/potato.jpg'),
  tomato: require('../../assets/products/tomato.jpg'),
  onion: require('../../assets/products/onion.jpg'),
  eggplant: require('../../assets/products/eggplant.jpg'),
};

export const FARM_PRODUCTS: ProductItem[] = [
  {
    id: 'potato',
    number: 1,
    name: 'Potato',
    nameBn: 'আলু',
    pricePerKg: 32,
    image: PRODUCT_IMAGES.potato,
  },
  {
    id: 'tomato',
    number: 2,
    name: 'Tomato',
    nameBn: 'টমেটো',
    pricePerKg: 60,
    image: PRODUCT_IMAGES.tomato,
  },
  {
    id: 'onion',
    number: 3,
    name: 'Onion',
    nameBn: 'পেঁয়াজ',
    pricePerKg: 55,
    image: PRODUCT_IMAGES.onion,
  },
  {
    id: 'eggplant',
    number: 4,
    name: 'Brinjal',
    nameBn: 'বেগুন',
    pricePerKg: 45,
    image: PRODUCT_IMAGES.eggplant,
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: '1',
    productId: 'potato',
    crop: 'Potato',
    cropBn: 'আলু',
    kg: 200,
    payout: 6400,
    time: '6:00 AM',
    timeBn: 'সকাল 6:00',
    shop: 'Swapno Hub',
    shopBn: 'স্বপ্ন হাব',
    status: 'pending',
  },
  {
    id: '2',
    productId: 'tomato',
    crop: 'Tomato',
    cropBn: 'টমেটো',
    kg: 80,
    payout: 4800,
    time: '7:30 AM',
    timeBn: 'সকাল 7:30',
    shop: 'Meena Bazar',
    shopBn: 'মীনা বাজার',
    status: 'pending',
  },
];

export const WEEKLY_INCOME = 24500;
export const WEEKLY_EXPENSE = 6000;

export const SUPPORT_PHONE = '+8801700000000';
export const SUPPORT_PHONE_DISPLAY = '+880 1700-000000';
