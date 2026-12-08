import { INITIAL_BUYER_ORDERS } from '../data/buyerMockData';
import { INITIAL_ORDERS } from '../data/mockData';
import { INITIAL_RIDER_TRIPS } from '../data/riderMockData';
import {
  BuyerOrder,
  Order,
  OrderStatus,
  RiderTrip,
  RiderTripStage,
} from '../types';
import { supabase } from './supabase';

type DbOrderRow = {
  id: string;
  product_id: Order['productId'];
  crop: string;
  crop_bn: string;
  kg: number;
  payout: number;
  time: string;
  time_bn: string;
  shop: string;
  shop_bn: string;
  status: OrderStatus;
};

type DbBuyerOrderRow = {
  id: string;
  code: string;
  title: string;
  title_bn: string;
  kg: number;
  total: number;
  slot: string;
  slot_bn: string;
  status: BuyerOrder['status'];
  stage: BuyerOrder['stage'];
  farmer_name: string;
  farmer_name_bn: string;
  eta_mins: number;
  product_id: BuyerOrder['productId'];
};

type DbRiderTripRow = {
  id: string;
  code: string;
  crop: string;
  crop_bn: string;
  kg: number;
  crates: number;
  fee: number;
  distance_km: number;
  eta_mins: number;
  farmer_name: string;
  farmer_name_bn: string;
  farmer_place: string;
  farmer_place_bn: string;
  buyer_name: string;
  buyer_name_bn: string;
  buyer_place: string;
  buyer_place_bn: string;
  pickup_time: string;
  pickup_time_bn: string;
  stage: RiderTripStage;
  product_id: RiderTrip['productId'];
};

function mapOrderRow(row: DbOrderRow): Order {
  return {
    id: row.id,
    productId: row.product_id,
    crop: row.crop,
    cropBn: row.crop_bn,
    kg: row.kg,
    payout: row.payout,
    time: row.time,
    timeBn: row.time_bn,
    shop: row.shop,
    shopBn: row.shop_bn,
    status: row.status,
  };
}

function mapBuyerOrderRow(row: DbBuyerOrderRow): BuyerOrder {
  return {
    id: row.id,
    code: row.code,
    title: row.title,
    titleBn: row.title_bn,
    kg: row.kg,
    total: row.total,
    slot: row.slot,
    slotBn: row.slot_bn,
    status: row.status,
    stage: row.stage,
    farmerName: row.farmer_name,
    farmerNameBn: row.farmer_name_bn,
    etaMins: row.eta_mins,
    productId: row.product_id,
  };
}

function mapRiderTripRow(row: DbRiderTripRow): RiderTrip {
  return {
    id: row.id,
    code: row.code,
    crop: row.crop,
    cropBn: row.crop_bn,
    kg: row.kg,
    crates: row.crates,
    fee: row.fee,
    distanceKm: Number(row.distance_km),
    etaMins: row.eta_mins,
    farmerName: row.farmer_name,
    farmerNameBn: row.farmer_name_bn,
    farmerPlace: row.farmer_place,
    farmerPlaceBn: row.farmer_place_bn,
    buyerName: row.buyer_name,
    buyerNameBn: row.buyer_name_bn,
    buyerPlace: row.buyer_place,
    buyerPlaceBn: row.buyer_place_bn,
    pickupTime: row.pickup_time,
    pickupTimeBn: row.pickup_time_bn,
    stage: row.stage,
    productId: row.product_id,
  };
}

export async function fetchFarmerOrders(): Promise<Order[]> {
  if (!supabase) return INITIAL_ORDERS;
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    if (error || !data || data.length === 0) return INITIAL_ORDERS;
    return (data as DbOrderRow[]).map(mapOrderRow);
  } catch {
    return INITIAL_ORDERS;
  }
}

export async function updateFarmerOrderStatus(
  id: string,
  status: OrderStatus
): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('orders').update({ status }).eq('id', id);
  } catch {
    // Keep optimistic UI state when offline or unconfigured
  }
}

export async function createHarvestListing(harvest: {
  id: string;
  crop: string;
  cropBn: string;
  kg: number;
  pricePerKg: number;
}): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('harvests').insert({
      id: harvest.id,
      crop: harvest.crop,
      crop_bn: harvest.cropBn,
      kg: harvest.kg,
      price_per_kg: harvest.pricePerKg,
    });
  } catch {
    // Best-effort persistence
  }
}

export async function fetchBuyerOrders(): Promise<BuyerOrder[]> {
  if (!supabase) return INITIAL_BUYER_ORDERS;
  try {
    const { data, error } = await supabase
      .from('buyer_orders')
      .select('*')
      .order('created_at', { ascending: false });
    if (error || !data || data.length === 0) return INITIAL_BUYER_ORDERS;
    return (data as DbBuyerOrderRow[]).map(mapBuyerOrderRow);
  } catch {
    return INITIAL_BUYER_ORDERS;
  }
}

export async function createBuyerOrder(order: BuyerOrder): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('buyer_orders').insert({
      id: order.id,
      code: order.code,
      title: order.title,
      title_bn: order.titleBn,
      kg: order.kg,
      total: order.total,
      slot: order.slot,
      slot_bn: order.slotBn,
      status: order.status,
      stage: order.stage,
      farmer_name: order.farmerName,
      farmer_name_bn: order.farmerNameBn,
      eta_mins: order.etaMins,
      product_id: order.productId,
    });
  } catch {
    // Keep optimistic UI state
  }
}

export async function markBuyerOrderDelivered(orderId: string): Promise<void> {
  if (!supabase) return;
  try {
    await supabase
      .from('buyer_orders')
      .update({ status: 'completed', stage: 'delivered', eta_mins: 0 })
      .eq('id', orderId);
  } catch {
    // Keep optimistic UI state
  }
}

export async function fetchRiderTrips(): Promise<RiderTrip[]> {
  if (!supabase) return INITIAL_RIDER_TRIPS;
  try {
    const { data, error } = await supabase
      .from('rider_trips')
      .select('*')
      .order('created_at', { ascending: false });
    if (error || !data || data.length === 0) return INITIAL_RIDER_TRIPS;
    return (data as DbRiderTripRow[]).map(mapRiderTripRow);
  } catch {
    return INITIAL_RIDER_TRIPS;
  }
}

export async function advanceRiderTripStage(
  tripId: string,
  stage: RiderTripStage
): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('rider_trips').update({ stage }).eq('id', tripId);
  } catch {
    // Keep optimistic UI state
  }
}
