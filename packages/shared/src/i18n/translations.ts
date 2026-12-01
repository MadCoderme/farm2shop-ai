import { Language, Order, ProductItem } from '../types';

export function formatNumber(value: number): string {
  return value.toLocaleString('en-US');
}

export function formatCurrency(value: number): string {
  return `৳${formatNumber(value)}`;
}

export function getOrderDisplay(order: Order, lang: Language) {
  return {
    crop: lang === 'bn' ? order.cropBn : order.crop,
    shop: lang === 'bn' ? order.shopBn : order.shop,
    time: lang === 'bn' ? order.timeBn : order.time,
  };
}

export function getProductName(product: ProductItem, lang: Language): string {
  return lang === 'bn' ? product.nameBn : product.name;
}

export const TRANSLATIONS = {
  en: {
    brandTitle: 'KrishiDirect',
    brandSub: 'Voice-First Farmer Portal',
    guide: 'Guide',
    listen: 'Listen',
    stop: 'Stop',
    goBackA11y: 'Go back to Home',
    stopAudioA11y: 'Stop audio',
    readScreenA11y: 'Read screen aloud',

    nav: {
      home: 'Home',
      orders: 'Orders',
      money: 'Money',
      help: 'Help',
    },

    voiceBar: {
      title: 'Tap to Speak',
      subtitle: 'I can help with any task',
      listeningTitle: 'Stop Listening',
      listeningSub: 'Tap again to turn off mic',
    },

    home: {
      aiTag: 'KRISHI VOICE ASSISTANT',
      listeningTag: 'LISTENING NOW',
      tapToSpeak: 'Tap to Speak',
      listening: 'Listening...',
      hintIdle: 'Ask about orders, pickup times, or weekly earnings',
      hintListening: 'Speak naturally in Bangla or English',
      defaultCaption: 'Tap the microphone and speak naturally',
      listeningCaption: 'Listening for your voice...',
      chipOrders: 'Check orders',
      chipAcceptPotato: 'Accept Potato',
      chipEarnings: 'My earnings',
      confirmedPickup: 'CONFIRMED PICKUP',
      actionNeeded: 'ACTION NEEDED',
      quickActions: 'Quick Actions',
      productsTitle: "Today's Farm Products",
      productsHint: 'Tap a crop to hear price',
      perKgShort: '/kg',
      productSpeech: (num: number, name: string, price: number) =>
        `Product ${num}: ${name}. Today's buyer rate is ${price} taka per kg.`,
      ordersTitle: 'Orders',
      newSuffix: 'New',
      updated: 'Updated',
      awaitingReply: (count: number) => `${count} awaiting reply`,
      viewPickups: 'View all pickups',
      weekBadge: '7d',
      earnedShort: (amount: string) => `${amount} earned`,
      supportTitle: 'AI & Human Support',
      supportSub: 'Ask voice helpline or call a live agent 24/7',
      guideSpeech:
        'Welcome to KrishiDirect. Tap the microphone to speak, tap any crop photo to hear its price, or open Orders, Money, or Help.',
    },

    orders: {
      title: 'Orders',
      subtitle: (pending: number, total: number) =>
        `${pending} pending • ${total} total`,
      tabAll: (count: number) => `All (${count})`,
      tabPending: (count: number) => `Pending (${count})`,
      tabHandled: (count: number) => `Handled (${count})`,
      emptyPendingTitle: 'No pending orders',
      emptyOtherTitle: 'No orders in this view',
      emptyPendingSub: 'You have responded to all buyer requests for today.',
      emptyOtherSub: 'Switch tabs above to inspect other orders.',
      kgUnit: 'kg',
      perKg: (rate: string) => `${rate} per kg`,
      pickupLabel: (time: string) => `Pickup: ${time}`,
      totalPayout: 'Total Payout',
      skip: 'Skip',
      acceptOrder: 'Accept Order',
      confirmedAt: (time: string) => `Confirmed • Driver at ${time}`,
      skipped: 'Skipped',
      undo: 'Undo',
      summaryPending: (pending: number) =>
        `You have ${pending} pending orders. Tap Accept to confirm pickup, or Skip to decline.`,
      summaryDone: 'All orders have been reviewed. Great job.',
      itemSpeech: (crop: string, kg: string, shop: string, payout: number, time: string) =>
        `${kg} kg ${crop} from ${shop} for ${payout} taka. Pickup at ${time}.`,
    },

    money: {
      title: 'My Money',
      subtitle: 'Weekly earnings summary',
      heroLabel: 'NET PROFIT • THIS WEEK',
      keptSuffix: (pct: string) => `${pct}% kept`,
      earnedLabel: (amt: string) => `Earned ${amt}`,
      spentLabel: (amt: string) => `Spent ${amt}`,
      breakdownTitle: 'Earnings Breakdown',
      totalEarned: 'Total Earned',
      spentSeedsTransport: 'Spent (Seeds & Transport)',
      netProfit: 'Net Profit',
      sourcesTitle: 'Where It Came From',
      cropDeliveries: 'Crop Deliveries',
      cropDeliveriesSub: 'Swapno Hub & Meena Bazar',
      seedsTransport: 'Seeds & Transport',
      seedsTransportSub: 'Weekly farm input costs',
      readAloud: 'Read Report Aloud',
      reportSpeech: (income: number, expense: number, profit: number, pct: number) =>
        `Weekly report. Total income is ${income} taka. Expenses are ${expense} taka. Net profit is ${profit} taka, which is ${pct} percent of your earnings.`,
    },

    help: {
      title: 'Help & Support',
      subtitle: 'AI voice guide & live team',
      screenSpeech:
        'Choose AI Voice Helpline for instant answers, or call Human Support 24 7.',
      aiTitle: 'AI Voice Helpline',
      aiSub: 'Instant spoken answers anytime',
      aiDefaultMsg:
        'Tap question 1, 2, or 3 below, or start AI Voice Helpline to hear guidance.',
      commonQuestions: 'COMMON QUESTIONS (1, 2, 3)',
      startAiHelp: 'Start AI Voice Help',
      aiWelcomeSpeech:
        'Hello, I am your AI farming assistant. Tell me what crop you harvested or tap question 1, 2, or 3 above.',
      humanTitle: 'Call Human Support',
      humanSub: 'Direct phone line • 24/7 available',
      helplineLabel: 'FARMER HELPLINE',
      freeCall: 'Free Call',
      callNow: 'Call Support Now',
      callFallback: (phone: string) =>
        `Please dial ${phone} from your phone to reach human support.`,
      topics: [
        {
          num: 1,
          label: '1. Pickup time?',
          answer:
            'Your confirmed driver arrives at the scheduled pickup time with QR tags for your sacks.',
        },
        {
          num: 2,
          label: '2. Packing sacks?',
          answer:
            'Sort crops by size, pack in clean dry sacks, and keep them ready near the road before pickup.',
        },
        {
          num: 3,
          label: '3. When do I get paid?',
          answer:
            'Payment is sent directly to your mobile wallet within 2 hours after QR scan at pickup.',
        },
      ],
    },

    voice: {
      orderConfirmed: 'Order confirmed. Please prepare the sacks before pickup.',
      orderSkipped: 'Order skipped.',
      orderMovedPending: 'Order moved back to pending.',
      step0:
        'New order: 200 kg potatoes for 6,400 taka. Pickup at 6 AM. Tap Accept Order to confirm.',
      step1: 'Order accepted. Driver will arrive at 6 AM with QR tags.',
      step2: (income: string, expense: string, profit: string) =>
        `This week you earned ${income} taka, spent ${expense} taka. Net profit is ${profit} taka.`,
      pendingWaiting: (count: number) =>
        `You have ${count} pending orders waiting.`,
      profitNow: (profit: string) =>
        `Your net profit this week is ${profit} taka.`,
    },

    aiAgent: {
      badge: 'AI',
      title: 'Krishi AI Agent',
      subtitle: 'Tap 1, 2, or 3 below',
      greeting: 'Hi! How can I help your farm today?',
      action1: '1. Check Orders',
      action2: '2. Weekly Profit',
      action3: '3. Speak with AI',
      openA11y: 'Open AI Agent assistant',
      closeA11y: 'Close AI Agent panel',
    },

    handover: {
      tabLabel: 'Handover',
      title: 'Hand Over Goods',
      subtitle: 'Order #1024 • Tracking live',
      driverTitle: 'Rashed has arrived',
      driverSub: 'Match produce and weight',
      crateInfo: 'Tomato • 5 Crates',
      totalWeight: 'Total 50 kg',
      lotCode: 'Lot: FS-1024-01',
      qrNote: 'Code holds farm details',
      sampleQr: 'Sample QR',
      check1: 'Weight and produce photo saved',
      check2: 'Driver tagged all 5 crates',
      confirmBtn: 'All Good, Handed Over',
      confirmedBtn: 'Handover Completed',
      warnNote: 'Do not tap before handing over goods',
      speech: 'Driver Rashed has arrived. Match 5 crates of 50 kg tomato and tap All Good.',
      doneSpeech: 'Goods handed over successfully. Payment is on the way.',
    },

    fairness: {
      title: 'My Money',
      subtitle: 'Your account in simple words',
      receivedLabel: 'Received for this order',
      receivedAmount: '৳1,920',
      creditedNote: 'Credited to bKash • Today, 2:00 PM',
      calcRow: '50 kg × ৳40',
      calcVal: '৳2,000',
      damagedRow: 'Damaged goods • 2 kg',
      damagedVal: '-৳80',
      ratingRow: 'Store rating',
      ratingVal: '4 / 5',
      deductTitle: 'Why was ৳80 deducted?',
      deductBody:
        '2 kg soft tomatoes were found at the store. Payment for that produce was deducted.',
      deductLink: 'Listen or view damage photo',
      disputeBtn: 'Deduction unfair? Report',
      speech:
        'You received 1,920 taka in bKash. Out of 2,000 taka, 80 taka was deducted for 2 kg soft tomatoes.',
    },

    voiceSupport: {
      listeningTitle: 'I am listening...',
      idleTitle: 'Voice & Human Support',
      subtitle: 'Your FasalSathi',
      speakPrompt: 'Speak, I am listening',
      youSaidLabel: 'You said',
      youSaidQuote: '"Why is my money less?"',
      replyLabel: 'FasalSathi',
      replyText:
        '৳80 was deducted for 2 kg tomatoes. Do you want to file a dispute about this deduction?',
      disputeCta: 'Yes, File Dispute',
      humanCta: 'Talk to a Human',
      disputeDone: 'Dispute logged. Support officer will call you within 15 minutes.',
    },
  },

  bn: {
    brandTitle: 'কৃষি ডিরেক্ট',
    brandSub: 'কৃষকদের ভয়েস সহায়ক',
    guide: 'নির্দেশনা',
    listen: 'শুনুন',
    stop: 'থামুন',
    goBackA11y: 'হোম স্ক্রিনে ফিরে যান',
    stopAudioA11y: 'অডিও বন্ধ করুন',
    readScreenA11y: 'স্ক্রিনের তথ্য শুনুন',

    nav: {
      home: 'বাড়ি',
      orders: 'অর্ডার',
      money: 'টাকা',
      help: 'সাহায্য',
    },

    voiceBar: {
      title: 'চাপ দিয়ে কথা বলুন',
      subtitle: 'যেকোনো কাজে আমি সাহায্য করব',
      listeningTitle: 'কথা শেষ করুন',
      listeningSub: 'আবার চাপ দিলে মাইক বন্ধ হবে',
    },

    home: {
      aiTag: 'কৃষি ভয়েস সহায়ক',
      listeningTag: 'এখন শুনছি',
      tapToSpeak: 'কথা বলতে চাপ দিন',
      listening: 'শুনছি...',
      hintIdle: 'অর্ডার, গাড়ির সময় বা সপ্তাহের আয় জানতে কথা বলুন',
      hintListening: 'সহজ বাংলায় আপনার কথা বলুন',
      defaultCaption: 'মাইক্রোফোনে চাপ দিয়ে সহজভাবে কথা বলুন',
      listeningCaption: 'আপনার কথা শোনা হচ্ছে...',
      chipOrders: 'অর্ডার দেখুন',
      chipAcceptPotato: 'আলুর অর্ডার নিন',
      chipEarnings: 'আমার আয়',
      confirmedPickup: 'নিশ্চিত পিকআপ',
      actionNeeded: 'সিদ্ধান্ত প্রয়োজন',
      quickActions: 'দ্রুত সেবা',
      productsTitle: 'আজকের ফসল (1, 2, 3, 4)',
      productsHint: 'দাম শুনতে ছবিতে চাপ দিন',
      perKgShort: '/কেজি',
      productSpeech: (num: number, name: string, price: number) =>
        `${num} নম্বর ফসল ${name}। আজকের বাজার দর প্রতি কেজি ${price} টাকা।`,
      ordersTitle: 'অর্ডার',
      newSuffix: 'নতুন',
      updated: 'হালনাগাদ',
      awaitingReply: (count: number) => `${count}টি উত্তরের অপেক্ষায়`,
      viewPickups: 'সব পিকআপ দেখুন',
      weekBadge: '7 দিন',
      earnedShort: (amount: string) => `মোট আয় ${amount}`,
      supportTitle: 'এআই ও সরাসরি সহায়তা',
      supportSub: 'ভয়েস হেল্পলাইনে জানুন অথবা 24/7 সরাসরি কল করুন',
      guideSpeech:
        'কৃষি ডিরেক্টে স্বাগতম। কথা বলতে বড় সবুজ মাইক্রোফোনে চাপ দিন, দাম জানতে ফসলের ছবিতে চাপ দিন, অথবা নিচের অর্ডার, হিসাব বা সহায়তা বেছে নিন।',
    },

    orders: {
      title: 'অর্ডারসমূহ',
      subtitle: (pending: number, total: number) =>
        `${pending}টি বাকি • মোট ${total}টি`,
      tabAll: (count: number) => `সব (${count})`,
      tabPending: (count: number) => `বাকি (${count})`,
      tabHandled: (count: number) => `সম্পন্ন (${count})`,
      emptyPendingTitle: 'কোনো বাকি অর্ডার নেই',
      emptyOtherTitle: 'এই তালিকায় কোনো অর্ডার নেই',
      emptyPendingSub: 'আজকের সব ক্রেতার অনুরোধের উত্তর দেওয়া হয়েছে।',
      emptyOtherSub: 'অন্য অর্ডার দেখতে উপরের ট্যাব পরিবর্তন করুন।',
      kgUnit: 'কেজি',
      perKg: (rate: string) => `প্রতি কেজি ${rate}`,
      pickupLabel: (time: string) => `পিকআপ: ${time}`,
      totalPayout: 'মোট পাবেন',
      skip: 'বাদ দিন',
      acceptOrder: 'অর্ডার নিন',
      confirmedAt: (time: string) => `নিশ্চিত • গাড়ি আসবে ${time}`,
      skipped: 'বাদ দেওয়া হয়েছে',
      undo: 'ফিরিয়ে আনুন',
      summaryPending: (pending: number) =>
        `আপনার ${pending}টি অর্ডার অপেক্ষায় আছে। নিতে সবুজ বোতামে, আর বাদ দিতে লাল বোতামে চাপ দিন।`,
      summaryDone: 'সব অর্ডার দেখা সম্পন্ন হয়েছে। ধন্যবাদ।',
      itemSpeech: (crop: string, kg: string, shop: string, payout: number, time: string) =>
        `${shop} থেকে ${kg} কেজি ${crop}, দাম ${payout} টাকা। গাড়ি আসবে ${time}।`,
    },

    money: {
      title: 'আমার হিসাব',
      subtitle: 'সাপ্তাহিক আয়-ব্যয়ের হিসাব',
      heroLabel: 'নিট লাভ • এই সপ্তাহ',
      keptSuffix: (pct: string) => `${pct}% লাভ`,
      earnedLabel: (amt: string) => `আয় ${amt}`,
      spentLabel: (amt: string) => `খরচ ${amt}`,
      breakdownTitle: 'আয় ও খরচের বিবরণ',
      totalEarned: 'মোট আয়',
      spentSeedsTransport: 'খরচ (বীজ ও পরিবহন)',
      netProfit: 'নিট লাভ',
      sourcesTitle: 'আয়-ব্যয়ের খাত',
      cropDeliveries: 'ফসল বিক্রি',
      cropDeliveriesSub: 'স্বপ্ন হাব ও মীনা বাজার',
      seedsTransport: 'বীজ ও পরিবহন',
      seedsTransportSub: 'সাপ্তাহিক চাষ ও যাতায়াত খরচ',
      readAloud: 'হিসাবটি মুখে শুনুন',
      reportSpeech: (income: number, expense: number, profit: number, pct: number) =>
        `এই সপ্তাহের হিসাব। মোট আয় ${income} টাকা। খরচ ${expense} টাকা। আপনার নিট লাভ ${profit} টাকা, যা মোট আয়ের ${pct} শতাংশ।`,
    },

    help: {
      title: 'সহায়তা ও যোগাযোগ',
      subtitle: 'ভয়েস সহায়তা ও সরাসরি কল',
      screenSpeech:
        'তাৎক্ষণিক উত্তরের জন্য এআই ভয়েস হেল্পলাইন বেছে নিন, অথবা 24 ঘণ্টা সরাসরি আমাদের কর্মীকে কল করুন।',
      aiTitle: 'এআই ভয়েস হেল্পলাইন',
      aiSub: 'যেকোনো সময় মুখে শুনে উত্তর পান',
      aiDefaultMsg:
        'নিচের 1, 2 বা 3 নম্বর প্রশ্নে চাপ দিন অথবা এআই ভয়েস সহায়তা চালু করে নির্দেশনা শুনুন।',
      commonQuestions: 'সাধারণ জিজ্ঞাসা (1, 2, 3)',
      startAiHelp: 'এআই ভয়েস সহায়তা চালু করুন',
      aiWelcomeSpeech:
        'হ্যালো, আমি আপনার কৃষি ভয়েস সহায়ক। জানতে চাইলে উপরের 1, 2 বা 3 নম্বর প্রশ্নে চাপ দিন।',
      humanTitle: 'সরাসরি কথা বলুন',
      humanSub: 'হেল্পলাইন • দিনরাত 24 ঘণ্টা খোলা',
      helplineLabel: 'কৃষক হেল্পলাইন',
      freeCall: 'ফ্রি কল',
      callNow: 'এখনই কল করুন',
      callFallback: (phone: string) =>
        `সরাসরি সহায়তা পেতে আপনার ফোন থেকে ${phone} নম্বরে কল করুন।`,
      topics: [
        {
          num: 1,
          label: '1. গাড়ি কখন আসবে?',
          answer:
            'অর্ডার নিশ্চিত করলে ড্রাইভার নির্ধারিত সময়ে বস্তার কিউআর ট্যাগ নিয়ে আপনার কাছে পৌঁছাবে।',
        },
        {
          num: 2,
          label: '2. বস্তা কীভাবে বাঁধব?',
          answer:
            'ফসল আকার অনুযায়ী বাছাই করে পরিষ্কার ও শুকনো বস্তায় ভরে পিকআপের আগে রাস্তার পাশে রাখুন।',
        },
        {
          num: 3,
          label: '3. টাকা কখন পাব?',
          answer:
            'পিকআপের সময় কিউআর স্ক্যান করার 2 ঘণ্টার মধ্যে টাকা সরাসরি আপনার মোবাইল ওয়ালেটে চলে যাবে।',
        },
      ],
    },

    voice: {
      orderConfirmed: 'অর্ডার নিশ্চিত হয়েছে। অনুগ্রহ করে পিকআপের আগে বস্তা প্রস্তুত রাখুন।',
      orderSkipped: 'অর্ডার বাদ দেওয়া হয়েছে।',
      orderMovedPending: 'অর্ডারটি আবার বাকি তালিকায় আনা হয়েছে।',
      step0:
        'নতুন অর্ডার: 200 কেজি আলু, দাম 6,400 টাকা। পিকআপ সকাল 6টায়। নিশ্চিত করতে অর্ডার নিন বোতামে চাপ দিন।',
      step1: 'অর্ডার নেওয়া হয়েছে। ড্রাইভার সকাল 6টায় কিউআর ট্যাগ নিয়ে আসবেন।',
      step2: (income: string, expense: string, profit: string) =>
        `এই সপ্তাহে আপনার মোট আয় ${income} টাকা, খরচ ${expense} টাকা। নিট লাভ ${profit} টাকা।`,
      pendingWaiting: (count: number) =>
        `আপনার ${count}টি অর্ডার সিদ্ধান্তের অপেক্ষায় আছে।`,
      profitNow: (profit: string) =>
        `এই সপ্তাহে আপনার নিট লাভ হয়েছে ${profit} টাকা।`,
    },

    aiAgent: {
      badge: 'AI',
      title: 'কৃষি এআই এজেন্ট',
      subtitle: 'নিচের 1, 2 বা 3 চাপুন',
      greeting: 'স্বাগতম! আজ আপনার খামারে কীভাবে সাহায্য করতে পারি?',
      action1: '1. অর্ডার দেখুন',
      action2: '2. সপ্তাহের লাভ',
      action3: '3. এআই-এর সাথে কথা বলুন',
      openA11y: 'এআই এজেন্ট খুলুন',
      closeA11y: 'এআই এজেন্ট বন্ধ করুন',
    },

    handover: {
      tabLabel: 'বুঝিয়ে দিন',
      title: 'পণ্য বুঝিয়ে দিন',
      subtitle: 'অর্ডার #1024 • ট্র্যাকিং চালু',
      driverTitle: 'রাশেদ এসে গেছেন',
      driverSub: 'পণ্য ও ওজন মিলিয়ে নিন',
      crateInfo: 'টমেটো • 5 ক্রেট',
      totalWeight: 'মোট 50 কেজি',
      lotCode: 'লট: FS-1024-01',
      qrNote: 'কোডে খামারের পরিচয় থাকবে',
      sampleQr: 'নমুনা কিউআর',
      check1: 'ওজন ও পণ্যের ছবি রাখা হয়েছে',
      check2: 'চালক 5টি ক্রেটে কোড লাগিয়েছেন',
      confirmBtn: 'সব ঠিক, পণ্য দিলাম',
      confirmedBtn: 'পণ্য বুঝিয়ে দেওয়া হয়েছে',
      warnNote: 'পণ্য না দিয়ে এই বাটনে চাপ দেবেন না',
      speech: 'চালক রাশেদ এসে গেছেন। 5 ক্রেটে মোট 50 কেজি টমেটো মিলিয়ে পণ্য দিন।',
      doneSpeech: 'পণ্য বুঝিয়ে দেওয়া সম্পন্ন হয়েছে। কিছুক্ষণের মধ্যে টাকা চলে আসবে।',
    },

    fairness: {
      title: 'আমার টাকা',
      subtitle: 'আপনার হিসাব, সহজ ভাষায়',
      receivedLabel: 'এই অর্ডারে পেয়েছেন',
      receivedAmount: '৳1,920',
      creditedNote: 'বিকাশে জমা হয়েছে • আজ, দুপুর 2টা',
      calcRow: '50 কেজি × ৳40',
      calcVal: '৳2,000',
      damagedRow: 'ক্ষতিগ্রস্ত পণ্য • 2 কেজি',
      damagedVal: '-৳80',
      ratingRow: 'দোকানের রেটিং',
      ratingVal: '4 / 5',
      deductTitle: '80 টাকা কেন কাটা হলো?',
      deductBody:
        'দোকানে 2 কেজি নরম টমেটো পাওয়া গেছে। এই পণ্যের টাকা কাটা হয়েছে।',
      deductLink: 'শুনুন বা ক্ষতির ছবি দেখুন',
      disputeBtn: 'কাটতি ঠিক নয়? অভিযোগ করুন',
      speech:
        'এই অর্ডারে আপনি 1,920 টাকা বিকাশে পেয়েছেন। 2,000 টাকার মধ্যে 2 কেজি নরম টমেটোর জন্য 80 টাকা কাটা হয়েছে।',
    },

    voiceSupport: {
      listeningTitle: 'আমি শুনছি...',
      idleTitle: 'ভয়েস ও সরাসরি সহায়তা',
      subtitle: 'আপনার ফসলসাথী',
      speakPrompt: 'বলুন, আমি শুনছি',
      youSaidLabel: 'আপনি বলেছেন',
      youSaidQuote: '"আমার টাকা কম কেন?"',
      replyLabel: 'ফসলসাথী',
      replyText:
        '2 কেজি টমেটোর জন্য 80 টাকা কাটা হয়েছে। আপনি কি এই কাটতি নিয়ে অভিযোগ করতে চান?',
      disputeCta: 'হ্যাঁ, অভিযোগ করব',
      humanCta: 'মানুষের সাথে কথা বলুন',
      disputeDone: 'অভিযোগ জমা হয়েছে। 15 মিনিটের মধ্যে আমাদের কর্মী কল করবেন।',
    },
  },
} as const;
