import { Order } from '../types';

export const INITIAL_ORDERS: Order[] = [
  {
    id: '1',
    crop: 'Potato',
    kg: 200,
    payout: 6400,
    time: '6:00 AM',
    shop: 'Swapno Hub',
    status: 'pending',
  },
  {
    id: '2',
    crop: 'Tomato',
    kg: 80,
    payout: 4800,
    time: '7:30 AM',
    shop: 'Meena Bazar',
    status: 'pending',
  },
];

export const WEEKLY_INCOME = 24500;
export const WEEKLY_EXPENSE = 6000;

export const SUPPORT_PHONE = '+8801700000000';
export const SUPPORT_PHONE_DISPLAY = '+880 1700-000000';
