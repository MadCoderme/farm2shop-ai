import React, { useEffect, useRef, useState } from 'react';
import { Platform, SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import * as Speech from 'expo-speech';
import {
  BUYER_COLORS,
  BUYER_STORE,
  BUYER_TRANSLATIONS,
  BuyerOrder,
  BuyerOrderFlow,
  BuyerTab,
  createBuyerOrder,
  fetchBuyerOrders,
  FloatingAiButton,
  INITIAL_BUYER_ORDERS,
  Language,
  markBuyerOrderDelivered,
} from '@krishi/shared';
import { BuyerBottomNav } from './src/components/BuyerBottomNav';
import { BuyerAuthScreen } from './src/screens/BuyerAuthScreen';
import { BuyerHomeScreen } from './src/screens/BuyerHomeScreen';
import { BuyerInsightsScreen } from './src/screens/BuyerInsightsScreen';
import { BuyerOrdersScreen } from './src/screens/BuyerOrdersScreen';
import { BuyerStoreScreen } from './src/screens/BuyerStoreScreen';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [lang, setLang] = useState<Language>('bn');
  const [buyerTab, setBuyerTab] = useState<BuyerTab>('home');
  const [buyerOrderFlow, setBuyerOrderFlow] = useState<BuyerOrderFlow>('list');
  const [buyerOrders, setBuyerOrders] = useState<BuyerOrder[]>(INITIAL_BUYER_ORDERS);
  const [selectedOrderId, setSelectedOrderId] = useState(INITIAL_BUYER_ORDERS[0].id);
  const [listening, setListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [caption, setCaption] = useState<string>(BUYER_TRANSLATIONS.bn.ai.greeting);

  const voiceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const b = BUYER_TRANSLATIONS[lang];
  const activeOrderCount = buyerOrders.filter((o) => o.status === 'active').length;

  useEffect(() => {
    let active = true;
    fetchBuyerOrders().then((rows) => {
      if (active && rows.length > 0) {
        setBuyerOrders(rows);
        setSelectedOrderId(rows[0].id);
      }
    });
    return () => {
      active = false;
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
    setCaption(BUYER_TRANSLATIONS[nextLang].ai.greeting);
  };

  const handleOrdersFlow = (flow: BuyerOrderFlow, orderId?: string) => {
    if (orderId) {
      setSelectedOrderId(orderId);
    }
    setBuyerTab('orders');
    setBuyerOrderFlow(flow);
  };

  const handleConfirmNewOrder = (
    tomatoKg: number,
    potatoKg: number,
    total: number
  ) => {
    const newOrder: BuyerOrder = {
      id: `b-${Date.now()}`,
      code: `#${2401 + buyerOrders.length}`,
      title: 'Tomato & Potato',
      titleBn: 'টমেটো ও আলু',
      kg: tomatoKg + potatoKg,
      total,
      slot: '2 December • 8-9 AM',
      slotBn: '2 ডিসেম্বর • সকাল 8-9টা',
      status: 'active',
      stage: 'preparing',
      farmerName: 'Rahim Uddin',
      farmerNameBn: 'রহিম উদ্দিন',
      etaMins: 35,
      productId: 'tomato',
    };
    setBuyerOrders((prev) => [newOrder, ...prev]);
    setSelectedOrderId(newOrder.id);
    setBuyerOrderFlow('list');
    void createBuyerOrder(newOrder);
  };

  const handleMarkDelivered = (orderId: string) => {
    setBuyerOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, status: 'completed', stage: 'delivered', etaMins: 0 }
          : o
      )
    );
    setBuyerOrderFlow('list');
    void markBuyerOrderDelivered(orderId);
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

    voiceTimerRef.current = setTimeout(() => {
      setListening(false);
      speak(b.voiceDemo);
    }, 900);
  };

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" />
        <BuyerAuthScreen
          lang={lang}
          onChangeLang={handleChangeLang}
          onAuthenticated={() => setIsAuthenticated(true)}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        {buyerTab === 'home' && (
          <BuyerHomeScreen
            lang={lang}
            orders={buyerOrders}
            isSpeaking={isSpeaking}
            onChangeLang={handleChangeLang}
            onMicPress={handleVoicePress}
            onSpeak={handleToggleSpeak}
            onGoToOrdersFlow={handleOrdersFlow}
            onSelectTab={setBuyerTab}
          />
        )}

        {buyerTab === 'orders' && (
          <BuyerOrdersScreen
            lang={lang}
            orders={buyerOrders}
            flow={buyerOrderFlow}
            selectedOrderId={selectedOrderId}
            isSpeaking={isSpeaking}
            onChangeLang={handleChangeLang}
            onMicPress={handleVoicePress}
            onChangeFlow={handleOrdersFlow}
            onSpeak={handleToggleSpeak}
            onConfirmNewOrder={handleConfirmNewOrder}
            onMarkDelivered={handleMarkDelivered}
          />
        )}

        {buyerTab === 'insights' && (
          <BuyerInsightsScreen
            lang={lang}
            isSpeaking={isSpeaking}
            onChangeLang={handleChangeLang}
            onMicPress={handleVoicePress}
            onSpeak={handleToggleSpeak}
          />
        )}

        {buyerTab === 'store' && (
          <BuyerStoreScreen
            lang={lang}
            isSpeaking={isSpeaking}
            onChangeLang={handleChangeLang}
            onMicPress={handleVoicePress}
            onSpeak={handleToggleSpeak}
          />
        )}

        <FloatingAiButton
          lang={lang}
          role="buyer"
          listening={listening}
          isSpeaking={isSpeaking}
          caption={caption}
          onAction1={() => handleOrdersFlow('request')}
          onAction2={() => handleOrdersFlow('track', buyerOrders[0]?.id)}
          onAction3={() => {
            setBuyerTab('insights');
            speak(
              b.insights.reportSpeech(
                BUYER_STORE.weeklySpend,
                BUYER_STORE.onTimeRate
              )
            );
          }}
          onOpenGreet={(greeting) => speak(greeting)}
        />
      </View>

      <BuyerBottomNav
        activeTab={buyerTab}
        lang={lang}
        activeOrderCount={activeOrderCount}
        onSelectTab={(tab) => {
          if (tab === 'orders') {
            setBuyerOrderFlow('list');
          }
          setBuyerTab(tab);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BUYER_COLORS.bg,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) : 0,
  },
  content: {
    flex: 1,
  },
});
