import React, { useState } from 'react';
import {
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import * as Speech from 'expo-speech';
import {
  ArrowLeft,
  Bot,
  Check,
  Clock,
  Headphones,
  Mic,
  Package,
  PhoneCall,
  Sprout,
  Volume2,
  Wallet,
  X,
} from 'lucide-react-native';

type Screen = 'home' | 'orders' | 'money' | 'help';

type Order = {
  id: string;
  crop: string;
  kg: number;
  payout: number;
  time: string;
  shop: string;
  status: 'pending' | 'accepted' | 'rejected';
};

const INITIAL_ORDERS: Order[] = [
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

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [listening, setListening] = useState(false);
  const [voiceStep, setVoiceStep] = useState(0);
  const [caption, setCaption] = useState('Tap the mic and speak');

  const income = 24500;
  const expense = 6000;
  const profit = income - expense;

  const speak = (text: string) => {
    setCaption(text);
    Speech.stop();
    Speech.speak(text, { language: 'en-US', rate: 0.95 });
  };

  const handleVoiceDemo = () => {
    if (listening) return;
    setListening(true);
    setCaption('Listening...');

    setTimeout(() => {
      setListening(false);
      if (voiceStep === 0) {
        setScreen('orders');
        speak('New order: 200 kg potatoes for 6,400 taka. Pickup at 6 AM. Tap green to accept.');
      } else if (voiceStep === 1) {
        updateOrder('1', 'accepted');
        speak('Order accepted. Driver will arrive at 6 AM with QR tags.');
      } else {
        setScreen('money');
        speak('This week you earned 24,500 taka, spent 6,000 taka. Net profit is 18,500 taka.');
      }
      setVoiceStep((prev) => (prev + 1) % 3);
    }, 1500);
  };

  const updateOrder = (id: string, status: 'accepted' | 'rejected') => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    if (status === 'accepted') {
      speak('Order confirmed. Please prepare the sacks before pickup.');
    } else {
      speak('Order skipped.');
    }
  };

  const renderHeader = (title: string, spokenSummary: string) => (
    <View style={styles.header}>
      <TouchableOpacity style={styles.iconBtn} onPress={() => setScreen('home')}>
        <ArrowLeft color="#0f172a" size={30} />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>{title}</Text>
      <TouchableOpacity style={styles.speakerBtn} onPress={() => speak(spokenSummary)}>
        <Volume2 color="#ffffff" size={28} />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {screen === 'home' && (
        <View style={styles.homeWrap}>
          <View style={styles.topRow}>
            <View style={styles.brandBadge}>
              <Sprout color="#15803d" size={28} />
              <Text style={styles.brandText}>KrishiDirect</Text>
            </View>
            <TouchableOpacity
              style={styles.speakerBtn}
              onPress={() =>
                speak('Welcome. Tap the big green mic to speak, or tap Orders, Money, or Help.')
              }
            >
              <Volume2 color="#ffffff" size={26} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            style={[styles.micHero, listening && styles.micActive]}
            onPress={handleVoiceDemo}
          >
            <Mic color="#ffffff" size={72} />
            <Text style={styles.micLabel}>{listening ? 'Listening...' : 'TAP TO SPEAK'}</Text>
            <Text style={styles.captionText}>{caption}</Text>
          </TouchableOpacity>

          <View style={styles.grid}>
            <TouchableOpacity
              style={[styles.tile, { backgroundColor: '#2563eb' }]}
              onPress={() => {
                setScreen('orders');
                speak('You have 2 orders waiting.');
              }}
            >
              <Package color="#ffffff" size={44} />
              <Text style={styles.tileLabel}>Orders</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {orders.filter((o) => o.status === 'pending').length}
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tile, { backgroundColor: '#d97706' }]}
              onPress={() => {
                setScreen('money');
                speak(`Your net profit this week is ${profit} taka.`);
              }}
            >
              <Wallet color="#ffffff" size={44} />
              <Text style={styles.tileLabel}>৳{profit}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tileFull, { backgroundColor: '#7c3aed' }]}
              onPress={() => {
                setScreen('help');
                speak('Tap blue for AI helper, or green to call a human support agent.');
              }}
            >
              <Headphones color="#ffffff" size={40} />
              <Text style={styles.tileLabel}>AI & Human Help</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {screen === 'orders' && (
        <View style={styles.flex}>
          {renderHeader('Orders', 'Tap green check to accept an order, or red cross to skip.')}
          <ScrollView contentContainerStyle={styles.listPad}>
            {orders.map((order) => (
              <View key={order.id} style={styles.orderCard}>
                <View style={styles.orderTop}>
                  <View style={styles.cropCircle}>
                    <Sprout color="#15803d" size={34} />
                  </View>
                  <View style={styles.flex}>
                    <Text style={styles.cropTitle}>
                      {order.crop} • {order.kg} kg
                    </Text>
                    <View style={styles.metaRow}>
                      <Clock color="#64748b" size={18} />
                      <Text style={styles.metaText}>
                        {order.time} • {order.shop}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={styles.miniSpeaker}
                    onPress={() =>
                      speak(
                        `${order.kg} kg ${order.crop} for ${order.payout} taka. Pickup at ${order.time}.`
                      )
                    }
                  >
                    <Volume2 color="#0f172a" size={24} />
                  </TouchableOpacity>
                </View>

                <Text style={styles.payoutText}>৳{order.payout}</Text>

                {order.status === 'pending' ? (
                  <View style={styles.actionRow}>
                    <TouchableOpacity
                      style={[styles.actionBtn, { backgroundColor: '#ef4444' }]}
                      onPress={() => updateOrder(order.id, 'rejected')}
                    >
                      <X color="#ffffff" size={36} />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.actionBtn, { backgroundColor: '#16a34a' }]}
                      onPress={() => updateOrder(order.id, 'accepted')}
                    >
                      <Check color="#ffffff" size={36} />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View
                    style={[
                      styles.statusPill,
                      { backgroundColor: order.status === 'accepted' ? '#dcfce7' : '#fee2e2' },
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        { color: order.status === 'accepted' ? '#166534' : '#991b1b' },
                      ]}
                    >
                      {order.status === 'accepted' ? 'ACCEPTED • DRIVER NOTIFIED' : 'SKIPPED'}
                    </Text>
                  </View>
                )}
              </View>
            ))}
          </ScrollView>
        </View>
      )}

      {screen === 'money' && (
        <View style={styles.flex}>
          {renderHeader(
            'My Money',
            `Income is ${income} taka. Expenses are ${expense} taka. Net profit is ${profit} taka.`
          )}
          <View style={styles.listPad}>
            <View style={styles.moneyCard}>
              <Text style={styles.moneyLabel}>NET PROFIT (THIS WEEK)</Text>
              <Text style={styles.profitBig}>৳{profit.toLocaleString()}</Text>

              <View style={styles.barGroup}>
                <View style={styles.barHeader}>
                  <Text style={styles.barLabel}>Earned</Text>
                  <Text style={styles.barVal}>৳{income.toLocaleString()}</Text>
                </View>
                <View style={styles.barTrack}>
                  <View style={[styles.barFill, { width: '100%', backgroundColor: '#16a34a' }]} />
                </View>
              </View>

              <View style={styles.barGroup}>
                <View style={styles.barHeader}>
                  <Text style={styles.barLabel}>Spent (Seeds / Transport)</Text>
                  <Text style={styles.barVal}>৳{expense.toLocaleString()}</Text>
                </View>
                <View style={styles.barTrack}>
                  <View style={[styles.barFill, { width: '25%', backgroundColor: '#f59e0b' }]} />
                </View>
              </View>

              <View style={styles.barGroup}>
                <View style={styles.barHeader}>
                  <Text style={styles.barLabel}>Profit</Text>
                  <Text style={styles.barVal}>৳{profit.toLocaleString()}</Text>
                </View>
                <View style={styles.barTrack}>
                  <View style={[styles.barFill, { width: '75%', backgroundColor: '#2563eb' }]} />
                </View>
              </View>

              <TouchableOpacity
                style={styles.listenReportBtn}
                onPress={() =>
                  speak(
                    `Weekly report. Total income ${income} taka. Total spending ${expense} taka. Your profit is ${profit} taka.`
                  )
                }
              >
                <Volume2 color="#ffffff" size={28} />
                <Text style={styles.listenReportText}>Read Report Aloud</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {screen === 'help' && (
        <View style={styles.flex}>
          {renderHeader('Help', 'Choose AI voice helper or call a human support agent.')}
          <View style={styles.helpWrap}>
            <TouchableOpacity
              style={[styles.helpCard, { backgroundColor: '#2563eb' }]}
              onPress={() =>
                speak(
                  'Hello, I am your AI farming assistant. Tell me what crop you harvested or ask about your driver pickup time.'
                )
              }
            >
              <Bot color="#ffffff" size={64} />
              <Text style={styles.helpTitle}>AI Voice Helpline</Text>
              <Text style={styles.helpSub}>Tap to ask anything by voice</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.helpCard, { backgroundColor: '#16a34a' }]}
              onPress={() => Linking.openURL('tel:+8801700000000')}
            >
              <PhoneCall color="#ffffff" size={64} />
              <Text style={styles.helpTitle}>Call Human Support</Text>
              <Text style={styles.helpSub}>Direct phone call • 24/7</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: '#f8fafc', paddingTop: 52 },
  homeWrap: { flex: 1, paddingHorizontal: 20, paddingBottom: 24, justifyContent: 'space-between' },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brandBadge: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  brandText: { fontSize: 24, fontWeight: '800', color: '#0f172a' },
  speakerBtn: {
    backgroundColor: '#0f172a',
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micHero: {
    backgroundColor: '#15803d',
    borderRadius: 36,
    paddingVertical: 42,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    elevation: 6,
  },
  micActive: { backgroundColor: '#dc2626' },
  micLabel: { color: '#ffffff', fontSize: 26, fontWeight: '900', letterSpacing: 1 },
  captionText: { color: '#dcfce7', fontSize: 16, textAlign: 'center', minHeight: 42 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  tile: {
    width: '47.8%',
    height: 135,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    position: 'relative',
  },
  tileFull: {
    width: '100%',
    height: 100,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  tileLabel: { color: '#ffffff', fontSize: 22, fontWeight: '800' },
  badge: {
    position: 'absolute',
    top: 14,
    right: 14,
    backgroundColor: '#ef4444',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: '#ffffff', fontWeight: '900', fontSize: 16 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  iconBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontSize: 26, fontWeight: '800', color: '#0f172a' },
  listPad: { paddingHorizontal: 20, gap: 16, paddingBottom: 30 },
  orderCard: { backgroundColor: '#ffffff', borderRadius: 24, padding: 20, gap: 16, elevation: 3 },
  orderTop: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  cropCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#dcfce7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cropTitle: { fontSize: 22, fontWeight: '800', color: '#0f172a' },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  metaText: { fontSize: 15, color: '#64748b', fontWeight: '600' },
  miniSpeaker: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  payoutText: { fontSize: 34, fontWeight: '900', color: '#15803d' },
  actionRow: { flexDirection: 'row', gap: 14 },
  actionBtn: { flex: 1, height: 68, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  statusPill: { paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
  statusText: { fontSize: 15, fontWeight: '800' },
  moneyCard: { backgroundColor: '#ffffff', borderRadius: 24, padding: 24, gap: 20, elevation: 3 },
  moneyLabel: { fontSize: 14, fontWeight: '700', color: '#64748b', letterSpacing: 1 },
  profitBig: { fontSize: 44, fontWeight: '900', color: '#15803d' },
  barGroup: { gap: 8 },
  barHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  barLabel: { fontSize: 16, fontWeight: '700', color: '#334155' },
  barVal: { fontSize: 16, fontWeight: '800', color: '#0f172a' },
  barTrack: { height: 18, backgroundColor: '#e2e8f0', borderRadius: 9, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 9 },
  listenReportBtn: {
    backgroundColor: '#0f172a',
    height: 64,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: 8,
  },
  listenReportText: { color: '#ffffff', fontSize: 20, fontWeight: '800' },
  helpWrap: { flex: 1, paddingHorizontal: 20, gap: 18 },
  helpCard: {
    flex: 1,
    maxHeight: 230,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 20,
  },
  helpTitle: { color: '#ffffff', fontSize: 26, fontWeight: '900' },
  helpSub: { color: '#f1f5f9', fontSize: 16, fontWeight: '600' },
});