import React, { useEffect, useRef, useState } from 'react';
import { Platform, SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import * as Speech from 'expo-speech';
import {
  COLORS,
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
  const [caption, setCaption] = useState<string>(TRANSLATIONS.bn.voiceSupport.replyText);

  const voiceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const t = TRANSLATIONS[lang];
  const profit = WEEKLY_INCOME - WEEKLY_EXPENSE;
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
    setCaption(TRANSLATIONS[nextLang].voiceSupport.replyText);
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

  const handleVoicePress = () => {
    if (listening) {
      if (voiceTimerRef.current) {
        clearTimeout(voiceTimerRef.current);
      }
      setListening(false);
      stopSpeech();
      return;
    }

    stopSpeech();
    setListening(true);
    setScreen('help');

    voiceTimerRef.current = setTimeout(() => {
      setListening(false);
      speak(t.voiceSupport.replyText);
    }, 1100);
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
            caption={t.home.defaultCaption}
            onChangeLang={handleChangeLang}
            onVoicePress={handleVoicePress}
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
            isSpeaking={isSpeaking}
            onChangeLang={handleChangeLang}
            onBack={() => setScreen('home')}
            onSpeak={handleToggleSpeak}
            onDisputePress={() => {
              setScreen('help');
              speak(t.voiceSupport.replyText);
            }}
          />
        )}

        {screen === 'help' && (
          <HelpScreen
            lang={lang}
            listening={listening}
            isSpeaking={isSpeaking}
            caption={caption}
            onChangeLang={handleChangeLang}
            onBack={() => setScreen('home')}
            onSpeak={handleToggleSpeak}
            onVoicePress={handleVoicePress}
          />
        )}
      </View>

      <BottomNav
        activeScreen={screen}
        lang={lang}
        pendingCount={pendingCount}
        listening={listening}
        onNavigate={setScreen}
        onVoicePress={handleVoicePress}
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
