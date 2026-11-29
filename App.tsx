import React, { useEffect, useRef, useState } from 'react';
import { Platform, SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import * as Speech from 'expo-speech';
import { BottomNav } from './src/components/BottomNav';
import { INITIAL_ORDERS, WEEKLY_EXPENSE, WEEKLY_INCOME } from './src/data/mockData';
import { HelpScreen } from './src/screens/HelpScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { MoneyScreen } from './src/screens/MoneyScreen';
import { OrdersScreen } from './src/screens/OrdersScreen';
import { COLORS } from './src/theme';
import { Order, OrderStatus, Screen } from './src/types';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [listening, setListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceStep, setVoiceStep] = useState(0);
  const [caption, setCaption] = useState('Tap the microphone and speak naturally');

  const voiceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const income = WEEKLY_INCOME;
  const expense = WEEKLY_EXPENSE;
  const profit = income - expense;
  const pendingCount = orders.filter((o) => o.status === 'pending').length;

  useEffect(() => {
    return () => {
      if (voiceTimerRef.current) {
        clearTimeout(voiceTimerRef.current);
      }
      Speech.stop();
    };
  }, []);

  const stopSpeech = () => {
    Speech.stop();
    setIsSpeaking(false);
  };

  const speak = (text: string) => {
    setCaption(text);
    Speech.stop();
    setIsSpeaking(true);
    Speech.speak(text, {
      language: 'en-US',
      rate: 0.95,
      onDone: () => setIsSpeaking(false),
      onStopped: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  const handleToggleSpeak = (text: string) => {
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    speak(text);
  };

  const updateOrder = (id: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    if (status === 'accepted') {
      speak('Order confirmed. Please prepare the sacks before pickup.');
    } else if (status === 'rejected') {
      speak('Order skipped.');
    } else {
      setCaption('Order moved back to pending.');
    }
  };

  const handleVoiceDemo = () => {
    if (listening) return;
    stopSpeech();
    setListening(true);
    setCaption('Listening for your voice...');

    voiceTimerRef.current = setTimeout(() => {
      setListening(false);
      if (voiceStep === 0) {
        setScreen('orders');
        speak(
          'New order: 200 kg potatoes for 6,400 taka. Pickup at 6 AM. Tap Accept Order to confirm.'
        );
      } else if (voiceStep === 1) {
        updateOrder('1', 'accepted');
        speak('Order accepted. Driver will arrive at 6 AM with QR tags.');
      } else {
        setScreen('money');
        speak(
          `This week you earned ${income.toLocaleString()} taka, spent ${expense.toLocaleString()} taka. Net profit is ${profit.toLocaleString()} taka.`
        );
      }
      setVoiceStep((prev) => (prev + 1) % 3);
    }, 1300);
  };

  const handleQuickVoiceAction = (action: 'orders' | 'accept_first' | 'money') => {
    if (action === 'orders') {
      setScreen('orders');
      speak(`You have ${pendingCount} pending orders waiting.`);
    } else if (action === 'accept_first') {
      updateOrder('1', 'accepted');
      setScreen('orders');
    } else {
      setScreen('money');
      speak(`Your net profit this week is ${profit.toLocaleString()} taka.`);
    }
  };

  const handleNavigate = (target: Screen) => {
    setScreen(target);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        {screen === 'home' && (
          <HomeScreen
            orders={orders}
            profit={profit}
            income={income}
            listening={listening}
            isSpeaking={isSpeaking}
            caption={caption}
            onVoicePress={handleVoiceDemo}
            onQuickVoiceAction={handleQuickVoiceAction}
            onNavigate={handleNavigate}
            onSpeakGuide={() =>
              handleToggleSpeak(
                'Welcome to KrishiDirect. Tap the microphone to speak, or tap Orders, Money, or Help below.'
              )
            }
          />
        )}

        {screen === 'orders' && (
          <OrdersScreen
            orders={orders}
            isSpeaking={isSpeaking}
            onBack={() => setScreen('home')}
            onSpeak={handleToggleSpeak}
            onUpdateOrder={updateOrder}
          />
        )}

        {screen === 'money' && (
          <MoneyScreen
            income={income}
            expense={expense}
            profit={profit}
            isSpeaking={isSpeaking}
            onBack={() => setScreen('home')}
            onSpeak={handleToggleSpeak}
          />
        )}

        {screen === 'help' && (
          <HelpScreen
            isSpeaking={isSpeaking}
            onBack={() => setScreen('home')}
            onSpeak={handleToggleSpeak}
          />
        )}
      </View>

      <BottomNav
        activeScreen={screen}
        pendingCount={pendingCount}
        onNavigate={handleNavigate}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) : 0,
  },
  content: {
    flex: 1,
  },
});
