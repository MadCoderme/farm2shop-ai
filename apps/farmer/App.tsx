import React, { useEffect, useRef, useState } from 'react';
import { Platform, SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import * as Speech from 'expo-speech';
import {
  COLORS,
  createHarvestListing,
  fetchFarmerOrders,
  INITIAL_ORDERS,
  Language,
  Order,
  OrderStatus,
  Screen,
  TRANSLATIONS,
  updateFarmerOrderStatus,
} from '@krishi/shared';
import { BottomNav } from './src/components/BottomNav';
import {
  FARMER_COPY,
  FarmerView,
  formatFarmerNumber,
  ListedHarvest,
  OrdersSubTab,
} from './src/farmerContent';
import { AddHarvestScreen } from './src/screens/AddHarvestScreen';
import { HelpScreen } from './src/screens/HelpScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { MoneyScreen } from './src/screens/MoneyScreen';
import { OrdersScreen } from './src/screens/OrdersScreen';
import { VoiceRegistrationScreen } from './src/screens/VoiceRegistrationScreen';

export default function App() {
  const [lang, setLang] = useState<Language>('bn');
  const [view, setView] = useState<FarmerView>('register');
  const [ordersTab, setOrdersTab] = useState<OrdersSubTab>('new');

  const [customFarmerName, setCustomFarmerName] = useState<string | null>(null);
  const [listedHarvests, setListedHarvests] = useState<ListedHarvest[]>([]);

  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [featuredOrderStatus, setFeaturedOrderStatus] =
    useState<OrderStatus>('pending');
  const [orderPrepared, setOrderPrepared] = useState(false);
  const [handoverDone, setHandoverDone] = useState(false);

  const [listening, setListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [caption, setCaption] = useState<string>(FARMER_COPY.bn.help.replyText);

  const voiceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const t = TRANSLATIONS[lang];
  const fCopy = FARMER_COPY[lang];
  const farmerName = customFarmerName ?? fCopy.home.defaultFarmerName;
  const pendingCount =
    orders.filter((o) => o.status === 'pending').length +
    (featuredOrderStatus === 'pending' ? 1 : 0);

  useEffect(() => {
    let active = true;
    fetchFarmerOrders().then((rows) => {
      if (active) setOrders(rows);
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
    setCaption(FARMER_COPY[nextLang].help.replyText);
  };

  const handleNavigateTab = (tab: Screen) => {
    setView(tab);
  };

  const handleOpenOrders = (tab: OrdersSubTab) => {
    setOrdersTab(tab);
    setView('orders');
  };

  const handleConfirmHarvest = (harvest: ListedHarvest) => {
    setListedHarvests((prev) => [harvest, ...prev]);
    void createHarvestListing(harvest);
    const kgStr = formatFarmerNumber(harvest.kg, lang);
    const cropStr = lang === 'bn' ? harvest.cropBn : harvest.crop;
    speak(fCopy.addHarvest.confirmedSpeech(kgStr, cropStr));
    setView('home');
  };

  const handleAcceptFeatured = () => {
    setFeaturedOrderStatus('accepted');
    speak(fCopy.newOrder.acceptedSpeech);
    setOrdersTab('prepare');
  };

  const handleDeclineFeatured = () => {
    setFeaturedOrderStatus('rejected');
    speak(fCopy.newOrder.declinedSpeech);
  };

  const handleUndoFeatured = () => {
    setFeaturedOrderStatus('pending');
  };

  const handleMarkPrepared = () => {
    setOrderPrepared(true);
    speak(fCopy.prepare.readySpeech);
    setOrdersTab('handover');
  };

  const handleCompleteHandover = () => {
    setHandoverDone(true);
    speak(fCopy.handover.doneSpeech);
  };

  const updateOrder = (id: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    void updateFarmerOrderStatus(id, status);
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
    setView('help');

    voiceTimerRef.current = setTimeout(() => {
      setListening(false);
      speak(fCopy.help.replyText);
    }, 1100);
  };

  const activeNavScreen: Screen =
    view === 'add_harvest' || view === 'register' ? 'home' : view;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        {view === 'register' && (
          <VoiceRegistrationScreen
            lang={lang}
            initialName={farmerName}
            onChangeLang={handleChangeLang}
            onSpeak={handleToggleSpeak}
            onComplete={(name) => {
              setCustomFarmerName(name);
              setView('home');
            }}
            onSkip={() => setView('home')}
          />
        )}

        {view === 'home' && (
          <HomeScreen
            lang={lang}
            farmerName={farmerName}
            featuredOrderStatus={featuredOrderStatus}
            orderPrepared={orderPrepared}
            handoverDone={handoverDone}
            listedHarvests={listedHarvests}
            onChangeLang={handleChangeLang}
            onSpeakText={handleToggleSpeak}
            onOpenRegister={() => setView('register')}
            onOpenAddHarvest={() => setView('add_harvest')}
            onOpenOrders={handleOpenOrders}
            onNavigate={handleNavigateTab}
          />
        )}

        {view === 'add_harvest' && (
          <AddHarvestScreen
            lang={lang}
            isSpeaking={isSpeaking}
            onChangeLang={handleChangeLang}
            onBack={() => setView('home')}
            onSpeak={handleToggleSpeak}
            onConfirmHarvest={handleConfirmHarvest}
          />
        )}

        {view === 'orders' && (
          <OrdersScreen
            lang={lang}
            activeTab={ordersTab}
            orders={orders}
            featuredOrderStatus={featuredOrderStatus}
            orderPrepared={orderPrepared}
            handoverDone={handoverDone}
            isSpeaking={isSpeaking}
            onChangeTab={setOrdersTab}
            onChangeLang={handleChangeLang}
            onBack={() => setView('home')}
            onSpeak={handleToggleSpeak}
            onAcceptFeatured={handleAcceptFeatured}
            onDeclineFeatured={handleDeclineFeatured}
            onUndoFeatured={handleUndoFeatured}
            onMarkPrepared={handleMarkPrepared}
            onCompleteHandover={handleCompleteHandover}
            onUpdateOrder={updateOrder}
            onGoToMoney={() => setView('money')}
          />
        )}

        {view === 'money' && (
          <MoneyScreen
            lang={lang}
            isSpeaking={isSpeaking}
            onChangeLang={handleChangeLang}
            onBack={() => setView('home')}
            onSpeak={handleToggleSpeak}
            onDisputePress={() => {
              setView('help');
              speak(fCopy.help.replyText);
            }}
          />
        )}

        {view === 'help' && (
          <HelpScreen
            lang={lang}
            listening={listening}
            isSpeaking={isSpeaking}
            caption={caption}
            onChangeLang={handleChangeLang}
            onBack={() => setView('home')}
            onSpeak={handleToggleSpeak}
            onVoicePress={handleVoicePress}
          />
        )}
      </View>

      {view !== 'register' ? (
        <BottomNav
          activeScreen={activeNavScreen}
          lang={lang}
          pendingCount={pendingCount}
          listening={listening}
          onNavigate={handleNavigateTab}
          onVoicePress={handleVoicePress}
        />
      ) : null}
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
