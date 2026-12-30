export type Language = 'en' | 'hi';

export interface QuickChipItem {
  id: string;
  label: string;
  message: string;
  custom?: boolean;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface TranslationBundle {
  appName: string;
  appTagline: string;
  appSubtitle: string;
  offlineNotice: string;
  themeOrbAria: string;
  hubButtonAria: string;
  closeHub: string;
  hubSubtitle: string;
  tabs: {
    direct: string;
    status: string;
    tools: string;
    settings: string;
  };
  direct: {
    heading: string;
    subheading: string;
    countryLabel: string;
    phoneLabel: string;
    phonePlaceholder: string;
    cleanedPreview: string;
    invalidHint: string;
    messageLabel: string;
    messagePlaceholder: string;
    chipsTitle: string;
    addChipBtn: string;
    chipTitlePlaceholder: string;
    chipMsgPlaceholder: string;
    saveChipBtn: string;
    chips: QuickChipItem[];
    openWhatsApp: string;
    enterValidFirst: string;
    copyLinkText: string;
    copied: string;
    recentTitle: string;
    clearRecent: string;
    noRecent: string;
    historyDisabled: string;
    reuse: string;
    openAgain: string;
    queueTitle: string;
    queuePlaceholder: string;
    loadQueueBtn: string;
    clearQueueBtn: string;
    queueSendBtn: string;
    queueEmpty: string;
  };
  status: {
    heading: string;
    subheading: string;
    modeCard: string;
    modeSticker: string;
    themeLabel: string;
    themes: {
      midnightGold: string;
      emeraldSlate: string;
      warmSaffron: string;
      indigoMist: string;
    };
    quoteLabel: string;
    quotePlaceholder: string;
    footerLabel: string;
    footerPlaceholder: string;
    downloadPng: string;
    exportSpec: string;
    stickerHeading: string;
    stickerSubheading: string;
    uploadImage: string;
    changeImage: string;
    shapeLabel: string;
    shapeCircle: string;
    shapeRounded: string;
    borderColorLabel: string;
    borderWidthLabel: string;
    zoomLabel: string;
    downloadSticker: string;
    stickerHint: string;
    noStickerYet: string;
  };
  tools: {
    heading: string;
    subheading: string;
    qrHeading: string;
    qrSubheading: string;
    qrTitleLabel: string;
    qrTitlePlaceholder: string;
    qrPhoneLabel: string;
    qrPhonePlaceholder: string;
    qrMessageLabel: string;
    qrMessagePlaceholder: string;
    qrUrlLabel: string;
    waMeLabel: string;
    copyUrl: string;
    downloadQrCard: string;
    qrEmptyHint: string;
    formatterHeading: string;
    formatterSubheading: string;
    boldBtn: string;
    italicBtn: string;
    strikeBtn: string;
    monoBtn: string;
    cleanBreaksBtn: string;
    formatterInputLabel: string;
    formatterPlaceholder: string;
    formatterPreviewLabel: string;
    copyFormatted: string;
    groupsHeading: string;
    groupsSubheading: string;
    newGroupNamePlaceholder: string;
    newGroupMsgPlaceholder: string;
    createGroupBtn: string;
    noGroups: string;
    contactNamePlaceholder: string;
    contactPhonePlaceholder: string;
    contactMsgPlaceholder: string;
    addContactBtn: string;
    exportCsv: string;
    exportVcard: string;
    deleteGroup: string;
    contactsCount: string;
    noContactsInGroup: string;
    openChat: string;
    bulkBroadcastBtn: string;
    broadcastHeader: string;
    broadcastSendNext: string;
    broadcastSkip: string;
    broadcastStop: string;
    broadcastDone: string;
    sponsoredLabel: string;
  };
  settings: {
    engineBannerTitle: string;
    engineBannerBadge: string;
    heading: string;
    subheading: string;
    hapticsTitle: string;
    hapticsDesc: string;
    langTitle: string;
    langDesc: string;
    historyTitle: string;
    historyDesc: string;
    historyOn: string;
    historyOff: string;
    clearHistoryBtn: string;
    historyCleared: string;
    pwaTitle: string;
    pwaDesc: string;
    pwaInstallBtn: string;
    pwaInstalled: string;
    pwaTipToast: string;
    shareAppBtn: string;
    shareAppCopied: string;
    suiteTitle: string;
    suiteBadge: string;
    livePill: string;
    soonPill: string;
    socialBoxTitle: string;
    instagramLabel: string;
    instagramHandle: string;
    followBtn: string;
    telegramLabel: string;
    telegramSubtitle: string;
    joinBtn: string;
    faqTitle: string;
    faqs: FaqItem[];
    supportCardTitle: string;
    supportDesc: string;
    copyEmail: string;
    sendEmail: string;
    emailCopied: string;
    privacyTitle: string;
    privacyBody: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    appName: 'QuickWA',
    appTagline: ': Direct Chat & Status Studio',
    appSubtitle: 'by RR Tech Labs',
    offlineNotice: 'Offline mode active — all studio tools run on your device',
    themeOrbAria: 'Switch AMOLED 3D background theme',
    hubButtonAria: 'Open RR Tech Labs Hub',
    closeHub: 'Close',
    hubSubtitle: 'Zero OTP · Zero Login · 100% Client-Side',
    tabs: {
      direct: 'Direct',
      status: 'Status',
      tools: 'Tools',
      settings: 'Settings',
    },
    direct: {
      heading: 'Direct WhatsApp Chat',
      subheading: 'Message any number instantly without saving to contacts.',
      countryLabel: 'Code',
      phoneLabel: 'Phone Number',
      phonePlaceholder: 'e.g. 98765 43210',
      cleanedPreview: 'Cleaned',
      invalidHint: 'Enter 6 to 15 digits (spaces, dashes, and leading 0 auto-clean).',
      messageLabel: 'Pre-filled Message (Optional)',
      messagePlaceholder: 'Type a quick note or tap a template below...',
      chipsTitle: 'Quick Message Templates',
      addChipBtn: '+ New Chip',
      chipTitlePlaceholder: 'Chip label (e.g. Price List)',
      chipMsgPlaceholder: 'Template message text...',
      saveChipBtn: 'Save',
      chips: [
        {
          id: 'delivery',
          label: 'Delivery Location',
          message: 'Hi! Please share your exact delivery location pin so I can reach you smoothly.',
        },
        {
          id: 'payment',
          label: 'Payment Reminder',
          message: 'Hello, this is a polite reminder regarding your pending invoice/payment. Please share confirmation once completed.',
        },
        {
          id: 'timing',
          label: 'Shop Timing',
          message: 'Hello! Our shop is open today from 10:00 AM to 8:30 PM. Feel free to visit or message here.',
        },
        {
          id: 'job',
          label: 'Job Follow-up',
          message: 'Hello, I am following up regarding my recent job application. Looking forward to your update. Thank you!',
        },
        {
          id: 'greeting',
          label: 'Greeting',
          message: 'Namaste! Hope you are doing well. Reaching out to connect with you on WhatsApp.',
        },
      ],
      openWhatsApp: 'Open WhatsApp',
      enterValidFirst: 'Enter Number',
      copyLinkText: 'Copy Link',
      copied: 'Copied!',
      recentTitle: 'Recent Numbers',
      clearRecent: 'Clear',
      noRecent: 'No recent numbers yet. Opened or copied numbers stay saved on this device.',
      historyDisabled: 'History saving is paused in Settings.',
      reuse: 'Load',
      openAgain: 'Chat',
      queueTitle: 'Multi-Number Quick Queue',
      queuePlaceholder: 'Paste numbers (comma or new line separated)...',
      loadQueueBtn: 'Load Queue',
      clearQueueBtn: 'Clear',
      queueSendBtn: 'Launch',
      queueEmpty: 'Paste 2 or more numbers to launch chats sequentially with checkmarks.',
    },
    status: {
      heading: 'Status & Sticker Studio',
      subheading: '1080×1920 status cards and 512×512 transparent stickers.',
      modeCard: 'Card (1080×1920)',
      modeSticker: 'Sticker (512×512)',
      themeLabel: 'Curated Theme',
      themes: {
        midnightGold: 'Midnight Gold',
        emeraldSlate: 'Emerald Slate',
        warmSaffron: 'Warm Saffron',
        indigoMist: 'Indigo Mist',
      },
      quoteLabel: 'Quote / Offer Text',
      quotePlaceholder: 'Write your offer, announcement, or daily quote...',
      footerLabel: 'Sender / Shop Footer (Optional)',
      footerPlaceholder: 'e.g. Sharma Electronics · Open Today',
      downloadPng: 'Download PNG (1080×1920)',
      exportSpec: 'HD 9:16 Portrait',
      stickerHeading: 'Custom Sticker Creator',
      stickerSubheading: 'Upload any image, crop with border color, and save 512×512 PNG.',
      uploadImage: 'Upload Photo / Logo',
      changeImage: 'Change Image',
      shapeLabel: 'Crop Shape',
      shapeCircle: 'Circle',
      shapeRounded: 'Rounded Square',
      borderColorLabel: 'Border Color',
      borderWidthLabel: 'Border Size',
      zoomLabel: 'Zoom',
      downloadSticker: 'Download Sticker PNG',
      stickerHint: 'Exported at 512×512px transparent PNG optimized for WhatsApp.',
      noStickerYet: 'Upload an image to preview your custom WhatsApp sticker.',
    },
    tools: {
      heading: 'Business & Creator Tools',
      subheading: 'wa.me QR cards, text formatter, and Contact Groups bulk broadcast.',
      qrHeading: 'Instant wa.me & QR Generator',
      qrSubheading: 'Generate a shareable wa.me link and printable QR card PNG.',
      qrTitleLabel: 'Shop / Creator Name',
      qrTitlePlaceholder: 'e.g. RR Tech Labs Support',
      qrPhoneLabel: 'WhatsApp Number',
      qrPhonePlaceholder: '10-digit number',
      qrMessageLabel: 'Pre-filled Greeting',
      qrMessagePlaceholder: 'Hi! I scanned your QR code...',
      qrUrlLabel: 'api.whatsapp.com URL',
      waMeLabel: 'wa.me Short Link',
      copyUrl: 'Copy',
      downloadQrCard: 'Download QR Card PNG',
      qrEmptyHint: 'Enter a valid number to generate live wa.me link & QR card.',
      formatterHeading: 'Bulk Message Formatter',
      formatterSubheading: 'Clean spacing and apply *bold*, _italic_, ~strike~, `mono` with live preview.',
      boldBtn: 'Bold',
      italicBtn: 'Italic',
      strikeBtn: 'Strike',
      monoBtn: 'Mono',
      cleanBreaksBtn: 'Clean Breaks',
      formatterInputLabel: 'Raw Message',
      formatterPlaceholder: 'Type or paste your message here...',
      formatterPreviewLabel: 'WhatsApp Live Preview',
      copyFormatted: 'Copy Formatted Text',
      groupsHeading: 'Contact Groups & 1-Tap Bulk Broadcast',
      groupsSubheading: 'Save lists locally, launch sequential broadcasts, or export CSV / vCard.',
      newGroupNamePlaceholder: 'Group name (e.g. Morning Deliveries)',
      newGroupMsgPlaceholder: 'Optional pre-filled message',
      createGroupBtn: 'Create Group',
      noGroups: 'Create a group to organize contacts, run 1-tap bulk broadcasts, and export CSV/vCard.',
      contactNamePlaceholder: 'Name',
      contactPhonePlaceholder: 'Phone',
      contactMsgPlaceholder: 'Optional note',
      addContactBtn: 'Add',
      exportCsv: 'CSV',
      exportVcard: 'vCard',
      deleteGroup: 'Delete Group',
      contactsCount: 'contacts',
      noContactsInGroup: 'No numbers in this group yet.',
      openChat: 'Chat',
      bulkBroadcastBtn: '1-Tap Broadcast',
      broadcastHeader: 'Sequential Broadcast',
      broadcastSendNext: 'Send Next',
      broadcastSkip: 'Skip',
      broadcastStop: 'Stop',
      broadcastDone: 'All contacts in this group processed!',
      sponsoredLabel: 'Sponsored • RR Tech Labs',
    },
    settings: {
      engineBannerTitle: 'QuickWA Pro Engine • 100% Offline Ready',
      engineBannerBadge: 'v2.0 Local',
      heading: 'Settings & RR App Suite',
      subheading: 'Offline controls, 6 live ecosystem apps, and 24/7 support.',
      hapticsTitle: 'Haptic Feedback',
      hapticsDesc: 'Subtle vibration pulse on supported mobile taps.',
      langTitle: 'App Language',
      langDesc: 'Instant switch between English and Hindi.',
      historyTitle: 'Recent Numbers History',
      historyDesc: 'Store launched numbers locally on this device only.',
      historyOn: 'On',
      historyOff: 'Paused',
      clearHistoryBtn: 'Clear History',
      historyCleared: 'Cleared!',
      pwaTitle: '1-Tap Offline App Install',
      pwaDesc: 'Add QuickWA to your home screen for instant offline access.',
      pwaInstallBtn: '1-Tap Install',
      pwaInstalled: 'Installed on Device',
      pwaTipToast: 'Tip: Use browser Share / Menu (⋮) → "Add to Home Screen" or "Install app".',
      shareAppBtn: 'Share App',
      shareAppCopied: 'App link copied!',
      suiteTitle: 'RR Tech Labs App Suite',
      suiteBadge: '6 / 6 Live',
      livePill: 'Live',
      soonPill: 'Coming Soon',
      socialBoxTitle: 'Official Social Channels',
      instagramLabel: 'Instagram',
      instagramHandle: '@rrtechlabs_official',
      followBtn: 'Follow',
      telegramLabel: 'Telegram Channel',
      telegramSubtitle: 'https://t.me/rrtechlabs_official',
      joinBtn: 'Join',
      faqTitle: 'Quick Offline FAQ',
      faqs: [
        {
          q: '1. Does QuickWA upload phone numbers to any server?',
          a: 'No. Everything runs 100% locally in your browser with zero login, zero OTP, and zero server uploads.',
        },
        {
          q: '2. How does 1-Tap Bulk Broadcast work safely?',
          a: 'It steps through your Contact Group one contact at a time using official WhatsApp send links so you stay in full control.',
        },
        {
          q: '3. Are Status Cards and Stickers saved at full HD?',
          a: 'Yes. Status Cards export at 1080×1920 PNG and Stickers export as 512×512 transparent PNGs.',
        },
      ],
      supportCardTitle: 'RR Tech Labs • 24/7 Support',
      supportDesc: 'Business inquiries, feedback, or app help:',
      copyEmail: 'Copy Email',
      sendEmail: 'Send Email',
      emailCopied: 'Copied!',
      privacyTitle: '100% On-Device Privacy Policy',
      privacyBody: 'Zero tracking cookies, zero account logins, and zero cloud contact uploads. Recent numbers, custom templates, and contact groups remain strictly in your device localStorage.',
    },
  },
  hi: {
    appName: 'QuickWA',
    appTagline: ': डायरेक्ट चैट और स्टेटस स्टूडियो',
    appSubtitle: 'by RR Tech Labs',
    offlineNotice: 'ऑफ़लाइन मोड सक्रिय — सभी टूल्स आपके डिवाइस पर काम कर रहे हैं',
    themeOrbAria: 'AMOLED 3D बैकग्राउंड थीम बदलें',
    hubButtonAria: 'RR Tech Labs हब खोलें',
    closeHub: 'बंद करें',
    hubSubtitle: 'बिना OTP · बिना लॉगिन · 100% ऑफ़लाइन',
    tabs: {
      direct: 'डायरेक्ट',
      status: 'स्टेटस',
      tools: 'टूल्स',
      settings: 'सेटिंग्स',
    },
    direct: {
      heading: 'डायरेक्ट WhatsApp चैट',
      subheading: 'नंबर सेव किए बिना तुरंत किसी भी नंबर पर मैसेज भेजें।',
      countryLabel: 'कोड',
      phoneLabel: 'मोबाइल नंबर',
      phonePlaceholder: 'जैसे 98765 43210',
      cleanedPreview: 'सही नंबर',
      invalidHint: '6 से 15 अंक दर्ज करें (स्पेस, डैश और शुरुआती 0 अपने आप हट जाएंगे)।',
      messageLabel: 'पहले से लिखा मैसेज (वैकल्पिक)',
      messagePlaceholder: 'मैसेज लिखें या नीचे दिए टेम्पलेट चुनें...',
      chipsTitle: 'क्विक मैसेज टेम्पलेट्स',
      addChipBtn: '+ नया चिप',
      chipTitlePlaceholder: 'नाम (जैसे प्राइस लिस्ट)',
      chipMsgPlaceholder: 'टेम्पलेट मैसेज लिखें...',
      saveChipBtn: 'सेव',
      chips: [
        {
          id: 'delivery',
          label: 'डिलीवरी लोकेशन',
          message: 'नमस्ते! कृपया अपनी सही डिलीवरी लोकेशन पिन शेयर करें ताकि मैं आसानी से पहुँच सकूँ।',
        },
        {
          id: 'payment',
          label: 'पेमेंट रिमाइंडर',
          message: 'नमस्ते, आपके बकाया बिल/पेमेंट के लिए यह एक विनम्र रिमाइंडर है। भुगतान के बाद कृपया पुष्टि भेजें।',
        },
        {
          id: 'timing',
          label: 'दुकान का समय',
          message: 'नमस्ते! हमारी दुकान आज सुबह 10:00 बजे से रात 8:30 बजे तक खुली है। आप पधार सकते हैं या यहीं मैसेज करें।',
        },
        {
          id: 'job',
          label: 'जॉब फॉलो-अप',
          message: 'नमस्ते, मैं अपने हाल के जॉब आवेदन के अपडेट के लिए संपर्क कर रहा हूँ। आपके उत्तर की प्रतीक्षा है। धन्यवाद!',
        },
        {
          id: 'greeting',
          label: 'शुभकामना संदेश',
          message: 'नमस्ते! आशा है आप सकुशल होंगे। आपसे WhatsApp पर जुड़ने के लिए यह संदेश भेजा है।',
        },
      ],
      openWhatsApp: 'WhatsApp खोलें',
      enterValidFirst: 'नंबर दर्ज करें',
      copyLinkText: 'लिंक कॉपी',
      copied: 'कॉपी हो गया!',
      recentTitle: 'हाल के नंबर',
      clearRecent: 'हटाएं',
      noRecent: 'अभी कोई हाल का नंबर नहीं है। खोले या कॉपी किए गए नंबर यहीं सेव रहते हैं।',
      historyDisabled: 'सेटिंग्स में इतिहास सेव करना बंद है।',
      reuse: 'लोड',
      openAgain: 'चैट',
      queueTitle: 'मल्टी-नंबर क्विक क्यू',
      queuePlaceholder: 'कई नंबर पेस्ट करें (कॉमा या नई लाइन से अलग)...',
      loadQueueBtn: 'क्यू लोड करें',
      clearQueueBtn: 'साफ़ करें',
      queueSendBtn: 'भेजें',
      queueEmpty: 'चेकमार्क के साथ एक-एक कर चैट खोलने के लिए 2 या अधिक नंबर पेस्ट करें।',
    },
    status: {
      heading: 'स्टेटस और स्टिकर स्टूडियो',
      subheading: '1080×1920 स्टेटस कार्ड और 512×512 पारदर्शी स्टिकर।',
      modeCard: 'कार्ड (1080×1920)',
      modeSticker: 'स्टिकर (512×512)',
      themeLabel: 'चुनिंदा थीम',
      themes: {
        midnightGold: 'मिडनाइट गोल्ड',
        emeraldSlate: 'एमरल्ड स्लेट',
        warmSaffron: 'वॉर्म सैफरन',
        indigoMist: 'इंडिगो मिस्ट',
      },
      quoteLabel: 'कोट्स / ऑफ़र टेक्स्ट',
      quotePlaceholder: 'अपना ऑफ़र, सूचना या सुविचार लिखें...',
      footerLabel: 'दुकान / नाम फ़ुटर (वैकल्पिक)',
      footerPlaceholder: 'जैसे शर्मा इलेक्ट्रॉनिक्स · आज खुला है',
      downloadPng: 'PNG डाउनलोड (1080×1920)',
      exportSpec: 'HD 9:16 पोर्ट्रेट',
      stickerHeading: 'कस्टम स्टिकर क्रिएटर',
      stickerSubheading: 'फ़ोटो अपलोड करें, बॉर्डर रंग चुनें और 512×512 PNG डाउनलोड करें।',
      uploadImage: 'फ़ोटो / लोगो अपलोड करें',
      changeImage: 'फ़ोटो बदलें',
      shapeLabel: 'क्रॉप आकार',
      shapeCircle: 'गोलाकार',
      shapeRounded: 'राउंडेड स्क्वेयर',
      borderColorLabel: 'बॉर्डर रंग',
      borderWidthLabel: 'बॉर्डर साइज',
      zoomLabel: 'ज़ूम',
      downloadSticker: 'स्टिकर PNG डाउनलोड',
      stickerHint: 'WhatsApp स्टिकर के लिए 512×512px पारदर्शी PNG।',
      noStickerYet: 'अपना कस्टम स्टिकर देखने के लिए कोई फ़ोटो चुनें।',
    },
    tools: {
      heading: 'बिज़नेस और क्रिएटर टूल्स',
      subheading: 'wa.me QR कार्ड, टेक्स्ट फ़ॉर्मेटर और कॉन्टैक्ट ग्रुप्स ब्रॉडकास्ट।',
      qrHeading: 'इंस्टेंट wa.me और QR जनरेटर',
      qrSubheading: 'शेयर करने योग्य wa.me लिंक और प्रिंट करने योग्य QR कार्ड PNG बनाएं।',
      qrTitleLabel: 'दुकान / क्रिएटर का नाम',
      qrTitlePlaceholder: 'जैसे RR Tech Labs सहायता',
      qrPhoneLabel: 'WhatsApp नंबर',
      qrPhonePlaceholder: '10 अंकों का नंबर',
      qrMessageLabel: 'पहले से लिखा संदेश',
      qrMessagePlaceholder: 'नमस्ते! मैंने आपका QR कोड स्कैन किया...',
      qrUrlLabel: 'api.whatsapp.com URL',
      waMeLabel: 'wa.me शॉर्ट लिंक',
      copyUrl: 'कॉपी',
      downloadQrCard: 'QR कार्ड PNG डाउनलोड',
      qrEmptyHint: 'लाइव wa.me लिंक और QR कार्ड के लिए मान्य नंबर दर्ज करें।',
      formatterHeading: 'बल्क मैसेज फ़ॉर्मेटर',
      formatterSubheading: 'लाइव प्रीव्यू के साथ *बोल्ड*, _इटैलिक_, ~स्ट्राइक~, `मोनो` और स्पेसिंग ठीक करें।',
      boldBtn: 'बोल्ड',
      italicBtn: 'इटैलिक',
      strikeBtn: 'स्ट्राइक',
      monoBtn: 'मोनो',
      cleanBreaksBtn: 'स्पेसिंग ठीक करें',
      formatterInputLabel: 'कच्चा मैसेज',
      formatterPlaceholder: 'यहाँ अपना मैसेज टाइप या पेस्ट करें...',
      formatterPreviewLabel: 'WhatsApp लाइव प्रीव्यू',
      copyFormatted: 'फ़ॉर्मेटेड टेक्स्ट कॉपी करें',
      groupsHeading: 'कॉन्टैक्ट ग्रुप्स और 1-टैप बल्क ब्रॉडकास्ट',
      groupsSubheading: 'लोकल लिस्ट सेव करें, क्रम से ब्रॉडकास्ट करें, या CSV / vCard डाउनलोड करें।',
      newGroupNamePlaceholder: 'ग्रुप नाम (जैसे मॉर्निंग डिलीवरी)',
      newGroupMsgPlaceholder: 'वैकल्पिक डिफ़ॉल्ट मैसेज',
      createGroupBtn: 'ग्रुप बनाएं',
      noGroups: 'कॉन्टैक्ट सेव करने, 1-टैप बल्क ब्रॉडकास्ट और CSV/vCard के लिए ग्रुप बनाएं।',
      contactNamePlaceholder: 'नाम',
      contactPhonePlaceholder: 'फ़ोन',
      contactMsgPlaceholder: 'वैकल्पिक नोट',
      addContactBtn: 'जोड़ें',
      exportCsv: 'CSV',
      exportVcard: 'vCard',
      deleteGroup: 'ग्रुप हटाएं',
      contactsCount: 'संपर्क',
      noContactsInGroup: 'इस ग्रुप में अभी कोई नंबर नहीं है।',
      openChat: 'चैट',
      bulkBroadcastBtn: '1-टैप ब्रॉडकास्ट',
      broadcastHeader: 'क्रमिक ब्रॉडकास्ट',
      broadcastSendNext: 'अगला भेजें',
      broadcastSkip: 'छोड़ें',
      broadcastStop: 'रोकें',
      broadcastDone: 'इस ग्रुप के सभी नंबर पूरे हो गए!',
      sponsoredLabel: 'Sponsored • RR Tech Labs',
    },
    settings: {
      engineBannerTitle: 'QuickWA Pro Engine • 100% ऑफ़लाइन तैयार',
      engineBannerBadge: 'v2.0 लोकल',
      heading: 'सेटिंग्स और RR ऐप सूट',
      subheading: 'ऑफ़लाइन कंट्रोल, 6 लाइव ऐप्स और 24/7 सहायता।',
      hapticsTitle: 'हैप्टिक फ़ीडबैक',
      hapticsDesc: 'मोबाइल बटन टैप पर हल्का वाइब्रेशन।',
      langTitle: 'ऐप भाषा',
      langDesc: 'English और हिंदी के बीच तुरंत बदलें।',
      historyTitle: 'हाल के नंबर इतिहास',
      historyDesc: 'खोले गए नंबर केवल इसी डिवाइस पर सेव रहें।',
      historyOn: 'चालू',
      historyOff: 'रुका हुआ',
      clearHistoryBtn: 'इतिहास हटाएं',
      historyCleared: 'साफ़ हो गया!',
      pwaTitle: '1-टैप ऑफ़लाइन ऐप इंस्टॉल',
      pwaDesc: 'तुरंत ऑफ़लाइन उपयोग के लिए QuickWA होम स्क्रीन पर जोड़ें।',
      pwaInstallBtn: '1-टैप इंस्टॉल',
      pwaInstalled: 'डिवाइस पर इंस्टॉल है',
      pwaTipToast: 'टिप: ब्राउज़र Share / मेन्यू (⋮) → "Add to Home Screen" या "Install app" चुनें।',
      shareAppBtn: 'ऐप शेयर करें',
      shareAppCopied: 'ऐप लिंक कॉपी हो गया!',
      suiteTitle: 'RR Tech Labs ऐप सूट',
      suiteBadge: '6 / 6 Live',
      livePill: 'Live',
      soonPill: 'Coming Soon',
      socialBoxTitle: 'Official Social Channels',
      instagramLabel: 'Instagram',
      instagramHandle: '@rrtechlabs_official',
      followBtn: 'Follow',
      telegramLabel: 'Telegram Channel',
      telegramSubtitle: 'https://t.me/rrtechlabs_official',
      joinBtn: 'Join',
      faqTitle: 'त्वरित ऑफ़लाइन FAQ',
      faqs: [
        {
          q: '1. क्या QuickWA किसी सर्वर पर नंबर अपलोड करता है?',
          a: 'नहीं। सब कुछ 100% आपके ब्राउज़र में बिना OTP, बिना लॉगिन और बिना सर्वर अपलोड के चलता है।',
        },
        {
          q: '2. 1-टैप बल्क ब्रॉडकास्ट सुरक्षित कैसे है?',
          a: 'यह आपके कॉन्टैक्ट ग्रुप के प्रत्येक नंबर को आधिकारिक WhatsApp लिंक से क्रमशः खोलता है ताकि पूरा नियंत्रण आपके पास रहे।',
        },
        {
          q: '3. क्या स्टेटस कार्ड और स्टिकर फुल HD में सेव होते हैं?',
          a: 'हाँ। स्टेटस कार्ड 1080×1920 PNG और स्टिकर 512×512 पारदर्शी PNG में सेव होते हैं।',
        },
      ],
      supportCardTitle: 'RR Tech Labs • 24/7 Support',
      supportDesc: 'व्यावसायिक पूछताछ, सुझाव या सहायता:',
      copyEmail: 'Copy Email',
      sendEmail: 'Send Email',
      emailCopied: 'कॉपी हो गया!',
      privacyTitle: '100% On-Device Privacy Policy',
      privacyBody: 'कोई ट्रैकिंग कुकी नहीं, कोई लॉगिन नहीं और कोई क्लाउड अपलोड नहीं। हाल के नंबर, कस्टम चिप्स और कॉन्टैक्ट ग्रुप्स केवल आपके डिवाइस के localStorage में रहते हैं।',
    },
  },
};
