import React, { useEffect, useRef, useState } from 'react';
import { Platform, SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import * as Speech from 'expo-speech';
import {
  COLORS,
  FloatingAiButton,
  formatNumber,
  INITIAL_ORDERS,
  Language,
  Order,
  OrderStatus,
  Screen,
  TRANSLATIONS,
  WEEKLY_EXPENSE,
  WEEKLY_INCOME,
} from '@krishi/shared';
import { BottomNav } from './src/components/BottomNav';
import { HelpScreen } from './src/screens/HelpScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { MoneyScreen } from './src/screens/MoneyScreen';
import { OrdersScreen } from './src/screens/OrdersScreen';

export default function App() {
  const [lang, setLang] = useState<Language>('bn');
  const [screen, setScreen] = useState<Screen>('home');
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [listening, setListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceStep, setVoiceStep] = useState(0);
  const [caption, setCaption] = useState<string>(TRANSLATIONS.bn.home.defaultCaption);

  const voiceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const t = TRANSLATIONS[lang];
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

  const speak = (text: string, speechLang: Language = lang) => {
    setCaption(text);
    Speech.stop();
    setIsSpeaking(true);
    Speech.speak(text, {
      language: speechLang === 'bn' ? 'bn-BD' : 'en-US',
      rate: 0.92,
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

  const handleChangeLang = (nextLang: Language) => {
    if (nextLang === lang) return;
    stopSpeech();
    setLang(nextLang);
    setCaption(TRANSLATIONS[nextLang].home.defaultCaption);
  };

  const updateOrder = (id: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    if (status === 'accepted') {
      speak(t.voice.orderConfirmed);
    } else if (status === 'rejected') {
      speak(t.voice.orderSkipped);
    } else {
      setCaption(t.voice.orderMovedPending);
    }
  };

  const handleVoiceDemo = () => {
    if (listening) return;
    stopSpeech();
    setListening(true);
    setCaption(t.home.listeningCaption);

    voiceTimerRef.current = setTimeout(() => {
      setListening(false);
      if (voiceStep === 0) {
        setScreen('orders');
        speak(t.voice.step0);
      } else if (voiceStep === 1) {
        updateOrder('1', 'accepted');
        speak(t.voice.step1);
      } else {
        setScreen('money');
        speak(
          t.voice.step2(
            formatNumber(income),
            formatNumber(expense),
            formatNumber(profit)
          )
        );
      }
      setVoiceStep((prev) => (prev + 1) % 3);
    }, 1300);
  };

  const handleQuickVoiceAction = (action: 'orders' | 'money') => {
    if (action === 'orders') {
      setScreen('orders');
      speak(t.voice.pendingWaiting(pendingCount));
    } else {
      setScreen('money');
      speak(t.voice.profitNow(formatNumber(profit)));
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        {screen === 'home' && (
          <HomeScreen
            lang={lang}
            orders={orders}
            profit={profit}
            listening={listening}
            isSpeaking={isSpeaking}
            caption={caption}
            onChangeLang={handleChangeLang}
            onVoicePress={handleVoiceDemo}
            onSpeakText={(text) => handleToggleSpeak(text)}
            onNavigate={setScreen}
            onSpeakGuide={() => handleToggleSpeak(t.home.guideSpeech)}
          />
        )}

        {screen === 'orders' && (
          <OrdersScreen
            lang={lang}
            orders={orders}
            isSpeaking={isSpeaking}
            onChangeLang={handleChangeLang}
            onBack={() => setScreen('home')}
            onSpeak={handleToggleSpeak}
            onUpdateOrder={updateOrder}
          />
        )}

        {screen === 'money' && (
          <MoneyScreen
            lang={lang}
            income={income}
            expense={expense}
            profit={profit}
            isSpeaking={isSpeaking}
            onChangeLang={handleChangeLang}
            onBack={() => setScreen('home')}
            onSpeak={handleToggleSpeak}
          />
        )}

        {screen === 'help' && (
          <HelpScreen
            lang={lang}
            isSpeaking={isSpeaking}
            onChangeLang={handleChangeLang}
            onBack={() => setScreen('home')}
            onSpeak={handleToggleSpeak}
          />
        )}

        <FloatingAiButton
          lang={lang}
          role="farmer"
          listening={listening}
          isSpeaking={isSpeaking}
          caption={caption}
          onAction1={() => handleQuickVoiceAction('orders')}
          onAction2={() => handleQuickVoiceAction('money')}
          onAction3={handleVoiceDemo}
          onOpenGreet={(greeting) => speak(greeting)}
        />
      </View>

      <BottomNav
        activeScreen={screen}
        lang={lang}
        pendingCount={pendingCount}
        onNavigate={setScreen}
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
