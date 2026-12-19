// ═════════════════════════════════════════════════════════════
//  ASIA LUXURY MAP — CURATED LUXURY & ARTISANAL DINING ENGINE
//  Dual-Mode ("Plan" + "On Trip"), Reverse Proximity Graph,
//  Zoom Progressive Disclosure, Spotlight Halo, Taxi & Concierge
// ═════════════════════════════════════════════════════════════
(function() {
  'use strict';

  // ── 1. BILINGUAL I18N DICTIONARY (EN / zh-TW Taiwan Standard) ──
  var D_I18N = {
    'en': {
      modePlan: 'Plan',
      modeOnTrip: 'On Trip',
      entityAll: 'All',
      entityHotels: 'Hotels',
      entityDining: 'Dining',
      diningFilterBtn: 'Dining Filter',
      diningFilterTitle: 'Curated Dining Filters',
      tierLabel: 'Dining Type',
      tierAll: 'All Dining',
      tierHighEnd: 'High-End',
      tierApex: 'Apex Icons',
      tierFine: 'Fine Dining',
      tierCasual: 'Casual Craft',
      tierRegional: 'Regional & Resort',
      tierCoffeeTea: 'Coffee & Tea',
      tierDessert: 'Dessert',
      tierBakery: 'Bakery',
      tierSweetsCafe: 'Sweets & Café',
      cuisineLabel: 'Cuisine',
      cuisineAll: 'All Cuisines',
      c_sushi: 'Sushi',
      c_kaiseki: 'Kaiseki & Kappo',
      c_tempura_yakitori: 'Tempura & Yakitori',
      c_wagyu: 'Wagyu & Yakiniku',
      c_noodles: 'Ramen, Soba & Udon',
      c_tonkatsu_regional: 'Tonkatsu & Regional',
      c_tofu_shojin: 'Tofu & Shojin',
      c_curry: 'Curry, Soup Curry & Biryani',
      c_euro: 'French, Italian & Spanish',
      c_pizza: 'Artisanal Pizza',
      c_chinese: 'Chinese',
      c_izakaya: 'Izakaya',
      c_sweets_cafe: 'All Sweets, Bakery, Tea & Coffee',
      c_dessert: 'Dessert & Patisserie',
      c_bakery: 'Bakery & Boulangerie',
      c_tea: 'Tea Salon & Matcha',
      c_coffee: 'Coffee & Kissaten',
      dietaryLabel: 'Dietary',
      dietaryAll: 'All Diets',
      dietaryVegan: 'Vegan / Plant-Based',
      dietaryVeg: 'Vegetarian Menu',
      dietaryAny: 'All Veg-Friendly (+Request)',
      dietaryBadgeVegan: 'Vegan',
      dietaryBadgeVeg: 'Vegetarian',
      dietaryBadgeReq: 'Veg by Request',
      dietaryPolicyTitle: 'Vegetarian / Vegan & Dashi Note',
      bookingLabel: 'Booking Access',
      bookingAll: 'All Access',
      diff_walkin: 'Walk-In Friendly',
      diff_easy: 'Easy Online',
      diff_concierge: 'Concierge / Phone',
      diff_hard: 'Hard / Rare',
      diff_regulars: 'Regulars-Only',
      hideRegulars: 'Hide Regulars-Only',
      includeRegulars: 'Include Regulars-Only',
      dinedOnly: 'Dined',
      clearDining: 'Clear',
      done: 'Done',
      anchorNearMe: 'Near Me',
      anchorNearHotel: 'Near My Hotel',
      anchorDropPin: 'Area / Pin',
      myHotelTag: 'My Hotel',
      dropPinHint: 'Tap anywhere on the map to move your Planned Stop pin',
      plannedStop: 'Planned Stop',
      chipWalkIn: 'Walk-In',
      chipEasy: 'Easy Online',
      chipShortlist: 'My Shortlist',
      chipLunch: 'Lunch',
      chipDinner: 'Dinner',
      chipOpenToday: 'Open Today (JST)',
      chipCasual: 'Casual Craft ($–$$)',
      chipFine: 'Fine Dining ($$$–$$$$)',
      chipSweetsCafe: 'Sweets & Café',
      verifyHours: 'Verify Hours',
      irregularClosed: 'Irregular Holidays · Verify Hours',
      japanOnlyBanner: 'Curated Dining is currently live in Japan ({n} venues).',
      flyToJapanDining: 'Fly to Japan Dining →',
      gpsLoading: 'Locating you...',
      gpsOutOfRegion: 'You appear to be outside Japan. Jump to your Base Hotel or explore a dining district:',
      gpsDenied: 'Location permission was declined. Pick your Base Hotel or a Japan dining district:',
      jumpToBaseHotel: 'Jump to Base Hotel',
      pickBaseHotelTitle: 'Choose Your Base Hotel',
      pickBaseHotelDesc: 'Select a Japan hotel or ryokan as your home base for walkable & short-taxi dining.',
      pickBaseHotelPlaceholder: 'Search Japan hotels or ryokans...',
      setAsBaseHotel: 'Set as My Base Hotel',
      isBaseHotel: 'My Base Hotel',
      baseHotelAdded: 'Set as your Base Hotel',
      baseHotelRemoved: 'Removed from Base Hotels',
      nearbyDiningTitle: 'Nearby Curated Dining',
      tabWalkable: 'Walkable ≤1.2km',
      tabShortTaxi: 'Short Taxi ≤5km',
      noNearbyDining: 'No curated restaurants within this radius.',
      backTo: 'Back to',
      approxAreaBadge: 'Approximate Area · Exact address provided upon booking',
      approxAreaShort: 'Approximate Area',
      taxiCardBtn: 'Taxi / Local Card',
      conciergeBtn: 'Copy Concierge Request',
      reserveNow: 'Reserve Online',
      tabelogBtn: 'Tabelog',
      etqCashOnly: 'Cash Only',
      etqNoPerfume: 'Fragrance-Free',
      etqFormal: 'Jacket / Smart Dress',
      etqNoPhotos: 'No Photos',
      mealBreakfast: 'Breakfast',
      mealLunch: 'Lunch',
      mealAfternoon: 'Afternoon',
      mealDinner: 'Dinner',
      closedPrefix: 'Closed:',
      signatureDishesTitle: 'Signature Dishes',
      bookingStrategyTitle: 'Booking Strategy',
      familyPolicyTitle: 'Family & Children Policy',
      practicalNotesTitle: 'Etiquette & Practical Notes',
      nearestStaysTitle: 'Nearest Luxury Stays',
      bookingStatusLabel: 'Reservation Status',
      statusSaved: 'Saved',
      statusRequested: 'Concierge Requested',
      statusBooked: 'Booked',
      bookingDateLabel: 'Target Date (Optional)',
      bookingMealLabel: 'Meal (Optional)',
      bookingMealAny: 'Any Meal',
      bookingMealBreakfast: 'Breakfast',
      bookingMealLunch: 'Lunch',
      bookingMealAfternoon: 'Afternoon / Tea',
      bookingMealDinner: 'Dinner',
      dinedBtn: 'Dined Here',
      dinedDoneBtn: 'Dined ✓',
      removedDined: 'Removed from your dining passport',
      markedDined: 'Stamped in your Dining Passport!',
      taxiModalTitle: 'Show to Taxi Driver',
      taxiDriverPrompt: '運転手さん、こちらの住所までお願いします。',
      taxiAddressLabel: '住所 / Destination Address',
      taxiOpenMaps: 'Open Store in Google Maps',
      taxiMagnifyBtn: 'Magnify (Landscape View)',
      taxiMagnifyShort: 'Magnify',
      taxiMagnifyHint: 'Tap to magnify',
      taxiExitMagnify: 'Exit',
      hotelTaxiOpenMaps: 'Open Hotel in Google Maps',
      backToHotelBtn: 'Back to Hotel',
      backToHotelTitle: 'Bring Me Back to Hotel',
      backToHotelPickHint: 'Select your hotel first to unlock Back to Hotel shortcuts.',
      backToHotelTaxiAction: 'Taxi Driver Card',
      backToHotelTaxiSub: 'Local language + Landscape magnify',
      backToHotelMapsAction: 'Open Hotel in Google Maps',
      backToHotelMapsSub: 'Official hotel listing & directions',
      backToHotelChange: 'Switch / Add',
      otsTodayLabel: 'Today & Trip Schedule',
      otsNearbyLabel: 'Nearby Right Now',
      otsWalkInNow: 'Walk-in Open Now',
      otsCoffeeTea: 'Coffee & Tea',
      otsSaved: 'Saved',
      otsSetHotel: 'Set My Hotel',
      otsSetHotelSub: 'Pin your stay for 1-tap Taxi Cards & walking times',
      otsDetailsBtn: 'Details',
      otsDirectionsBtn: 'Maps',
      otsBookedEmpty: 'No booked or requested tables yet.',
      otsOpenShortlist: 'Open Shortlist',
      otsNearbyEmpty: 'No venues within this radius. Try expanding the radius or clearing chips.',
      otsExpandRadius: 'Expand Radius',
      otsClearChips: 'Reset Chips',
      otsTodayTag: 'Today',
      otsNearbyCount: 'nearby',
      otsBookedCount: 'booked',
      otsExitPlan: 'Plan Mode',
      offlinePackTitle: 'Save Offline Trip Pack',
      offlinePackSub: 'Taxi cards, 378 hotels & 598 dining details',
      offlinePackSaving: 'Caching offline pack...',
      offlinePackReady: 'Offline Trip Pack Ready',
      offlinePackSavedToast: 'Offline Trip Pack cached for Airplane Mode!',
      offlinePackBtnShort: 'Save Offline Pack',
      offlinePackReadyShort: 'Offline Ready',
      taxiApproxWarning: 'Note: This restaurant discloses its exact street address only after booking confirmation. Coordinate with your concierge before departure.',
      conciergeModalTitle: 'Hotel Concierge Request',
      conciergeCopied: 'Concierge request copied to clipboard!',
      conciergeCopyBtn: 'Copy Bilingual Request',
      searchGroupHotels: 'Luxury Hotels & Ryokans',
      searchGroupDining: 'Curated Dining (Japan)',
      searchNoResults: 'No matching hotels or restaurants',
      showingUnified: 'Showing',
      hotelsWord: 'hotels',
      tablesWord: 'tables',
      sortDistance: 'Sort: Distance',
      sortTabelog: 'Sort: Tabelog Score',
      sortMichelinStars: 'Sort: Michelin Stars',
      sortBookingEase: 'Sort: Walk-in & Easy First',
      sortBookAhead: 'Sort: Book Ahead First',
      nearbySortDistance: 'Distance',
      nearbySortEasy: 'Walk-in & Easy First',
      nearbySortAdvance: 'Book Ahead First',
      nearbySortRated: 'Top Rated',
      filterBookingLabel: 'Access',
      filterTypeLabel: 'Type',
      filterAll: 'All',
      chipHighEndShort: 'High-End',
      chipCasualShort: 'Casual',
      chipCoffeeTeaShort: 'Coffee & Tea',
      chipDessertShort: 'Dessert',
      chipBakeryShort: 'Bakery',
      chipWalkInShort: 'Walk-in',
      chipEasyShort: 'Easy Online',
      chipConciergeShort: 'Concierge',
      chipHardShort: 'Hard / Rare',
      chipRegularsShort: 'Regulars',
      showAllNearby: 'Show all',
      showLessNearby: 'Show fewer',
      noMatchingNearby: 'No nearby restaurants match this booking filter.',
      resetBookingFilter: 'Show all',
      listUnifiedTitle: 'Curated Directory',
      inViewWord: 'in view',
      withinRadiusWord: 'within',
      diningPassportTitle: 'Curated Dining Passport',
      dinedTablesWord: 'tables dined',
      michelinStarsDined: 'Michelin ★',
      tabelogAwardsDined: 'Tabelog Awards',
      legendHotelsHead: 'Luxury Stays',
      legendDiningHead: 'Curated Dining (Japan)',
      legendBaseHotel: 'My Base Hotel',
      legendP1: 'Apex Icon (3★ / Gold)',
      legendP2: 'Fine Dining (1–2★ / Silver)',
      legendP3: 'Artisanal Casual & Regional',
      legendDessert: 'Dessert & Patisserie',
      legendBakery: 'Bakery & Boulangerie',
      legendTea: 'Tea Salon & Matcha',
      legendCoffee: 'Coffee & Kissaten',
      walkMin: 'min walk',
      taxiMin: 'min taxi',
      fromHotel: 'from',
      shortlistEmptyUnified: 'No saved hotels or restaurants yet.<br>Tap the heart on any hotel or restaurant to build your trip shortlist.',
      p1Label: 'Apex Icon',
      p2Label: 'Fine Dining',
      p3Label: 'Artisanal Casual',
      p4Label: 'Regional Anchor',
      p5Label: 'Resort & Detour',
      bibGourmand: 'Bib Gourmand',
      michelinSelected: 'Michelin Selected',
      greenStar: 'Green Star',
      tabelogGold: 'Tabelog Gold',
      tabelogSilver: 'Tabelog Silver',
      tabelogBronze: 'Tabelog Bronze',
      tabelogHyaku: 'Hyakumeiten Top 100',
      chefsGold: "Chef's Gold"
    },
    'zh-TW': {
      modePlan: '行前規劃',
      modeOnTrip: '旅途中',
      entityAll: '全部',
      entityHotels: '飯店',
      entityDining: '餐廳',
      diningFilterBtn: '餐廳篩選',
      diningFilterTitle: '精選餐廳篩選',
      tierLabel: '餐廳類型',
      tierAll: '全部餐廳',
      tierHighEnd: '頂級星級',
      tierApex: '殿堂級名店',
      tierFine: '星級摘星',
      tierCasual: '職人日常',
      tierRegional: '地方與度假名店',
      tierCoffeeTea: '咖啡・茶房',
      tierDessert: '甜點・和菓子',
      tierBakery: '烘焙麵包',
      tierSweetsCafe: '甜點・烘焙・咖啡',
      cuisineLabel: '料理類型',
      cuisineAll: '全部料理',
      c_sushi: '壽司',
      c_kaiseki: '懷石・割烹',
      c_tempura_yakitori: '天婦羅・燒鳥',
      c_wagyu: '和牛・燒肉',
      c_noodles: '拉麵・蕎麥・烏龍',
      c_tonkatsu_regional: '炸豬排・鄉土名物',
      c_tofu_shojin: '豆腐・精進料理',
      c_curry: '咖哩・湯咖哩・印度香飯',
      c_euro: '法式・義式・西式',
      c_pizza: '手工披薩',
      c_chinese: '中華料理',
      c_izakaya: '居酒屋',
      c_sweets_cafe: '全部甜點・烘焙・茶・咖啡',
      c_dessert: '甜點・和菓子',
      c_bakery: '烘焙麵包',
      c_tea: '日本茶・抹茶茶房',
      c_coffee: '精品咖啡・喫茶店',
      dietaryLabel: '蔬食・純素',
      dietaryAll: '不限飲食',
      dietaryVegan: '純素 / 全植物菜單',
      dietaryVeg: '素食友善（含蛋奶素）',
      dietaryAny: '全部素食友善（含預約客製）',
      dietaryBadgeVegan: '純素友善',
      dietaryBadgeVeg: '素食菜單',
      dietaryBadgeReq: '可預約素食',
      dietaryPolicyTitle: '素食・純素與高湯說明',
      bookingLabel: '預約方式',
      bookingAll: '全部預約方式',
      diff_walkin: '現場排隊即可',
      diff_easy: '線上輕鬆訂位',
      diff_concierge: '飯店禮賓 / 電話代訂',
      diff_hard: '極難預約',
      diff_regulars: '熟客介紹制',
      hideRegulars: '隱藏熟客介紹制',
      includeRegulars: '包含熟客介紹制',
      dinedOnly: '已造訪',
      clearDining: '清除',
      done: '完成',
      anchorNearMe: '在我附近',
      anchorNearHotel: '下榻飯店周邊',
      anchorDropPin: '區域 / 插針',
      myHotelTag: '我的飯店',
      dropPinHint: '點擊地圖任意位置即可移動「預計前往」插針',
      plannedStop: '預計前往',
      chipWalkIn: '可現場排隊',
      chipEasy: '線上易訂',
      chipShortlist: '我的清單',
      chipLunch: '午餐',
      chipDinner: '晚餐',
      chipOpenToday: '今日營業（日本時間）',
      chipCasual: '職人日常 ($–$$)',
      chipFine: '星級饗宴 ($$$–$$$$)',
      chipSweetsCafe: '甜點・咖啡',
      verifyHours: '請確認營業',
      irregularClosed: '不定期休 · 請事先確認營業',
      japanOnlyBanner: '精選餐廳與甜點咖啡目前率先於日本上線（共 {n} 間名店）。',
      flyToJapanDining: '前往日本美食地圖 →',
      gpsLoading: '定位中...',
      gpsOutOfRegion: '您目前似乎不在日本境內。請跳轉至下榻飯店或選擇日本熱門美食街區：',
      gpsDenied: '無法取得您的位置。請選擇下榻飯店或日本熱門美食街區：',
      jumpToBaseHotel: '跳轉至下榻飯店',
      pickBaseHotelTitle: '選擇您的下榻飯店',
      pickBaseHotelDesc: '設定日本下榻飯店或溫泉旅館，快速探索步行與短程計程車可達的精選餐廳。',
      pickBaseHotelPlaceholder: '搜尋日本飯店或溫泉旅館...',
      setAsBaseHotel: '設為下榻飯店',
      isBaseHotel: '我的下榻飯店',
      baseHotelAdded: '已設為您的下榻飯店',
      baseHotelRemoved: '已取消下榻飯店設定',
      nearbyDiningTitle: '附近精選餐廳',
      tabWalkable: '步行可達 ≤1.2km',
      tabShortTaxi: '短程車程 ≤5km',
      noNearbyDining: '此範圍內暫無精選餐廳。',
      backTo: '返回',
      approxAreaBadge: '約略區域 · 預約後提供確切地址',
      approxAreaShort: '約略區域',
      taxiCardBtn: '計程車司機卡',
      conciergeBtn: '複製禮賓代訂信',
      reserveNow: '前往線上預約',
      tabelogBtn: '食べログ',
      etqCashOnly: '僅收現金',
      etqNoPerfume: '禁噴香水',
      etqFormal: '正式服裝 / 外套',
      etqNoPhotos: '禁止攝影',
      mealBreakfast: '早餐',
      mealLunch: '午餐',
      mealAfternoon: '下午茶',
      mealDinner: '晚餐',
      closedPrefix: '公休：',
      signatureDishesTitle: '招牌名菜',
      bookingStrategyTitle: '預約攻略',
      familyPolicyTitle: '兒童與親子政策',
      practicalNotesTitle: '用餐禮儀與實用提醒',
      nearestStaysTitle: '鄰近奢華飯店',
      bookingStatusLabel: '訂位進度',
      statusSaved: '想去',
      statusRequested: '已請禮賓代訂',
      statusBooked: '已訂妥',
      bookingDateLabel: '預定日期（選填）',
      bookingMealLabel: '餐期（選填）',
      bookingMealAny: '不限餐期',
      bookingMealBreakfast: '早餐',
      bookingMealLunch: '午餐',
      bookingMealAfternoon: '下午茶',
      bookingMealDinner: '晚餐',
      dinedBtn: '曾造訪過',
      dinedDoneBtn: '已造訪 ✓',
      removedDined: '已從美食護照移除',
      markedDined: '已蓋章收錄至您的美食護照！',
      taxiModalTitle: '計程車司機出示卡',
      taxiDriverPrompt: '運転手さん、こちらの住所までお願いします。',
      taxiAddressLabel: '住所 / 目的地日文地址',
      taxiOpenMaps: '於 Google 地圖開啟店家',
      taxiMagnifyBtn: '橫向放大顯示（給司機看）',
      taxiMagnifyShort: '放大',
      taxiMagnifyHint: '點擊橫向放大',
      taxiExitMagnify: '退出',
      hotelTaxiOpenMaps: '於 Google 地圖開啟飯店',
      backToHotelBtn: '回到飯店',
      backToHotelTitle: '帶我回下榻飯店',
      backToHotelPickHint: '請先選擇下榻飯店，即可一鍵開啟司機卡與 Google 地圖。',
      backToHotelTaxiAction: '計程車司機卡',
      backToHotelTaxiSub: '當地語言大字・支援橫向放大',
      backToHotelMapsAction: '在 Google 地圖開啟飯店',
      backToHotelMapsSub: '直接開啟飯店頁面與導航',
      backToHotelChange: '切換／新增',
      otsTodayLabel: '今日與已預訂餐廳',
      otsNearbyLabel: '附近精選推薦',
      otsWalkInNow: '免預約・今日營業',
      otsCoffeeTea: '咖啡・茶屋',
      otsSaved: '我的收藏',
      otsSetHotel: '設定下榻飯店',
      otsSetHotelSub: '釘選飯店以一鍵顯示計程車司機卡與步行距離',
      otsDetailsBtn: '飯店資訊',
      otsDirectionsBtn: '地圖導航',
      otsBookedEmpty: '尚未標記已訂位或禮賓待確認餐廳。',
      otsOpenShortlist: '開啟收藏清單',
      otsNearbyEmpty: '此範圍內暫無符合餐廳，可擴大搜尋半徑或清除條件。',
      otsExpandRadius: '擴大半徑',
      otsClearChips: '重設條件',
      otsTodayTag: '今日',
      otsNearbyCount: '間附近',
      otsBookedCount: '筆訂位',
      otsExitPlan: '返回規劃模式',
      offlinePackTitle: '下載離線旅程包',
      offlinePackSub: '離線保存計程車卡、378 間飯店與 598 間餐廳詳情',
      offlinePackSaving: '正在快取離線資料…',
      offlinePackReady: '離線旅程包已就緒',
      offlinePackSavedToast: '已快取離線旅程包，無網路也能開啟司機卡與行程！',
      offlinePackBtnShort: '下載離線包',
      offlinePackReadyShort: '已備妥離線包',
      taxiApproxWarning: '提醒：本店僅於預約確認後提供確切門牌地址，出發前請先與飯店禮賓部確認。',
      conciergeModalTitle: '飯店禮賓代訂範本',
      conciergeCopied: '已複製中英日文禮賓代訂請求！',
      conciergeCopyBtn: '複製禮賓代訂信',
      searchGroupHotels: '奢華飯店與溫泉旅館',
      searchGroupDining: '日本精選餐廳',
      searchNoResults: '找不到相符的飯店或餐廳',
      showingUnified: '顯示',
      hotelsWord: '間飯店',
      tablesWord: '間餐廳',
      sortDistance: '排序：距離最近',
      sortTabelog: '排序：食べログ 分數',
      sortMichelinStars: '排序：米其林星級',
      sortBookingEase: '排序：免預約 / 易訂優先',
      sortBookAhead: '排序：需提早預約優先',
      nearbySortDistance: '距離最近',
      nearbySortEasy: '免預約 / 易訂優先',
      nearbySortAdvance: '需提早預約優先',
      nearbySortRated: '評分最高',
      filterBookingLabel: '預約',
      filterTypeLabel: '類型',
      filterAll: '全部',
      chipHighEndShort: '頂級星級',
      chipCasualShort: '職人日常',
      chipCoffeeTeaShort: '咖啡・茶房',
      chipDessertShort: '甜點・和菓子',
      chipBakeryShort: '烘焙麵包',
      chipWalkInShort: '免預約排隊',
      chipEasyShort: '線上易訂',
      chipConciergeShort: '禮賓代訂',
      chipHardShort: '極難預約',
      chipRegularsShort: '熟客制',
      showAllNearby: '展開全部',
      showLessNearby: '收合清單',
      noMatchingNearby: '目前預約條件下暫無相符的附近餐廳。',
      resetBookingFilter: '顯示全部',
      listUnifiedTitle: '精選名錄清單',
      inViewWord: '筆在畫面中',
      withinRadiusWord: '於範圍內',
      diningPassportTitle: '精選美食護照',
      dinedTablesWord: '間名店已造訪',
      michelinStarsDined: '顆米其林星',
      tabelogAwardsDined: '座食べログ獎項',
      legendHotelsHead: '奢華旅宿',
      legendDiningHead: '日本精選餐廳',
      legendBaseHotel: '我的下榻飯店',
      legendP1: '殿堂級名店（三星 / 金獎）',
      legendP2: '星級名店（一至二星 / 銀銅獎）',
      legendP3: '職人日常與地方名店',
      legendDessert: '甜點・和菓子',
      legendBakery: '烘焙麵包',
      legendTea: '日本茶・抹茶茶房',
      legendCoffee: '精品咖啡・喫茶店',
      walkMin: '分鐘步行',
      taxiMin: '分鐘車程',
      fromHotel: '距',
      shortlistEmptyUnified: '尚未儲存任何飯店或餐廳。<br>點擊任一飯店或餐廳的愛心即可建立旅程清單。',
      p1Label: '殿堂級名店',
      p2Label: '星級饗宴',
      p3Label: '職人名店',
      p4Label: '地方名店',
      p5Label: '度假與秘境名店',
      bibGourmand: '必比登推介',
      michelinSelected: '米其林入選',
      greenStar: '米其林綠星',
      tabelogGold: '食べログ 金獎',
      tabelogSilver: '食べログ 銀獎',
      tabelogBronze: '食べログ 銅獎',
      tabelogHyaku: '食べログ 百名店',
      chefsGold: '主廚金獎'
    }
  };

  function dt() {
    return D_I18N[LANG] || D_I18N['en'];
  }

  // ── 2. CUISINE GROUPING & PRESET DISTRICTS ────────────────────
  var CUISINE_GROUPS = [
    { key: 'sushi', cats: ['sushi'], labelKey: 'c_sushi' },
    { key: 'kaiseki', cats: ['kaiseki-kappo'], labelKey: 'c_kaiseki' },
    { key: 'tempura_yakitori', cats: ['tempura', 'yakitori'], labelKey: 'c_tempura_yakitori' },
    { key: 'wagyu', cats: ['wagyu-yakiniku'], labelKey: 'c_wagyu' },
    { key: 'noodles', cats: ['ramen', 'soba-udon'], labelKey: 'c_noodles' },
    { key: 'tonkatsu_regional', cats: ['tonkatsu-yoshoku', 'unagi-fugu-crab', 'regional-specialty'], labelKey: 'c_tonkatsu_regional' },
    { key: 'tofu_shojin', cats: ['tofu-shojin'], labelKey: 'c_tofu_shojin' },
    { key: 'izakaya', cats: ['izakaya'], labelKey: 'c_izakaya' },
    { key: 'curry', cats: ['curry'], labelKey: 'c_curry' },
    { key: 'euro', cats: ['french', 'italian', 'spanish'], labelKey: 'c_euro' },
    { key: 'pizza', cats: ['pizza'], labelKey: 'c_pizza' },
    { key: 'chinese', cats: ['chinese-asian'], labelKey: 'c_chinese' },
    { key: 'sweets_cafe', cats: ['dessert-sweets', 'bakery-cafe', 'tea-salon', 'coffee-kissaten'], labelKey: 'c_sweets_cafe' },
    { key: 'dessert', cats: ['dessert-sweets'], labelKey: 'c_dessert' },
    { key: 'bakery', cats: ['bakery-cafe'], labelKey: 'c_bakery' },
    { key: 'tea', cats: ['tea-salon'], labelKey: 'c_tea' },
    { key: 'coffee', cats: ['coffee-kissaten'], labelKey: 'c_coffee' }
  ];

  var JAPAN_PRESETS = [
    { id: 'ginza', en: 'Ginza', zh: '銀座', lat: 35.6717, lng: 139.7649, zoom: 14 },
    { id: 'aoyama', en: 'Aoyama / Omotesando', zh: '青山・表參道', lat: 35.6652, lng: 139.7124, zoom: 14 },
    { id: 'nishiazabu', en: 'Nishiazabu / Roppongi', zh: '西麻布・六本木', lat: 35.6606, lng: 139.7267, zoom: 14 },
    { id: 'gion', en: 'Gion / Higashiyama', zh: '祇園・東山', lat: 35.0037, lng: 135.7756, zoom: 14 },
    { id: 'umeda', en: 'Umeda / Kitashinchi', zh: '梅田・北新地', lat: 34.6989, lng: 135.4976, zoom: 14 },
    { id: 'niseko', en: 'Niseko', zh: '二世古', lat: 42.8606, lng: 140.7018, zoom: 12 },
    { id: 'fukuoka', en: 'Fukuoka', zh: '福岡', lat: 33.5902, lng: 130.4017, zoom: 13 }
  ];

  var PLATFORM_URLS = {
    'tablecheck': { label: 'TableCheck', url: 'https://www.tablecheck.com/en/japan', domain: 'tablecheck.com' },
    'omakase': { label: 'OMAKASE', url: 'https://omakase.in/en/r', domain: 'omakase.in' },
    'tableall': { label: 'TABLEALL', url: 'https://www.tableall.com/restaurants', domain: 'tableall.com' },
    'pocket-concierge': { label: 'Pocket Concierge', url: 'https://www.pocket-concierge.jp/en/', domain: 'pocket-concierge.jp' },
    'ikyu': { label: 'Ikyu', url: 'https://restaurant.ikyu.com/', domain: 'ikyu.com' }
  };

  function getPlatformUrl(r, platformKey) {
    var info = PLATFORM_URLS[platformKey];
    if (!info) return null;
    if (r.platform_urls && r.platform_urls[platformKey]) {
      return { url: r.platform_urls[platformKey], isDirect: true };
    }
    if (r.reservation_url && info.domain && r.reservation_url.indexOf(info.domain) !== -1) {
      return { url: r.reservation_url, isDirect: true };
    }
    if (platformKey === 'omakase') {
      var q = r.japanese_name || r.name || '';
      if (q) {
        return { url: 'https://omakase.in/en/r?search_keywords=' + encodeURIComponent(q), isDirect: false };
      }
    }
    return { url: info.url, isDirect: false };
  }

  function getRestaurantMapsUrl(r) {
    if (r.google_place_id) {
      return 'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent((r.japanese_name || r.name) + (r.address_ja ? ' ' + r.address_ja : '')) +
        '&query_place_id=' + encodeURIComponent(r.google_place_id);
    }
    if (r.google_maps_url) {
      return r.google_maps_url;
    }
    return 'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent((r.japanese_name || r.name) + ' ' + (r.address_ja || r.address || r.city || ''));
  }

  function resolveHotelMapsUrl(prop) {
    if (typeof window.getHotelMapsUrl === 'function') {
      return window.getHotelMapsUrl(prop);
    }
    if (prop.google_place_id) {
      return 'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent((prop.local_name || prop.name) + ' ' + (prop.city || '')) +
        '&query_place_id=' + encodeURIComponent(prop.google_place_id);
    }
    if (prop.google_maps_url) {
      return prop.google_maps_url;
    }
    var parts = [prop.name, prop.city, prop.country].filter(Boolean);
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(parts.join(', '));
  }

  function getHotelTaxiPrompt(prop) {
    var c = (prop && prop.country) || '';
    if (c === 'Japan') return '運転手さん、こちらのホテルまでお願いします。';
    if (c === 'Taiwan') return '司機先生，麻煩載我到這間飯店，謝謝。';
    if (c === 'Thailand') return 'ช่วยไปส่งที่โรงแรมนี้ด้วยครับ/ค่ะ';
    if (c === 'South Korea') return '기사님, 이 호텔로 가주세요.';
    if (c === 'Vietnam') return 'Xin vui lòng đưa tôi đến khách sạn này.';
    if (c === 'Indonesia') return 'Tolong antar saya ke hotel ini.';
    if (c === 'Malaysia') return 'Sila bawa saya ke hotel ini.';
    if (c === 'Cambodia') return 'សូមជួយដឹកខ្ញុំទៅសណ្ឋាគារនេះផង។';
    if (c === 'Laos') return 'ກະລຸນາພາຂ້ອຍໄປໂຮງແຮມນີ້ແດ່.';
    return 'Please take me to this hotel.';
  }

  function getHotelLocalHeadline(prop) {
    if (prop.local_name) return prop.local_name;
    if (prop.japanese_name) return prop.japanese_name;
    if (prop.country === 'Taiwan' && prop.nameZh) {
      return prop.nameZh.replace(/\s*\([^)]*\)\s*$/, '').trim() || prop.name;
    }
    return prop.name;
  }

  var DINING_DATA_VERSION = '20261219c';
  var DINING_DETAIL_REGIONS = [
    'japan-tokyo',
    'japan-kyoto',
    'japan-osaka',
    'japan-other',
    'japan-kyushu',
    'japan-hokkaido',
    'japan-hakone',
    'japan-okinawa'
  ];

  // ── 3. STATE & ADDITIVE PERSISTENCE ───────────────────────────
  var diningState = {
    loaded: false,
    restaurants: [],
    restaurantsById: {},
    hotelsById: {},
    hotelToNearbyRestaurants: {},
    markers: {},
    detailRegionsLoaded: {},
    detailChunkPromises: {},
    allDetailsPromise: null,
    onTripSheetExpanded: false,

    // Dual-Mode Navigation
    journeyMode: localStorage.getItem('asia-luxury-journey-mode') === 'ontrip' ? 'ontrip' : 'plan',
    entityMode: (function() {
      var v = localStorage.getItem('asia-luxury-entity-mode');
      return (v === 'all' || v === 'hotels' || v === 'dining') ? v : 'all';
    })(),

    // Dining Filters (Plan Mode)
    tier: 'all',               // 'all' | 'apex' | 'fine' | 'casual'
    cuisineGroup: 'all',       // 'all' or CUISINE_GROUPS key
    dietaryFilter: 'all',      // 'all' | 'vegan' | 'vegetarian' | 'veg_any'
    bookingDiff: 'all',        // 'all' | 'walk-in' | 'easy-online' | 'concierge' | 'hard'
    hideRegularsOnly: false,
    dinedOnly: false,

    // On Trip Mode State
    onTripAnchor: 'near-hotel', // 'near-me' | 'near-hotel' | 'drop-pin'
    onTripRadiusKm: 0.8,        // 0.8 | 2.5 | 10
    activeBaseHotelId: null,
    userGps: null,              // { lat, lng, accuracy }
    plannedPin: null,           // { lat, lng, label }
    locateFocus: null,          // null | 'hotel' | 'location'
    onTripChips: {
      walkIn: false,
      easyOnline: false,
      myShortlist: false,
      lunch: false,
      dinner: false,
      openToday: false,
      casualCraft: false,
      fineDining: false,
      coffeeTea: false,
      sweetsCafe: false,
      includeRegulars: false
    },

    // Additive User Records (Never modifies existing hotel keys)
    baseHotelIds: (function() {
      try {
        var raw = JSON.parse(localStorage.getItem('asia-luxury-base-hotels') || '[]');
        return Array.isArray(raw) ? raw.map(Number).filter(Boolean) : [];
      } catch (e) { return []; }
    })(),
    bookingStatus: (function() {
      try {
        var raw = JSON.parse(localStorage.getItem('asia-luxury-restaurant-booking-status') || '{}');
        return raw && typeof raw === 'object' ? raw : {};
      } catch (e) { return {}; }
    })(),
    bookingMeta: (function() {
      try {
        var raw = JSON.parse(localStorage.getItem('asia-luxury-restaurant-booking-meta') || '{}');
        return raw && typeof raw === 'object' ? raw : {};
      } catch (e) { return {}; }
    })(),

    // Breadcrumb & Spotlight
    breadcrumb: null, // { type: 'hotel'|'restaurant', id, label }
    spotlightTarget: null, // { type, id, lat, lng }
    hotelNearbyTab: 'walkable', // 'walkable' | 'taxi'
    nearbyPropId: null,
    nearbyDiffFilter: [], // multi-select array of booking_difficulty keys; empty = All
    nearbySort: 'distance', // 'distance' | 'bookingEase' | 'bookAhead' | 'tabelog'
    nearbyExpanded: false,
    listTypeFilter: [], // multi-select array of dining type keys for List View; empty = All
    listDiffFilter: [] // multi-select array of booking_difficulty keys for List View; empty = All
  };

  // Build O(1) hotels lookup
  asiaLuxuryProperties.forEach(function(h) {
    diningState.hotelsById[h.id] = h;
  });

  // ── 4. SPATIAL UTILITIES ──────────────────────────────────────
  function haversineKm(lat1, lng1, lat2, lng2) {
    var R = 6371;
    var toRad = Math.PI / 180;
    var dLat = (lat2 - lat1) * toRad;
    var dLng = (lng2 - lng1) * toRad;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * toRad) * Math.cos(lat2 * toRad) *
            Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatHumanDistance(km) {
    if (km === null || km === undefined || isNaN(km)) return '';
    var t = dt();
    if (km <= 1.2) {
      var meters = Math.max(10, Math.round((km * 1000) / 10) * 10);
      var mins = Math.max(1, Math.round((km * 1000 * 1.3) / 80));
      return LANG === 'zh-TW'
        ? (meters + 'm \u00B7 \u6b65\u884c\u7d04 ' + mins + ' \u5206\u9418')
        : (meters + 'm \u00B7 ~' + mins + ' ' + t.walkMin);
    }
    var kmStr = km < 10 ? km.toFixed(1) : String(Math.round(km));
    var taxiMins = Math.max(4, Math.round(km * 3.5));
    return LANG === 'zh-TW'
      ? (kmStr + ' km \u00B7 \u8a08\u7a0b\u8eca\u7d04 ' + taxiMins + ' \u5206\u9418')
      : (kmStr + ' km \u00B7 ~' + taxiMins + ' ' + t.taxiMin);
  }

  function isWithinJapanBounds(lat, lng) {
    return lat >= 23.5 && lat <= 46.5 && lng >= 122.0 && lng <= 147.0;
  }

  function getJstWeekdayShort() {
    try {
      var fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tokyo', weekday: 'short' });
      return fmt.format(new Date()); // 'Sun','Mon','Tue','Wed','Thu','Fri','Sat'
    } catch (e) {
      var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      var jst = new Date(Date.now() + 9 * 3600 * 1000);
      return days[jst.getUTCDay()];
    }
  }

  function isRestaurantOpenTodayJst(r) {
    var closed = r.closed_days || [];
    if (!closed.length) return { open: true, irregular: false };
    var hasIrregular = closed.some(function(d) { return String(d).toLowerCase() === 'irregular'; });
    var today = getJstWeekdayShort().toLowerCase();
    var closedToday = closed.some(function(d) { return String(d).toLowerCase() === today; });
    return { open: !closedToday, irregular: hasIrregular };
  }

  function getRestName(r) {
    if (LANG === 'zh-TW') return r.nameZh || r.chinese_name || r.japanese_name || r.name;
    return r.name || r.restaurant_name;
  }

  var ZH_MAP_WARD_PREFIX_RE = /^(銀座一丁目|銀座歌舞伎座|銀座|東銀座|京橋|日本橋蠣殼町|日本橋|丸之內|大手町|日比谷|有樂町|東京丸之內四季飯店|東京|麻布台之丘|麻布十番|西麻布|南麻布|東麻布|元麻布|麻布|六本木中城|六本木|青山一丁目|南青山|北青山|青山|表參道|原宿|外苑前|廣尾|白金台|白金|惠比壽|代官山|中目黑|目黑|代代木公園|代代木上原|代代木|富谷|澀谷|渋谷|新宿御苑|新宿|神樂坂|飯田橋|神保町|神田|秋葉原|上野廣小路|上野|淺草|藏前|清澄白河|人形町|水天宮前|門前仲町|築地|月島|豐洲|品川|五反田|自由之丘|二子玉川|吉祥寺|下北澤|三軒茶屋|南阿佐谷|高圓寺|中野|池袋|谷中銀座|谷中|根津|湯島|本鄉|赤坂|永田町|虎之門|新橋|濱松町|田町|四谷|市谷|麴町|半藏門|京都河原町|京都柳馬場|京都下鴨神社|京都花背|京都|祇園|先斗町|河原町|烏丸|四條|嵐山|東山|南禪寺|岡崎|圓山公園|銀閣寺|金閣寺|上賀茂|下鴨|伏見|宇治|大阪空堀|大阪|梅田|北新地|心齋橋|難波|道頓堀|法善寺|本町|淀屋橋|中崎町|堀江|天王寺|福島|神戶北野|神戶|三宮|元町|奈良|金澤|名古屋|札幌|小樽|函館|福岡|博多|天神|藥院|中洲|廣島|仙台|輕井澤|箱根|鎌倉|橫濱|那霸|沖繩)$/;
  var ZH_MAP_TAGLINE_RE = /^(1[89]\d\d|20\d\d|百年|兩百年|三百年|古法|傳統|現代|前衛|古典|劇場|旗艦|世界|日本|全國|東京|京都|大阪|札幌|北海道|沖繩|宇治|一星|二星|三星|米其林|頂級|極致|奢華|秘境|大人系|天然|現做|手工|手沖|稀有|盆栽|無添加|無泡打粉|套餐式|雞白湯|奧久慈|A5|煉抹茶|隈研吾|12樓|目黑川畔|巴黎|比利時|法式|義式|義大利|西班牙|創意|創新|中華|和食|懷石|割烹|洋食|炸豬排咖哩|花園現烤|炭烤|雲朵|濃厚|法式餐廳|義式餐廳|法式創新料理|甜點|巧克力|沙龍|名店|發源|始祖|元祖|本家)/;

  function getRestMapLabel(r) {
    if (LANG === 'zh-TW') {
      var raw = String(r.nameZh || r.chinese_name || r.japanese_name || r.name || '').trim();
      var cleaned = raw
        .replace(/\s*\([^)]*\)\s*$/, '')
        .replace(/\uFF08[^\uFF09]*\uFF09/g, ' ')
        .trim();
      var tokens = cleaned.split(/\s+/).filter(Boolean);
      if (!tokens.length) return raw;

      var locTokens = [r.neighborhood_zh, r.city_zh, r.prefecture_zh].filter(Boolean);
      while (tokens.length >= 2 && (ZH_MAP_WARD_PREFIX_RE.test(tokens[0]) || locTokens.indexOf(tokens[0]) !== -1)) {
        tokens.shift();
      }
      if (tokens.length >= 3 && tokens[0] === 'GINZA' && tokens[1] === 'SIX') {
        tokens = tokens.slice(2);
      }
      if (tokens.length >= 2 && tokens[0] === '\u8cc7\u751f\u5802' && /[A-Za-z]/.test(tokens[1])) {
        tokens.shift();
      }

      var kept = [];
      var hasLatin = false;
      for (var i = 0; i < tokens.length; i++) {
        var tok = tokens[i];
        var isLatin = /^[A-Za-z\u00C0-\u00FF0-9'\u2019&.\-]+$/.test(tok) && !/^(1[89]\d\d|20\d\d|12\u6a13|A5)$/.test(tok);
        if (i > 0) {
          if (ZH_MAP_TAGLINE_RE.test(tok)) break;
          if (hasLatin && !isLatin && tok.length >= 3 && /[\u4e00-\u9fff]/.test(tok)) break;
          if (kept.length >= 1 && tok.length >= 6 && /[\u4e00-\u9fff]/.test(tok)) break;
          if (tok === '\u5e74' || /^\d+\u6a13/.test(tok)) break;
        }
        kept.push(tok);
        if (isLatin) hasLatin = true;
      }

      var out = kept.join(' ').trim();
      if (out.length > 8 && /\s+(銀座本店|京都本店|本店)$/.test(out)) {
        out = out.replace(/\s+(銀座本店|京都本店|本店)$/, '').trim();
      }
      return out || raw;
    }

    var en = String(r.name || r.restaurant_name || '').trim();
    if (en.length > 20) {
      en = en
        .replace(/\s+da Massimo Bottura(\s+Tokyo)?$/i, ' Tokyo')
        .replace(/\s+(Ginza Honten|Tokyo Midtown|Kyoto Honten|Karahori Kura Honten|Fruit Parlor)$/i, '')
        .trim();
    }
    return en;
  }

  function estimatePinLabelMetrics(text, mobile) {
    var str = String(text || '');
    var cjkW = mobile ? 9.6 : 10.6;
    var latinW = mobile ? 5.9 : 6.5;
    var narrowW = mobile ? 3.5 : 3.9;
    var w = 0;
    for (var i = 0; i < str.length; i++) {
      var code = str.charCodeAt(i);
      if (code >= 0x2E80) {
        w += cjkW;
      } else if (' ilI1.,\'`:;!|'.indexOf(str[i]) !== -1) {
        w += narrowW;
      } else {
        w += latinW;
      }
    }
    var padX = mobile ? 12 : 14;
    var maxW = mobile ? 112 : 132;
    return {
      w: Math.max(26, Math.min(maxW, Math.ceil(w + padX))),
      h: mobile ? 16 : 18
    };
  }

  function getRestaurantMedallionSize(r) {
    var meta = getDiningStyleMeta(r);
    var isDined = !!state.stays[r.id];
    return isDined ? 29 : (meta.kind !== 'savory' ? (r.pillar <= 2 ? 26 : 24) : (r.pillar === 1 ? 28 : r.pillar === 2 ? 25 : 23));
  }

  function getRestCuisine(r) {
    return LANG === 'zh-TW' ? (r.cuisine_zh || r.cuisine_type) : (r.cuisine_type || r.cuisine_zh);
  }

  function getRestLocation(r) {
    if (LANG === 'zh-TW') {
      var partsZh = [r.neighborhood_zh || r.neighborhood, r.city_zh || r.city, r.prefecture_zh || r.prefecture].filter(Boolean);
      return partsZh.filter(function(v, i, a) { return a.indexOf(v) === i; }).join(' \u00B7 ');
    }
    var partsEn = [r.neighborhood, r.city, r.prefecture].filter(Boolean);
    return partsEn.filter(function(v, i, a) { return a.indexOf(v) === i; }).join(', ');
  }

  function getPillarClass(pillar) {
    if (pillar === 1) return 'p1';
    if (pillar === 2) return 'p2';
    return 'p3';
  }

  function getDiningVisualKind(r) {
    var cat = r && r.cuisine_category;
    if (cat === 'dessert-sweets') return 'dessert';
    if (cat === 'bakery-cafe') return 'bakery';
    if (cat === 'tea-salon') return 'tea';
    if (cat === 'coffee-kissaten') return 'coffee';
    return 'savory';
  }

  function isSweetCafe(r) {
    return getDiningVisualKind(r) !== 'savory';
  }

  function getDiningStyleMeta(r) {
    var kind = getDiningVisualKind(r);
    var pCls = getPillarClass(r.pillar);
    if (kind === 'dessert') {
      return { kind: 'dessert', pinClass: 'kind-dessert ' + pCls, dotClass: 'kind-dessert', heroClass: 'dining-dessert', color: '#9D2A5E', icon: 'fa-cake-candles' };
    }
    if (kind === 'bakery') {
      return { kind: 'bakery', pinClass: 'kind-bakery ' + pCls, dotClass: 'kind-bakery', heroClass: 'dining-bakery', color: '#B86B27', icon: 'fa-bread-slice' };
    }
    if (kind === 'tea') {
      return { kind: 'tea', pinClass: 'kind-tea ' + pCls, dotClass: 'kind-tea', heroClass: 'dining-tea', color: '#3D6B4A', icon: 'fa-leaf' };
    }
    if (kind === 'coffee') {
      return { kind: 'coffee', pinClass: 'kind-coffee ' + pCls, dotClass: 'kind-coffee', heroClass: 'dining-coffee', color: '#6B4423', icon: 'fa-mug-hot' };
    }
    return {
      kind: 'savory',
      pinClass: pCls,
      dotClass: pCls,
      heroClass: 'dining-' + pCls,
      color: pCls === 'p1' ? '#B8292F' : pCls === 'p2' ? '#D95D39' : '#C98A24',
      icon: r.pillar === 1 ? 'fa-star' : 'fa-utensils'
    };
  }

  function getPillarLabel(pillar) {
    var t = dt();
    if (pillar === 1) return t.p1Label;
    if (pillar === 2) return t.p2Label;
    if (pillar === 3) return t.p3Label;
    if (pillar === 4) return t.p4Label;
    return t.p5Label;
  }

  function getDifficultyLabel(diff) {
    var t = dt();
    var mapDiff = {
      'walk-in': t.diff_walkin,
      'easy-online': t.diff_easy,
      'concierge': t.diff_concierge,
      'hard': t.diff_hard,
      'regulars-only': t.diff_regulars
    };
    return mapDiff[diff] || diff;
  }

  function getBookingEaseRank(diff) {
    var ranks = { 'walk-in': 1, 'easy-online': 2, 'concierge': 3, 'hard': 4, 'regulars-only': 5 };
    return ranks[diff] || 6;
  }

  function getBookAheadRank(diff) {
    var ranks = { 'hard': 1, 'concierge': 2, 'regulars-only': 3, 'easy-online': 4, 'walk-in': 5 };
    return ranks[diff] || 6;
  }

  var DINING_TYPE_CHIPS = [
    { key: 'high_end', labelKey: 'chipHighEndShort', icon: 'fa-star' },
    { key: 'casual', labelKey: 'chipCasualShort', icon: 'fa-utensils' },
    { key: 'coffee_tea', labelKey: 'chipCoffeeTeaShort', icon: 'fa-mug-hot' },
    { key: 'dessert', labelKey: 'chipDessertShort', icon: 'fa-cake-candles' },
    { key: 'bakery', labelKey: 'chipBakeryShort', icon: 'fa-bread-slice' }
  ];

  function matchesDiningTypeKey(r, key) {
    if (!key || key === 'all') return true;
    if (key === 'high_end') return !isSweetCafe(r) && (r.pillar === 1 || r.pillar === 2);
    if (key === 'apex') return r.pillar === 1;
    if (key === 'fine') return r.pillar === 2;
    if (key === 'casual') return !isSweetCafe(r) && r.pillar >= 3;
    if (key === 'coffee_tea') return r.cuisine_category === 'coffee-kissaten' || r.cuisine_category === 'tea-salon';
    if (key === 'dessert') return r.cuisine_category === 'dessert-sweets';
    if (key === 'bakery') return r.cuisine_category === 'bakery-cafe';
    if (key === 'sweets_cafe') return isSweetCafe(r);
    return true;
  }

  var BOOKING_DIFF_CHIPS = [
    { key: 'walk-in', labelKey: 'chipWalkInShort', icon: 'fa-person-walking' },
    { key: 'easy-online', labelKey: 'chipEasyShort', icon: 'fa-bolt' },
    { key: 'concierge', labelKey: 'chipConciergeShort', icon: 'fa-bell-concierge' },
    { key: 'hard', labelKey: 'chipHardShort', icon: 'fa-fire' },
    { key: 'regulars-only', labelKey: 'chipRegularsShort', icon: 'fa-key' }
  ];

  function toggleDiffSelection(arr, key) {
    if (key === 'all') return [];
    var next = arr.slice();
    var idx = next.indexOf(key);
    if (idx !== -1) next.splice(idx, 1);
    else next.push(key);
    return next;
  }

  function getBookingStatus(restId) {
    return diningState.bookingStatus[String(restId)] || 'saved';
  }

  function getBookingMeta(restId) {
    var m = diningState.bookingMeta[String(restId)];
    if (!m || typeof m !== 'object') return { bookingDate: '', mealPeriod: '' };
    return {
      bookingDate: typeof m.bookingDate === 'string' && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(m.bookingDate) ? m.bookingDate : '',
      mealPeriod: (m.mealPeriod === 'breakfast' || m.mealPeriod === 'lunch' || m.mealPeriod === 'afternoon' || m.mealPeriod === 'dinner') ? m.mealPeriod : ''
    };
  }

  function saveBookingStorage() {
    localStorage.setItem('asia-luxury-restaurant-booking-status', JSON.stringify(diningState.bookingStatus));
    localStorage.setItem('asia-luxury-restaurant-booking-meta', JSON.stringify(diningState.bookingMeta));
  }

  function syncBookingToCloud(restId) {
    if (!state.user || !window.AsiaLuxuryCloud) return;
    var status = getBookingStatus(restId);
    var meta = getBookingMeta(restId);
    if (status === 'saved' && !meta.bookingDate && !meta.mealPeriod) {
      if (typeof window.AsiaLuxuryCloud.deleteBookingStatus === 'function') {
        window.AsiaLuxuryCloud.deleteBookingStatus(restId).catch(function(err) {
          if (typeof handleCloudWriteError === 'function') handleCloudWriteError(err);
        });
      }
      return;
    }
    if (typeof window.AsiaLuxuryCloud.upsertBookingStatus === 'function') {
      window.AsiaLuxuryCloud.upsertBookingStatus(restId, {
        status: status,
        bookingDate: meta.bookingDate,
        mealPeriod: meta.mealPeriod
      }).catch(function(err) {
        if (typeof handleCloudWriteError === 'function') handleCloudWriteError(err);
      });
    }
  }

  function setBookingStatus(restId, status) {
    var cleanStatus = (status === 'requested' || status === 'booked') ? status : 'saved';
    if (cleanStatus === 'saved') {
      delete diningState.bookingStatus[String(restId)];
    } else {
      diningState.bookingStatus[String(restId)] = cleanStatus;
    }
    saveBookingStorage();
    syncBookingToCloud(restId);
    renderBookingStatusBox(restId);
    renderShortlist();
    renderOnTripSheet();
  }

  function setBookingMeta(restId, patch) {
    var key = String(restId);
    var cur = getBookingMeta(restId);
    var nextDate = patch && typeof patch.bookingDate === 'string'
      ? (/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(patch.bookingDate.trim()) ? patch.bookingDate.trim() : '')
      : cur.bookingDate;
    var nextMeal = patch && typeof patch.mealPeriod === 'string'
      ? ((patch.mealPeriod === 'breakfast' || patch.mealPeriod === 'lunch' || patch.mealPeriod === 'afternoon' || patch.mealPeriod === 'dinner') ? patch.mealPeriod : '')
      : cur.mealPeriod;
    if (!nextDate && !nextMeal) {
      delete diningState.bookingMeta[key];
    } else {
      diningState.bookingMeta[key] = { bookingDate: nextDate, mealPeriod: nextMeal };
    }
    saveBookingStorage();
    syncBookingToCloud(restId);
    renderShortlist();
    renderOnTripSheet();
  }

  function saveBaseHotels() {
    localStorage.setItem('asia-luxury-base-hotels', JSON.stringify(diningState.baseHotelIds));
  }

  function clearActiveSearchQuery() {
    if (!(state.searchQuery || '').trim()) return false;
    state.searchQuery = '';
    var sInput = document.getElementById('search-input');
    if (sInput) sInput.value = '';
    var sClear = document.getElementById('search-clear');
    if (sClear) sClear.classList.remove('visible');
    var dd = document.getElementById('global-search-dropdown');
    if (dd) {
      dd.classList.remove('open');
      dd.setAttribute('aria-hidden', 'true');
    }
    return true;
  }

  function toggleBaseHotel(hotelId) {
    var idx = diningState.baseHotelIds.indexOf(hotelId);
    var clearedSearch = false;
    var previousIds = diningState.baseHotelIds.slice();
    if (idx > -1) {
      diningState.baseHotelIds.splice(idx, 1);
      if (diningState.activeBaseHotelId === hotelId) {
        diningState.activeBaseHotelId = diningState.baseHotelIds[0] || null;
      }
      if (state.user && window.AsiaLuxuryCloud && typeof window.AsiaLuxuryCloud.removeBaseHotel === 'function') {
        window.AsiaLuxuryCloud.removeBaseHotel(hotelId, diningState.activeBaseHotelId).catch(function(err) {
          if (typeof handleCloudWriteError === 'function') handleCloudWriteError(err);
        });
      }
      showToast(dt().baseHotelRemoved);
    } else {
      diningState.baseHotelIds.unshift(hotelId);
      diningState.activeBaseHotelId = hotelId;
      clearedSearch = clearActiveSearchQuery();
      if (state.user && window.AsiaLuxuryCloud && typeof window.AsiaLuxuryCloud.setBaseHotel === 'function') {
        window.AsiaLuxuryCloud.setBaseHotel(hotelId, true, previousIds).catch(function(err) {
          if (typeof handleCloudWriteError === 'function') handleCloudWriteError(err);
        });
      }
      showToast(dt().baseHotelAdded);
    }
    saveBaseHotels();
    if (state.currentProperty && state.currentProperty.id === hotelId) {
      renderHotelBaseButton(state.currentProperty);
    }
    renderShortlist();
    renderOnTripBar();
    refreshBaseHotelBeacons();
    if (window.AsiaLuxuryConcierge && typeof window.AsiaLuxuryConcierge.refreshLanguage === 'function') {
      window.AsiaLuxuryConcierge.refreshLanguage();
    }
    if (clearedSearch || (diningState.journeyMode === 'ontrip' && diningState.onTripAnchor === 'near-hotel')) {
      applyFilters(false);
    }
  }

  function getActiveAnchorPoint() {
    if (diningState.journeyMode !== 'ontrip') return null;
    if (diningState.onTripAnchor === 'near-me' && diningState.userGps && isWithinJapanBounds(diningState.userGps.lat, diningState.userGps.lng)) {
      return { lat: diningState.userGps.lat, lng: diningState.userGps.lng, label: dt().anchorNearMe };
    }
    if (diningState.onTripAnchor === 'near-hotel') {
      var bid = diningState.activeBaseHotelId || diningState.baseHotelIds[0];
      if (!bid) {
        // Fallback to first shortlisted Japan hotel if available
        for (var i = 0; i < state.shortlist.length; i++) {
          var h = diningState.hotelsById[state.shortlist[i]];
          if (h && h.country === 'Japan') { bid = h.id; break; }
        }
      }
      var bh = bid ? diningState.hotelsById[bid] : null;
      if (bh) return { lat: bh.lat, lng: bh.lng, label: getPropName(bh), hotelId: bh.id };
    }
    if (diningState.onTripAnchor === 'drop-pin' && diningState.plannedPin) {
      return diningState.plannedPin;
    }
    return null;
  }

  // ── 5. MAP LAYERS (CLUSTERS, PROGRESSIVE DISCLOSURE, OVERLAYS) ─
  var restaurantClusterGroup = L.markerClusterGroup({
    maxClusterRadius: 50,
    disableClusteringAtZoom: 13,
    spiderfyOnMaxZoom: true,
    showCoverageOnHover: false,
    iconCreateFunction: function(cluster) {
      var count = cluster.getChildCount();
      var sizeCls = count >= 30 ? 'dc-lg' : count >= 10 ? 'dc-md' : 'dc-sm';
      var dim = count >= 30 ? 48 : count >= 10 ? 42 : 36;
      return L.divIcon({
        html: '<div><span>' + count + '</span></div>',
        className: 'marker-cluster dining-cluster ' + sizeCls,
        iconSize: L.point(dim, dim)
      });
    }
  });
  map.addLayer(restaurantClusterGroup);

  var diningDirectLayer = L.layerGroup().addTo(map);
  var anchorOverlayLayer = L.layerGroup().addTo(map);
  var spotlightLayer = L.layerGroup().addTo(map);

  function createRestaurantIcon(r, opts) {
    opts = opts || {};
    var meta = getDiningStyleMeta(r);
    var isDined = !!state.stays[r.id];
    var isSaved = state.shortlist.indexOf(r.id) !== -1;
    var isPushpin = state.pinStyle === 'pushpin';
    var dimmedCls = opts.dimmed ? ' marker-dimmed' : '';

    if (opts.compact) {
      var dotSize = (r.pillar === 1 || isDined) ? 13 : 11;
      return L.divIcon({
        className: 'dining-pin-wrap' + dimmedCls,
        html: '<div class="dining-dot-compact ' + meta.dotClass + (isDined ? ' is-dined' : '') + '"></div>',
        iconSize: [dotSize, dotSize],
        iconAnchor: [dotSize / 2, dotSize / 2],
        tooltipAnchor: [0, -(dotSize / 2 + 4)]
      });
    }

    var glyph = '<i class="fas ' + meta.icon + '"></i>';
    if (isDined) {
      glyph = '<i class="fas ' + (isPushpin ? 'fa-thumbtack' : 'fa-check') + '"></i>';
    }

    var medSize = getRestaurantMedallionSize(r);
    var medCls = 'dining-medallion ' + meta.pinClass +
      (isDined ? (' is-dined' + (isPushpin ? ' is-pushpin' : '')) : '') +
      (isSaved ? ' is-shortlisted' : '');

    var labelPos = opts.labelPos || 'b';
    var labelHTML = opts.showLabel
      ? ('<div class="dining-pin-label pos-' + labelPos + '">' + escapeHtml(getRestMapLabel(r)) + '</div>')
      : '';

    return L.divIcon({
      className: 'dining-pin-wrap' + dimmedCls,
      html: '<div class="' + medCls + '">' + glyph + '</div>' + labelHTML,
      iconSize: [medSize, medSize],
      iconAnchor: [medSize / 2, medSize / 2],
      tooltipAnchor: [0, -(medSize / 2 + 4)]
    });
  }

  function buildRestaurantTooltipHTML(r) {
    var t = dt();
    var meta = getDiningStyleMeta(r);
    var isDined = !!state.stays[r.id];
    var dotColor = isDined ? '#0A6C4D' : meta.color;
    var metaParts = [];

    if (r.michelin_stars > 0) {
      metaParts.push('<span class="aht-star">' + '\u2605'.repeat(r.michelin_stars) + '</span>');
    } else if (r.michelin_award === 'bib-gourmand') {
      metaParts.push('<span class="aht-star">' + escapeHtml(t.bibGourmand) + '</span>');
    }
    metaParts.push(escapeHtml(getRestCuisine(r)));
    if (r.price_range) {
      metaParts.push(escapeHtml(r.price_range));
    }
    if (r.tabelog_score) {
      metaParts.push('<span class="aht-score">' + escapeHtml(t.tabelogBtn) + ' ' + r.tabelog_score.toFixed(2) + '</span>');
    }

    var anchor = getActiveAnchorPoint();
    if (anchor) {
      var km = haversineKm(anchor.lat, anchor.lng, r.lat, r.lng);
      metaParts.push(escapeHtml(formatHumanDistance(km)));
    } else {
      var loc = getRestLocation(r);
      if (loc) metaParts.push(escapeHtml(loc));
    }

    if (isDined) {
      metaParts.push('<span class="aht-visited">\u2713 ' + escapeHtml(t.dinedDoneBtn.replace(/\s*\u2713$/, '')) + '</span>');
    }

    return '<div class="aht-head">' +
        '<span class="aht-dot" style="background:' + dotColor + '"></span>' +
        '<span class="aht-title">' + escapeHtml(getRestName(r)) + '</span>' +
      '</div>' +
      '<div class="aht-meta">' + metaParts.join('<span class="aht-sep">\u00B7</span>') + '</div>';
  }

  function buildRestaurantPopupHTML(r) {
    var t = dt();
    var meta = getDiningStyleMeta(r);
    var accentColor = meta.color;
    var isDined = !!state.stays[r.id];
    var badges = '';
    if (r.michelin_stars > 0) {
      badges += '<span class="rd-badge michelin-star">' + '\u2605'.repeat(r.michelin_stars) + '</span>';
    } else if (r.michelin_award === 'bib-gourmand') {
      badges += '<span class="rd-badge michelin-bib">' + t.bibGourmand + '</span>';
    }
    if (r.tabelog_score) {
      badges += '<span class="rd-badge tabelog-score">Tabelog ' + r.tabelog_score.toFixed(2) + '</span>';
    }
    badges += buildDietaryBadgeHTML(r);
    badges += '<span class="diff-pill ' + escapeHtml(r.booking_difficulty) + '">' + escapeHtml(getDifficultyLabel(r.booking_difficulty)) + '</span>';

    var anchor = getActiveAnchorPoint();
    var distLine = '';
    if (anchor) {
      var km = haversineKm(anchor.lat, anchor.lng, r.lat, r.lng);
      distLine = '<div style="font-size:11px;font-weight:700;color:#142038;margin-bottom:7px;">' +
        '<i class="fas fa-walking" style="color:' + accentColor + ';margin-right:4px;"></i>' + escapeHtml(formatHumanDistance(km)) + '</div>';
    }

    return '<div class="popup-content">' +
      '<div class="popup-accent' + (isDined ? ' is-visited' : '') + '" style="background:' + accentColor + '"></div>' +
      '<h3>' + escapeHtml(getRestName(r)) + '</h3>' +
      '<div class="popup-city">' + escapeHtml(getRestCuisine(r)) + ' \u00B7 ' + escapeHtml(r.price_range || '') + ' \u00B7 ' + escapeHtml(getRestLocation(r)) + '</div>' +
      distLine +
      '<div class="popup-badges">' + badges + '</div>' +
      '<div class="popup-actions">' +
        '<button class="view-btn" onclick="openDetail(' + r.id + ', true)">' + getT().viewDetails + '</button>' +
        '<button type="button" class="popup-been-btn' + (isDined ? ' active' : '') + '" onclick="toggleBeenThere(' + r.id + ', this)">' +
          '<i class="fas ' + (isDined ? (state.pinStyle === 'pushpin' ? 'fa-thumbtack' : 'fa-check') : meta.icon) + '"></i> ' +
          (isDined ? t.dinedDoneBtn : t.dinedBtn) +
        '</button>' +
      '</div>' +
    '</div>';
  }

  function buildDietaryBadgeHTML(r) {
    if (!r || !r.dietary_tier) return '';
    var t = dt();
    if (r.dietary_tier === 'vegan') {
      return '<span class="rd-badge dietary-vegan"><i class="fas fa-seedling"></i> ' + escapeHtml(t.dietaryBadgeVegan) + '</span>';
    }
    if (r.dietary_tier === 'vegetarian') {
      return '<span class="rd-badge dietary-vegetarian"><i class="fas fa-leaf"></i> ' + escapeHtml(t.dietaryBadgeVeg) + '</span>';
    }
    if (r.dietary_tier === 'veg-on-request') {
      return '<span class="rd-badge dietary-request"><i class="fas fa-leaf"></i> ' + escapeHtml(t.dietaryBadgeReq) + '</span>';
    }
    return '';
  }

  // ── 6. FILTER MATCHING FOR RESTAURANTS ────────────────────────
  function matchesCuisineGroup(r, groupKey) {
    if (!groupKey || groupKey === 'all') return true;
    for (var i = 0; i < CUISINE_GROUPS.length; i++) {
      if (CUISINE_GROUPS[i].key === groupKey) {
        return CUISINE_GROUPS[i].cats.indexOf(r.cuisine_category) !== -1;
      }
    }
    return true;
  }

  function matchesDietaryFilter(r, filterKey) {
    if (!filterKey || filterKey === 'all') return true;
    var tier = r.dietary_tier || '';
    if (filterKey === 'vegan') return tier === 'vegan';
    if (filterKey === 'vegetarian') return tier === 'vegan' || tier === 'vegetarian';
    if (filterKey === 'veg_any') return tier === 'vegan' || tier === 'vegetarian' || tier === 'veg-on-request';
    return true;
  }

  function matchesSearchRestaurant(r, q) {
    if (!q) return true;
    var fields = [
      r.name, r.restaurant_name, r.nameZh, r.chinese_name, r.japanese_name,
      r.neighborhood, r.neighborhood_zh, r.city, r.city_zh,
      r.prefecture, r.prefecture_zh, r.cuisine_type, r.cuisine_zh, r.region,
      r.dietary_tier, r.dietary_note, r.dietary_note_zh
    ];
    if (r.signature_dishes) fields = fields.concat(r.signature_dishes);
    if (r.signature_dishes_zh) fields = fields.concat(r.signature_dishes_zh);
    return fields.some(function(f) {
      return f && String(f).toLowerCase().indexOf(q) !== -1;
    });
  }

  function matchesRestaurantFilter(r) {
    // Geography filters from Sidebar (Country / Region)
    if (state.filters.country.size > 0 && !state.filters.country.has('Japan')) return false;
    if (state.filters.region.size > 0 && !state.filters.region.has(r.region)) return false;

    // Global Search
    var q = (state.searchQuery || '').trim().toLowerCase();
    if (q && !matchesSearchRestaurant(r, q)) return false;

    // Cuisine Group & Dietary Filter (shared between Plan and On Trip)
    if (!matchesCuisineGroup(r, diningState.cuisineGroup)) return false;
    if (!matchesDietaryFilter(r, diningState.dietaryFilter)) return false;

    if (diningState.journeyMode === 'ontrip') {
      var oc = diningState.onTripChips;
      var isSaved = state.shortlist.indexOf(r.id) !== -1;

      // Default hide regulars-only in On Trip unless shortlisted or explicitly included
      if (r.booking_difficulty === 'regulars-only' && !isSaved && !oc.includeRegulars) return false;

      if (oc.myShortlist && !isSaved) return false;
      if (oc.walkIn || oc.easyOnline) {
        var matchBookingChip = (oc.walkIn && r.booking_difficulty === 'walk-in') ||
          (oc.easyOnline && r.booking_difficulty === 'easy-online');
        if (!matchBookingChip) return false;
      }
      if (oc.lunch && (!r.meal_periods || r.meal_periods.indexOf('lunch') === -1)) return false;
      if (oc.dinner && (!r.meal_periods || r.meal_periods.indexOf('dinner') === -1)) return false;
      if (oc.openToday && !isRestaurantOpenTodayJst(r).open) return false;
      if (oc.casualCraft || oc.fineDining) {
        var matchPriceChip = (oc.casualCraft && (r.price_range === '$' || r.price_range === '$$')) ||
          (oc.fineDining && (r.price_range === '$$$' || r.price_range === '$$$$'));
        if (!matchPriceChip) return false;
      }
      if (oc.coffeeTea && !matchesDiningTypeKey(r, 'coffee_tea')) return false;
      if (oc.sweetsCafe && !isSweetCafe(r)) return false;

      // Radius filter around active On Trip anchor
      var anchor = getActiveAnchorPoint();
      if (anchor) {
        var dist = haversineKm(anchor.lat, anchor.lng, r.lat, r.lng);
        if (dist > diningState.onTripRadiusKm) return false;
      }
      return true;
    }

    // Plan Mode Filters
    if (diningState.tier !== 'all' && !matchesDiningTypeKey(r, diningState.tier)) return false;

    if (diningState.bookingDiff !== 'all' && r.booking_difficulty !== diningState.bookingDiff) return false;
    if (diningState.hideRegularsOnly && r.booking_difficulty === 'regulars-only' && state.shortlist.indexOf(r.id) === -1) return false;
    if (diningState.dinedOnly && !state.stays[r.id]) return false;

    return true;
  }

  function hasExplicitDiningNarrowing() {
    if (diningState.journeyMode === 'ontrip') return true;
    return diningState.tier !== 'all' ||
      diningState.cuisineGroup !== 'all' ||
      diningState.dietaryFilter !== 'all' ||
      diningState.bookingDiff !== 'all' ||
      diningState.dinedOnly ||
      Boolean((state.searchQuery || '').trim());
  }

  function shouldShowRestaurants() {
    if (diningState.journeyMode === 'ontrip') return true;
    return diningState.entityMode === 'all' || diningState.entityMode === 'dining';
  }

  function shouldHideHotelCluster() {
    if (diningState.journeyMode === 'ontrip') return true;
    return diningState.entityMode === 'dining';
  }

  // ── 7. RENDERING RESTAURANTS WITH ZOOM PROGRESSIVE DISCLOSURE ─
  function renderDiningMarkers() {
    if (!diningState.loaded || !shouldShowRestaurants()) {
      restaurantClusterGroup.clearLayers();
      diningDirectLayer.clearLayers();
      diningState._lastClusterKey = '';
      updateJapanEmptyPill(0);
      return [];
    }

    var zoom = map.getZoom();
    var narrowed = hasExplicitDiningNarrowing();
    var matched = diningState.restaurants.filter(matchesRestaurantFilter);
    var spotlight = diningState.spotlightTarget;
    var useDirect = (zoom >= 13 || !!spotlight);

    // Determine Spotlight proximity set
    var spotlightIds = null;
    if (spotlight) {
      spotlightIds = {};
      if (spotlight.type === 'restaurant') spotlightIds[spotlight.id] = true;
      matched.forEach(function(r) {
        if (haversineKm(spotlight.lat, spotlight.lng, r.lat, r.lng) <= 1.5) {
          spotlightIds[r.id] = true;
        }
      });
    }

    // Collision-aware 4-direction label tracking for zoom >= 14
    var placedLabelBoxes = [];
    var showLabelsAtZoom = zoom >= 14;
    var viewBounds = showLabelsAtZoom ? map.getBounds().pad(0.06) : null;
    var mobileView = isMobile();
    var mapSize = map.getSize();
    var mapW = mapSize ? mapSize.x : window.innerWidth;
    var mapH = mapSize ? mapSize.y : window.innerHeight;
    var safeTop = mobileView ? 64 : 58;
    var safeBottom = mobileView ? 34 : 26;
    var labelPad = zoom >= 16.5 ? 1 : 2;

    // Sort so Pillar 1 & shortlisted/dined get label priority at high zoom
    var ordered = matched.slice().sort(function(a, b) {
      var pa = (state.stays[a.id] ? -2 : 0) + (state.shortlist.indexOf(a.id) !== -1 ? -1 : 0) + a.pillar;
      var pb = (state.stays[b.id] ? -2 : 0) + (state.shortlist.indexOf(b.id) !== -1 ? -1 : 0) + b.pillar;
      return pa - pb || (b.tabelog_score || 0) - (a.tabelog_score || 0);
    });

    // Pre-compute visible pin icon circles so labels avoid overlapping neighboring pins
    var pinPointMap = {};
    var pinIconBoxes = [];
    if (showLabelsAtZoom && viewBounds) {
      ordered.forEach(function(r) {
        if (!viewBounds.contains([r.lat, r.lng])) return;
        var pt = map.latLngToContainerPoint([r.lat, r.lng]);
        var rad = Math.floor(getRestaurantMedallionSize(r) / 2);
        pinPointMap[r.id] = { x: pt.x, y: pt.y, rad: rad + 1 };
        pinIconBoxes.push({
          id: r.id,
          x1: pt.x - rad,
          y1: pt.y - rad,
          x2: pt.x + rad,
          y2: pt.y + rad
        });
      });

      // Also reserve space around active Base Hotel beacon(s) when visible
      if (diningState.baseHotelIds && diningState.baseHotelIds.length > 0 && zoom >= 10 && diningState.hotelsById) {
        diningState.baseHotelIds.forEach(function(hid) {
          var hProp = diningState.hotelsById[hid];
          if (!hProp || !viewBounds.contains([hProp.lat, hProp.lng])) return;
          var hPt = map.latLngToContainerPoint([hProp.lat, hProp.lng]);
          pinIconBoxes.push({ id: -hid, x1: hPt.x - 14, y1: hPt.y - 14, x2: hPt.x + 14, y2: hPt.y + 14 });
          if (zoom >= 13) {
            placedLabelBoxes.push({ x1: hPt.x - 74, y1: hPt.y - 40, x2: hPt.x + 74, y2: hPt.y - 15 });
          }
        });
      }
    }

    function boxesOverlap(a, b, pad) {
      return !(a.x2 + pad <= b.x1 || a.x1 - pad >= b.x2 || a.y2 + pad <= b.y1 || a.y1 - pad >= b.y2);
    }

    function pickBestLabelPos(r, ptInfo) {
      var shortName = getRestMapLabel(r);
      var m = estimatePinLabelMetrics(shortName, mobileView);
      var w = m.w;
      var h = m.h;
      var rad = ptInfo.rad;
      var gap = 3;
      var candidates = [
        { pos: 'b', box: { x1: ptInfo.x - w / 2, y1: ptInfo.y + rad + gap, x2: ptInfo.x + w / 2, y2: ptInfo.y + rad + gap + h } },
        { pos: 't', box: { x1: ptInfo.x - w / 2, y1: ptInfo.y - rad - gap - h, x2: ptInfo.x + w / 2, y2: ptInfo.y - rad - gap } },
        { pos: 'r', box: { x1: ptInfo.x + rad + gap + 1, y1: ptInfo.y - h / 2, x2: ptInfo.x + rad + gap + 1 + w, y2: ptInfo.y + h / 2 } },
        { pos: 'l', box: { x1: ptInfo.x - rad - gap - 1 - w, y1: ptInfo.y - h / 2, x2: ptInfo.x - rad - gap - 1, y2: ptInfo.y + h / 2 } }
      ];

      for (var c = 0; c < candidates.length; c++) {
        var cand = candidates[c];
        var box = cand.box;
        if (box.x1 < 4 || box.x2 > mapW - 4 || box.y1 < safeTop || box.y2 > mapH - safeBottom) {
          continue;
        }
        var hitLabel = false;
        for (var li = 0; li < placedLabelBoxes.length; li++) {
          if (boxesOverlap(box, placedLabelBoxes[li], labelPad)) {
            hitLabel = true;
            break;
          }
        }
        if (hitLabel) continue;

        var hitPin = false;
        for (var pi = 0; pi < pinIconBoxes.length; pi++) {
          if (pinIconBoxes[pi].id === r.id) continue;
          if (boxesOverlap(box, pinIconBoxes[pi], 0)) {
            hitPin = true;
            break;
          }
        }
        if (hitPin) continue;

        placedLabelBoxes.push(box);
        return cand.pos;
      }
      return '';
    }

    var matchedIdMap = {};
    var clusterSignatureParts = [];

    if (useDirect) {
      if (restaurantClusterGroup.getLayers().length > 0) {
        restaurantClusterGroup.clearLayers();
      }
      diningState._lastClusterKey = '';
    } else {
      if (diningDirectLayer.getLayers().length > 0) {
        diningDirectLayer.clearLayers();
      }
    }

    ordered.forEach(function(r) {
      matchedIdMap[r.id] = true;
      var marker = diningState.markers[r.id];
      if (!marker) {
        marker = L.marker([r.lat, r.lng], {
          icon: createRestaurantIcon(r, { compact: false }),
          zIndexOffset: r.pillar === 1 ? 300 : 180
        });
        marker.restaurantId = r.id;
        marker.bindTooltip(function() { return buildRestaurantTooltipHTML(r); }, {
          direction: 'top',
          offset: [0, -2],
          opacity: 1,
          className: 'atlas-hover-tooltip'
        });
        marker.bindPopup(function() { return buildRestaurantPopupHTML(r); }, { maxWidth: 280 });
        marker.on('tooltipopen', function() {
          if (marker.isPopupOpen() || (typeof isTouchOnlyPointer === 'function' && isTouchOnlyPointer())) {
            marker.closeTooltip();
          }
        });
        marker.on('popupopen', function() {
          marker.closeTooltip();
        });
        marker.on('click', function() {
          marker.closeTooltip();
          if (isMobile()) {
            marker.closePopup();
            openRestaurantDetail(r.id, true);
          }
        });
        diningState.markers[r.id] = marker;
      }

      var isSaved = state.shortlist.indexOf(r.id) !== -1;
      var isDined = !!state.stays[r.id];
      var isDimmed = !!(spotlightIds && !spotlightIds[r.id]);

      // Zoom Progressive Disclosure rules:
      // zoom < 9: cluster mode (compact dots in All mode, full in cluster)
      // 9 <= zoom < 13: Pillar 1 full medallions; Pillars 2-5 compact dots unless filtered/saved/dined
      // zoom >= 13: full medallions; zoom >= 14: 4-direction pin-aware compact labels
      var useCompact = false;
      var showLabel = false;
      var labelPos = '';

      if (zoom < 9) {
        useCompact = diningState.entityMode === 'all' && diningState.journeyMode === 'plan' && !isSaved && !isDined && r.pillar > 1;
      } else if (zoom < 13) {
        useCompact = (r.pillar > 1 && !narrowed && !isSaved && !isDined && !spotlight);
      } else if (showLabelsAtZoom && !isDimmed && pinPointMap[r.id]) {
        labelPos = pickBestLabelPos(r, pinPointMap[r.id]);
        showLabel = !!labelPos;
      }

      var iconKey = (useCompact ? '1' : '0') + '|' + (showLabel ? labelPos : '0') + '|' + (isDimmed ? '1' : '0') + '|' + (isSaved ? '1' : '0') + '|' + (isDined ? '1' : '0') + '|' + state.pinStyle + '|' + LANG;
      if (marker._iconKey !== iconKey) {
        marker.setIcon(createRestaurantIcon(r, { compact: useCompact, showLabel: showLabel, labelPos: labelPos, dimmed: isDimmed }));
        marker._iconKey = iconKey;
      }
      var nextZ = (isDined ? 680 : (r.pillar === 1 ? 360 : 200)) - (isDimmed ? 150 : 0);
      if (marker.options.zIndexOffset !== nextZ) {
        marker.setZIndexOffset(nextZ);
      }

      if (useDirect) {
        if (!diningDirectLayer.hasLayer(marker)) {
          diningDirectLayer.addLayer(marker);
        }
      } else {
        clusterSignatureParts.push(r.id + ':' + iconKey);
      }
    });

    if (useDirect) {
      // Remove any previously mounted direct markers that no longer match filters
      diningDirectLayer.eachLayer(function(lyr) {
        if (lyr.restaurantId && !matchedIdMap[lyr.restaurantId]) {
          diningDirectLayer.removeLayer(lyr);
        }
      });
    } else {
      var nextClusterKey = clusterSignatureParts.join(',');
      if (diningState._lastClusterKey !== nextClusterKey) {
        restaurantClusterGroup.clearLayers();
        var toAdd = ordered.map(function(r) { return diningState.markers[r.id]; }).filter(Boolean);
        restaurantClusterGroup.addLayers(toAdd);
        diningState._lastClusterKey = nextClusterKey;
      }
    }

    updateJapanEmptyPill(matched.length);
    return matched;
  }

  function updateJapanEmptyPill(matchedCount) {
    var pill = document.getElementById('dining-japan-pill');
    if (!pill) return;
    if (!diningState.loaded || diningState.entityMode !== 'dining' || diningState.journeyMode === 'ontrip') {
      pill.style.display = 'none';
      return;
    }

    var nonJapanCountrySelected = state.filters.country.size > 0 && !state.filters.country.has('Japan');
    var viewHasJapan = false;
    var b = map.getBounds();
    if (b) {
      // Japan rough bounding box: lat 24..46, lng 122..146
      var japanBounds = L.latLngBounds([24.0, 122.5], [45.8, 146.0]);
      viewHasJapan = b.intersects(japanBounds);
    }

    if (nonJapanCountrySelected || (map.getZoom() >= 5 && !viewHasJapan) || (matchedCount === 0 && nonJapanCountrySelected)) {
      var t = dt();
      var totalCount = diningState.restaurants.length || 598;
      var bannerTxt = t.japanOnlyBanner.replace('{n}', String(totalCount));
      pill.innerHTML = '<span><i class="fas fa-utensils" style="color:#F0D27F;margin-right:6px;"></i>' + escapeHtml(bannerTxt) + '</span>' +
        '<button type="button" class="dining-japan-cta" id="fly-japan-dining-btn">' + escapeHtml(t.flyToJapanDining) + '</button>';
      pill.style.display = 'flex';
      var btn = document.getElementById('fly-japan-dining-btn');
      if (btn) {
        btn.onclick = function() {
          state.filters.country.clear();
          state.filters.region.clear();
          renderFilters();
          applyFilters(false);
          map.flyTo([35.67, 139.75], 11, { duration: 0.8 });
        };
      }
    } else {
      pill.style.display = 'none';
    }
  }

  // ── 8. BASE HOTEL BEACONS, ANCHOR RINGS & SPOTLIGHT HALO ──────
  var lastBeaconZoomTier = null;

  function getBeaconZoomTier() {
    var z = typeof map !== 'undefined' && map && typeof map.getZoom === 'function' ? map.getZoom() : 12;
    if (z < 10) return 'hidden';
    if (z < 13) return 'compact';
    return 'expanded';
  }

  function getCompactHotelBeaconName(h) {
    var full = getPropName(h);
    // Strip redundant parenthetical English suffix in zh-TW (e.g. "TOMI. 銀座 (TOMI. Ginza)" -> "TOMI. 銀座")
    if (LANG === 'zh-TW') {
      var trimmed = full.replace(/\s*\([^)]+\)\s*$/, '').trim();
      if (trimmed.length >= 2) return trimmed;
    }
    return full;
  }

  function refreshBaseHotelBeacons() {
    anchorOverlayLayer.clearLayers();
    var zoomTier = getBeaconZoomTier();
    lastBeaconZoomTier = zoomTier;

    // Determine anchor hotels to beacon (Base Hotels, plus shortlisted Japan hotels in On Trip if no base set)
    var beaconIds = diningState.baseHotelIds.slice();
    if (diningState.journeyMode === 'ontrip' && beaconIds.length === 0) {
      state.shortlist.forEach(function(id) {
        var h = diningState.hotelsById[id];
        if (h && h.country === 'Japan') beaconIds.push(id);
      });
    }

    // At country/regional zoom (< 10), keep the map unobstructed over destination clusters
    // (the pinned top-right My Hotel toggle jumps straight back to the hotel at zoom 15).
    if (zoomTier !== 'hidden') {
      beaconIds.forEach(function(hid) {
        var h = diningState.hotelsById[hid];
        if (!h) return;
        var isBase = diningState.baseHotelIds.indexOf(hid) !== -1;
        var shortName = getCompactHotelBeaconName(h);
        var fullLabel = isBase ? dt().myHotelTag + ' \u00B7 ' + shortName : shortName;
        var icon;
        var zOffset;

        if (zoomTier === 'compact') {
          icon = L.divIcon({
            className: 'base-hotel-beacon-wrap is-compact-wrap',
            html: '<div class="base-hotel-beacon is-compact" title="' + escapeHtml(fullLabel) + '"><i class="fas fa-crown"></i></div>',
            iconSize: [26, 26],
            iconAnchor: [13, 13]
          });
          zOffset = 650;
        } else {
          icon = L.divIcon({
            className: 'base-hotel-beacon-wrap is-expanded-wrap',
            html: '<div class="base-hotel-beacon is-expanded"><i class="fas fa-crown"></i><span class="base-hotel-beacon-label">' + escapeHtml(fullLabel) + '</span></div>',
            iconSize: [0, 0],
            iconAnchor: [0, 0]
          });
          zOffset = 920;
        }

        var m = L.marker([h.lat, h.lng], { icon: icon, zIndexOffset: zOffset });
        if (zoomTier === 'compact') {
          m.bindTooltip(escapeHtml(fullLabel), {
            direction: 'top',
            offset: [0, -14],
            className: 'base-hotel-tooltip'
          });
        }
        m.on('click', function() { openDetail(h.id, true); });
        anchorOverlayLayer.addLayer(m);
      });
    }

    // User GPS dot (visible in both Plan & On Trip modes whenever located)
    if (diningState.userGps) {
      L.circle([diningState.userGps.lat, diningState.userGps.lng], {
        radius: Math.min(400, Math.max(30, diningState.userGps.accuracy || 50)),
        color: '#2563EB',
        weight: 1,
        fillColor: '#2563EB',
        fillOpacity: 0.14,
        interactive: false
      }).addTo(anchorOverlayLayer);
      L.marker([diningState.userGps.lat, diningState.userGps.lng], {
        icon: L.divIcon({ className: '', html: '<div class="user-gps-dot"></div>', iconSize: [16, 16], iconAnchor: [8, 8] }),
        zIndexOffset: 990
      }).addTo(anchorOverlayLayer);
    }

    // On Trip anchor circles & Planned Stop pins
    if (diningState.journeyMode === 'ontrip') {
      var anchor = getActiveAnchorPoint();
      if (anchor) {
        L.circle([anchor.lat, anchor.lng], {
          radius: diningState.onTripRadiusKm * 1000,
          color: '#B8292F',
          weight: 1.75,
          dashArray: '6 5',
          fillColor: '#B8292F',
          fillOpacity: 0.05,
          interactive: false
        }).addTo(anchorOverlayLayer);
      }

      if (diningState.onTripAnchor === 'drop-pin' && diningState.plannedPin) {
        var pp = diningState.plannedPin;
        var pinIcon = L.divIcon({
          className: '',
          html: '<div class="planned-stop-pin"><i class="fas fa-map-pin"></i><span>' + escapeHtml(pp.label || dt().plannedStop) + '</span></div>',
          iconSize: [0, 0],
          iconAnchor: [52, 14]
        });
        L.marker([pp.lat, pp.lng], { icon: pinIcon, zIndexOffset: 985 }).addTo(anchorOverlayLayer);
      }
    }

    syncMapLocateToggle();
  }

  function getActiveBaseHotelForToggle() {
    var bid = diningState.activeBaseHotelId || diningState.baseHotelIds[0];
    return bid ? (diningState.hotelsById[bid] || null) : null;
  }

  var SVG_GPS_CROSSHAIR = '<svg class="mlt-main-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="5.5"></circle>' +
    '<circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"></circle>' +
    '<line x1="12" y1="2.5" x2="12" y2="5.5"></line>' +
    '<line x1="12" y1="18.5" x2="12" y2="21.5"></line>' +
    '<line x1="2.5" y1="12" x2="5.5" y2="12"></line>' +
    '<line x1="18.5" y1="12" x2="21.5" y2="12"></line>' +
  '</svg>';

  var SVG_TARGET_FLY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="5.5"></circle>' +
    '<circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"></circle>' +
    '<line x1="12" y1="2.5" x2="12" y2="5.5"></line>' +
    '<line x1="12" y1="18.5" x2="12" y2="21.5"></line>' +
    '<line x1="2.5" y1="12" x2="5.5" y2="12"></line>' +
    '<line x1="18.5" y1="12" x2="21.5" y2="12"></line>' +
  '</svg>';

  var SVG_HOTEL_CROWN = '<svg class="mlt-main-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="4.5" y="4" width="15" height="17" rx="1.8"></rect>' +
    '<line x1="2.5" y1="21" x2="21.5" y2="21"></line>' +
    '<rect class="mlt-win" x="7.5" y="7" width="3" height="2.4" rx="0.5" stroke="none"></rect>' +
    '<rect class="mlt-win" x="13.5" y="7" width="3" height="2.4" rx="0.5" stroke="none"></rect>' +
    '<rect class="mlt-win" x="7.5" y="11.2" width="3" height="2.4" rx="0.5" stroke="none"></rect>' +
    '<rect class="mlt-win" x="13.5" y="11.2" width="3" height="2.4" rx="0.5" stroke="none"></rect>' +
    '<path d="M9.8 21v-4.2a2.2 2.2 0 0 1 4.4 0V21"></path>' +
  '</svg>';

  function isMapCenteredNearHotel(hotel) {
    if (!hotel || !map || typeof map.getCenter !== 'function') return false;
    if (map.getZoom() < 12) return false;
    var c = map.getCenter();
    return haversineKm(c.lat, c.lng, hotel.lat, hotel.lng) <= 1.5;
  }

  function jumpMapToPoint(lat, lng, targetZoom, duration) {
    var c = map.getCenter();
    var distKm = c ? haversineKm(c.lat, c.lng, lat, lng) : 0;
    if (distKm > 300) {
      map.stop();
      map.setView([lat, lng], targetZoom, { animate: false });
    } else {
      map.flyTo([lat, lng], targetZoom, { duration: duration || 0.7 });
    }
  }

  function syncMapLocateToggle() {
    var btn = document.getElementById('map-locate-toggle');
    if (!btn) return;
    var hotel = getActiveBaseHotelForToggle();
    var hasHotel = !!hotel;
    var isZh = LANG === 'zh-TW';

    var nearHotelNow = hasHotel && isMapCenteredNearHotel(hotel);
    var activeMode = diningState.locateFocus;
    if (!hasHotel && activeMode === 'hotel') {
      activeMode = null;
      diningState.locateFocus = null;
    }
    if (activeMode === 'hotel' && !nearHotelNow) {
      activeMode = null;
    }
    if (!activeMode) {
      if (nearHotelNow) {
        activeMode = 'hotel';
      } else if (diningState.userGps && map && typeof map.getCenter === 'function') {
        var c = map.getCenter();
        if (map.getZoom() >= 12 && haversineKm(c.lat, c.lng, diningState.userGps.lat, diningState.userGps.lng) <= 2.5) {
          activeMode = 'location';
        }
      }
    }

    btn.classList.toggle('has-hotel', hasHotel);
    btn.classList.toggle('is-hotel', hasHotel && activeMode === 'hotel');
    btn.classList.toggle('is-location', activeMode === 'location');

    if (!hasHotel) {
      btn.innerHTML = SVG_GPS_CROSSHAIR;
      var locOnlyTitle = isZh ? '\u6211\u7684\u4f4d\u7f6e' : 'My Location';
      btn.title = locOnlyTitle;
      btn.setAttribute('aria-label', locOnlyTitle);
      return;
    }

    var hotelName = getPropName(hotel);
    if (activeMode === 'hotel') {
      btn.innerHTML = SVG_HOTEL_CROWN;
      var hTitle = isZh
        ? ('\u6211\u7684\u98ef\u5e97\uff1a' + hotelName + '\uff08\u9ede\u64ca\u5207\u63db\u81f3\u6211\u7684\u4f4d\u7f6e\uff09')
        : ('My Hotel: ' + hotelName + ' (tap for My Location)');
      btn.title = hTitle;
      btn.setAttribute('aria-label', hTitle);
    } else {
      btn.innerHTML = SVG_GPS_CROSSHAIR;
      var gTitle = isZh
        ? ('\u6211\u7684\u4f4d\u7f6e\uff08\u9ede\u64ca\u5207\u63db\u81f3 ' + hotelName + '\uff09')
        : ('My Location (tap for My Hotel: ' + hotelName + ')');
      btn.title = gTitle;
      btn.setAttribute('aria-label', gTitle);
    }
  }

  function handleMapLocateToggleClick() {
    var btn = document.getElementById('map-locate-toggle');
    var hotel = getActiveBaseHotelForToggle();
    var isZh = LANG === 'zh-TW';
    var t = dt();

    // Only treat the user as "currently at hotel" if the map is actually centered near the hotel
    var currentIsHotel = !!hotel && isMapCenteredNearHotel(hotel) && diningState.locateFocus !== 'location';

    // If a Base Hotel is set and we are NOT currently viewing it, jump straight back to My Hotel!
    if (hotel && !currentIsHotel) {
      diningState.activeBaseHotelId = hotel.id;
      diningState.locateFocus = 'hotel';
      jumpMapToPoint(hotel.lat, hotel.lng, Math.max(15, map.getZoom()), 0.7);
      if (diningState.journeyMode === 'ontrip') {
        diningState.onTripAnchor = 'near-hotel';
        hideFallbackBanner();
        renderOnTripBar();
        applyFilters(false);
      }
      refreshBaseHotelBeacons();
      showToast((isZh ? '\u6211\u7684\u98ef\u5e97 \u00B7 ' : 'My Hotel \u00B7 ') + getPropName(hotel));
      return;
    }

    // Otherwise, center on live My Location (GPS)
    function applyUserGpsCenter(lat, lng, acc, showFeedback) {
      diningState.userGps = { lat: lat, lng: lng, accuracy: acc || 60, ts: Date.now() };
      diningState.locateFocus = 'location';
      jumpMapToPoint(lat, lng, Math.max(15, map.getZoom()), 0.75);
      if (diningState.journeyMode === 'ontrip') {
        diningState.onTripAnchor = 'near-me';
        renderOnTripBar();
        applyFilters(false);
      }
      refreshBaseHotelBeacons();
      if (showFeedback) {
        showToast(isZh ? '\u6211\u7684\u4f4d\u7f6e' : 'My Location');
      }
    }

    if (!navigator.geolocation) {
      showToast(t.gpsDenied);
      return;
    }

    // If we have a recent GPS fix (< 60s), fly immediately and refresh silently in background
    var cached = diningState.userGps;
    var hasFreshCache = cached && cached.ts && (Date.now() - cached.ts < 60000);
    if (hasFreshCache) {
      applyUserGpsCenter(cached.lat, cached.lng, cached.accuracy, true);
      navigator.geolocation.getCurrentPosition(
        function(pos) {
          diningState.userGps = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            accuracy: pos.coords.accuracy || 60,
            ts: Date.now()
          };
          if (diningState.locateFocus === 'location') {
            refreshBaseHotelBeacons();
          }
        },
        function() {},
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 15000 }
      );
      return;
    }

    if (btn) btn.classList.add('is-locating');
    showToast(t.gpsLoading);
    navigator.geolocation.getCurrentPosition(
      function(pos) {
        if (btn) btn.classList.remove('is-locating');
        applyUserGpsCenter(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy || 60, true);
      },
      function() {
        if (btn) btn.classList.remove('is-locating');
        showToast(t.gpsDenied);
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
    );
  }

  function applySpotlightHalo(target) {
    spotlightLayer.clearLayers();
    diningState.spotlightTarget = target || null;

    // Reset hotel marker dimming
    asiaLuxuryProperties.forEach(function(prop) {
      var hm = state.markers[prop.id];
      if (!hm || !hm._icon) return;
      if (!target) {
        hm._icon.classList.remove('marker-dimmed');
      } else {
        var isNear = (target.type === 'hotel' && target.id === prop.id) ||
          haversineKm(target.lat, target.lng, prop.lat, prop.lng) <= 1.5;
        hm._icon.classList.toggle('marker-dimmed', !isNear);
      }
    });

    if (target) {
      L.circle([target.lat, target.lng], {
        radius: 1500,
        color: '#B69140',
        weight: 2,
        dashArray: '7 6',
        fillColor: '#B69140',
        fillOpacity: 0.06,
        interactive: false
      }).addTo(spotlightLayer);
    }

    renderDiningMarkers();
  }

  // ── 9. TOP TOOLBAR, PLAN vs ON TRIP & CONTEXT-ADAPTIVE ROW 2 ──
  function syncTopModeControls() {
    var t = dt();
    var isOnTrip = diningState.journeyMode === 'ontrip';

    // Journey buttons
    document.querySelectorAll('#journey-mode-switch .mode-seg-btn').forEach(function(btn) {
      var active = btn.dataset.journey === diningState.journeyMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      var sp = btn.querySelector('span');
      if (sp) sp.textContent = btn.dataset.journey === 'plan' ? t.modePlan : t.modeOnTrip;
    });

    // Entity buttons (only shown in Plan mode)
    var entitySwitch = document.getElementById('entity-mode-switch');
    if (entitySwitch) entitySwitch.style.display = isOnTrip ? 'none' : 'inline-flex';
    document.querySelectorAll('#entity-mode-switch .entity-seg-btn').forEach(function(btn) {
      var ent = btn.dataset.entity;
      var active = ent === diningState.entityMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      var spans = btn.querySelectorAll('span:not(.seg-dot):not(.seg-count)');
      if (spans[0]) {
        spans[0].textContent = ent === 'all' ? t.entityAll : ent === 'hotels' ? t.entityHotels : t.entityDining;
      }
    });

    // Menu Section Labels (EN / zh-TW)
    var mJourneyLbl = document.getElementById('menu-journey-label');
    if (mJourneyLbl) mJourneyLbl.textContent = LANG === 'zh-TW' ? '\u4f7f\u7528\u6a21\u5f0f' : 'Mode';
    var mLocBadge = document.getElementById('menu-location-badge');
    if (mLocBadge) mLocBadge.innerHTML = '<i class="fas fa-globe-asia"></i> <span>' + (LANG === 'zh-TW' ? '\u5730\u5340\u7be9\u9078' : 'Location') + '</span>';
    var mLocScope = document.getElementById('menu-location-scope');
    if (mLocScope) mLocScope.textContent = LANG === 'zh-TW' ? '\u98ef\u5e97\u8207\u9910\u5ef3\u901a\u7528' : 'Hotels & Dining';
    var mHotelBadge = document.getElementById('menu-hotel-badge');
    if (mHotelBadge) mHotelBadge.innerHTML = '<i class="fas fa-hotel"></i> <span>' + (LANG === 'zh-TW' ? '\u98ef\u5e97\u7be9\u9078' : 'Hotel Filters') + '</span>';
    var mDiningLbl = document.getElementById('menu-dining-label');
    if (mDiningLbl) mDiningLbl.innerHTML = '<i class="fas fa-utensils"></i> <span>' + (LANG === 'zh-TW' ? '\u9910\u5ef3\u7be9\u9078' : 'Restaurant Filters') + '</span>';
    var mDiningScope = document.getElementById('menu-dining-scope');
    var diningTotal = diningState.restaurants.length || 598;
    if (mDiningScope) mDiningScope.textContent = LANG === 'zh-TW' ? ('\u65e5\u672c \u00B7 ' + diningTotal + ' \u9593') : ('Japan \u00B7 ' + diningTotal);
    var mSettingsLbl = document.getElementById('menu-map-settings-label');
    if (mSettingsLbl) mSettingsLbl.innerHTML = '<i class="fas fa-cog"></i> ' + (LANG === 'zh-TW' ? '\u8a2d\u5b9a' : 'Settings');
    if (typeof syncPwaInstallUI === 'function') syncPwaInstallUI();

    // Menu-hosted Location, Hotel, and Dining sections (keep display:flex so gap never collapses!)
    var locBlock = document.getElementById('menu-location-block');
    var hotelBlock = document.getElementById('menu-hotel-quick-block');
    var diningBlock = document.getElementById('menu-dining-quick-block');
    var onTripBar = document.getElementById('ontrip-bar');
    var monthPill = document.getElementById('month-select-pill');

    if (isOnTrip) {
      if (locBlock) locBlock.style.display = 'none';
      if (hotelBlock) hotelBlock.style.display = 'none';
      if (diningBlock) diningBlock.style.display = 'none';
      if (onTripBar) onTripBar.style.display = 'flex';
      var brandBtnOt = document.getElementById('brand-filter-btn');
      if (brandBtnOt) brandBtnOt.style.display = 'none';
      if (typeof window.closeBrandFilterPopover === 'function') window.closeBrandFilterPopover();
      renderOnTripBar();
    } else {
      if (onTripBar) onTripBar.style.display = 'none';
      if (locBlock) locBlock.style.display = 'flex';
      var showHotelBlock = diningState.entityMode !== 'dining';
      if (hotelBlock) hotelBlock.style.display = showHotelBlock ? 'flex' : 'none';
      if (monthPill) monthPill.style.display = showHotelBlock ? 'inline-flex' : 'none';
      var brandBtn = document.getElementById('brand-filter-btn');
      if (brandBtn) brandBtn.style.display = showHotelBlock ? 'inline-flex' : 'none';
      if (!showHotelBlock && typeof window.closeBrandFilterPopover === 'function') window.closeBrandFilterPopover();
      // Always keep Restaurant Filters visible right beside Hotel Filters in Plan mode
      if (diningBlock) diningBlock.style.display = 'flex';
      renderDiningFilterBar();
    }

    // Minimal On Trip status pill & Back-to-Hotel shortcut on Map (ONLY visible when On Trip is active)
    var planEnterOtBtn = document.getElementById('plan-enter-ontrip-btn');
    var planEnterOtLbl = document.getElementById('plan-enter-ontrip-label');
    if (planEnterOtBtn) {
      if (planEnterOtLbl) planEnterOtLbl.textContent = t.modeOnTrip;
      planEnterOtBtn.style.display = isOnTrip ? 'none' : 'inline-flex';
    }

    var otMapPill = document.getElementById('ontrip-map-pill');
    var otMapText = document.getElementById('ontrip-map-pill-text');
    var otBackHotelBtn = document.getElementById('ontrip-back-hotel-btn');
    var otBackHotelText = document.getElementById('ontrip-back-hotel-text');
    if (otMapPill && otMapText) {
      if (isOnTrip) {
        var radLabel = diningState.onTripRadiusKm < 1
          ? (Math.round(diningState.onTripRadiusKm * 1000) + 'm')
          : (diningState.onTripRadiusKm + 'km');
        otMapText.textContent = t.modeOnTrip + ' \u00B7 ' + radLabel;
        otMapPill.style.display = 'inline-flex';
      } else {
        otMapPill.style.display = 'none';
      }
    }
    if (otBackHotelBtn && otBackHotelText) {
      otBackHotelText.textContent = t.backToHotelBtn;
      otBackHotelBtn.style.display = isOnTrip ? 'inline-flex' : 'none';
    }

    document.body.classList.toggle('journey-ontrip', isOnTrip);
    if (!isOnTrip) {
      diningState.onTripSheetExpanded = false;
      document.body.classList.remove('ontrip-sheet-expanded');
    }

    // Close popover if present
    closeDiningPopover();
    if (!isOnTrip) {
      hideFallbackBanner();
    }

    syncMapLocateToggle();
    renderOnTripSheet();
    if (typeof syncOfflinePackUI === 'function') syncOfflinePackUI();

    updateDynamicLegend();
    if (typeof updateFilterBar === 'function') updateFilterBar();
  }

  function renderDiningFilterBar() {
    var container = document.getElementById('dining-quick-filters');
    if (!container) return;
    var t = dt();

    var tiers = [
      { key: 'all', label: t.tierAll, activeCls: 'active-navy' },
      { key: 'high_end', label: t.tierHighEnd, icon: 'fa-star', activeCls: 'active' },
      { key: 'casual', label: t.tierCasual, icon: 'fa-utensils', activeCls: 'active-gold' },
      { key: 'coffee_tea', label: t.tierCoffeeTea, icon: 'fa-mug-hot', activeCls: 'active-coffee' },
      { key: 'dessert', label: t.tierDessert, icon: 'fa-cake-candles', activeCls: 'active-berry' },
      { key: 'bakery', label: t.tierBakery, icon: 'fa-bread-slice', activeCls: 'active-bakery' },
      { key: 'apex', label: t.tierApex, activeCls: 'active' }
    ];

    var tierHTML = tiers.map(function(tr) {
      var isAct = diningState.tier === tr.key;
      var actCls = isAct ? (' ' + (tr.activeCls || 'active')) : '';
      var ic = tr.icon ? ('<i class="fas ' + tr.icon + '"></i> ') : '';
      return '<button type="button" class="dining-pill' + actCls + '" data-dtier="' + tr.key + '">' + ic + escapeHtml(tr.label) + '</button>';
    }).join('');

    var cuisineOpts = '<option value="all">' + escapeHtml(t.cuisineAll) + '</option>' +
      CUISINE_GROUPS.map(function(g) {
        return '<option value="' + g.key + '"' + (diningState.cuisineGroup === g.key ? ' selected' : '') + '>' + escapeHtml(t[g.labelKey]) + '</option>';
      }).join('');

    var bookingOpts = [
      { key: 'all', label: t.bookingAll },
      { key: 'walk-in', label: t.diff_walkin },
      { key: 'easy-online', label: t.diff_easy },
      { key: 'concierge', label: t.diff_concierge },
      { key: 'hard', label: t.diff_hard },
      { key: 'regulars-only', label: t.diff_regulars }
    ].map(function(b) {
      return '<option value="' + b.key + '"' + (diningState.bookingDiff === b.key ? ' selected' : '') + '>' + escapeHtml(b.label) + '</option>';
    }).join('');

    var dietaryOpts = [
      { key: 'all', label: t.dietaryAll },
      { key: 'vegan', label: t.dietaryVegan },
      { key: 'vegetarian', label: t.dietaryVeg },
      { key: 'veg_any', label: t.dietaryAny }
    ].map(function(d) {
      return '<option value="' + d.key + '"' + (diningState.dietaryFilter === d.key ? ' selected' : '') + '>' + escapeHtml(d.label) + '</option>';
    }).join('');

    var isWalkIn = diningState.bookingDiff === 'walk-in';
    var isEasy = diningState.bookingDiff === 'easy-online';
    var hasActive = diningState.tier !== 'all' || diningState.cuisineGroup !== 'all' || diningState.dietaryFilter !== 'all' || diningState.bookingDiff !== 'all' || diningState.hideRegularsOnly || diningState.dinedOnly;

    container.innerHTML =
      '<div class="menu-dining-subrow">' + tierHTML + '</div>' +
      '<div class="menu-dining-subrow">' +
        '<button type="button" class="dining-pill' + (isWalkIn ? ' active-emerald' : '') + '" data-dbook-quick="walk-in"><i class="fas fa-person-walking"></i> ' + escapeHtml(t.chipWalkInShort) + '</button>' +
        '<button type="button" class="dining-pill' + (isEasy ? ' active-navy' : '') + '" data-dbook-quick="easy-online"><i class="fas fa-bolt"></i> ' + escapeHtml(t.chipEasyShort) + '</button>' +
        '<label class="dining-pill' + (diningState.cuisineGroup !== 'all' ? ' active-navy' : '') + '"><i class="fas fa-bowl-rice"></i><select id="df-cuisine-select" aria-label="' + escapeHtml(t.cuisineLabel) + '">' + cuisineOpts + '</select></label>' +
        '<label class="dining-pill' + (diningState.dietaryFilter !== 'all' ? ' active-emerald' : '') + '"><i class="fas fa-seedling"></i><select id="df-dietary-select" aria-label="' + escapeHtml(t.dietaryLabel) + '">' + dietaryOpts + '</select></label>' +
        '<label class="dining-pill' + (diningState.bookingDiff !== 'all' ? ' active-navy' : '') + '"><i class="fas fa-calendar-check"></i><select id="df-booking-select" aria-label="' + escapeHtml(t.bookingLabel) + '">' + bookingOpts + '</select></label>' +
        '<button type="button" class="dining-pill' + (diningState.hideRegularsOnly ? ' active-gold' : '') + '" id="df-hide-regulars" aria-pressed="' + (diningState.hideRegularsOnly ? 'true' : 'false') + '"><i class="fas ' + (diningState.hideRegularsOnly ? 'fa-lock-open' : 'fa-lock') + '"></i> ' + escapeHtml(t.hideRegulars) + '</button>' +
        '<button type="button" class="dining-pill' + (diningState.dinedOnly ? ' active-emerald' : '') + '" id="df-dined-only"><i class="fas fa-check-circle"></i> ' + escapeHtml(t.dinedOnly) + '</button>' +
        (hasActive ? '<button type="button" class="dining-pill inline-clear-pill" id="df-clear-btn"><i class="fas fa-times"></i> ' + escapeHtml(t.clearDining) + '</button>' : '') +
      '</div>';

    function ensureDiningVisible() {
      if (diningState.journeyMode === 'plan' && diningState.entityMode === 'hotels') {
        diningState.entityMode = 'all';
        localStorage.setItem('asia-luxury-entity-mode', 'all');
        syncTopModeControls();
      }
    }

    container.querySelectorAll('[data-dtier]').forEach(function(btn) {
      btn.onclick = function() {
        var nextTier = btn.dataset.dtier;
        diningState.tier = (diningState.tier === nextTier && nextTier !== 'all') ? 'all' : nextTier;
        ensureDiningVisible();
        renderDiningFilterBar();
        if (typeof updateFilterBar === 'function') updateFilterBar();
        applyFilters(false);
      };
    });
    container.querySelectorAll('[data-dbook-quick]').forEach(function(btn) {
      btn.onclick = function() {
        var k = btn.dataset.dbookQuick;
        diningState.bookingDiff = diningState.bookingDiff === k ? 'all' : k;
        ensureDiningVisible();
        renderDiningFilterBar();
        if (typeof updateFilterBar === 'function') updateFilterBar();
        applyFilters(false);
      };
    });
    var cSel = document.getElementById('df-cuisine-select');
    if (cSel) cSel.onchange = function(e) { diningState.cuisineGroup = e.target.value; ensureDiningVisible(); renderDiningFilterBar(); if (typeof updateFilterBar === 'function') updateFilterBar(); applyFilters(false); };
    var dietSel = document.getElementById('df-dietary-select');
    if (dietSel) dietSel.onchange = function(e) { diningState.dietaryFilter = e.target.value; ensureDiningVisible(); renderDiningFilterBar(); if (typeof updateFilterBar === 'function') updateFilterBar(); applyFilters(false); };
    var bSel = document.getElementById('df-booking-select');
    if (bSel) bSel.onchange = function(e) { diningState.bookingDiff = e.target.value; ensureDiningVisible(); renderDiningFilterBar(); if (typeof updateFilterBar === 'function') updateFilterBar(); applyFilters(false); };
    var hReg = document.getElementById('df-hide-regulars');
    if (hReg) hReg.onclick = function() { diningState.hideRegularsOnly = !diningState.hideRegularsOnly; ensureDiningVisible(); renderDiningFilterBar(); if (typeof updateFilterBar === 'function') updateFilterBar(); applyFilters(false); };
    var dBtn = document.getElementById('df-dined-only');
    if (dBtn) dBtn.onclick = function() { diningState.dinedOnly = !diningState.dinedOnly; ensureDiningVisible(); renderDiningFilterBar(); if (typeof updateFilterBar === 'function') updateFilterBar(); applyFilters(false); };
    var clr = document.getElementById('df-clear-btn');
    if (clr) clr.onclick = function() { resetDiningFilters(false); renderDiningFilterBar(); if (typeof updateFilterBar === 'function') updateFilterBar(); applyFilters(false); };
  }

  function renderDiningPopover() {
    var pop = document.getElementById('dining-filter-popover');
    if (!pop) return;
    var t = dt();

    var tiers = [
      { key: 'all', label: t.tierAll },
      { key: 'high_end', label: t.tierHighEnd },
      { key: 'apex', label: t.tierApex },
      { key: 'casual', label: t.tierCasual },
      { key: 'coffee_tea', label: t.tierCoffeeTea },
      { key: 'dessert', label: t.tierDessert },
      { key: 'bakery', label: t.tierBakery }
    ];
    var bookings = [
      { key: 'all', label: t.bookingAll },
      { key: 'walk-in', label: t.diff_walkin },
      { key: 'easy-online', label: t.diff_easy },
      { key: 'concierge', label: t.diff_concierge },
      { key: 'hard', label: t.diff_hard }
    ];

    var diets = [
      { key: 'all', label: t.dietaryAll },
      { key: 'vegan', label: t.dietaryVegan },
      { key: 'vegetarian', label: t.dietaryVeg },
      { key: 'veg_any', label: t.dietaryAny }
    ];

    pop.innerHTML =
      '<div class="dfp-header">' +
        '<div class="dfp-title"><i class="fas fa-utensils"></i> ' + escapeHtml(t.diningFilterTitle) + '</div>' +
        '<button type="button" class="dfp-close" id="dfp-close-btn"><i class="fas fa-times"></i></button>' +
      '</div>' +
      '<div class="dfp-section"><div class="dfp-label">' + escapeHtml(t.tierLabel) + '</div><div class="dfp-chips">' +
        tiers.map(function(tr) {
          return '<button type="button" class="dfp-chip' + (diningState.tier === tr.key ? ' active' : '') + '" data-pop-tier="' + tr.key + '">' + escapeHtml(tr.label) + '</button>';
        }).join('') +
      '</div></div>' +
      '<div class="dfp-section"><div class="dfp-label">' + escapeHtml(t.cuisineLabel) + '</div><div class="dfp-chips">' +
        '<button type="button" class="dfp-chip' + (diningState.cuisineGroup === 'all' ? ' active' : '') + '" data-pop-cuisine="all">' + escapeHtml(t.cuisineAll) + '</button>' +
        CUISINE_GROUPS.map(function(g) {
          return '<button type="button" class="dfp-chip' + (diningState.cuisineGroup === g.key ? ' active' : '') + '" data-pop-cuisine="' + g.key + '">' + escapeHtml(t[g.labelKey]) + '</button>';
        }).join('') +
      '</div></div>' +
      '<div class="dfp-section"><div class="dfp-label">' + escapeHtml(t.dietaryLabel) + '</div><div class="dfp-chips">' +
        diets.map(function(d) {
          return '<button type="button" class="dfp-chip' + (diningState.dietaryFilter === d.key ? ' active' : '') + '" data-pop-diet="' + d.key + '">' + escapeHtml(d.label) + '</button>';
        }).join('') +
      '</div></div>' +
      '<div class="dfp-section"><div class="dfp-label">' + escapeHtml(t.bookingLabel) + '</div><div class="dfp-chips">' +
        bookings.map(function(b) {
          return '<button type="button" class="dfp-chip' + (diningState.bookingDiff === b.key ? ' active' : '') + '" data-pop-book="' + b.key + '">' + escapeHtml(b.label) + '</button>';
        }).join('') +
      '</div></div>' +
      '<div class="dfp-toggle-row">' +
        '<label style="display:flex;align-items:center;gap:7px;cursor:pointer;"><input type="checkbox" id="dfp-hide-reg"' + (diningState.hideRegularsOnly ? ' checked' : '') + '> ' + escapeHtml(t.hideRegulars) + '</label>' +
        '<label style="display:flex;align-items:center;gap:7px;cursor:pointer;"><input type="checkbox" id="dfp-dined-chk"' + (diningState.dinedOnly ? ' checked' : '') + '> ' + escapeHtml(t.dinedOnly) + '</label>' +
      '</div>' +
      '<div class="dfp-footer">' +
        '<button type="button" class="dfp-reset" id="dfp-reset-btn">' + escapeHtml(t.clearDining) + '</button>' +
        '<button type="button" class="dfp-done" id="dfp-done-btn">' + escapeHtml(t.done) + '</button>' +
      '</div>';

    pop.querySelectorAll('[data-pop-tier]').forEach(function(b) {
      b.onclick = function() { diningState.tier = b.dataset.popTier; renderDiningPopover(); syncTopModeControls(); applyFilters(false); };
    });
    pop.querySelectorAll('[data-pop-cuisine]').forEach(function(b) {
      b.onclick = function() { diningState.cuisineGroup = b.dataset.popCuisine; renderDiningPopover(); syncTopModeControls(); applyFilters(false); };
    });
    pop.querySelectorAll('[data-pop-diet]').forEach(function(b) {
      b.onclick = function() { diningState.dietaryFilter = b.dataset.popDiet; renderDiningPopover(); syncTopModeControls(); applyFilters(false); };
    });
    pop.querySelectorAll('[data-pop-book]').forEach(function(b) {
      b.onclick = function() { diningState.bookingDiff = b.dataset.popBook; renderDiningPopover(); syncTopModeControls(); applyFilters(false); };
    });
    var hr = document.getElementById('dfp-hide-reg');
    if (hr) hr.onchange = function(e) { diningState.hideRegularsOnly = e.target.checked; syncTopModeControls(); applyFilters(false); };
    var dc = document.getElementById('dfp-dined-chk');
    if (dc) dc.onchange = function(e) { diningState.dinedOnly = e.target.checked; syncTopModeControls(); applyFilters(false); };
    var rb = document.getElementById('dfp-reset-btn');
    if (rb) rb.onclick = function() { resetDiningFilters(false); renderDiningPopover(); syncTopModeControls(); applyFilters(false); };
    var cl = document.getElementById('dfp-close-btn');
    if (cl) cl.onclick = closeDiningPopover;
    var dn = document.getElementById('dfp-done-btn');
    if (dn) dn.onclick = closeDiningPopover;
  }

  function closeDiningPopover() {
    var pop = document.getElementById('dining-filter-popover');
    if (pop) {
      pop.classList.remove('open');
      pop.setAttribute('aria-hidden', 'true');
    }
  }

  // ── 10. ON TRIP 3-ANCHOR SPATIAL BAR & ACTION CHIPS ───────────
  function renderOnTripBar() {
    var bar = document.getElementById('ontrip-bar');
    if (!bar || diningState.journeyMode !== 'ontrip') return;
    var t = dt();
    var oc = diningState.onTripChips;

    var baseHotels = diningState.baseHotelIds.map(function(id) { return diningState.hotelsById[id]; }).filter(Boolean);
    var hotelSwitcherHTML = '';
    if (diningState.onTripAnchor === 'near-hotel' && baseHotels.length > 0) {
      var activeId = diningState.activeBaseHotelId || baseHotels[0].id;
      hotelSwitcherHTML = '<div class="ontrip-hotel-switcher"><i class="fas fa-crown"></i><select id="ontrip-base-select">' +
        baseHotels.map(function(h) {
          return '<option value="' + h.id + '"' + (h.id === activeId ? ' selected' : '') + '>' + escapeHtml(getPropName(h)) + '</option>';
        }).join('') +
        '<option value="__pick__">+ ' + escapeHtml(t.pickBaseHotelTitle) + '</option>' +
      '</select></div>';
    }

    var dropHintHTML = '';
    if (diningState.onTripAnchor === 'drop-pin') {
      dropHintHTML = '<div class="ontrip-presets-strip">' +
        JAPAN_PRESETS.map(function(p) {
          var isAct = diningState.plannedPin && diningState.plannedPin.presetId === p.id;
          return '<button type="button" class="preset-btn' + (isAct ? ' active' : '') + '" data-preset="' + p.id + '">' + escapeHtml(LANG === 'zh-TW' ? p.zh : p.en) + '</button>';
        }).join('') +
      '</div>';
    }

    var cuisineOpts = '<option value="all">' + escapeHtml(t.cuisineAll) + '</option>' +
      CUISINE_GROUPS.map(function(g) {
        return '<option value="' + g.key + '"' + (diningState.cuisineGroup === g.key ? ' selected' : '') + '>' + escapeHtml(t[g.labelKey]) + '</option>';
      }).join('');

    var otDietaryOpts = [
      { key: 'all', label: t.dietaryAll },
      { key: 'vegan', label: t.dietaryVegan },
      { key: 'vegetarian', label: t.dietaryVeg },
      { key: 'veg_any', label: t.dietaryAny }
    ].map(function(d) {
      return '<option value="' + d.key + '"' + (diningState.dietaryFilter === d.key ? ' selected' : '') + '>' + escapeHtml(d.label) + '</option>';
    }).join('');

    bar.innerHTML =
      '<div class="ontrip-anchors-row">' +
        '<div class="ontrip-anchor-group">' +
          '<button type="button" class="anchor-btn' + (diningState.onTripAnchor === 'near-me' ? ' active' : '') + '" data-anchor="near-me"><i class="fas fa-location-crosshairs"></i> ' + escapeHtml(t.anchorNearMe) + '</button>' +
          '<button type="button" class="anchor-btn' + (diningState.onTripAnchor === 'near-hotel' ? ' active' : '') + '" data-anchor="near-hotel"><i class="fas fa-hotel"></i> ' + escapeHtml(t.anchorNearHotel) + '</button>' +
          '<button type="button" class="anchor-btn' + (diningState.onTripAnchor === 'drop-pin' ? ' active' : '') + '" data-anchor="drop-pin"><i class="fas fa-map-pin"></i> ' + escapeHtml(t.anchorDropPin) + '</button>' +
        '</div>' +
        '<div class="ontrip-radius-group" role="group" aria-label="Radius">' +
          '<button type="button" class="radius-btn' + (diningState.onTripRadiusKm === 0.8 ? ' active' : '') + '" data-rad="0.8">800m</button>' +
          '<button type="button" class="radius-btn' + (diningState.onTripRadiusKm === 2.5 ? ' active' : '') + '" data-rad="2.5">2.5km</button>' +
          '<button type="button" class="radius-btn' + (diningState.onTripRadiusKm === 10 ? ' active' : '') + '" data-rad="10">10km</button>' +
        '</div>' +
        hotelSwitcherHTML +
      '</div>' +
      dropHintHTML +
      '<div class="ontrip-chips-row">' +
        '<button type="button" class="dining-pill' + (oc.walkIn ? ' active-emerald' : '') + '" data-otchip="walkIn"><i class="fas fa-person-walking"></i> ' + escapeHtml(t.chipWalkIn) + '</button>' +
        '<button type="button" class="dining-pill' + (oc.easyOnline ? ' active-navy' : '') + '" data-otchip="easyOnline"><i class="fas fa-bolt"></i> ' + escapeHtml(t.chipEasy) + '</button>' +
        '<button type="button" class="dining-pill' + (oc.myShortlist ? ' active' : '') + '" data-otchip="myShortlist"><i class="fas fa-heart"></i> ' + escapeHtml(t.chipShortlist) + '</button>' +
        '<button type="button" class="dining-pill' + (oc.lunch ? ' active-navy' : '') + '" data-otchip="lunch">' + escapeHtml(t.chipLunch) + '</button>' +
        '<button type="button" class="dining-pill' + (oc.dinner ? ' active-navy' : '') + '" data-otchip="dinner">' + escapeHtml(t.chipDinner) + '</button>' +
        '<button type="button" class="dining-pill' + (oc.openToday ? ' active-emerald' : '') + '" data-otchip="openToday"><i class="fas fa-clock"></i> ' + escapeHtml(t.chipOpenToday) + '</button>' +
        '<button type="button" class="dining-pill' + (oc.casualCraft ? ' active-gold' : '') + '" data-otchip="casualCraft">' + escapeHtml(t.chipCasual) + '</button>' +
        '<button type="button" class="dining-pill' + (oc.fineDining ? ' active' : '') + '" data-otchip="fineDining">' + escapeHtml(t.chipFine) + '</button>' +
        '<button type="button" class="dining-pill' + (oc.coffeeTea ? ' active-coffee' : '') + '" data-otchip="coffeeTea"><i class="fas fa-mug-hot"></i> ' + escapeHtml(t.tierCoffeeTea) + '</button>' +
        '<button type="button" class="dining-pill' + (oc.sweetsCafe ? ' active-berry' : '') + '" data-otchip="sweetsCafe"><i class="fas fa-cake-candles"></i> ' + escapeHtml(t.chipSweetsCafe) + '</button>' +
        '<label class="dining-pill' + (diningState.cuisineGroup !== 'all' ? ' active-navy' : '') + '"><i class="fas fa-bowl-rice"></i><select id="ot-cuisine-select">' + cuisineOpts + '</select></label>' +
        '<label class="dining-pill' + (diningState.dietaryFilter !== 'all' ? ' active-emerald' : '') + '"><i class="fas fa-seedling"></i><select id="ot-dietary-select" aria-label="' + escapeHtml(t.dietaryLabel) + '">' + otDietaryOpts + '</select></label>' +
        '<button type="button" class="dining-pill' + (oc.includeRegulars ? ' active-navy' : '') + '" data-otchip="includeRegulars"><i class="fas fa-key"></i> ' + escapeHtml(t.includeRegulars) + '</button>' +
      '</div>';

    // Bind anchor buttons
    bar.querySelectorAll('[data-anchor]').forEach(function(btn) {
      btn.onclick = function() {
        var anch = btn.dataset.anchor;
        diningState.onTripAnchor = anch;
        hideFallbackBanner();
        if (anch === 'near-me') {
          triggerOnTripGeolocation();
        } else if (anch === 'near-hotel') {
          activateNearHotelAnchor();
        } else if (anch === 'drop-pin') {
          if (!diningState.plannedPin) {
            var p0 = JAPAN_PRESETS[0];
            diningState.plannedPin = { lat: p0.lat, lng: p0.lng, label: LANG === 'zh-TW' ? p0.zh : p0.en, presetId: p0.id };
          }
          map.flyTo([diningState.plannedPin.lat, diningState.plannedPin.lng], 14, { duration: 0.65 });
          showToast(t.dropPinHint);
        }
        renderOnTripBar();
        refreshBaseHotelBeacons();
        applyFilters(false);
      };
    });

    // Bind radius buttons
    bar.querySelectorAll('[data-rad]').forEach(function(btn) {
      btn.onclick = function() {
        diningState.onTripRadiusKm = parseFloat(btn.dataset.rad);
        syncTopModeControls();
        refreshBaseHotelBeacons();
        applyFilters(false);
      };
    });

    // Base hotel switcher
    var baseSel = document.getElementById('ontrip-base-select');
    if (baseSel) {
      baseSel.onchange = function(e) {
        if (e.target.value === '__pick__') {
          openBaseHotelPicker();
          renderOnTripBar();
          return;
        }
        var hid = parseInt(e.target.value, 10);
        diningState.activeBaseHotelId = hid;
        var h = diningState.hotelsById[hid];
        if (h) map.flyTo([h.lat, h.lng], 14, { duration: 0.7 });
        refreshBaseHotelBeacons();
        applyFilters(false);
      };
    }

    // Area presets
    bar.querySelectorAll('[data-preset]').forEach(function(btn) {
      btn.onclick = function() {
        var preset = JAPAN_PRESETS.find(function(x) { return x.id === btn.dataset.preset; });
        if (!preset) return;
        diningState.plannedPin = { lat: preset.lat, lng: preset.lng, label: LANG === 'zh-TW' ? preset.zh : preset.en, presetId: preset.id };
        map.flyTo([preset.lat, preset.lng], preset.zoom, { duration: 0.65 });
        renderOnTripBar();
        refreshBaseHotelBeacons();
        applyFilters(false);
      };
    });

    // On-Trip Action chips
    bar.querySelectorAll('[data-otchip]').forEach(function(btn) {
      btn.onclick = function() {
        var k = btn.dataset.otchip;
        oc[k] = !oc[k];
        if (k === 'casualCraft' && oc.casualCraft) oc.fineDining = false;
        if (k === 'fineDining' && oc.fineDining) oc.casualCraft = false;
        renderOnTripBar();
        applyFilters(false);
      };
    });

    var otCuisine = document.getElementById('ot-cuisine-select');
    if (otCuisine) {
      otCuisine.onchange = function(e) {
        diningState.cuisineGroup = e.target.value;
        renderOnTripBar();
        applyFilters(false);
      };
    }
    var otDietary = document.getElementById('ot-dietary-select');
    if (otDietary) {
      otDietary.onchange = function(e) {
        diningState.dietaryFilter = e.target.value;
        renderOnTripBar();
        applyFilters(false);
      };
    }
    renderOnTripSheet();
  }

  // ── 10B. DEDICATED ON-TRIP TODAY BOTTOM SHEET (P1.1) ──────────
  function getTodayJapanIso() {
    try {
      var parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Tokyo',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).formatToParts(new Date());
      var mp = {};
      parts.forEach(function(p) { mp[p.type] = p.value; });
      if (mp.year && mp.month && mp.day) return mp.year + '-' + mp.month + '-' + mp.day;
    } catch (e) {}
    return new Date().toISOString().slice(0, 10);
  }

  function formatBookingScheduleMeta(r, status, meta, anchor, t) {
    var todayIso = getTodayJapanIso();
    var parts = [];
    parts.push(status === 'booked' ? t.statusBooked : (status === 'requested' ? t.statusRequested : t.statusSaved));
    if (meta && meta.bookingDate) {
      if (meta.bookingDate === todayIso) {
        parts.push(t.otsTodayTag);
      } else {
        parts.push(meta.bookingDate.slice(5).replace('-', '/'));
      }
    }
    if (meta && meta.mealPeriod) {
      parts.push(getBookingMealLabel(meta.mealPeriod));
    }
    if (anchor && typeof r.lat === 'number' && typeof r.lng === 'number') {
      parts.push(formatHumanDistance(haversineKm(anchor.lat, anchor.lng, r.lat, r.lng)));
    }
    return parts.join(' \u00B7 ');
  }

  function renderOnTripSheet() {
    var sheet = document.getElementById('ontrip-sheet');
    if (!sheet) return;
    if (diningState.journeyMode !== 'ontrip') {
      sheet.style.display = 'none';
      sheet.classList.remove('expanded');
      document.body.classList.remove('ontrip-sheet-expanded');
      return;
    }

    var t = dt();
    var oc = diningState.onTripChips;
    var anchor = getActiveAnchorPoint();
    var baseHotels = diningState.baseHotelIds.map(function(id) { return diningState.hotelsById[id]; }).filter(Boolean);
    var activeHotel = diningState.activeBaseHotelId
      ? diningState.hotelsById[diningState.activeBaseHotelId]
      : (baseHotels[0] || null);
    var todayIso = getTodayJapanIso();

    // Collect Booked & Requested tables from Trip Spine
    var bookedRows = [];
    var seenBooked = {};
    Object.keys(diningState.bookingStatus || {}).forEach(function(k) { seenBooked[k] = true; });
    Object.keys(diningState.bookingMeta || {}).forEach(function(k) { seenBooked[k] = true; });
    Object.keys(seenBooked).forEach(function(k) {
      var rid = parseInt(k, 10);
      var r = diningState.restaurantsById[rid];
      if (!r) return;
      var st = getBookingStatus(rid);
      var meta = getBookingMeta(rid);
      if (st !== 'booked' && st !== 'requested' && !meta.bookingDate) return;
      var sortRank = 2;
      if (meta.bookingDate === todayIso) sortRank = 0;
      else if (meta.bookingDate && meta.bookingDate > todayIso) sortRank = 1;
      else if (meta.bookingDate && meta.bookingDate < todayIso) sortRank = 3;
      bookedRows.push({ r: r, status: st, meta: meta, sortRank: sortRank });
    });
    bookedRows.sort(function(a, b) {
      if (a.sortRank !== b.sortRank) return a.sortRank - b.sortRank;
      if (a.meta.bookingDate !== b.meta.bookingDate) return (a.meta.bookingDate || '9999').localeCompare(b.meta.bookingDate || '9999');
      if (a.status !== b.status) return a.status === 'booked' ? -1 : 1;
      return getRestName(a.r).localeCompare(getRestName(b.r));
    });

    // Nearby matched restaurants sorted by distance to active anchor
    var matchedNearby = diningState.loaded
      ? diningState.restaurants.filter(matchesRestaurantFilter).map(function(r) {
          var d = anchor ? haversineKm(anchor.lat, anchor.lng, r.lat, r.lng) : 999;
          return { r: r, distKm: d };
        }).sort(function(a, b) { return a.distKm - b.distKm; })
      : [];

    var isWalkInNow = Boolean(oc.walkIn && oc.openToday);
    var radText = diningState.onTripRadiusKm < 1
      ? (Math.round(diningState.onTripRadiusKm * 1000) + 'm')
      : (diningState.onTripRadiusKm + 'km');

    var peekTitle = activeHotel
      ? getPropName(activeHotel)
      : (anchor && anchor.label ? anchor.label : t.otsSetHotel);

    var peekMetaParts = [];
    if (activeHotel) {
      peekMetaParts.push(getPropCity(activeHotel));
    } else if (diningState.onTripAnchor === 'near-me') {
      peekMetaParts.push(t.anchorNearMe);
    } else if (!activeHotel) {
      peekMetaParts.push(t.otsSetHotel);
    }
    if (bookedRows.length > 0) {
      peekMetaParts.push(bookedRows.length + ' ' + t.otsBookedCount);
    }
    if (diningState.loaded) {
      peekMetaParts.push(matchedNearby.length + ' ' + t.otsNearbyCount);
    }

    var expanded = Boolean(diningState.onTripSheetExpanded);
    sheet.classList.toggle('expanded', expanded);
    document.body.classList.toggle('ontrip-sheet-expanded', expanded);
    sheet.style.display = 'flex';

    // Offline pack footer label
    var offlineMeta = window.AsiaLuxuryPWA && typeof window.AsiaLuxuryPWA.getOfflinePackMeta === 'function'
      ? window.AsiaLuxuryPWA.getOfflinePackMeta()
      : null;
    var offlineLabel = offlineMeta ? t.offlinePackReadyShort : t.offlinePackBtnShort;

    var expandedBodyHTML = '';
    if (expanded) {
      var hotelSwitcher = baseHotels.length > 1
        ? '<select class="ots-hotel-select" id="ots-base-hotel-select" aria-label="' + escapeHtml(t.anchorNearHotel) + '">' +
            baseHotels.map(function(h) {
              return '<option value="' + h.id + '"' + (activeHotel && h.id === activeHotel.id ? ' selected' : '') + '>' + escapeHtml(getPropName(h)) + '</option>';
            }).join('') +
          '</select>'
        : '';

      var baseHotelCardHTML = activeHotel
        ? '<div class="ots-section">' +
            '<div class="ots-section-head">' +
              '<span class="ots-section-title">' + escapeHtml(t.anchorNearHotel) + '</span>' +
              '<button type="button" class="ots-text-link" data-ots-action="pick-hotel">' + escapeHtml(t.backToHotelChange) + '</button>' +
            '</div>' +
            '<div class="ots-hotel-card">' +
              '<div class="ots-hotel-head">' +
                '<div class="ots-hotel-info">' +
                  '<div class="ots-hotel-name">' + escapeHtml(getPropName(activeHotel)) + '</div>' +
                  '<div class="ots-hotel-sub">' + escapeHtml(getPropCity(activeHotel) + (activeHotel.address_local ? ' \u00B7 ' + activeHotel.address_local : '')) + '</div>' +
                '</div>' +
                hotelSwitcher +
              '</div>' +
              '<div class="ots-hotel-actions">' +
                '<button type="button" class="ots-action-btn is-primary" data-ots-action="hotel-taxi"><i class="fas fa-taxi"></i> <span>' + escapeHtml(t.backToHotelTaxiAction) + '</span></button>' +
                '<a class="ots-action-btn" href="' + escapeHtml(typeof getHotelMapsUrl === 'function' ? getHotelMapsUrl(activeHotel) : '#') + '" target="_blank" rel="noopener"><i class="fas fa-diamond-turn-right"></i> <span>' + escapeHtml(t.otsDirectionsBtn) + '</span></a>' +
                '<button type="button" class="ots-action-btn" data-ots-action="hotel-detail"><i class="fas fa-circle-info"></i> <span>' + escapeHtml(t.otsDetailsBtn) + '</span></button>' +
              '</div>' +
            '</div>' +
          '</div>'
        : '<div class="ots-section">' +
            '<div class="ots-empty-hotel">' +
              '<div class="ots-empty-copy">' +
                '<div class="ots-hotel-name">' + escapeHtml(t.otsSetHotel) + '</div>' +
                '<div class="ots-hotel-sub">' + escapeHtml(t.otsSetHotelSub) + '</div>' +
              '</div>' +
              '<button type="button" class="ots-action-btn is-primary" data-ots-action="pick-hotel"><i class="fas fa-hotel"></i> <span>' + escapeHtml(t.otsSetHotel) + '</span></button>' +
            '</div>' +
          '</div>';

      var bookedSectionHTML =
        '<div class="ots-section">' +
          '<div class="ots-section-head">' +
            '<span class="ots-section-title">' + escapeHtml(t.otsTodayLabel) + '</span>' +
            '<span class="ots-section-count">' + bookedRows.length + '</span>' +
          '</div>' +
          (bookedRows.length > 0
            ? '<div class="ots-list">' + bookedRows.slice(0, 8).map(function(item) {
                var r = item.r;
                var isToday = item.meta && item.meta.bookingDate === todayIso;
                return '<div class="ots-row' + (isToday ? ' is-today' : '') + '" data-ots-open-rest="' + r.id + '">' +
                  '<div class="ots-row-main">' +
                    '<div class="ots-row-title">' + escapeHtml(getRestName(r)) + '</div>' +
                    '<div class="ots-row-meta">' + escapeHtml(formatBookingScheduleMeta(r, item.status, item.meta, anchor, t)) + '</div>' +
                  '</div>' +
                  '<button type="button" class="ots-row-taxi" data-ots-rest-taxi="' + r.id + '" title="' + escapeHtml(t.taxiCardBtn) + '" aria-label="' + escapeHtml(t.taxiCardBtn) + '"><i class="fas fa-taxi"></i></button>' +
                '</div>';
              }).join('') + '</div>'
            : '<div class="ots-empty-line">' +
                '<span>' + escapeHtml(t.otsBookedEmpty) + '</span>' +
                '<button type="button" class="ots-text-link" data-ots-action="open-shortlist">' + escapeHtml(t.otsOpenShortlist) + '</button>' +
              '</div>') +
        '</div>';

      var nearbySectionHTML =
        '<div class="ots-section">' +
          '<div class="ots-section-head">' +
            '<span class="ots-section-title">' + escapeHtml(t.otsNearbyLabel) + '</span>' +
            '<span class="ots-section-count">' + matchedNearby.length + ' \u00B7 ' + escapeHtml(radText) + '</span>' +
          '</div>' +
          (matchedNearby.length > 0
            ? '<div class="ots-list">' + matchedNearby.slice(0, 6).map(function(item) {
                var r = item.r;
                var mParts = [getRestCuisine(r)];
                if (r.michelin_stars > 0) mParts.push('\u2605'.repeat(r.michelin_stars) + ' Michelin');
                else if (r.tabelog_score) mParts.push('Tabelog ' + r.tabelog_score.toFixed(2));
                mParts.push(getDifficultyLabel(r.booking_difficulty));
                if (item.distKm < 900) mParts.push(formatHumanDistance(item.distKm));
                return '<div class="ots-row" data-ots-open-rest="' + r.id + '">' +
                  '<div class="ots-row-main">' +
                    '<div class="ots-row-title">' + escapeHtml(getRestName(r)) + '</div>' +
                    '<div class="ots-row-meta">' + escapeHtml(mParts.join(' \u00B7 ')) + '</div>' +
                  '</div>' +
                  '<button type="button" class="ots-row-taxi" data-ots-rest-taxi="' + r.id + '" title="' + escapeHtml(t.taxiCardBtn) + '" aria-label="' + escapeHtml(t.taxiCardBtn) + '"><i class="fas fa-taxi"></i></button>' +
                '</div>';
              }).join('') + '</div>'
            : '<div class="ots-empty-line">' +
                '<span>' + escapeHtml(t.otsNearbyEmpty) + '</span>' +
                '<button type="button" class="ots-text-link" data-ots-action="expand-radius">' + escapeHtml(t.otsExpandRadius) + '</button>' +
              '</div>') +
        '</div>';

      expandedBodyHTML =
        '<div class="ots-body">' +
          '<div class="ots-controls-bar">' +
            '<div class="ots-seg-group" role="group" aria-label="Anchor">' +
              '<button type="button" class="ots-seg-btn' + (diningState.onTripAnchor === 'near-me' ? ' active' : '') + '" data-ots-anchor="near-me">' + escapeHtml(t.anchorNearMe) + '</button>' +
              '<button type="button" class="ots-seg-btn' + (diningState.onTripAnchor === 'near-hotel' ? ' active' : '') + '" data-ots-anchor="near-hotel">' + escapeHtml(t.anchorNearHotel) + '</button>' +
              '<button type="button" class="ots-seg-btn' + (diningState.onTripAnchor === 'drop-pin' ? ' active' : '') + '" data-ots-anchor="drop-pin">' + escapeHtml(t.anchorDropPin) + '</button>' +
            '</div>' +
            '<div class="ots-seg-group" role="group" aria-label="Radius">' +
              '<button type="button" class="ots-seg-btn' + (diningState.onTripRadiusKm === 0.8 ? ' active' : '') + '" data-ots-rad="0.8">800m</button>' +
              '<button type="button" class="ots-seg-btn' + (diningState.onTripRadiusKm === 2.5 ? ' active' : '') + '" data-ots-rad="2.5">2.5km</button>' +
              '<button type="button" class="ots-seg-btn' + (diningState.onTripRadiusKm === 10 ? ' active' : '') + '" data-ots-rad="10">10km</button>' +
            '</div>' +
          '</div>' +
          baseHotelCardHTML +
          bookedSectionHTML +
          nearbySectionHTML +
          '<div class="ots-footer">' +
            '<button type="button" class="ots-footer-btn' + (offlineMeta ? ' is-ready' : '') + '" data-ots-action="offline-pack"><i class="fas ' + (offlineMeta ? 'fa-circle-check' : 'fa-cloud-arrow-down') + '"></i> <span>' + escapeHtml(offlineLabel) + '</span></button>' +
            '<button type="button" class="ots-footer-btn" data-ots-action="exit-ontrip"><i class="fas fa-map"></i> <span>' + escapeHtml(t.otsExitPlan) + '</span></button>' +
          '</div>' +
        '</div>';
    }

    sheet.innerHTML =
      '<div class="ots-peek">' +
        '<div class="ots-grab-bar" data-ots-action="toggle-expand" aria-hidden="true"><span></span></div>' +
        '<div class="ots-peek-head">' +
          '<button type="button" class="ots-peek-summary" data-ots-action="toggle-expand" aria-expanded="' + (expanded ? 'true' : 'false') + '">' +
            '<span class="ots-peek-title">' + escapeHtml(peekTitle) + '</span>' +
            '<span class="ots-peek-meta">' + escapeHtml(peekMetaParts.join(' \u00B7 ')) + '</span>' +
          '</button>' +
          '<div class="ots-peek-actions">' +
            '<button type="button" class="ots-icon-btn is-taxi" data-ots-action="hotel-taxi-or-pick" title="' + escapeHtml(activeHotel ? t.backToHotelTaxiAction : t.otsSetHotel) + '" aria-label="' + escapeHtml(activeHotel ? t.backToHotelTaxiAction : t.otsSetHotel) + '"><i class="fas ' + (activeHotel ? 'fa-taxi' : 'fa-hotel') + '"></i></button>' +
            '<button type="button" class="ots-icon-btn" data-ots-action="toggle-expand" title="' + (expanded ? 'Collapse' : 'Expand') + '" aria-label="' + (expanded ? 'Collapse' : 'Expand') + '"><i class="fas fa-chevron-' + (expanded ? 'down' : 'up') + '"></i></button>' +
          '</div>' +
        '</div>' +
        '<div class="ots-quick-strip">' +
          '<button type="button" class="ots-quick-btn' + (isWalkInNow ? ' is-active-emerald' : '') + '" data-ots-action="walkin-now"><i class="fas fa-person-walking"></i> <span>' + escapeHtml(t.otsWalkInNow) + '</span></button>' +
          '<button type="button" class="ots-quick-btn' + (oc.coffeeTea ? ' is-active-navy' : '') + '" data-ots-action="coffee-tea"><i class="fas fa-mug-hot"></i> <span>' + escapeHtml(t.otsCoffeeTea) + '</span></button>' +
          '<button type="button" class="ots-quick-btn' + (oc.myShortlist ? ' is-active-gold' : '') + '" data-ots-action="saved"><i class="fas fa-heart"></i> <span>' + escapeHtml(t.otsSaved) + '</span></button>' +
          '<button type="button" class="ots-quick-btn" data-ots-action="cycle-radius"><i class="fas fa-bullseye"></i> <span>' + escapeHtml(radText) + '</span></button>' +
        '</div>' +
      '</div>' +
      expandedBodyHTML;

    // Wire sheet actions
    sheet.querySelectorAll('[data-ots-action]').forEach(function(el) {
      el.onclick = function(e) {
        e.stopPropagation();
        var act = el.dataset.otsAction;
        if (act === 'toggle-expand') {
          diningState.onTripSheetExpanded = !diningState.onTripSheetExpanded;
          renderOnTripSheet();
        } else if (act === 'hotel-taxi-or-pick' || act === 'hotel-taxi') {
          if (activeHotel) openHotelTaxiCardModal(activeHotel);
          else openBaseHotelPicker();
        } else if (act === 'pick-hotel') {
          openBaseHotelPicker();
        } else if (act === 'hotel-detail') {
          if (activeHotel) {
            diningState.onTripSheetExpanded = false;
            renderOnTripSheet();
            openDetail(activeHotel.id, false);
          }
        } else if (act === 'walkin-now') {
          var nextOn = !(oc.walkIn && oc.openToday);
          oc.walkIn = nextOn;
          oc.openToday = nextOn;
          renderOnTripBar();
          applyFilters(false);
        } else if (act === 'coffee-tea') {
          oc.coffeeTea = !oc.coffeeTea;
          renderOnTripBar();
          applyFilters(false);
        } else if (act === 'saved') {
          oc.myShortlist = !oc.myShortlist;
          renderOnTripBar();
          applyFilters(false);
        } else if (act === 'cycle-radius') {
          diningState.onTripRadiusKm = diningState.onTripRadiusKm === 0.8 ? 2.5 : (diningState.onTripRadiusKm === 2.5 ? 10 : 0.8);
          syncTopModeControls();
          refreshBaseHotelBeacons();
          applyFilters(false);
        } else if (act === 'expand-radius') {
          diningState.onTripRadiusKm = diningState.onTripRadiusKm < 2.5 ? 2.5 : 10;
          syncTopModeControls();
          refreshBaseHotelBeacons();
          applyFilters(false);
        } else if (act === 'open-shortlist') {
          diningState.onTripSheetExpanded = false;
          renderOnTripSheet();
          if (typeof openSidebar === 'function') openSidebar();
          var slTab = document.querySelector('.tab-btn[data-tab="shortlist"]');
          if (slTab) slTab.click();
        } else if (act === 'offline-pack') {
          triggerOfflinePackDownload();
        } else if (act === 'exit-ontrip') {
          setJourneyMode('plan');
        }
      };
    });

    sheet.querySelectorAll('[data-ots-anchor]').forEach(function(btn) {
      btn.onclick = function() {
        var anch = btn.dataset.otsAnchor;
        diningState.onTripAnchor = anch;
        hideFallbackBanner();
        if (anch === 'near-me') triggerOnTripGeolocation();
        else if (anch === 'near-hotel') activateNearHotelAnchor();
        else if (anch === 'drop-pin') {
          if (!diningState.plannedPin) {
            var p0 = JAPAN_PRESETS[0];
            diningState.plannedPin = { lat: p0.lat, lng: p0.lng, label: LANG === 'zh-TW' ? p0.zh : p0.en, presetId: p0.id };
          }
          map.flyTo([diningState.plannedPin.lat, diningState.plannedPin.lng], 14, { duration: 0.65 });
          showToast(t.dropPinHint);
        }
        renderOnTripBar();
        refreshBaseHotelBeacons();
        applyFilters(false);
      };
    });

    sheet.querySelectorAll('[data-ots-rad]').forEach(function(btn) {
      btn.onclick = function() {
        diningState.onTripRadiusKm = parseFloat(btn.dataset.rad || btn.dataset.otsRad);
        syncTopModeControls();
        refreshBaseHotelBeacons();
        applyFilters(false);
      };
    });

    var otsHotelSel = document.getElementById('ots-base-hotel-select');
    if (otsHotelSel) {
      otsHotelSel.onchange = function(e) {
        var hid = parseInt(e.target.value, 10);
        if (!isNaN(hid)) {
          diningState.activeBaseHotelId = hid;
          var h = diningState.hotelsById[hid];
          if (h) map.flyTo([h.lat, h.lng], 14, { duration: 0.7 });
          refreshBaseHotelBeacons();
          renderOnTripBar();
          applyFilters(false);
        }
      };
    }

    sheet.querySelectorAll('[data-ots-open-rest]').forEach(function(row) {
      row.onclick = function() {
        var rid = parseInt(row.dataset.otsOpenRest, 10);
        if (!isNaN(rid)) {
          diningState.onTripSheetExpanded = false;
          renderOnTripSheet();
          openRestaurantDetail(rid, false);
        }
      };
    });

    sheet.querySelectorAll('[data-ots-rest-taxi]').forEach(function(btn) {
      btn.onclick = function(e) {
        e.stopPropagation();
        var rid = parseInt(btn.dataset.otsRestTaxi, 10);
        var r = diningState.restaurantsById[rid];
        if (r) openTaxiCardModal(r);
      };
    });
  }

  var offlinePackBusy = false;

  function syncOfflinePackUI(progress) {
    var btn = document.getElementById('menu-offline-pack-btn');
    var titleEl = document.getElementById('menu-offline-title');
    var subEl = document.getElementById('menu-offline-sub');
    var arrowEl = document.getElementById('menu-offline-arrow');
    if (!btn || !titleEl || !subEl) return;
    var t = dt();

    if (offlinePackBusy) {
      btn.classList.add('is-busy');
      btn.classList.remove('is-ready');
      titleEl.textContent = t.offlinePackSaving;
      subEl.textContent = progress && progress.total
        ? (Math.round((progress.completed / progress.total) * 100) + '% (' + progress.completed + '/' + progress.total + ')')
        : '...';
      return;
    }

    btn.classList.remove('is-busy');
    var meta = window.AsiaLuxuryPWA && typeof window.AsiaLuxuryPWA.getOfflinePackMeta === 'function'
      ? window.AsiaLuxuryPWA.getOfflinePackMeta()
      : null;
    if (meta && meta.savedAt) {
      btn.classList.add('is-ready');
      titleEl.textContent = t.offlinePackReady;
      var savedDate = meta.savedAt.slice(0, 10);
      subEl.textContent = LANG === 'zh-TW'
        ? ('已快取 · ' + savedDate + ' · 598 間餐廳與司機卡')
        : ('Cached · ' + savedDate + ' · 598 dining & taxi cards');
      if (arrowEl) arrowEl.className = 'fas fa-circle-check menu-pwa-arrow is-ready';
    } else {
      btn.classList.remove('is-ready');
      titleEl.textContent = t.offlinePackTitle;
      subEl.textContent = t.offlinePackSub;
      if (arrowEl) arrowEl.className = 'fas fa-chevron-right menu-pwa-arrow';
    }
  }

  function triggerOfflinePackDownload() {
    if (offlinePackBusy) return;
    if (!window.AsiaLuxuryPWA || typeof window.AsiaLuxuryPWA.cacheOfflineTripPack !== 'function') return;
    offlinePackBusy = true;
    syncOfflinePackUI({ completed: 0, total: 10 });
    window.AsiaLuxuryPWA.cacheOfflineTripPack(function(prog) {
      syncOfflinePackUI(prog);
    }).then(function() {
      offlinePackBusy = false;
      syncOfflinePackUI();
      renderOnTripSheet();
      if (typeof showToast === 'function') showToast(dt().offlinePackSavedToast);
    }).catch(function() {
      offlinePackBusy = false;
      syncOfflinePackUI();
    });
  }

  function activateNearHotelAnchor() {
    var bid = diningState.activeBaseHotelId || diningState.baseHotelIds[0];
    if (!bid) {
      // Check shortlisted Japan hotels
      for (var i = 0; i < state.shortlist.length; i++) {
        var h = diningState.hotelsById[state.shortlist[i]];
        if (h && h.country === 'Japan') { bid = h.id; break; }
      }
    }
    if (!bid) {
      openBaseHotelPicker();
      return;
    }
    var hotel = diningState.hotelsById[bid];
    if (hotel) {
      diningState.activeBaseHotelId = hotel.id;
      map.flyTo([hotel.lat, hotel.lng], 14, { duration: 0.7 });
    }
  }

  function triggerOnTripGeolocation() {
    var t = dt();
    if (!navigator.geolocation) {
      showOutOfRegionFallback(t.gpsDenied);
      return;
    }
    showToast(t.gpsLoading);
    navigator.geolocation.getCurrentPosition(
      function(pos) {
        var lat = pos.coords.latitude;
        var lng = pos.coords.longitude;
        var acc = pos.coords.accuracy || 60;
        diningState.userGps = { lat: lat, lng: lng, accuracy: acc };

        // Check distance to nearest Japan restaurant (>100km triggers helpful fallback)
        var minDist = 99999;
        diningState.restaurants.forEach(function(r) {
          var d = haversineKm(lat, lng, r.lat, r.lng);
          if (d < minDist) minDist = d;
        });

        if (minDist > 100) {
          showOutOfRegionFallback(t.gpsOutOfRegion);
        } else {
          hideFallbackBanner();
          map.flyTo([lat, lng], 14, { duration: 0.75 });
          refreshBaseHotelBeacons();
          applyFilters(false);
        }
      },
      function() {
        showOutOfRegionFallback(t.gpsDenied);
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
    );
  }

  function showOutOfRegionFallback(message) {
    var banner = document.getElementById('ontrip-fallback-banner');
    if (!banner) return;
    var t = dt();
    var hasBase = diningState.baseHotelIds.length > 0;
    var baseBtnHTML = hasBase
      ? '<button type="button" class="dining-japan-cta" id="fb-jump-base"><i class="fas fa-hotel"></i> ' + escapeHtml(t.jumpToBaseHotel) + '</button>'
      : '';

    banner.innerHTML =
      '<div class="fallback-top">' +
        '<span><i class="fas fa-compass" style="color:#F0D27F;margin-right:6px;"></i>' + escapeHtml(message) + '</span>' +
        '<button type="button" class="fallback-dismiss" id="fb-dismiss"><i class="fas fa-times"></i></button>' +
      '</div>' +
      '<div class="ontrip-presets-strip">' +
        baseBtnHTML +
        JAPAN_PRESETS.map(function(p) {
          return '<button type="button" class="preset-btn" data-fb-preset="' + p.id + '">' + escapeHtml(LANG === 'zh-TW' ? p.zh : p.en) + '</button>';
        }).join('') +
      '</div>';

    banner.style.display = 'flex';
    var dismiss = document.getElementById('fb-dismiss');
    if (dismiss) dismiss.onclick = hideFallbackBanner;
    var jb = document.getElementById('fb-jump-base');
    if (jb) jb.onclick = function() {
      hideFallbackBanner();
      diningState.onTripAnchor = 'near-hotel';
      activateNearHotelAnchor();
      renderOnTripBar();
      refreshBaseHotelBeacons();
      applyFilters(false);
    };
    banner.querySelectorAll('[data-fb-preset]').forEach(function(btn) {
      btn.onclick = function() {
        var preset = JAPAN_PRESETS.find(function(x) { return x.id === btn.dataset.fbPreset; });
        if (!preset) return;
        hideFallbackBanner();
        diningState.onTripAnchor = 'drop-pin';
        diningState.plannedPin = { lat: preset.lat, lng: preset.lng, label: LANG === 'zh-TW' ? preset.zh : preset.en, presetId: preset.id };
        map.flyTo([preset.lat, preset.lng], preset.zoom, { duration: 0.7 });
        renderOnTripBar();
        refreshBaseHotelBeacons();
        applyFilters(false);
      };
    });
  }

  function hideFallbackBanner() {
    var banner = document.getElementById('ontrip-fallback-banner');
    if (banner) banner.style.display = 'none';
  }

  // Tap-anywhere-on-map to drop/move Planned Stop pin in On Trip -> Area / Pin mode
  map.on('click', function(e) {
    if (diningState.journeyMode === 'ontrip' && diningState.onTripAnchor === 'drop-pin') {
      diningState.plannedPin = { lat: e.latlng.lat, lng: e.latlng.lng, label: dt().plannedStop, presetId: null };
      renderOnTripBar();
      refreshBaseHotelBeacons();
      applyFilters(false);
    }
  });

  // ── 11. BASE HOTEL QUICK-PICK MODAL ───────────────────────────
  function openBaseHotelPicker(onPicked) {
    var modal = document.getElementById('base-hotel-picker-modal');
    if (!modal) return;
    var t = dt();
    var allHotels = asiaLuxuryProperties.slice().sort(function(a, b) {
      var aj = a.country === 'Japan' ? 0 : 1;
      var bj = b.country === 'Japan' ? 0 : 1;
      return aj - bj || a.name.localeCompare(b.name);
    });

    function renderList(query) {
      var q = (query || '').trim().toLowerCase();
      var list = allHotels.filter(function(h) {
        if (!q) return h.country === 'Japan';
        return (h.name + ' ' + (h.nameZh || '') + ' ' + h.city + ' ' + (h.cityZh || '') + ' ' + h.country).toLowerCase().indexOf(q) !== -1;
      }).slice(0, 45);
      var listEl = document.getElementById('picker-hotel-list');
      if (!listEl) return;
      listEl.innerHTML = list.map(function(h) {
        var isBase = diningState.baseHotelIds.indexOf(h.id) !== -1;
        return '<button type="button" class="picker-item" data-pick-hid="' + h.id + '">' +
          '<div><div class="picker-item-name">' + escapeHtml(getPropName(h)) + '</div>' +
          '<div class="picker-item-sub">' + escapeHtml(getPropCity(h)) + ' \u00B7 ' + escapeHtml(getTypeLabel(h.type)) + '</div></div>' +
          (isBase ? '<span style="color:#B69140;font-weight:700;font-size:11px;"><i class="fas fa-crown"></i></span>' : '<i class="fas fa-chevron-right" style="color:#94A3B8;font-size:11px;"></i>') +
        '</button>';
      }).join('');
      listEl.querySelectorAll('[data-pick-hid]').forEach(function(btn) {
        btn.onclick = function() {
          var hid = parseInt(btn.dataset.pickHid, 10);
          if (document.activeElement && document.activeElement.blur) {
            document.activeElement.blur();
          }
          var previousBaseIds = diningState.baseHotelIds.slice();
          var existingIdx = diningState.baseHotelIds.indexOf(hid);
          if (existingIdx === -1) {
            diningState.baseHotelIds.unshift(hid);
          } else if (existingIdx > 0) {
            diningState.baseHotelIds.splice(existingIdx, 1);
            diningState.baseHotelIds.unshift(hid);
          }
          saveBaseHotels();
          diningState.activeBaseHotelId = hid;
          diningState.onTripAnchor = 'near-hotel';
          if (state.user && window.AsiaLuxuryCloud && typeof window.AsiaLuxuryCloud.setBaseHotel === 'function') {
            window.AsiaLuxuryCloud.setBaseHotel(hid, true, previousBaseIds).catch(function(err) {
              if (typeof handleCloudWriteError === 'function') handleCloudWriteError(err);
            });
          }
          closeDiningModal('base-hotel-picker-modal');
          if (isMobile() && typeof closeSidebar === 'function') {
            closeSidebar();
          }
          window.scrollTo(0, 0);
          var h = diningState.hotelsById[hid];
          if (h) map.flyTo([h.lat, h.lng], 14, { duration: 0.7 });
          syncTopModeControls();
          refreshBaseHotelBeacons();
          renderShortlist();
          applyFilters(false);
          setTimeout(function() {
            window.scrollTo(0, 0);
            map.invalidateSize();
          }, 180);
          if (typeof onPicked === 'function' && h) {
            onPicked(h);
          }
        };
      });
    }

    modal.innerHTML = '<div class="dining-modal-card">' +
      '<div class="dm-head"><h3><i class="fas fa-crown"></i> ' + escapeHtml(t.pickBaseHotelTitle) + '</h3>' +
      '<button type="button" class="dm-close" id="picker-close"><i class="fas fa-times"></i></button></div>' +
      '<div class="dm-body">' +
        '<p style="font-size:12.5px;color:#475569;margin-bottom:12px;">' + escapeHtml(t.pickBaseHotelDesc) + '</p>' +
        '<input type="text" class="picker-search" id="picker-search-input" placeholder="' + escapeHtml(t.pickBaseHotelPlaceholder) + '">' +
        '<div class="picker-list" id="picker-hotel-list"></div>' +
      '</div></div>';

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    renderList('');
    var inp = document.getElementById('picker-search-input');
    if (inp) {
      if (!isMobile()) inp.focus();
      inp.oninput = function(e) { renderList(e.target.value); };
    }
    var cl = document.getElementById('picker-close');
    if (cl) cl.onclick = function() {
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      closeDiningModal('base-hotel-picker-modal');
      window.scrollTo(0, 0);
    };
    modal.onclick = function(e) {
      if (e.target === modal) {
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        closeDiningModal('base-hotel-picker-modal');
        window.scrollTo(0, 0);
      }
    };
  }

  function closeDiningModal(id) {
    var m = document.getElementById(id);
    if (m) {
      m.classList.remove('open');
      m.classList.remove('taxi-magnify-open');
      m.setAttribute('aria-hidden', 'true');
    }
  }

  // ── 12. HOTEL DETAIL EXTENSIONS (BASE TOGGLE, TAXI CARD & NEARBY DINING) ─
  function renderHotelBaseButton(prop) {
    var wrap = document.getElementById('detail-base-hotel-wrap');
    if (!wrap) return;
    var t = dt();
    var isBase = diningState.baseHotelIds.indexOf(prop.id) !== -1;
    wrap.innerHTML =
      '<button type="button" class="base-hotel-btn' + (isBase ? ' active' : '') + '" id="detail-base-hotel-btn">' +
        '<i class="' + (isBase ? 'fas' : 'far') + ' fa-star"></i> ' +
        escapeHtml(isBase ? t.isBaseHotel : t.setAsBaseHotel) +
      '</button>' +
      '<button type="button" class="hotel-taxi-btn" id="detail-hotel-taxi-btn">' +
        '<i class="fas fa-taxi"></i> ' + escapeHtml(t.taxiCardBtn) +
      '</button>';
    var btn = document.getElementById('detail-base-hotel-btn');
    if (btn) btn.onclick = function() { toggleBaseHotel(prop.id); };
    var taxiBtn = document.getElementById('detail-hotel-taxi-btn');
    if (taxiBtn) taxiBtn.onclick = function() { openHotelTaxiCardModal(prop); };
  }

  function renderHotelNearbyDining(prop) {
    var box = document.getElementById('detail-nearby-dining');
    if (!box) return;
    if (!diningState.loaded || prop.country !== 'Japan') {
      box.style.display = 'none';
      box.innerHTML = '';
      return;
    }

    if (diningState.nearbyPropId !== prop.id) {
      diningState.nearbyPropId = prop.id;
      diningState.nearbyExpanded = false;
      diningState.nearbyDiffFilter = [];
    }

    var allNearby = diningState.hotelToNearbyRestaurants[prop.id] || [];
    var walkable = allNearby.filter(function(x) { return x.distance_km <= 1.2; });
    var taxi = allNearby.filter(function(x) { return x.distance_km > 1.2 && x.distance_km <= 5.0; });

    if (walkable.length === 0 && taxi.length === 0) {
      box.style.display = 'none';
      box.innerHTML = '';
      return;
    }

    if (diningState.hotelNearbyTab === 'walkable' && walkable.length === 0 && taxi.length > 0) {
      diningState.hotelNearbyTab = 'taxi';
    } else if (diningState.hotelNearbyTab === 'taxi' && taxi.length === 0 && walkable.length > 0) {
      diningState.hotelNearbyTab = 'walkable';
    }

    var t = dt();
    var tabPool = diningState.hotelNearbyTab === 'walkable' ? walkable : taxi;

    // Count booking difficulties in active tab pool
    var diffCounts = {};
    tabPool.forEach(function(entry) {
      var r = diningState.restaurantsById[entry.restaurant_id];
      if (!r || !r.booking_difficulty) return;
      diffCounts[r.booking_difficulty] = (diffCounts[r.booking_difficulty] || 0) + 1;
    });

    // Filter active tab pool by selected booking difficulties
    var activeFilter = diningState.nearbyDiffFilter || [];
    var filtered = tabPool.filter(function(entry) {
      var r = diningState.restaurantsById[entry.restaurant_id];
      if (!r) return false;
      if (activeFilter.length === 0) return true;
      return activeFilter.indexOf(r.booking_difficulty) !== -1;
    });

    // Sort according to nearbySort
    var sortMode = diningState.nearbySort || 'distance';
    filtered.sort(function(a, b) {
      var ra = diningState.restaurantsById[a.restaurant_id];
      var rb = diningState.restaurantsById[b.restaurant_id];
      if (!ra || !rb) return a.distance_km - b.distance_km;
      if (sortMode === 'bookingEase') {
        return getBookingEaseRank(ra.booking_difficulty) - getBookingEaseRank(rb.booking_difficulty) ||
          a.distance_km - b.distance_km;
      }
      if (sortMode === 'bookAhead') {
        return getBookAheadRank(ra.booking_difficulty) - getBookAheadRank(rb.booking_difficulty) ||
          (rb.michelin_stars || 0) - (ra.michelin_stars || 0) ||
          (rb.tabelog_score || 0) - (ra.tabelog_score || 0) ||
          a.distance_km - b.distance_km;
      }
      if (sortMode === 'tabelog') {
        return (rb.michelin_stars || 0) - (ra.michelin_stars || 0) ||
          (rb.tabelog_score || 0) - (ra.tabelog_score || 0) ||
          a.distance_km - b.distance_km;
      }
      return a.distance_km - b.distance_km;
    });

    // Build booking-access filter chips (only show difficulties present in this tab)
    var diffChipsHTML =
      '<button type="button" class="booking-filter-chip' + (activeFilter.length === 0 ? ' active-all' : '') + '" data-ndiff="all">' +
        escapeHtml(t.filterAll) + ' <span class="bfc-cnt">' + tabPool.length + '</span>' +
      '</button>' +
      BOOKING_DIFF_CHIPS.map(function(cfg) {
        var cnt = diffCounts[cfg.key] || 0;
        var isActive = activeFilter.indexOf(cfg.key) !== -1;
        if (cnt === 0 && !isActive) return '';
        return '<button type="button" class="booking-filter-chip diff-' + cfg.key + (isActive ? ' active' : '') + '" data-ndiff="' + cfg.key + '">' +
          '<i class="fas ' + cfg.icon + '"></i> ' + escapeHtml(t[cfg.labelKey]) +
          ' <span class="bfc-cnt">' + cnt + '</span>' +
        '</button>';
      }).join('');

    var limit = diningState.nearbyExpanded ? filtered.length : 12;
    var visible = filtered.slice(0, limit);

    var cardsHTML = visible.length === 0
      ? '<div class="nearby-empty-filter">' +
          '<span>' + escapeHtml(activeFilter.length > 0 ? t.noMatchingNearby : t.noNearbyDining) + '</span>' +
          (activeFilter.length > 0 ? '<button type="button" class="nearby-reset-btn" data-ndiff="all">' + escapeHtml(t.resetBookingFilter) + '</button>' : '') +
        '</div>'
      : visible.map(function(entry) {
          var r = diningState.restaurantsById[entry.restaurant_id];
          if (!r) return '';
          var auth = '';
          if (r.michelin_stars > 0) auth += '<span style="color:#991B1B;font-weight:700;">' + '\u2605'.repeat(r.michelin_stars) + '</span> ';
          if (r.tabelog_score) auth += '<span style="font-weight:700;color:#142038;">' + r.tabelog_score.toFixed(2) + '</span>';
          var meta = getDiningStyleMeta(r);
          var flyTitle = getT().showOnMap || 'Show on Map';
          return '<div class="nearby-dining-card" data-open-rest="' + r.id + '">' +
            '<div class="nearby-pin-dot ' + meta.dotClass + '"><i class="fas ' + meta.icon + '"></i></div>' +
            '<div class="nearby-card-main">' +
              '<div class="nearby-card-top">' +
                '<div class="nearby-card-name">' + escapeHtml(getRestName(r)) + '</div>' +
                '<div class="nearby-card-right">' +
                  '<div class="nearby-card-dist">' + escapeHtml(formatHumanDistance(entry.distance_km)) + '</div>' +
                  '<button type="button" class="nearby-fly-btn" onclick="event.stopPropagation(); flyToVenueOnMap(' + r.id + ')" title="' + escapeHtml(flyTitle) + '" aria-label="' + escapeHtml(flyTitle) + '">' + SVG_TARGET_FLY + '</button>' +
                '</div>' +
              '</div>' +
              '<div class="nearby-card-meta">' +
                '<span>' + escapeHtml(getRestCuisine(r)) + ' \u00B7 ' + escapeHtml(r.price_range || '') + '</span>' +
                (auth ? '<span>\u00B7 ' + auth + '</span>' : '') +
                '<span class="diff-pill ' + escapeHtml(r.booking_difficulty) + '" style="padding:1px 6px;font-size:10px;">' + escapeHtml(getDifficultyLabel(r.booking_difficulty)) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>';
        }).join('');

    var expandBtnHTML = '';
    if (filtered.length > 12) {
      expandBtnHTML = '<button type="button" class="nearby-expand-btn" id="nearby-expand-btn">' +
        (diningState.nearbyExpanded
          ? ('<i class="fas fa-chevron-up"></i> ' + escapeHtml(t.showLessNearby))
          : ('<i class="fas fa-chevron-down"></i> ' + escapeHtml(t.showAllNearby) + ' (' + filtered.length + ')')) +
      '</button>';
    }

    box.style.display = 'block';
    box.innerHTML =
      '<div class="nearby-header">' +
        '<div class="nearby-title"><i class="fas fa-utensils"></i> ' + escapeHtml(t.nearbyDiningTitle) + '</div>' +
        '<div class="nearby-tabs">' +
          '<button type="button" class="nearby-tab' + (diningState.hotelNearbyTab === 'walkable' ? ' active' : '') + '" data-ntab="walkable">' + escapeHtml(t.tabWalkable) + ' (' + walkable.length + ')</button>' +
          '<button type="button" class="nearby-tab' + (diningState.hotelNearbyTab === 'taxi' ? ' active' : '') + '" data-ntab="taxi">' + escapeHtml(t.tabShortTaxi) + ' (' + taxi.length + ')</button>' +
        '</div>' +
      '</div>' +
      '<div class="nearby-controls">' +
        '<div class="booking-filter-chips">' + diffChipsHTML + '</div>' +
        '<div class="nearby-sort-row">' +
          '<span class="nearby-match-count">' + filtered.length + ' / ' + tabPool.length + ' ' + escapeHtml(t.tablesWord) + '</span>' +
          '<select class="nearby-sort-select" id="nearby-sort-select" aria-label="Sort nearby restaurants">' +
            '<option value="distance"' + (sortMode === 'distance' ? ' selected' : '') + '>' + escapeHtml(t.nearbySortDistance) + '</option>' +
            '<option value="bookingEase"' + (sortMode === 'bookingEase' ? ' selected' : '') + '>' + escapeHtml(t.nearbySortEasy) + '</option>' +
            '<option value="bookAhead"' + (sortMode === 'bookAhead' ? ' selected' : '') + '>' + escapeHtml(t.nearbySortAdvance) + '</option>' +
            '<option value="tabelog"' + (sortMode === 'tabelog' ? ' selected' : '') + '>' + escapeHtml(t.nearbySortRated) + '</option>' +
          '</select>' +
        '</div>' +
      '</div>' +
      '<div class="nearby-list">' + cardsHTML + '</div>' +
      expandBtnHTML;

    box.querySelectorAll('[data-ntab]').forEach(function(btn) {
      btn.onclick = function() {
        diningState.hotelNearbyTab = btn.dataset.ntab;
        diningState.nearbyExpanded = false;
        renderHotelNearbyDining(prop);
      };
    });
    box.querySelectorAll('[data-ndiff]').forEach(function(btn) {
      btn.onclick = function() {
        diningState.nearbyDiffFilter = toggleDiffSelection(diningState.nearbyDiffFilter || [], btn.dataset.ndiff);
        diningState.nearbyExpanded = false;
        renderHotelNearbyDining(prop);
      };
    });
    var sortEl = document.getElementById('nearby-sort-select');
    if (sortEl) {
      sortEl.onchange = function(e) {
        diningState.nearbySort = e.target.value;
        renderHotelNearbyDining(prop);
      };
    }
    var expBtn = document.getElementById('nearby-expand-btn');
    if (expBtn) {
      expBtn.onclick = function() {
        diningState.nearbyExpanded = !diningState.nearbyExpanded;
        renderHotelNearbyDining(prop);
      };
    }
    box.querySelectorAll('[data-open-rest]').forEach(function(card) {
      card.onclick = function() {
        var rid = parseInt(card.dataset.openRest, 10);
        diningState.breadcrumb = { type: 'hotel', id: prop.id, label: getPropName(prop) };
        openRestaurantDetail(rid, false);
      };
    });
  }

  function renderBreadcrumb() {
    var bc = document.getElementById('detail-breadcrumb');
    if (!bc) return;
    if (!diningState.breadcrumb) {
      bc.style.display = 'none';
      return;
    }
    var b = diningState.breadcrumb;
    bc.innerHTML = '<i class="fas fa-arrow-left"></i> ' + escapeHtml(dt().backTo + ' ' + b.label);
    bc.style.display = 'inline-flex';
    bc.onclick = function() {
      var target = diningState.breadcrumb;
      diningState.breadcrumb = null;
      if (target.type === 'hotel') openDetail(target.id, false);
      else openRestaurantDetail(target.id, false);
    };
  }

  // ── 13. RESTAURANT DETAIL CARD, TAXI CARD & CONCIERGE EMAIL ───
  function detectEtiquetteBadges(r) {
    var t = dt();
    var text = ((r.practical_notes || '') + ' ' + (r.practical_notes_zh || '') + ' ' + (r.booking_strategy || '')).toLowerCase();
    var items = [];

    if (/cash\s*only|\u50c5\u6536\u73fe\u91d1|\u73fe\u91d1\u5c08\u7528/.test(text)) {
      items.push({ icon: 'fa-yen-sign', label: t.etqCashOnly, warn: true });
    }
    if (/perfume|cologne|fragrance|\u9999\u6c34|\u53e4\u9f8d\u6c34/.test(text)) {
      items.push({ icon: 'fa-spray-can-sparkles', label: t.etqNoPerfume, warn: true });
    }
    if (/jacket|formal|\u897f\u88dd|\u5916\u5957|\u6b63\u5f0f/.test(text)) {
      items.push({ icon: 'fa-user-tie', label: t.etqFormal, warn: false });
    }
    if (/no\s*photo|photography\s*prohibited|\u7981\u6b62\u62cd\u7167|\u7981\u6b62\u651d\u5f71/.test(text)) {
      items.push({ icon: 'fa-camera', label: t.etqNoPhotos, warn: true });
    }

    var periods = (r.meal_periods || []).map(function(m) {
      if (m === 'breakfast') return t.mealBreakfast;
      if (m === 'lunch') return t.mealLunch;
      if (m === 'afternoon') return t.mealAfternoon;
      return t.mealDinner;
    });
    if (periods.length) {
      items.push({ icon: 'fa-clock', label: periods.join(' \u00B7 '), warn: false });
    }

    var closed = r.closed_days || [];
    if (closed.length) {
      var isIrreg = closed.some(function(d) { return String(d).toLowerCase() === 'irregular'; });
      items.push({
        icon: 'fa-calendar-xmark',
        label: isIrreg ? t.irregularClosed : (t.closedPrefix + ' ' + closed.join(', ')),
        warn: isIrreg
      });
    }
    return items;
  }

  function renderBookingStatusBox(restId) {
    var box = document.getElementById('detail-booking-status');
    if (!box) return;
    var isRest = restId >= 10001;
    var isSaved = state.shortlist.indexOf(restId) !== -1;
    if (!isRest || !isSaved) {
      box.style.display = 'none';
      box.innerHTML = '';
      return;
    }
    var t = dt();
    var current = getBookingStatus(restId);
    var meta = getBookingMeta(restId);
    var showMetaRow = current === 'requested' || current === 'booked';
    box.style.display = 'block';
    box.innerHTML = '<div class="dbs-label">' + escapeHtml(t.bookingStatusLabel) + '</div>' +
      '<div class="dbs-row">' +
        '<button type="button" class="dbs-btn' + (current === 'saved' ? ' active' : '') + '" data-status="saved">' + escapeHtml(t.statusSaved) + '</button>' +
        '<button type="button" class="dbs-btn' + (current === 'requested' ? ' active' : '') + '" data-status="requested">' + escapeHtml(t.statusRequested) + '</button>' +
        '<button type="button" class="dbs-btn' + (current === 'booked' ? ' active' : '') + '" data-status="booked">' + escapeHtml(t.statusBooked) + '</button>' +
      '</div>' +
      (showMetaRow
        ? '<div class="dbs-meta-row">' +
            '<label class="dbs-meta-field">' +
              '<span>' + escapeHtml(t.bookingDateLabel) + '</span>' +
              '<input type="date" class="dbs-meta-input" id="dbs-date-input" value="' + escapeHtml(meta.bookingDate) + '" />' +
            '</label>' +
            '<label class="dbs-meta-field">' +
              '<span>' + escapeHtml(t.bookingMealLabel) + '</span>' +
              '<select class="dbs-meta-select" id="dbs-meal-select">' +
                '<option value=""' + (!meta.mealPeriod ? ' selected' : '') + '>' + escapeHtml(t.bookingMealAny) + '</option>' +
                '<option value="breakfast"' + (meta.mealPeriod === 'breakfast' ? ' selected' : '') + '>' + escapeHtml(t.bookingMealBreakfast) + '</option>' +
                '<option value="lunch"' + (meta.mealPeriod === 'lunch' ? ' selected' : '') + '>' + escapeHtml(t.bookingMealLunch) + '</option>' +
                '<option value="afternoon"' + (meta.mealPeriod === 'afternoon' ? ' selected' : '') + '>' + escapeHtml(t.bookingMealAfternoon) + '</option>' +
                '<option value="dinner"' + (meta.mealPeriod === 'dinner' ? ' selected' : '') + '>' + escapeHtml(t.bookingMealDinner) + '</option>' +
              '</select>' +
            '</label>' +
          '</div>'
        : '');
    box.querySelectorAll('[data-status]').forEach(function(btn) {
      btn.onclick = function() { setBookingStatus(restId, btn.dataset.status); };
    });
    var dateInput = document.getElementById('dbs-date-input');
    if (dateInput) {
      dateInput.onchange = function() { setBookingMeta(restId, { bookingDate: dateInput.value }); };
    }
    var mealSelect = document.getElementById('dbs-meal-select');
    if (mealSelect) {
      mealSelect.onchange = function() { setBookingMeta(restId, { mealPeriod: mealSelect.value }); };
    }
  }

  function openRestaurantDetail(id, skipFly) {
    var r = diningState.restaurantsById[id];
    if (!r) return;
    state.currentProperty = null;
    state.currentRestaurant = r;
    map.closePopup();

    var t = dt();
    var hotelContent = document.getElementById('detail-hotel-content');
    var restContent = document.getElementById('detail-restaurant-content');
    if (hotelContent) hotelContent.style.display = 'none';
    if (restContent) restContent.style.display = 'block';

    var meta = getDiningStyleMeta(r);
    var heroEl = document.querySelector('.detail-hero');
    heroEl.className = 'detail-hero ' + meta.heroClass;

    renderBreadcrumb();

    var typeBadge = document.getElementById('detail-type');
    typeBadge.textContent = meta.kind === 'dessert' ? t.legendDessert : (meta.kind === 'bakery' ? t.legendBakery : (meta.kind === 'tea' ? t.legendTea : (meta.kind === 'coffee' ? t.legendCoffee : getPillarLabel(r.pillar))));
    typeBadge.className = 'type-badge';

    document.getElementById('detail-name').textContent = getRestName(r);
    var jpSub = document.getElementById('detail-jp-subtitle');
    if (jpSub) {
      var subParts = [];
      if (r.japanese_name && getRestName(r).indexOf(r.japanese_name) === -1) subParts.push(r.japanese_name);
      if (LANG === 'zh-TW' && r.name && getRestName(r).indexOf(r.name) === -1) subParts.push(r.name);
      var approxHTML = r.address_exact === false
        ? '<div><span class="detail-approx-badge"><i class="fas fa-circle-info"></i> ' + escapeHtml(t.approxAreaBadge) + '</span></div>'
        : '';
      if (subParts.length || approxHTML) {
        jpSub.innerHTML = (subParts.length ? escapeHtml(subParts.join(' \u00B7 ')) : '') + approxHTML;
        jpSub.style.display = 'block';
      } else {
        jpSub.style.display = 'none';
      }
    }

    document.getElementById('detail-location').querySelector('span').textContent = getRestLocation(r);

    // Authority Badges
    var authBadges = [];
    if (r.michelin_stars > 0) {
      authBadges.push('<span class="rd-badge michelin-star">' + '\u2605'.repeat(r.michelin_stars) + ' MICHELIN</span>');
    } else if (r.michelin_award === 'bib-gourmand') {
      authBadges.push('<span class="rd-badge michelin-bib"><i class="fas fa-award"></i> ' + escapeHtml(t.bibGourmand) + '</span>');
    } else if (r.michelin_award === 'selected') {
      authBadges.push('<span class="rd-badge michelin-sel">' + escapeHtml(t.michelinSelected) + '</span>');
    }
    if (r.michelin_green_star) {
      authBadges.push('<span class="rd-badge michelin-green"><i class="fas fa-leaf"></i> ' + escapeHtml(t.greenStar) + '</span>');
    }
    if (r.tabelog_score) {
      authBadges.push('<span class="rd-badge tabelog-score">\u98df\u3079\u30ed\u30b0 ' + r.tabelog_score.toFixed(2) + '</span>');
    }
    if (r.tabelog_award && r.tabelog_award !== 'none') {
      var awMap = {
        gold: { cls: 'tabelog-gold', txt: t.tabelogGold },
        silver: { cls: 'tabelog-silver', txt: t.tabelogSilver },
        bronze: { cls: 'tabelog-bronze', txt: t.tabelogBronze },
        hyakumeiten: { cls: 'tabelog-hyaku', txt: t.tabelogHyaku }
      };
      var aw = awMap[r.tabelog_award];
      if (aw) authBadges.push('<span class="rd-badge ' + aw.cls + '">' + escapeHtml(aw.txt) + '</span>');
    }
    if (r.tabelog_chefs_gold) {
      authBadges.push('<span class="rd-badge tabelog-gold"><i class="fas fa-crown"></i> ' + escapeHtml(t.chefsGold) + '</span>');
    }
    var dietBadge = buildDietaryBadgeHTML(r);
    if (dietBadge) authBadges.push(dietBadge);

    // Direct Reserve / Platform Tags
    var primaryReserveUrl = r.reservation_url
      || (r.platform_urls && (r.platform_urls.omakase || r.platform_urls.tableall || r.platform_urls.tablecheck))
      || '';
    var reserveHTML = primaryReserveUrl
      ? '<a class="rd-tool-btn primary-reserve" href="' + escapeHtml(primaryReserveUrl) + '" target="_blank" rel="noopener"><i class="fas fa-calendar-check"></i> ' + escapeHtml(t.reserveNow) + '</a>'
      : '';

    var platformsHTML = '';
    if (r.tabelog_url) {
      platformsHTML += '<a class="rd-platform-tag" href="' + escapeHtml(r.tabelog_url) + '" target="_blank" rel="noopener"><i class="fas fa-utensils" style="color:#D95D39"></i> ' + escapeHtml(t.tabelogBtn) + '</a>';
    }
    (r.booking_platforms || []).forEach(function(p) {
      var info = PLATFORM_URLS[p];
      if (info) {
        var resolved = getPlatformUrl(r, p);
        var href = resolved ? resolved.url : info.url;
        platformsHTML += '<a class="rd-platform-tag" href="' + escapeHtml(href) + '" target="_blank" rel="noopener"><i class="fas fa-arrow-up-right-from-square" style="font-size:10px;opacity:.65"></i> ' + escapeHtml(info.label) + '</a>';
      }
    });

    // Etiquette & Logistics Strip
    var etqItems = detectEtiquetteBadges(r);
    var etqHTML = etqItems.length
      ? '<div class="rd-etiquette-strip">' + etqItems.map(function(e) {
          return '<span class="etq-item' + (e.warn ? ' warn' : '') + '"><i class="fas ' + e.icon + '"></i> ' + escapeHtml(e.label) + '</span>';
        }).join('') + '</div>'
      : '';

    // Editorial Description, Signature Dishes, Strategy, Family & Practical Notes
    var descText = LANG === 'zh-TW' ? (r.description_zh || r.description) : (r.description || r.description_zh);
    var dishes = LANG === 'zh-TW' ? (r.signature_dishes_zh || r.signature_dishes || []) : (r.signature_dishes || []);
    var strategyText = LANG === 'zh-TW' ? (r.booking_strategy_zh || r.booking_strategy) : (r.booking_strategy || r.booking_strategy_zh);
    var dietaryNoteText = LANG === 'zh-TW' ? (r.dietary_note_zh || r.dietary_note) : (r.dietary_note || r.dietary_note_zh);
    var familyText = LANG === 'zh-TW' ? (r.family_and_children_policy_zh || r.family_and_children_policy) : (r.family_and_children_policy || r.family_and_children_policy_zh);
    var practicalText = LANG === 'zh-TW' ? (r.practical_notes_zh || r.practical_notes) : (r.practical_notes || r.practical_notes_zh);

    // Nearest Luxury Stays (use precomputed nearby_hotels when hydrated, else compute live from index coords)
    var nearbyHotelList = Array.isArray(r.nearby_hotels) && r.nearby_hotels.length
      ? r.nearby_hotels
      : asiaLuxuryProperties
          .filter(function(h) { return h.country === 'Japan'; })
          .map(function(h) {
            return { hotel_id: h.id, distance_km: Math.round(haversineKm(r.lat, r.lng, h.lat, h.lng) * 100) / 100 };
          })
          .sort(function(a, b) { return a.distance_km - b.distance_km; })
          .slice(0, 8);

    var nearestStays = nearbyHotelList.slice(0, 8).map(function(nh) {
      var h = diningState.hotelsById[nh.hotel_id];
      if (!h) return '';
      var isBase = diningState.baseHotelIds.indexOf(h.id) !== -1;
      var flyStayTitle = getT().showOnMap || 'Show on Map';
      return '<div class="rd-stay-chip' + (isBase ? ' is-base' : '') + '" data-open-hotel="' + h.id + '">' +
        '<div class="rd-stay-name">' + (isBase ? '<i class="fas fa-crown" style="color:#B69140;margin-right:4px;font-size:10px;"></i>' : '') + escapeHtml(getPropName(h)) + '</div>' +
        '<div class="rd-stay-foot">' +
          '<div class="rd-stay-dist">' + escapeHtml(formatHumanDistance(nh.distance_km)) + '</div>' +
          '<button type="button" class="rd-stay-fly-btn" onclick="event.stopPropagation(); flyToVenueOnMap(' + h.id + ')" title="' + escapeHtml(flyStayTitle) + '" aria-label="' + escapeHtml(flyStayTitle) + '">' + SVG_TARGET_FLY + '</button>' +
        '</div>' +
      '</div>';
    }).filter(Boolean).join('');

    // CRITICAL: Rescue #detail-actions back out of #detail-restaurant-content BEFORE overwriting innerHTML,
    // otherwise replacing restContent.innerHTML destroys #detail-actions/#detail-website/#detail-gmaps!
    var bookingBoxEl = document.getElementById('detail-booking-status');
    var detailActionsEl = document.getElementById('detail-actions');
    if (detailActionsEl && bookingBoxEl && bookingBoxEl.parentNode && detailActionsEl.parentNode !== bookingBoxEl.parentNode) {
      bookingBoxEl.parentNode.insertBefore(detailActionsEl, bookingBoxEl);
    }

    var isHydratingDetails = !r._detailsLoaded;
    var hydratingSkeletonHTML = isHydratingDetails
      ? '<div class="rd-detail-skeleton" aria-busy="true"><div class="rd-skel-line w-92"></div><div class="rd-skel-line w-78"></div><div class="rd-skel-line w-60"></div></div>'
      : '';

    restContent.innerHTML =
      '<div class="rd-authority-row">' + authBadges.join('') + '</div>' +
      '<div class="rd-meta-line">' +
        '<span>' + escapeHtml(getRestCuisine(r)) + '</span>' +
        (r.price_range ? '<span>\u00B7 ' + escapeHtml(r.price_range) + '</span>' : '') +
        (r.estimated_budget_jpy ? '<span style="font-variant-numeric:tabular-nums;">\u00B7 ' + escapeHtml(r.estimated_budget_jpy) + '</span>' : '') +
        '<span class="diff-pill ' + escapeHtml(r.booking_difficulty) + '">' + escapeHtml(getDifficultyLabel(r.booking_difficulty)) + '</span>' +
      '</div>' +
      '<div class="rd-quick-tools">' +
        reserveHTML +
        '<button type="button" class="rd-tool-btn" id="rd-taxi-btn"><i class="fas fa-taxi" style="color:#B8292F"></i> ' + escapeHtml(t.taxiCardBtn) + '</button>' +
        '<button type="button" class="rd-tool-btn" id="rd-concierge-btn"><i class="fas fa-bell-concierge" style="color:#B69140"></i> ' + escapeHtml(t.conciergeBtn) + '</button>' +
      '</div>' +
      (platformsHTML ? '<div class="rd-platforms-row">' + platformsHTML + '</div>' : '') +
      '<div id="rd-actions-slot" class="rd-actions-slot"></div>' +
      etqHTML +
      hydratingSkeletonHTML +
      (descText ? '<div class="detail-highlight" style="margin-bottom:12px;">' + escapeHtml(descText) + '</div>' : '') +
      (dietaryNoteText ? '<div class="rd-dietary-box"><div class="rd-section-title" style="margin-bottom:4px;color:#065F46;"><i class="fas fa-seedling"></i> ' + escapeHtml(t.dietaryPolicyTitle) + '</div>' + escapeHtml(dietaryNoteText) + '</div>' : '') +
      (dishes.length ? '<div class="rd-section-card"><div class="rd-section-title"><i class="fas fa-fire-burner"></i> ' + escapeHtml(t.signatureDishesTitle) + '</div><div class="rd-dishes-list">' + dishes.map(function(d) { return '<span class="rd-dish-tag">' + escapeHtml(d) + '</span>'; }).join('') + '</div></div>' : '') +
      (strategyText ? '<div class="rd-strategy-box"><div class="rd-section-title" style="margin-bottom:4px;"><i class="fas fa-key"></i> ' + escapeHtml(t.bookingStrategyTitle) + '</div>' + escapeHtml(strategyText) + '</div>' : '') +
      ((familyText || practicalText) ? '<div class="rd-section-card">' +
        (familyText ? '<div class="rd-info-line"><strong>' + escapeHtml(t.familyPolicyTitle) + ':</strong> ' + escapeHtml(familyText) + '</div>' : '') +
        (practicalText ? '<div class="rd-info-line"><strong>' + escapeHtml(t.practicalNotesTitle) + ':</strong> ' + escapeHtml(practicalText) + '</div>' : '') +
      '</div>' : '') +
      (nearestStays ? '<div class="rd-section-card"><div class="rd-section-title"><i class="fas fa-hotel"></i> ' + escapeHtml(t.nearestStaysTitle) + '</div><div class="rd-stays-scroll">' + nearestStays + '</div></div>' : '');

    if (isHydratingDetails) {
      ensureRestaurantDetails(r).then(function(hydrated) {
        if (hydrated && hydrated._detailsLoaded && state.currentRestaurant && state.currentRestaurant.id === r.id) {
          var panelEl = document.getElementById('detail-panel');
          if (panelEl && panelEl.classList.contains('open')) {
            openRestaurantDetail(r.id, true);
          }
        }
      });
    }

    // Relocate Save to Trip, Website & Google Maps directly below the reservation block
    var actionsSlot = document.getElementById('rd-actions-slot');
    if (actionsSlot && detailActionsEl) {
      actionsSlot.appendChild(detailActionsEl);
    }

    // Bind interactive actions inside Restaurant Detail
    var taxiBtn = document.getElementById('rd-taxi-btn');
    if (taxiBtn) taxiBtn.onclick = function() { openTaxiCardModal(r); };
    var concBtn = document.getElementById('rd-concierge-btn');
    if (concBtn) concBtn.onclick = function() { openConciergeModal(r); };
    restContent.querySelectorAll('[data-open-hotel]').forEach(function(chip) {
      chip.onclick = function() {
        var hid = parseInt(chip.dataset.openHotel, 10);
        diningState.breadcrumb = { type: 'restaurant', id: r.id, label: getRestName(r) };
        openDetail(hid, false);
      };
    });

    // Website & Google Maps buttons (store place link instead of raw coordinates)
    var websiteBtn = document.getElementById('detail-website');
    if (websiteBtn) {
      if (r.website) {
        websiteBtn.href = r.website;
        websiteBtn.style.display = 'inline-flex';
      } else {
        websiteBtn.style.display = 'none';
      }
    }
    var gmapsBtn = document.getElementById('detail-gmaps');
    if (gmapsBtn) {
      gmapsBtn.href = getRestaurantMapsUrl(r);
    }

    updateSaveButton(r.id);
    updateStaySection(r.id);
    // Adjust Been There button wording for Dining
    var beenBtn = document.getElementById('detail-been-there');
    if (beenBtn) {
      var isDined = !!state.stays[r.id];
      beenBtn.innerHTML = isDined
        ? ('<i class="fas ' + (state.pinStyle === 'pushpin' ? 'fa-thumbtack' : 'fa-check-circle') + '"></i> ' + t.dinedDoneBtn)
        : ('<i class="fas ' + meta.icon + '"></i> ' + t.dinedBtn);
    }

    closeMapQuickMenu();
    if (isMobile()) closeSidebar();
    document.getElementById('detail-overlay').classList.add('open');
    document.getElementById('detail-panel').classList.add('open');

    // Update URL deep link (?restaurant=<id>)
    try {
      var params = new URLSearchParams(window.location.search);
      params.delete('hotel');
      params.set('restaurant', String(r.id));
      window.history.replaceState(null, '', window.location.pathname + '?' + params.toString());
    } catch (e) {}

    applySpotlightHalo({ type: 'restaurant', id: r.id, lat: r.lat, lng: r.lng });
    if (!skipFly) map.flyTo([r.lat, r.lng], Math.max(14, map.getZoom()), { duration: 0.7 });
  }

  function openTaxiCardModal(r) {
    var modal = document.getElementById('taxi-card-modal');
    if (!modal) return;
    var t = dt();
    var jpName = r.japanese_name || r.name;
    var jpAddr = r.address_ja || '';
    var enAddr = r.address || getRestLocation(r);

    modal.innerHTML = '<div class="taxi-magnify-stage" id="taxi-magnify-stage">' +
      '<div class="taxi-magnify-sheet">' +
        '<button type="button" class="taxi-mag-exit" id="taxi-mag-exit"><i class="fas fa-times"></i> ' + escapeHtml(t.taxiExitMagnify) + '</button>' +
        '<div class="taxi-mag-prompt">' + escapeHtml(t.taxiDriverPrompt) + '</div>' +
        '<div class="taxi-mag-jp-name">' + escapeHtml(jpName) + '</div>' +
        '<div class="taxi-mag-ja-addr">' + escapeHtml(jpAddr || enAddr) + '</div>' +
        '<div class="taxi-mag-en-sub">' + escapeHtml(r.name) + (jpAddr && enAddr ? ' \u00B7 ' + escapeHtml(enAddr) : '') + '</div>' +
      '</div>' +
    '</div>';

    modal.classList.add('open');
    modal.classList.add('taxi-magnify-open');
    modal.setAttribute('aria-hidden', 'false');
    try {
      if (screen.orientation && typeof screen.orientation.lock === 'function') {
        screen.orientation.lock('landscape').catch(function() {});
      }
    } catch (e) {}

    function closeTaxiLandscape() {
      modal.classList.remove('taxi-magnify-open');
      try {
        if (screen.orientation && typeof screen.orientation.unlock === 'function') {
          screen.orientation.unlock();
        }
      } catch (e) {}
      closeDiningModal('taxi-card-modal');
    }

    var magExit = document.getElementById('taxi-mag-exit');
    if (magExit) magExit.onclick = function(e) { e.stopPropagation(); closeTaxiLandscape(); };
    modal.onclick = function(e) {
      if (e.target === modal) closeTaxiLandscape();
    };
  }

  function openHotelTaxiCardModal(prop, onExitCallback) {
    var modal = document.getElementById('taxi-card-modal');
    if (!modal || !prop) return;
    var t = dt();
    var promptText = getHotelTaxiPrompt(prop);
    var headline = getHotelLocalHeadline(prop);
    var localAddr = prop.address_local || prop.address_ja || '';
    var enLocation = prop.address || (prop.city + ', ' + prop.country);
    var primaryDest = localAddr || (prop.name + ' (' + prop.city + ', ' + prop.country + ')');
    var magSubParts = [];
    if (prop.name && prop.name !== headline) magSubParts.push(prop.name);
    if (enLocation && enLocation !== localAddr) magSubParts.push(enLocation);
    var magSubLine = magSubParts.join(' \u00B7 ') || enLocation;

    modal.innerHTML = '<div class="taxi-magnify-stage" id="taxi-magnify-stage">' +
      '<div class="taxi-magnify-sheet">' +
        '<button type="button" class="taxi-mag-exit" id="taxi-mag-exit"><i class="fas fa-times"></i> ' + escapeHtml(t.taxiExitMagnify) + '</button>' +
        '<div class="taxi-mag-prompt">' + escapeHtml(promptText) + '</div>' +
        '<div class="taxi-mag-jp-name">' + escapeHtml(headline) + '</div>' +
        '<div class="taxi-mag-ja-addr">' + escapeHtml(primaryDest) + '</div>' +
        '<div class="taxi-mag-en-sub">' + escapeHtml(magSubLine) + '</div>' +
      '</div>' +
    '</div>';

    modal.classList.add('open');
    modal.classList.add('taxi-magnify-open');
    modal.setAttribute('aria-hidden', 'false');
    try {
      if (screen.orientation && typeof screen.orientation.lock === 'function') {
        screen.orientation.lock('landscape').catch(function() {});
      }
    } catch (e) {}

    function closeTaxiLandscape() {
      modal.classList.remove('taxi-magnify-open');
      try {
        if (screen.orientation && typeof screen.orientation.unlock === 'function') {
          screen.orientation.unlock();
        }
      } catch (e) {}
      if (typeof onExitCallback === 'function') {
        onExitCallback();
      } else {
        closeDiningModal('taxi-card-modal');
      }
    }

    var magExit = document.getElementById('taxi-mag-exit');
    if (magExit) magExit.onclick = function(e) { e.stopPropagation(); closeTaxiLandscape(); };
    modal.onclick = function(e) {
      if (e.target === modal) closeTaxiLandscape();
    };
  }

  function openBackToHotelModal() {
    var baseHotels = diningState.baseHotelIds.map(function(id) { return diningState.hotelsById[id]; }).filter(Boolean);
    var t = dt();
    if (baseHotels.length === 0) {
      showToast(t.backToHotelPickHint);
      openBaseHotelPicker(function() {
        openBackToHotelModal();
      });
      return;
    }

    var activeId = diningState.activeBaseHotelId || baseHotels[0].id;
    var activeHotel = diningState.hotelsById[activeId] || baseHotels[0];
    var modal = document.getElementById('taxi-card-modal');
    if (!modal || !activeHotel) return;

    function renderBackModal(hotel) {
      var gmapsUrl = resolveHotelMapsUrl(hotel);
      var distPart = '';
      if (diningState.userGps) {
        var km = haversineKm(diningState.userGps.lat, diningState.userGps.lng, hotel.lat, hotel.lng);
        distPart = ' \u00B7 ' + formatHumanDistance(km);
      }

      var switcherHTML = '<div class="bth-switcher-row">' +
        (baseHotels.length > 1
          ? '<select class="bth-select" id="bth-hotel-select">' +
              baseHotels.map(function(h) {
                return '<option value="' + h.id + '"' + (h.id === hotel.id ? ' selected' : '') + '>' + escapeHtml(getPropName(h)) + '</option>';
              }).join('') +
            '</select>'
          : '<span style="font-size:11.5px;font-weight:700;color:#7C5C14;"><i class="fas fa-crown" style="color:#B69140;margin-right:4px;"></i>' + escapeHtml(t.isBaseHotel) + '</span>') +
        '<button type="button" class="bth-change-btn" id="bth-change-btn"><i class="fas fa-exchange-alt"></i> ' + escapeHtml(t.backToHotelChange) + '</button>' +
      '</div>';

      var bthFlyTitle = getT().showOnMap || 'Show on Map';
      modal.classList.remove('taxi-magnify-open');
      modal.innerHTML = '<div class="dining-modal-card">' +
        '<div class="dm-head"><h3><i class="fas fa-taxi"></i> ' + escapeHtml(t.backToHotelTitle) + '</h3>' +
        '<div class="dm-head-actions">' +
          '<button type="button" class="dm-fly-btn" id="bth-fly-map" title="' + escapeHtml(bthFlyTitle) + '" aria-label="' + escapeHtml(bthFlyTitle) + '">' + SVG_TARGET_FLY + '</button>' +
          '<button type="button" class="dm-close" id="bth-close"><i class="fas fa-times"></i></button>' +
        '</div></div>' +
        '<div class="dm-body">' +
          switcherHTML +
          '<div class="bth-hotel-banner bth-tap-magnify" id="bth-tap-magnify">' +
            '<div class="bth-hotel-name">' + escapeHtml(getPropName(hotel)) + '</div>' +
            '<div class="bth-hotel-sub">' + escapeHtml(getPropCity(hotel) + ', ' + getPropCountry(hotel) + distPart) + '</div>' +
            (hotel.address_local ? '<div class="bth-hotel-local-addr">' + escapeHtml(hotel.address_local) + '</div>' : '') +
          '</div>' +
          '<div class="bth-actions-grid">' +
            '<button type="button" class="bth-action-card primary" id="bth-open-taxi">' +
              '<div class="bth-action-icon"><i class="fas fa-taxi"></i></div>' +
              '<div><div class="bth-action-title">' + escapeHtml(t.backToHotelTaxiAction) + '</div>' +
              '<div class="bth-action-sub">' + escapeHtml(t.backToHotelTaxiSub) + '</div></div>' +
            '</button>' +
            '<a class="bth-action-card" href="' + escapeHtml(gmapsUrl) + '" target="_blank" rel="noopener">' +
              '<div class="bth-action-icon"><i class="fas fa-map-marked-alt"></i></div>' +
              '<div><div class="bth-action-title">' + escapeHtml(t.backToHotelMapsAction) + '</div>' +
              '<div class="bth-action-sub">' + escapeHtml(t.backToHotelMapsSub) + '</div></div>' +
            '</a>' +
          '</div>' +
        '</div></div>';

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');

      var bthFly = document.getElementById('bth-fly-map');
      if (bthFly) bthFly.onclick = function() { flyToVenueOnMap(hotel.id); };
      var cl = document.getElementById('bth-close');
      if (cl) cl.onclick = function() { closeDiningModal('taxi-card-modal'); };
      var sel = document.getElementById('bth-hotel-select');
      if (sel) {
        sel.onchange = function(e) {
          var hid = parseInt(e.target.value, 10);
          var nextH = diningState.hotelsById[hid];
          if (nextH) {
            diningState.activeBaseHotelId = hid;
            renderBackModal(nextH);
          }
        };
      }
      var chg = document.getElementById('bth-change-btn');
      if (chg) {
        chg.onclick = function() {
          closeDiningModal('taxi-card-modal');
          openBaseHotelPicker(function() { openBackToHotelModal(); });
        };
      }
      function openHotelLandscape() {
        openHotelTaxiCardModal(hotel, function() { renderBackModal(hotel); });
      }
      var txBtn = document.getElementById('bth-open-taxi');
      if (txBtn) txBtn.onclick = openHotelLandscape;
      var magBanner = document.getElementById('bth-tap-magnify');
      if (magBanner) magBanner.onclick = openHotelLandscape;
      modal.onclick = function(e) { if (e.target === modal) closeDiningModal('taxi-card-modal'); };
    }

    renderBackModal(activeHotel);
  }

  function buildConciergeTemplate(r) {
    // Pick nearest base hotel if set, else nearest curated hotel
    var baseHotel = null;
    if (diningState.baseHotelIds.length > 0) {
      var bestDist = Infinity;
      diningState.baseHotelIds.forEach(function(hid) {
        var h = diningState.hotelsById[hid];
        if (h) {
          var d = haversineKm(h.lat, h.lng, r.lat, r.lng);
          if (d < bestDist) { bestDist = d; baseHotel = h; }
        }
      });
    }
    var hotelLine = baseHotel ? baseHotel.name : '[Your Luxury Hotel Name]';
    var mealStr = (r.meal_periods || ['dinner']).join(' / ');
    var dietEn = r.dietary_tier
      ? '[None / Vegetarian / Vegan — please confirm kombu/vegetable dashi without bonito if required]'
      : '[None / Please specify]';
    var dietJa = r.dietary_tier
      ? '[なし / ベジタリアン・ヴィーガン希望（鰹節など魚介出汁不使用・昆布出汁対応可否の確認希望）]'
      : '[なし]';
    return 'Subject: Dining Reservation Request — ' + r.name + ' (' + (r.japanese_name || r.name) + ')\n\n' +
      'Dear Concierge Team at ' + hotelLine + ',\n\n' +
      'I have an upcoming stay at your property and would be grateful for your assistance arranging a reservation at:\n\n' +
      '• Restaurant: ' + r.name + ' (' + (r.japanese_name || r.name) + ')\n' +
      '• Area / Address: ' + (r.address || (r.neighborhood + ', ' + r.city)) + '\n' +
      '• Preferred Date(s): [YYYY-MM-DD / Flexible dates]\n' +
      '• Meal & Time: [Lunch / Dinner — ' + mealStr + ']\n' +
      '• Party Size: [2 guests]\n' +
      '• Dietary Notes / Allergies: ' + dietEn + '\n' +
      '• Guest Name & Confirmation #: [Your Name / Reservation #]\n\n' +
      'Thank you very much for your kind assistance.\n\n' +
      '────────────────────────\n' +
      'コンシェルジュ様\n\n' +
      '滞在中に下記レストランの予約手配をお願いできますでしょうか。\n' +
      '・店名：' + (r.japanese_name || r.name) + '（' + r.name + '）\n' +
      '・エリア：' + (r.neighborhood || '') + ' / ' + (r.prefecture || '') + '\n' +
      '・希望日時：[第1希望 / 第2希望]\n' +
      '・人数：[2名]\n' +
      '・アレルギー・食事制限：' + dietJa + '\n\n' +
      'お手数をおかけいたしますが、何卒よろしくお願いいたします。';
  }

  function openConciergeModal(r) {
    var modal = document.getElementById('concierge-modal');
    if (!modal) return;
    var t = dt();
    var text = buildConciergeTemplate(r);

    modal.innerHTML = '<div class="dining-modal-card">' +
      '<div class="dm-head"><h3><i class="fas fa-bell-concierge"></i> ' + escapeHtml(t.conciergeModalTitle) + '</h3>' +
      '<button type="button" class="dm-close" id="concierge-close"><i class="fas fa-times"></i></button></div>' +
      '<div class="dm-body">' +
        '<textarea class="concierge-textarea" id="concierge-template-box">' + escapeHtml(text) + '</textarea>' +
        '<button type="button" class="dm-primary-btn" id="concierge-copy-now"><i class="fas fa-copy"></i> ' + escapeHtml(t.conciergeCopyBtn) + '</button>' +
      '</div></div>';

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    var cl = document.getElementById('concierge-close');
    if (cl) cl.onclick = function() { closeDiningModal('concierge-modal'); };
    modal.onclick = function(e) { if (e.target === modal) closeDiningModal('concierge-modal'); };
    var cp = document.getElementById('concierge-copy-now');
    if (cp) {
      cp.onclick = function() {
        var ta = document.getElementById('concierge-template-box');
        var val = ta ? ta.value : text;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).then(function() { showToast(t.conciergeCopied); }).catch(function() {
            if (ta) { ta.select(); document.execCommand('copy'); }
            showToast(t.conciergeCopied);
          });
        } else {
          if (ta) { ta.select(); document.execCommand('copy'); }
          showToast(t.conciergeCopied);
        }
      };
    }
  }

  // ── 14. DINED PASSPORT TOGGLE & PASSPORT SECTION ──────────────
  function performToggleDined(id, triggerEl) {
    var r = diningState.restaurantsById[id];
    if (!r) return;
    var t = dt();
    var wasDined = !!state.stays[id];
    var stayDateStr = new Date().toISOString().slice(0, 7);

    if (wasDined) {
      delete state.stays[id];
      showToast(t.removedDined);
    } else {
      state.stays[id] = { rating: 0, date: stayDateStr };
      showToast(t.markedDined);
    }

    localStorage.setItem('asia-luxury-stays', JSON.stringify(state.stays));
    if (state.currentRestaurant && state.currentRestaurant.id === id) {
      updateStaySection(id);
      var beenBtn = document.getElementById('detail-been-there');
      if (beenBtn) {
        var rMeta = getDiningStyleMeta(r);
        beenBtn.innerHTML = !wasDined
          ? ('<i class="fas ' + (state.pinStyle === 'pushpin' ? 'fa-thumbtack' : 'fa-check-circle') + '"></i> ' + t.dinedDoneBtn)
          : ('<i class="fas ' + rMeta.icon + '"></i> ' + t.dinedBtn);
        if (!wasDined) triggerBeenButtonSheen(beenBtn);
      }
    }
    updateStaysCount();
    renderStays();
    renderDiningMarkers();
    if (document.getElementById('list-overlay').classList.contains('open')) renderListOverlay();

    var m = diningState.markers[id];
    if (m && m.isPopupOpen && m.isPopupOpen()) {
      m.setPopupContent(buildRestaurantPopupHTML(r));
    }

    if (state.user && window.AsiaLuxuryCloud) {
      var op = wasDined
        ? window.AsiaLuxuryCloud.deleteStay(id)
        : window.AsiaLuxuryCloud.createStay(id, 0, stayDateStr);
      op.catch(handleCloudWriteError);
    }
  }

  function buildDiningPassportHTML() {
    if (!diningState.loaded) return '';
    var dinedIds = Object.keys(state.stays).map(Number).filter(function(id) { return id >= 10001 && diningState.restaurantsById[id]; });
    if (dinedIds.length === 0) return '';

    var t = dt();
    var entries = dinedIds.map(function(id) {
      return { r: diningState.restaurantsById[id], stay: state.stays[id] };
    }).sort(function(a, b) {
      return (b.stay.rating || 0) - (a.stay.rating || 0) || (b.r.tabelog_score || 0) - (a.r.tabelog_score || 0);
    });

    var totalStars = entries.reduce(function(sum, e) { return sum + (e.r.michelin_stars || 0); }, 0);
    var totalAwards = entries.filter(function(e) { return e.r.tabelog_award && e.r.tabelog_award !== 'none'; }).length;

    var cardsHTML = entries.map(function(e) {
      var r = e.r, stay = e.stay, rating = stay.rating || 0;
      var ratingHTML = rating > 0
        ? ('<div style="margin-top:4px;font-size:11px;color:#E59D1C;">' + '\u2605'.repeat(rating) + '<span style="color:#888E99;margin-left:5px;">' + rating + '/5' + (stay.date ? ' \u00B7 ' + stay.date : '') + '</span></div>')
        : ('<div style="margin-top:4px;font-size:10.5px;color:#888E99;">' + getT().unratedLabel + (stay.date ? ' \u00B7 ' + stay.date : '') + '</div>');

      var passFlyTitle = getT().showOnMap || 'Show on Map';
      return '<div class="shortlist-item" onclick="openDetail(' + r.id + ')">' +
        '<div class="sl-pin" style="background:' + getDiningStyleMeta(r).color + '"></div>' +
        '<div class="sl-info"><div class="sl-name">' + escapeHtml(getRestName(r)) + '</div>' +
        '<div class="sl-city">' + escapeHtml(getRestCuisine(r)) + ' \u00B7 ' + escapeHtml(getRestLocation(r)) + '</div>' + ratingHTML + '</div>' +
        '<div class="sl-item-actions">' +
          '<button type="button" class="sl-fly" onclick="event.stopPropagation(); flyToVenueOnMap(' + r.id + ')" title="' + escapeHtml(passFlyTitle) + '" aria-label="' + escapeHtml(passFlyTitle) + '">' + SVG_TARGET_FLY + '</button>' +
          '<button class="sl-remove" onclick="event.stopPropagation(); removeStay(' + r.id + ')" title="Remove"><i class="fas fa-times"></i></button>' +
        '</div></div>';
    }).join('');

    return '<div class="passport-section-head"><span><i class="fas fa-utensils" style="color:#B8292F;margin-right:5px;"></i>' + escapeHtml(t.diningPassportTitle) + '</span>' +
      '<span>' + entries.length + ' ' + escapeHtml(t.dinedTablesWord) + (totalStars ? ' \u00B7 ' + totalStars + ' ' + escapeHtml(t.michelinStarsDined) : '') + (totalAwards ? ' \u00B7 ' + totalAwards + ' ' + escapeHtml(t.tabelogAwardsDined) : '') + '</span></div>' +
      cardsHTML;
  }

  // ── 15. GROUPED SHORTLIST BY REGION / CITY ────────────────────
  function getRegionGroupLabel(regionKey, fallbackCity) {
    if (LANG === 'zh-TW' && typeof REGION_ZH !== 'undefined' && REGION_ZH[regionKey]) {
      return REGION_ZH[regionKey];
    }
    if (typeof formatRegionLabel === 'function' && regionKey) {
      return formatRegionLabel(regionKey);
    }
    return fallbackCity || 'Other';
  }

  function renderGroupedShortlist() {
    var container = document.getElementById('shortlist-content');
    if (!container) return;
    var t = dt();
    var baseT = getT();
    var bannerHTML = buildCloudSyncBannerHTML();

    if (state.shortlist.length === 0) {
      container.innerHTML = bannerHTML + '<div class="shortlist-empty"><i class="far fa-heart"></i><p>' + t.shortlistEmptyUnified + '</p></div>';
      return;
    }

    var groups = {};
    state.shortlist.forEach(function(id) {
      if (id >= 10001) {
        var r = diningState.restaurantsById[id];
        if (!r) return;
        var gk = r.region || 'japan-other';
        if (!groups[gk]) groups[gk] = { key: gk, label: getRegionGroupLabel(gk, r.city), hotels: [], dining: [] };
        groups[gk].dining.push(r);
      } else {
        var h = diningState.hotelsById[id];
        if (!h) return;
        var hgk = h.region || h.country;
        if (!groups[hgk]) groups[hgk] = { key: hgk, label: getRegionGroupLabel(hgk, h.city), hotels: [], dining: [] };
        groups[hgk].hotels.push(h);
      }
    });

    var groupKeys = Object.keys(groups).sort(function(a, b) {
      return (groups[b].hotels.length + groups[b].dining.length) - (groups[a].hotels.length + groups[a].dining.length);
    });

    var groupsHTML = groupKeys.map(function(gk) {
      var g = groups[gk];
      // Find a base hotel in this region (from baseHotelIds or from this group's hotels)
      var cityBaseHotel = null;
      diningState.baseHotelIds.forEach(function(bid) {
        var bh = diningState.hotelsById[bid];
        if (bh && bh.region === gk && !cityBaseHotel) cityBaseHotel = bh;
      });
      if (!cityBaseHotel && g.hotels.length > 0) cityBaseHotel = g.hotels[0];

      var countParts = [];
      if (g.hotels.length) countParts.push(g.hotels.length + ' ' + t.entityHotels);
      if (g.dining.length) countParts.push(g.dining.length + ' ' + t.entityDining);

      var slFlyTitle = baseT.showOnMap || 'Show on Map';
      var hotelsHTML = g.hotels.map(function(prop) {
        var mc = getMarkerColor(prop);
        var isBase = diningState.baseHotelIds.indexOf(prop.id) !== -1;
        return '<div class="shortlist-item" onclick="openDetail(' + prop.id + ')">' +
          '<div class="sl-pin" style="background:' + mc.color + '"></div>' +
          '<div class="sl-info">' +
            '<div class="sl-name">' + escapeHtml(getPropName(prop)) + '</div>' +
            '<div class="sl-city">' + escapeHtml(getPropCity(prop) + ', ' + getPropCountry(prop) + ' \u00B7 ' + getTypeLabel(prop.type)) + '</div>' +
            '<div class="sl-sub-actions">' +
              '<button type="button" class="sl-base-btn' + (isBase ? ' active' : '') + '" onclick="event.stopPropagation(); window.AsiaLuxuryDining.toggleBaseHotel(' + prop.id + ')">' +
                '<i class="' + (isBase ? 'fas' : 'far') + ' fa-star"></i> ' + escapeHtml(isBase ? t.isBaseHotel : t.setAsBaseHotel) +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div class="sl-item-actions">' +
            '<button type="button" class="sl-fly" onclick="event.stopPropagation(); flyToVenueOnMap(' + prop.id + ')" title="' + escapeHtml(slFlyTitle) + '" aria-label="' + escapeHtml(slFlyTitle) + '">' + SVG_TARGET_FLY + '</button>' +
            '<button class="sl-remove" onclick="event.stopPropagation(); removeFromShortlist(' + prop.id + ')" title="Remove"><i class="fas fa-times"></i></button>' +
          '</div></div>';
      }).join('');

      var diningHTML = g.dining.map(function(r) {
        var status = getBookingStatus(r.id);
        var meta = getBookingMeta(r.id);
        var mealLabels = {
          breakfast: t.bookingMealBreakfast,
          lunch: t.bookingMealLunch,
          afternoon: t.bookingMealAfternoon,
          dinner: t.bookingMealDinner
        };
        var planParts = [];
        if (meta.bookingDate) planParts.push(meta.bookingDate.slice(5).replace('-', '/'));
        if (meta.mealPeriod && mealLabels[meta.mealPeriod]) planParts.push(mealLabels[meta.mealPeriod]);
        var planBadge = planParts.length
          ? '<span class="sl-plan-tag">' + escapeHtml(planParts.join(' · ')) + '</span>'
          : '';
        var distBadge = '';
        if (cityBaseHotel) {
          var km = haversineKm(cityBaseHotel.lat, cityBaseHotel.lng, r.lat, r.lng);
          distBadge = '<span class="sl-dist-tag">' + escapeHtml(formatHumanDistance(km)) + '</span>';
        }
        return '<div class="shortlist-item" onclick="openDetail(' + r.id + ')">' +
          '<div class="sl-pin" style="background:' + getDiningStyleMeta(r).color + '"></div>' +
          '<div class="sl-info">' +
            '<div class="sl-name">' + escapeHtml(getRestName(r)) + '</div>' +
            '<div class="sl-city">' + escapeHtml(getRestCuisine(r) + ' \u00B7 ' + (r.price_range || '') + ' \u00B7 ' + (r.neighborhood_zh && LANG === 'zh-TW' ? r.neighborhood_zh : (r.neighborhood || r.city))) + '</div>' +
            '<div class="sl-sub-actions">' +
              '<select class="sl-status-select status-' + status + '" onclick="event.stopPropagation();" onchange="window.AsiaLuxuryDining.setBookingStatus(' + r.id + ', this.value)">' +
                '<option value="saved"' + (status === 'saved' ? ' selected' : '') + '>' + escapeHtml(t.statusSaved) + '</option>' +
                '<option value="requested"' + (status === 'requested' ? ' selected' : '') + '>' + escapeHtml(t.statusRequested) + '</option>' +
                '<option value="booked"' + (status === 'booked' ? ' selected' : '') + '>' + escapeHtml(t.statusBooked) + '</option>' +
              '</select>' +
              planBadge +
              distBadge +
            '</div>' +
          '</div>' +
          '<div class="sl-item-actions">' +
            '<button type="button" class="sl-fly" onclick="event.stopPropagation(); flyToVenueOnMap(' + r.id + ')" title="' + escapeHtml(slFlyTitle) + '" aria-label="' + escapeHtml(slFlyTitle) + '">' + SVG_TARGET_FLY + '</button>' +
            '<button class="sl-remove" onclick="event.stopPropagation(); removeFromShortlist(' + r.id + ')" title="Remove"><i class="fas fa-times"></i></button>' +
          '</div></div>';
      }).join('');

      return '<div class="sl-group">' +
        '<div class="sl-group-header"><div class="sl-group-title">' + escapeHtml(g.label) + '</div><div class="sl-group-counts">' + escapeHtml(countParts.join(' \u00B7 ')) + '</div></div>' +
        hotelsHTML + diningHTML +
      '</div>';
    }).join('');

    container.innerHTML = bannerHTML + groupsHTML + '<div class="export-btns">' +
      '<button class="export-btn" onclick="exportShortlist(\'csv\')"><i class="fas fa-file-csv"></i> ' + baseT.exportCSV + '</button>' +
      '<button class="export-btn" onclick="exportShortlist(\'json\')"><i class="fas fa-code"></i> ' + baseT.exportJSON + '</button></div>';
  }

  function exportUnifiedShortlist(format) {
    var items = state.shortlist.map(function(id) {
      if (id >= 10001) {
        var r = diningState.restaurantsById[id];
        return r ? Object.assign({ entityType: 'restaurant', bookingStatus: getBookingStatus(id) }, r) : null;
      }
      var h = diningState.hotelsById[id];
      return h ? Object.assign({ entityType: 'hotel', isBaseHotel: diningState.baseHotelIds.indexOf(id) !== -1 }, h) : null;
    }).filter(Boolean);
    if (!items.length) return;

    var blob, filename;
    if (format === 'csv') {
      var headers = ['Entity', 'Name', 'JapaneseName', 'City', 'Country', 'Category', 'Michelin', 'Tabelog', 'BookingStatus', 'Latitude', 'Longitude', 'Website'];
      var rows = items.map(function(it) {
        if (it.entityType === 'restaurant') {
          return ['restaurant', '"' + (it.name || '').replace(/"/g, '""') + '"', '"' + (it.japanese_name || '') + '"', '"' + (it.city || '') + '"', 'Japan', '"' + (it.cuisine_type || '') + '"', it.michelin_award || '', it.tabelog_score || '', it.bookingStatus || 'saved', it.lat, it.lng, it.website || ''];
        }
        return ['hotel', '"' + (it.name || '').replace(/"/g, '""') + '"', '', '"' + (it.city || '') + '"', '"' + (it.country || '') + '"', it.type, it.michelinKeys + ' Keys', '', it.isBaseHotel ? 'base-hotel' : 'saved', it.lat, it.lng, it.website || ''];
      });
      blob = new Blob([[headers.join(',')].concat(rows.map(function(r) { return r.join(','); })).join('\n')], { type: 'text/csv' });
      filename = 'asia-luxury-trip-shortlist.csv';
    } else {
      blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
      filename = 'asia-luxury-trip-shortlist.json';
    }
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a); URL.revokeObjectURL(url);
    showToast(getT().exportedAs + ' ' + format.toUpperCase());
  }

  // ── 16. UNIFIED LIST VIEW (HOTELS + RESTAURANTS) ──────────────
  function syncListSortOptions() {
    var sel = document.getElementById('list-sort');
    if (!sel) return;
    var prev = sel.value;
    var t = dt();
    var bt = getT();
    var isDiningFocus = diningState.journeyMode === 'ontrip' || diningState.entityMode === 'dining';

    var opts = [];
    if (diningState.journeyMode === 'ontrip' || getActiveAnchorPoint()) {
      opts.push({ v: 'distance', l: t.sortDistance });
    }
    if (isDiningFocus || diningState.entityMode === 'all') {
      opts.push({ v: 'bookingEase', l: t.sortBookingEase });
      opts.push({ v: 'bookAhead', l: t.sortBookAhead });
      opts.push({ v: 'tabelog', l: t.sortTabelog });
      opts.push({ v: 'michelinStars', l: t.sortMichelinStars });
    }
    opts.push({ v: 'name', l: bt.sortName });
    if (!isDiningFocus) {
      opts.push({ v: 'michelinKeys', l: bt.sortMichelin });
      opts.push({ v: 'country', l: bt.sortCountry });
    }
    opts.push({ v: 'city', l: bt.sortCity });
    opts.push({ v: 'myRating', l: bt.sortMyRating });

    sel.innerHTML = opts.map(function(o) { return '<option value="' + o.v + '">' + escapeHtml(o.l) + '</option>'; }).join('');
    if (opts.some(function(o) { return o.v === prev; })) sel.value = prev;
    else if (diningState.journeyMode === 'ontrip') sel.value = 'distance';
    else if (diningState.entityMode === 'dining') sel.value = 'tabelog';
    else sel.value = 'name';
  }

  function renderUnifiedListOverlay() {
    var container = document.getElementById('list-overlay-body');
    var countEl = document.getElementById('list-overlay-count');
    var sortSelect = document.getElementById('list-sort');
    if (!container || !sortSelect) return;

    syncListSortOptions();
    var prevScrollTop = container.scrollTop;
    var t = dt();
    var bt = getT();
    var bounds = map.getBounds();
    var anchor = getActiveAnchorPoint();

    var hotelEntries = [];
    var allRestEntries = [];
    if (!shouldHideHotelCluster()) {
      asiaLuxuryProperties.forEach(function(p) {
        if (matchesFilter(p) && bounds.contains([p.lat, p.lng])) {
          hotelEntries.push({ kind: 'hotel', item: p, distKm: anchor ? haversineKm(anchor.lat, anchor.lng, p.lat, p.lng) : null });
        }
      });
    }
    if (diningState.loaded && shouldShowRestaurants()) {
      diningState.restaurants.forEach(function(r) {
        if (!matchesRestaurantFilter(r)) return;
        var inScope = diningState.journeyMode === 'ontrip' && anchor ? true : bounds.contains([r.lat, r.lng]);
        if (inScope) {
          allRestEntries.push({ kind: 'restaurant', item: r, distKm: anchor ? haversineKm(anchor.lat, anchor.lng, r.lat, r.lng) : null });
        }
      });
    }

    // Count dining types across in-scope restaurants before applying listTypeFilter / listDiffFilter
    var listTypeCounts = {};
    DINING_TYPE_CHIPS.forEach(function(cfg) { listTypeCounts[cfg.key] = 0; });
    allRestEntries.forEach(function(e) {
      DINING_TYPE_CHIPS.forEach(function(cfg) {
        if (matchesDiningTypeKey(e.item, cfg.key)) listTypeCounts[cfg.key]++;
      });
    });

    var activeListType = diningState.listTypeFilter || [];
    var typeFilteredRest = activeListType.length === 0
      ? allRestEntries
      : allRestEntries.filter(function(e) {
          return activeListType.some(function(k) { return matchesDiningTypeKey(e.item, k); });
        });

    // Count booking difficulties across type-filtered restaurants before applying listDiffFilter
    var listDiffCounts = {};
    typeFilteredRest.forEach(function(e) {
      var d = e.item.booking_difficulty;
      if (d) listDiffCounts[d] = (listDiffCounts[d] || 0) + 1;
    });

    var activeListDiff = diningState.listDiffFilter || [];
    var filteredRestEntries = activeListDiff.length === 0
      ? typeFilteredRest
      : typeFilteredRest.filter(function(e) {
          return activeListDiff.indexOf(e.item.booking_difficulty) !== -1;
        });

    var entries = hotelEntries.concat(filteredRestEntries);

    var sortBy = sortSelect.value;
    entries.sort(function(a, b) {
      if (sortBy === 'distance') {
        return (a.distKm !== null ? a.distKm : 9999) - (b.distKm !== null ? b.distKm : 9999);
      }
      if (sortBy === 'tabelog') {
        var ta = a.kind === 'restaurant' ? (a.item.tabelog_score || 0) : -1;
        var tb = b.kind === 'restaurant' ? (b.item.tabelog_score || 0) : -1;
        return tb - ta || a.item.name.localeCompare(b.item.name);
      }
      if (sortBy === 'michelinStars') {
        var sa = a.kind === 'restaurant' ? (a.item.michelin_stars || 0) : (a.item.michelinKeys || 0);
        var sb = b.kind === 'restaurant' ? (b.item.michelin_stars || 0) : (b.item.michelinKeys || 0);
        return sb - sa || a.item.name.localeCompare(b.item.name);
      }
      if (sortBy === 'bookingEase') {
        var ba = a.kind === 'restaurant' ? getBookingEaseRank(a.item.booking_difficulty) : 9;
        var bb = b.kind === 'restaurant' ? getBookingEaseRank(b.item.booking_difficulty) : 9;
        if (ba !== bb) return ba - bb;
        if (a.distKm !== null && b.distKm !== null && a.distKm !== b.distKm) return a.distKm - b.distKm;
        return (b.item.tabelog_score || 0) - (a.item.tabelog_score || 0);
      }
      if (sortBy === 'bookAhead') {
        var aa = a.kind === 'restaurant' ? getBookAheadRank(a.item.booking_difficulty) : 9;
        var ab = b.kind === 'restaurant' ? getBookAheadRank(b.item.booking_difficulty) : 9;
        if (aa !== ab) return aa - ab;
        var mDiff = (b.item.michelin_stars || 0) - (a.item.michelin_stars || 0);
        if (mDiff !== 0) return mDiff;
        var tDiff = (b.item.tabelog_score || 0) - (a.item.tabelog_score || 0);
        if (tDiff !== 0) return tDiff;
        if (a.distKm !== null && b.distKm !== null) return a.distKm - b.distKm;
        return a.item.name.localeCompare(b.item.name);
      }
      if (sortBy === 'michelinKeys') {
        var ka = a.kind === 'hotel' ? (a.item.michelinKeys || 0) : -1;
        var kb = b.kind === 'hotel' ? (b.item.michelinKeys || 0) : -1;
        return kb - ka || a.item.name.localeCompare(b.item.name);
      }
      if (sortBy === 'country') {
        return (a.item.country || '').localeCompare(b.item.country || '') || a.item.name.localeCompare(b.item.name);
      }
      if (sortBy === 'city') {
        return (a.item.city || '').localeCompare(b.item.city || '') || a.item.name.localeCompare(b.item.name);
      }
      if (sortBy === 'myRating') {
        var ra = state.stays[a.item.id] ? (state.stays[a.item.id].rating || 0) : -1;
        var rb = state.stays[b.item.id] ? (state.stays[b.item.id].rating || 0) : -1;
        return rb - ra || a.item.name.localeCompare(b.item.name);
      }
      return a.item.name.localeCompare(b.item.name);
    });

    var hCnt = hotelEntries.length;
    var rCnt = filteredRestEntries.length;
    var cntParts = [];
    if (hCnt) cntParts.push(hCnt + ' ' + t.hotelsWord);
    if (rCnt || allRestEntries.length > 0) cntParts.push(rCnt + ' ' + t.tablesWord);
    countEl.textContent = (cntParts.length ? cntParts.join(' \u00B7 ') : '0') + ' ' + t.inViewWord;

    // Build inline Dining Type + Booking Access Filter Strip whenever restaurants are in scope
    var listBookingBarHTML = '';
    if (allRestEntries.length > 0) {
      var listTypeChipsHTML =
        '<button type="button" class="booking-filter-chip' + (activeListType.length === 0 ? ' active-all' : '') + '" data-ltype="all">' +
          escapeHtml(t.filterAll) + ' <span class="bfc-cnt">' + allRestEntries.length + '</span>' +
        '</button>' +
        DINING_TYPE_CHIPS.map(function(cfg) {
          var cnt = listTypeCounts[cfg.key] || 0;
          var isActive = activeListType.indexOf(cfg.key) !== -1;
          if (cnt === 0 && !isActive) return '';
          return '<button type="button" class="booking-filter-chip dtype-' + cfg.key + (isActive ? ' active' : '') + '" data-ltype="' + cfg.key + '">' +
            '<i class="fas ' + cfg.icon + '"></i> ' + escapeHtml(t[cfg.labelKey]) +
            ' <span class="bfc-cnt">' + cnt + '</span>' +
          '</button>';
        }).join('');

      var listDiffChipsHTML =
        '<button type="button" class="booking-filter-chip' + (activeListDiff.length === 0 ? ' active-all' : '') + '" data-ldiff="all">' +
          escapeHtml(t.filterAll) + ' <span class="bfc-cnt">' + typeFilteredRest.length + '</span>' +
        '</button>' +
        BOOKING_DIFF_CHIPS.map(function(cfg) {
          var cnt = listDiffCounts[cfg.key] || 0;
          var isActive = activeListDiff.indexOf(cfg.key) !== -1;
          if (cnt === 0 && !isActive) return '';
          return '<button type="button" class="booking-filter-chip diff-' + cfg.key + (isActive ? ' active' : '') + '" data-ldiff="' + cfg.key + '">' +
            '<i class="fas ' + cfg.icon + '"></i> ' + escapeHtml(t[cfg.labelKey]) +
            ' <span class="bfc-cnt">' + cnt + '</span>' +
          '</button>';
        }).join('');

      listBookingBarHTML =
        '<div class="list-filter-strip">' +
          '<div class="list-booking-bar">' +
            '<span class="list-filter-row-label">' + escapeHtml(t.filterTypeLabel) + '</span>' +
            '<div class="booking-filter-chips">' + listTypeChipsHTML + '</div>' +
          '</div>' +
          '<div class="list-booking-bar">' +
            '<span class="list-filter-row-label">' + escapeHtml(t.filterBookingLabel) + '</span>' +
            '<div class="booking-filter-chips">' + listDiffChipsHTML + '</div>' +
          '</div>' +
        '</div>';
    }

    function bindListFilterChips() {
      container.querySelectorAll('[data-ltype]').forEach(function(btn) {
        btn.onclick = function() {
          diningState.listTypeFilter = toggleDiffSelection(diningState.listTypeFilter || [], btn.dataset.ltype);
          renderUnifiedListOverlay();
        };
      });
      container.querySelectorAll('[data-ldiff]').forEach(function(btn) {
        btn.onclick = function() {
          diningState.listDiffFilter = toggleDiffSelection(diningState.listDiffFilter || [], btn.dataset.ldiff);
          renderUnifiedListOverlay();
        };
      });
    }

    if (entries.length === 0) {
      container.innerHTML = listBookingBarHTML + '<div class="shortlist-empty"><i class="fas fa-search"></i><p>' + bt.noMatch + '</p></div>';
      bindListFilterChips();
      return;
    }

    var isPushpin = state.pinStyle === 'pushpin';
    var listFlyTitle = getT().showOnMap || 'Show on Map';
    var cardsHTML = entries.slice(0, 200).map(function(entry) {
      if (entry.kind === 'hotel') {
        var prop = entry.item;
        var mc = getMarkerColor(prop);
        var isSaved = state.shortlist.indexOf(prop.id) !== -1;
        var stay = state.stays[prop.id];
        var badges = getProgramBadges(prop).concat(prop.chains.map(function(c) { return { text: getChainLabel(c), cls: 'chain' }; }));
        var beenActionCls = 'list-card-action been' + (stay ? ' active' : '') + (stay && isPushpin ? ' is-pushpin' : '');
        return '<div class="list-card" onclick="openDetail(' + prop.id + '); closeListView();">' +
          '<div class="list-card-pin" style="background:' + mc.color + '"></div>' +
          '<div class="list-card-info">' +
            '<div class="list-card-name">' + escapeHtml(getPropName(prop)) + '</div>' +
            '<div class="list-card-location"><i class="fas fa-hotel"></i> ' + escapeHtml(getPropCity(prop) + ', ' + getPropCountry(prop) + ' \u00B7 ' + getTypeLabel(prop.type)) + '</div>' +
            '<div class="list-card-badges">' + badges.map(function(b) { return '<span class="list-card-badge ' + b.cls + '">' + b.text + '</span>'; }).join('') + '</div>' +
            '<div class="list-card-highlight">' + escapeHtml(getPropHighlight(prop)) + '</div>' +
          '</div>' +
          '<div class="list-card-actions">' +
            '<button type="button" class="' + beenActionCls + '" onclick="event.stopPropagation(); toggleBeenThereFromList(' + prop.id + ', this)"><i class="fas ' + (isPushpin ? 'fa-thumbtack' : 'fa-check') + '"></i></button>' +
            '<button type="button" class="list-card-action heart ' + (isSaved ? 'saved' : '') + '" onclick="event.stopPropagation(); toggleShortlistFromList(' + prop.id + ')"><i class="' + (isSaved ? 'fas' : 'far') + ' fa-heart"></i></button>' +
            '<button type="button" class="list-card-action fly" onclick="event.stopPropagation(); flyToVenueOnMap(' + prop.id + ')" title="' + escapeHtml(listFlyTitle) + '" aria-label="' + escapeHtml(listFlyTitle) + '">' + SVG_TARGET_FLY + '</button>' +
          '</div></div>';
      }

      var r = entry.item;
      var rSaved = state.shortlist.indexOf(r.id) !== -1;
      var rDined = !!state.stays[r.id];
      var openCheck = isRestaurantOpenTodayJst(r);
      var rBadges = [];
      if (r.michelin_stars > 0) rBadges.push('<span class="rd-badge michelin-star" style="padding:2px 7px;font-size:10px;">' + '\u2605'.repeat(r.michelin_stars) + '</span>');
      else if (r.michelin_award === 'bib-gourmand') rBadges.push('<span class="rd-badge michelin-bib" style="padding:2px 7px;font-size:10px;">' + escapeHtml(t.bibGourmand) + '</span>');
      if (r.tabelog_score) rBadges.push('<span class="rd-badge tabelog-score" style="padding:2px 7px;font-size:10px;">' + r.tabelog_score.toFixed(2) + '</span>');
      rBadges.push('<span class="diff-pill ' + escapeHtml(r.booking_difficulty) + '" style="padding:2px 7px;font-size:10px;">' + escapeHtml(getDifficultyLabel(r.booking_difficulty)) + '</span>');
      if (openCheck.irregular) rBadges.push('<span class="list-card-year recent">' + escapeHtml(t.verifyHours) + '</span>');
      if (entry.distKm !== null) rBadges.push('<span class="list-card-dist-pill">' + escapeHtml(formatHumanDistance(entry.distKm)) + '</span>');

      var desc = LANG === 'zh-TW' ? (r.description_zh || r.description) : (r.description || r.description_zh);
      var dinedCls = 'list-card-action been' + (rDined ? ' active' : '') + (rDined && isPushpin ? ' is-pushpin' : '');

      var rMeta = getDiningStyleMeta(r);
      return '<div class="list-card" onclick="openDetail(' + r.id + '); closeListView();">' +
        '<div class="list-card-pin ' + rMeta.heroClass + '"></div>' +
        '<div class="list-card-info">' +
          '<div class="list-card-name">' + escapeHtml(getRestName(r)) + '</div>' +
          '<div class="list-card-location"><i class="fas ' + rMeta.icon + '" style="color:' + rMeta.color + '"></i> ' + escapeHtml(getRestCuisine(r) + ' \u00B7 ' + (r.price_range || '') + ' \u00B7 ' + getRestLocation(r)) + '</div>' +
          '<div class="list-card-badges">' + rBadges.join('') + '</div>' +
          '<div class="list-card-highlight">' + escapeHtml(desc || '') + '</div>' +
        '</div>' +
        '<div class="list-card-actions">' +
          '<button type="button" class="' + dinedCls + '" onclick="event.stopPropagation(); toggleBeenThereFromList(' + r.id + ', this)"><i class="fas ' + (isPushpin ? 'fa-thumbtack' : 'fa-check') + '"></i></button>' +
          '<button type="button" class="list-card-action heart ' + (rSaved ? 'saved' : '') + '" onclick="event.stopPropagation(); toggleShortlistFromList(' + r.id + ')"><i class="' + (rSaved ? 'fas' : 'far') + ' fa-heart"></i></button>' +
          '<button type="button" class="list-card-action fly" onclick="event.stopPropagation(); flyToVenueOnMap(' + r.id + ')" title="' + escapeHtml(listFlyTitle) + '" aria-label="' + escapeHtml(listFlyTitle) + '">' + SVG_TARGET_FLY + '</button>' +
        '</div></div>';
    }).join('');

    container.innerHTML = listBookingBarHTML + '<div class="list-grid">' + cardsHTML + '</div>';
    bindListFilterChips();
    container.scrollTop = prevScrollTop;
  }

  // ── 17. GLOBAL SEARCH INSTANT DROPDOWN (EN / zh-TW / JP KANJI) ─
  function renderGlobalSearchDropdown() {
    var dd = document.getElementById('global-search-dropdown');
    if (!dd) return;
    var q = (state.searchQuery || '').trim().toLowerCase();
    if (q.length < 1) {
      dd.classList.remove('open');
      dd.setAttribute('aria-hidden', 'true');
      return;
    }

    var t = dt();
    var matchedHotels = asiaLuxuryProperties.filter(function(p) {
      var hay = [p.name, p.nameZh, p.city, p.cityZh, p.country, p.region].filter(Boolean).join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    }).slice(0, 5);

    var matchedDining = diningState.loaded
      ? diningState.restaurants.filter(function(r) { return matchesSearchRestaurant(r, q); }).slice(0, 7)
      : [];

    if (matchedHotels.length === 0 && matchedDining.length === 0) {
      dd.innerHTML = '<div style="padding:14px;text-align:center;font-size:12px;color:#64748B;">' + escapeHtml(t.searchNoResults) + '</div>';
      dd.classList.add('open');
      dd.setAttribute('aria-hidden', 'false');
      return;
    }

    var html = '';
    if (matchedHotels.length > 0) {
      html += '<div class="gsd-group-head"><span>\uD83C\uDFE8 ' + escapeHtml(t.searchGroupHotels) + '</span><span>' + matchedHotels.length + '</span></div>' +
        matchedHotels.map(function(h) {
          return '<button type="button" class="gsd-item" data-gsd-id="' + h.id + '">' +
            '<div class="gsd-icon hotel"><i class="fas fa-hotel"></i></div>' +
            '<div class="gsd-main"><div class="gsd-name">' + escapeHtml(getPropName(h)) + '</div>' +
            '<div class="gsd-sub">' + escapeHtml(getPropCity(h) + ', ' + getPropCountry(h)) + '</div></div>' +
            (h.michelinKeys ? '<span class="gsd-badge" style="color:#8C640F;">' + h.michelinKeys + ' Key</span>' : '') +
          '</button>';
        }).join('');
    }
    if (matchedDining.length > 0) {
      html += '<div class="gsd-group-head"><span>\uD83C\uDF7D\uFE0F ' + escapeHtml(t.searchGroupDining) + '</span><span>' + matchedDining.length + '</span></div>' +
        matchedDining.map(function(r) {
          var badge = r.michelin_stars > 0 ? '\u2605'.repeat(r.michelin_stars) : (r.tabelog_score ? r.tabelog_score.toFixed(2) : '');
          var rMeta = getDiningStyleMeta(r);
          return '<button type="button" class="gsd-item" data-gsd-id="' + r.id + '">' +
            '<div class="gsd-icon ' + rMeta.heroClass + '"><i class="fas ' + rMeta.icon + '"></i></div>' +
            '<div class="gsd-main"><div class="gsd-name">' + escapeHtml(getRestName(r)) + (r.japanese_name && getRestName(r).indexOf(r.japanese_name) === -1 ? ' \u00B7 ' + escapeHtml(r.japanese_name) : '') + '</div>' +
            '<div class="gsd-sub">' + escapeHtml(getRestCuisine(r) + ' \u00B7 ' + getRestLocation(r)) + '</div></div>' +
            (badge ? '<span class="gsd-badge">' + escapeHtml(badge) + '</span>' : '') +
          '</button>';
        }).join('');
    }

    dd.innerHTML = html;
    dd.classList.add('open');
    dd.setAttribute('aria-hidden', 'false');

    dd.querySelectorAll('[data-gsd-id]').forEach(function(btn) {
      btn.onclick = function() {
        var id = parseInt(btn.dataset.gsdId, 10);
        var cleared = clearActiveSearchQuery();
        dd.classList.remove('open');
        dd.setAttribute('aria-hidden', 'true');
        if (id >= 10001 && diningState.entityMode === 'hotels' && diningState.journeyMode === 'plan') {
          setEntityMode('all');
        } else if (cleared) {
          applyFilters(false);
        }
        openDetail(id, false);
      };
    });
  }

  // ── 18. DYNAMIC COLLAPSIBLE PIN LEGEND ────────────────────────
  function updateDynamicLegend() {
    var body = document.querySelector('#legend .legend-body');
    if (!body) return;
    var t = dt();
    var bt = getT();
    var isPushpin = state.pinStyle === 'pushpin';
    var showHotels = !shouldHideHotelCluster();
    var showDining = shouldShowRestaurants();

    var html = '<div class="legend-item"><div class="legend-dot visited' + (isPushpin ? ' is-pushpin' : '') + '" id="legend-visited-dot"><i class="fas ' + (isPushpin ? 'fa-thumbtack' : 'fa-check') + '" style="font-size:7px"></i></div> <span>' + escapeHtml(bt.legendVisited) + '</span></div>';

    if (diningState.baseHotelIds.length > 0 || diningState.journeyMode === 'ontrip') {
      html += '<div class="legend-item"><div class="legend-dot base-crown"><i class="fas fa-crown" style="font-size:7px"></i></div> <span>' + escapeHtml(t.legendBaseHotel) + '</span></div>';
    }

    if (showHotels) {
      html += '<div class="legend-section-sep">' + escapeHtml(t.legendHotelsHead) + '</div>' +
        '<div class="legend-item"><div class="legend-dot gold"><i class="fas fa-key" style="font-size:7px"></i></div> <span>' + escapeHtml(bt.legendMichelin) + '</span></div>' +
        '<div class="legend-item"><div class="legend-dot navy"></div> <span>' + escapeHtml(bt.legendFHR) + '</span></div>' +
        '<div class="legend-item"><div class="legend-dot emerald"></div> <span>' + escapeHtml(bt.legendEdit) + '</span></div>' +
        '<div class="legend-item"><div class="legend-dot purple"><i class="fas fa-star" style="font-size:7px"></i></div> <span>' + escapeHtml(bt.legendMulti) + '</span></div>';
    }

    if (showDining) {
      html += '<div class="legend-section-sep">' + escapeHtml(t.legendDiningHead) + '</div>' +
        '<div class="legend-item"><div class="legend-dot dining-p1"><i class="fas fa-star" style="font-size:6px"></i></div> <span>' + escapeHtml(t.legendP1) + '</span></div>' +
        '<div class="legend-item"><div class="legend-dot dining-p2"><i class="fas fa-utensils" style="font-size:6px"></i></div> <span>' + escapeHtml(t.legendP2) + '</span></div>' +
        '<div class="legend-item"><div class="legend-dot dining-p3"><i class="fas fa-utensils" style="font-size:6px"></i></div> <span>' + escapeHtml(t.legendP3) + '</span></div>' +
        '<div class="legend-item"><div class="legend-dot dining-dessert"><i class="fas fa-cake-candles" style="font-size:6px"></i></div> <span>' + escapeHtml(t.legendDessert) + '</span></div>' +
        '<div class="legend-item"><div class="legend-dot dining-bakery"><i class="fas fa-bread-slice" style="font-size:6px"></i></div> <span>' + escapeHtml(t.legendBakery) + '</span></div>' +
        '<div class="legend-item"><div class="legend-dot dining-tea"><i class="fas fa-leaf" style="font-size:6px"></i></div> <span>' + escapeHtml(t.legendTea) + '</span></div>' +
        '<div class="legend-item"><div class="legend-dot dining-coffee"><i class="fas fa-mug-hot" style="font-size:6px"></i></div> <span>' + escapeHtml(t.legendCoffee) + '</span></div>';
    }

    html += '<div class="legend-style-row">' +
      '<div class="legend-style-title" id="legend-style-title">' + escapeHtml(bt.pinStyleLabel) + '</div>' +
      '<div class="pin-style-switch light" id="legend-pin-switch">' +
        '<button type="button" data-pin-style="pushpin" class="' + (isPushpin ? 'active' : '') + '" onclick="setVisitedPinStyle(\'pushpin\')"><i class="fas fa-thumbtack"></i> <span>' + escapeHtml(bt.pinStylePushpin) + '</span></button>' +
        '<button type="button" data-pin-style="seal" class="' + (!isPushpin ? 'active' : '') + '" onclick="setVisitedPinStyle(\'seal\')"><i class="fas fa-check"></i> <span>' + escapeHtml(bt.pinStyleSeal) + '</span></button>' +
      '</div></div>';

    body.innerHTML = html;
  }

  // ── 19. MODE SWITCHERS & RESET ────────────────────────────────
  function setJourneyMode(mode) {
    if (mode !== 'plan' && mode !== 'ontrip') return;
    diningState.journeyMode = mode;
    localStorage.setItem('asia-luxury-journey-mode', mode);
    syncTopModeControls();
    refreshBaseHotelBeacons();

    if (mode === 'ontrip') {
      // Smoothly focus Japan on entering On Trip if user is currently zoomed out across Asia
      var anchor = getActiveAnchorPoint();
      if (anchor) {
        map.flyTo([anchor.lat, anchor.lng], 14, { duration: 0.7 });
      } else {
        // Default to Tokyo Ginza preset if no base hotel yet
        diningState.onTripAnchor = 'drop-pin';
        var p0 = JAPAN_PRESETS[0];
        diningState.plannedPin = { lat: p0.lat, lng: p0.lng, label: LANG === 'zh-TW' ? p0.zh : p0.en, presetId: p0.id };
        renderOnTripBar();
        refreshBaseHotelBeacons();
        map.flyTo([p0.lat, p0.lng], 13, { duration: 0.7 });
      }
    }
    applyFilters(false);
  }

  function setEntityMode(mode) {
    if (mode !== 'all' && mode !== 'hotels' && mode !== 'dining') return;
    diningState.entityMode = mode;
    localStorage.setItem('asia-luxury-entity-mode', mode);
    syncTopModeControls();
    applyFilters(false);
    if (mode === 'dining') {
      var b = map.getBounds();
      var japanBounds = L.latLngBounds([24.0, 122.5], [45.8, 146.0]);
      if (map.getZoom() <= 5 || (b && !b.intersects(japanBounds))) {
        map.flyTo([35.67, 139.75], 6, { duration: 0.7 });
      }
    }
  }

  function resetDiningFilters(silent) {
    diningState.tier = 'all';
    diningState.cuisineGroup = 'all';
    diningState.dietaryFilter = 'all';
    diningState.bookingDiff = 'all';
    diningState.hideRegularsOnly = false;
    diningState.dinedOnly = false;
    diningState.listTypeFilter = [];
    diningState.listDiffFilter = [];
    diningState.onTripChips = {
      walkIn: false, easyOnline: false, myShortlist: false, lunch: false,
      dinner: false, openToday: false, casualCraft: false, fineDining: false, coffeeTea: false, sweetsCafe: false, includeRegulars: false
    };
    if (!silent) {
      syncTopModeControls();
    }
  }

  // ── 20. WIRE EVENT LISTENERS ──────────────────────────────────
  document.querySelectorAll('#journey-mode-switch .mode-seg-btn').forEach(function(btn) {
    btn.addEventListener('click', function() { setJourneyMode(btn.dataset.journey); });
  });

  document.querySelectorAll('#entity-mode-switch .entity-seg-btn').forEach(function(btn) {
    btn.addEventListener('click', function() { setEntityMode(btn.dataset.entity); });
  });

  var planEnterOtBtnEl = document.getElementById('plan-enter-ontrip-btn');
  if (planEnterOtBtnEl) {
    planEnterOtBtnEl.addEventListener('click', function() {
      setJourneyMode('ontrip');
    });
  }

  var offlinePackBtnEl = document.getElementById('menu-offline-pack-btn');
  if (offlinePackBtnEl) {
    offlinePackBtnEl.addEventListener('click', function() {
      triggerOfflinePackDownload();
    });
  }
  window.addEventListener('asia-luxury-offline-pack-updated', function() {
    syncOfflinePackUI();
    renderOnTripSheet();
  });

  var otPillOpen = document.getElementById('ontrip-map-pill-open');
  if (otPillOpen) {
    otPillOpen.addEventListener('click', function() {
      diningState.onTripSheetExpanded = !diningState.onTripSheetExpanded;
      renderOnTripSheet();
    });
  }

  var otPillExit = document.getElementById('ontrip-map-pill-exit');
  if (otPillExit) {
    otPillExit.addEventListener('click', function(e) {
      e.stopPropagation();
      setJourneyMode('plan');
    });
  }

  var otBackHotelBtnEl = document.getElementById('ontrip-back-hotel-btn');
  if (otBackHotelBtnEl) {
    otBackHotelBtnEl.addEventListener('click', function() {
      openBackToHotelModal();
    });
  }

  var listMenuBtn = document.getElementById('list-open-menu-btn');
  if (listMenuBtn) {
    listMenuBtn.addEventListener('click', function() {
      if (typeof closeListView === 'function') closeListView();
      if (typeof openSidebar === 'function') openSidebar();
    });
  }

  var allDiningTrigger = document.getElementById('all-dining-filter-btn');
  if (allDiningTrigger) {
    allDiningTrigger.addEventListener('click', function(e) {
      e.stopPropagation();
      var pop = document.getElementById('dining-filter-popover');
      if (!pop) return;
      var willOpen = !pop.classList.contains('open');
      if (willOpen) {
        renderDiningPopover();
        pop.classList.add('open');
        pop.setAttribute('aria-hidden', 'false');
      } else {
        closeDiningPopover();
      }
    });
  }

  document.addEventListener('click', function(e) {
    var pop = document.getElementById('dining-filter-popover');
    if (pop && pop.classList.contains('open') && !pop.contains(e.target) && !e.target.closest('#all-dining-filter-btn')) {
      closeDiningPopover();
    }
    var dd = document.getElementById('global-search-dropdown');
    if (dd && dd.classList.contains('open') && !e.target.closest('.search-wrap')) {
      dd.classList.remove('open');
      dd.setAttribute('aria-hidden', 'true');
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeDiningPopover();
      closeDiningModal('taxi-card-modal');
      closeDiningModal('concierge-modal');
      closeDiningModal('base-hotel-picker-modal');
    }
  });

  var searchEl = document.getElementById('search-input');
  if (searchEl) {
    searchEl.addEventListener('input', renderGlobalSearchDropdown);
    searchEl.addEventListener('focus', function() {
      if ((searchEl.value || '').trim().length >= 1) renderGlobalSearchDropdown();
    });
  }

  // ── 20B. ADD TO HOME SCREEN / PWA INSTALL HELPER ──────────────
  var pwaDeferredPrompt = null;
  var pwaGuideOpen = false;
  var isPwaStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;
  var isIosDevice = /iphone|ipad|ipod/i.test(window.navigator.userAgent || '');

  function syncPwaInstallUI() {
    var btn = document.getElementById('menu-pwa-install-btn');
    var guide = document.getElementById('menu-pwa-ios-guide');
    if (!btn || !guide) return;

    if (isPwaStandalone || (!pwaDeferredPrompt && !isIosDevice)) {
      btn.style.display = 'none';
      guide.style.display = 'none';
      return;
    }

    var titleEl = document.getElementById('menu-pwa-title');
    var subEl = document.getElementById('menu-pwa-sub');
    var isZh = LANG === 'zh-TW';
    if (titleEl) titleEl.textContent = isZh ? '\u52a0\u5165\u4e3b\u756b\u9762' : 'Add to Home Screen';
    if (subEl) subEl.textContent = isZh ? '\u5132\u5b58\u70ba App \u5716\u793a\u5feb\u901f\u958b\u555f' : 'Save with custom app icon';
    btn.style.display = 'flex';

    if (pwaGuideOpen && isIosDevice && !pwaDeferredPrompt) {
      guide.innerHTML = isZh
        ? '1. \u9ede\u64ca Safari \u5e95\u90e8\u7684 <strong>\u5206\u4eab</strong> \u6309\u9215<br>2. \u5411\u4e0b\u6ed1\u52d5\u4e26\u9078\u64c7 <strong>\u52a0\u5165\u4e3b\u756b\u9762</strong>'
        : '1. Tap the <strong>Share</strong> button in Safari<br>2. Scroll down and tap <strong>Add to Home Screen</strong>';
      guide.style.display = 'block';
    } else {
      guide.style.display = 'none';
    }
  }

  window.addEventListener('beforeinstallprompt', function(e) {
    e.preventDefault();
    pwaDeferredPrompt = e;
    syncPwaInstallUI();
  });

  window.addEventListener('appinstalled', function() {
    isPwaStandalone = true;
    pwaDeferredPrompt = null;
    pwaGuideOpen = false;
    syncPwaInstallUI();
  });

  var pwaBtnEl = document.getElementById('menu-pwa-install-btn');
  if (pwaBtnEl) {
    pwaBtnEl.addEventListener('click', function() {
      if (pwaDeferredPrompt) {
        pwaDeferredPrompt.prompt();
        pwaDeferredPrompt.userChoice.then(function(choice) {
          if (choice && choice.outcome === 'accepted') {
            isPwaStandalone = true;
          }
          pwaDeferredPrompt = null;
          syncPwaInstallUI();
        }).catch(function() {});
      } else if (isIosDevice) {
        pwaGuideOpen = !pwaGuideOpen;
        syncPwaInstallUI();
      }
    });
  }
  syncPwaInstallUI();

  map.on('zoomend moveend', function() {
    if (diningState.loaded && shouldShowRestaurants()) {
      renderDiningMarkers();
    }
    var nextTier = getBeaconZoomTier();
    if (nextTier !== lastBeaconZoomTier && (diningState.baseHotelIds.length > 0 || diningState.journeyMode === 'ontrip')) {
      refreshBaseHotelBeacons();
    } else {
      syncMapLocateToggle();
    }
  });

  function getTripSpineLocalState() {
    var bookings = {};
    var seen = {};
    Object.keys(diningState.bookingStatus || {}).forEach(function(id) { seen[id] = true; });
    Object.keys(diningState.bookingMeta || {}).forEach(function(id) { seen[id] = true; });
    Object.keys(seen).forEach(function(id) {
      var st = getBookingStatus(id);
      var meta = getBookingMeta(id);
      if (st !== 'saved' || meta.bookingDate || meta.mealPeriod) {
        bookings[id] = {
          status: st,
          bookingDate: meta.bookingDate,
          mealPeriod: meta.mealPeriod
        };
      }
    });
    return {
      baseHotelIds: diningState.baseHotelIds.slice(),
      activeBaseHotelId: diningState.activeBaseHotelId || diningState.baseHotelIds[0] || null,
      bookings: bookings
    };
  }

  function applyCloudTripSpine(spine) {
    if (!spine || typeof spine !== 'object') return;
    var nextBaseIds = Array.isArray(spine.baseHotelIds)
      ? spine.baseHotelIds.map(Number).filter(function(n) { return n >= 1 && n <= 9999; })
      : [];
    diningState.baseHotelIds = nextBaseIds;
    diningState.activeBaseHotelId = (typeof spine.activeBaseHotelId === 'number' && nextBaseIds.indexOf(spine.activeBaseHotelId) !== -1)
      ? spine.activeBaseHotelId
      : (nextBaseIds[0] || null);
    saveBaseHotels();

    var nextStatuses = {};
    var nextMeta = {};
    var rawBookings = spine.bookings && typeof spine.bookings === 'object' ? spine.bookings : {};
    Object.keys(rawBookings).forEach(function(key) {
      var entry = rawBookings[key];
      if (!entry || typeof entry !== 'object') return;
      if (entry.status === 'requested' || entry.status === 'booked') {
        nextStatuses[key] = entry.status;
      }
      var bDate = typeof entry.bookingDate === 'string' && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(entry.bookingDate) ? entry.bookingDate : '';
      var mPeriod = (entry.mealPeriod === 'breakfast' || entry.mealPeriod === 'lunch' || entry.mealPeriod === 'afternoon' || entry.mealPeriod === 'dinner') ? entry.mealPeriod : '';
      if (bDate || mPeriod) {
        nextMeta[key] = { bookingDate: bDate, mealPeriod: mPeriod };
      }
    });
    diningState.bookingStatus = nextStatuses;
    diningState.bookingMeta = nextMeta;
    saveBookingStorage();

    refreshBaseHotelBeacons();
    renderOnTripBar();
    renderShortlist();
    if (state.currentProperty && document.getElementById('detail-panel').classList.contains('open')) {
      renderHotelBaseButton(state.currentProperty);
    }
    if (state.currentRestaurant && document.getElementById('detail-panel').classList.contains('open')) {
      renderBookingStatusBox(state.currentRestaurant.id);
    }
    if (window.AsiaLuxuryConcierge && typeof window.AsiaLuxuryConcierge.refreshLanguage === 'function') {
      window.AsiaLuxuryConcierge.refreshLanguage();
    }
  }

  function clearCloudTripSpineOnSignOut() {
    diningState.baseHotelIds = [];
    diningState.activeBaseHotelId = null;
    diningState.bookingStatus = {};
    diningState.bookingMeta = {};
    localStorage.removeItem('asia-luxury-base-hotels');
    localStorage.removeItem('asia-luxury-restaurant-booking-status');
    localStorage.removeItem('asia-luxury-restaurant-booking-meta');
    refreshBaseHotelBeacons();
    renderOnTripBar();
    renderShortlist();
    if (state.currentProperty && document.getElementById('detail-panel').classList.contains('open')) {
      renderHotelBaseButton(state.currentProperty);
    }
    if (state.currentRestaurant && document.getElementById('detail-panel').classList.contains('open')) {
      renderBookingStatusBox(state.currentRestaurant.id);
    }
    if (window.AsiaLuxuryConcierge && typeof window.AsiaLuxuryConcierge.refreshLanguage === 'function') {
      window.AsiaLuxuryConcierge.refreshLanguage();
    }
  }

  function ensureRegionDetails(region) {
    var regKey = (region && typeof region === 'string') ? region : 'japan-other';
    if (diningState.detailRegionsLoaded[regKey]) return Promise.resolve(true);
    if (diningState.detailChunkPromises[regKey]) return diningState.detailChunkPromises[regKey];

    var url = './dining/details/' + encodeURIComponent(regKey) + '.json?v=' + DINING_DATA_VERSION;
    var p = fetch(url)
      .then(function(res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function(chunk) {
        if (chunk && typeof chunk === 'object') {
          Object.keys(chunk).forEach(function(idKey) {
            var target = diningState.restaurantsById[parseInt(idKey, 10)];
            if (target && chunk[idKey]) {
              Object.assign(target, chunk[idKey]);
              target._detailsLoaded = true;
            }
          });
        }
        diningState.detailRegionsLoaded[regKey] = true;
        return true;
      })
      .catch(function() {
        delete diningState.detailChunkPromises[regKey];
        return false;
      });

    diningState.detailChunkPromises[regKey] = p;
    return p;
  }

  function ensureRestaurantDetails(rOrId) {
    var r = typeof rOrId === 'object' ? rOrId : diningState.restaurantsById[rOrId];
    if (!r) return Promise.resolve(null);
    if (r._detailsLoaded) return Promise.resolve(r);
    return ensureRegionDetails(r.region || 'japan-other').then(function() { return r; });
  }

  function ensureAllDiningDetails() {
    if (diningState.allDetailsPromise) return diningState.allDetailsPromise;
    var regions = DINING_DETAIL_REGIONS.slice();
    diningState.allDetailsPromise = Promise.all(regions.map(function(reg) {
      return ensureRegionDetails(reg);
    })).then(function(results) {
      if (results.some(function(ok) { return !ok; })) {
        diningState.allDetailsPromise = null;
      }
      return results;
    });
    return diningState.allDetailsPromise;
  }

  // ── 21. PUBLIC BRIDGE FOR SCRIPT.JS ───────────────────────────
  window.AsiaLuxuryDining = {
    state: diningState,
    haversineKm: haversineKm,
    formatHumanDistance: formatHumanDistance,
    toggleBaseHotel: toggleBaseHotel,
    setBookingStatus: setBookingStatus,
    setBookingMeta: setBookingMeta,
    getTripSpineLocalState: getTripSpineLocalState,
    applyCloudTripSpine: applyCloudTripSpine,
    clearCloudTripSpineOnSignOut: clearCloudTripSpineOnSignOut,
    ensureRegionDetails: ensureRegionDetails,
    ensureRestaurantDetails: ensureRestaurantDetails,
    ensureAllDiningDetails: ensureAllDiningDetails,
    getDetailRegions: function() { return DINING_DETAIL_REGIONS.slice(); },
    getDiningDataVersion: function() { return DINING_DATA_VERSION; },
    openRestaurantDetail: openRestaurantDetail,
    performToggleDined: performToggleDined,
    buildDiningPassportHTML: buildDiningPassportHTML,
    renderGroupedShortlist: renderGroupedShortlist,
    exportUnifiedShortlist: exportUnifiedShortlist,
    renderUnifiedListOverlay: renderUnifiedListOverlay,
    shouldHideHotelCluster: shouldHideHotelCluster,
    isOnTripMode: function() { return diningState.journeyMode === 'ontrip'; },
    getActiveDiningFilterCount: function() {
      var n = 0;
      if (diningState.journeyMode === 'ontrip') {
        var oc = diningState.onTripChips;
        Object.keys(oc).forEach(function(k) { if (oc[k]) n++; });
        if (diningState.cuisineGroup !== 'all') n++;
        if (diningState.dietaryFilter !== 'all') n++;
        return n;
      }
      if (diningState.tier !== 'all') n++;
      if (diningState.cuisineGroup !== 'all') n++;
      if (diningState.dietaryFilter !== 'all') n++;
      if (diningState.bookingDiff !== 'all') n++;
      if (diningState.hideRegularsOnly) n++;
      if (diningState.dinedOnly) n++;
      return n;
    },
    resetDiningFilters: resetDiningFilters,
    refreshDiningMarkers: renderDiningMarkers,
    onFiltersChanged: function(flyToRegion, hotelCount, hotelBounds) {
      var matchedDining = renderDiningMarkers();
      refreshBaseHotelBeacons();
      renderOnTripSheet();

      // Update unified result count in sidebar footer
      var wrap = document.getElementById('result-count-wrap');
      if (wrap) {
        var t = dt();
        var parts = [];
        if (!shouldHideHotelCluster()) parts.push('<span>' + hotelCount + '</span> ' + escapeHtml(t.hotelsWord));
        if (shouldShowRestaurants()) parts.push('<span>' + matchedDining.length + '</span> ' + escapeHtml(t.tablesWord));
        wrap.innerHTML = escapeHtml(t.showingUnified) + ' ' + parts.join(' \u00B7 ');
      }

      if (flyToRegion) {
        var allPts = hotelBounds ? hotelBounds.slice() : [];
        matchedDining.forEach(function(r) { allPts.push([r.lat, r.lng]); });
        if (allPts.length > 0) {
          map.flyToBounds(L.latLngBounds(allPts), { padding: [60, 60], maxZoom: 12, duration: 0.7 });
        }
      }
    },
    onHotelDetailOpened: function(prop) {
      renderBreadcrumb();
      renderHotelBaseButton(prop);
      renderHotelNearbyDining(prop);
      applySpotlightHalo({ type: 'hotel', id: prop.id, lat: prop.lat, lng: prop.lng });
    },
    onDetailClosed: function() {
      var bookingBoxEl = document.getElementById('detail-booking-status');
      var detailActionsEl = document.getElementById('detail-actions');
      if (detailActionsEl && bookingBoxEl && bookingBoxEl.parentNode && detailActionsEl.parentNode !== bookingBoxEl.parentNode) {
        bookingBoxEl.parentNode.insertBefore(detailActionsEl, bookingBoxEl);
      }
      diningState.breadcrumb = null;
      renderBreadcrumb();
      applySpotlightHalo(null);
      try {
        var clean = new URLSearchParams(window.location.search);
        if (clean.has('restaurant')) {
          clean.delete('restaurant');
          var qs = clean.toString();
          window.history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : ''));
        }
      } catch (e) {}
    },
    onSaveButtonUpdated: function(id) {
      renderBookingStatusBox(id);
    },
    onShortlistChanged: function() {
      renderDiningMarkers();
      refreshBaseHotelBeacons();
    },
    onPinStyleChanged: function() {
      renderDiningMarkers();
      updateDynamicLegend();
    },
    onBasemapChanged: function(styleKey) {
      document.body.classList.toggle('basemap-dark', styleKey === 'fiord' || styleKey === 'satellite');
    },
    ensureVenueVisibleOnMap: function(id) {
      var changed = false;
      if (id >= 10001) {
        var r = diningState.restaurantsById[id];
        if (diningState.journeyMode === 'ontrip') {
          if (r && !matchesRestaurantFilter(r)) {
            diningState.journeyMode = 'plan';
            diningState.entityMode = 'all';
            changed = true;
          }
        } else if (diningState.entityMode === 'hotels') {
          diningState.entityMode = 'all';
          changed = true;
        }
      } else {
        if (diningState.journeyMode === 'ontrip') {
          if (diningState.baseHotelIds.indexOf(id) === -1) {
            diningState.journeyMode = 'plan';
            diningState.entityMode = 'all';
            changed = true;
          }
        } else if (diningState.entityMode === 'dining') {
          diningState.entityMode = 'all';
          changed = true;
        }
      }
      if (changed) {
        syncTopModeControls();
        applyFilters(false);
      }
    },
    pulseSpotlightAt: function(type, id, lat, lng) {
      if (diningState._flySpotlightTimer) {
        clearTimeout(diningState._flySpotlightTimer);
        diningState._flySpotlightTimer = null;
      }
      applySpotlightHalo({ type: type, id: id, lat: lat, lng: lng });
      L.marker([lat, lng], {
        icon: L.divIcon({
          className: 'fly-target-pulse-wrap',
          html: '<div class="fly-target-pulse-ring"></div>',
          iconSize: [52, 52],
          iconAnchor: [26, 26]
        }),
        interactive: false,
        zIndexOffset: 1400
      }).addTo(spotlightLayer);
      diningState._flySpotlightTimer = setTimeout(function() {
        diningState._flySpotlightTimer = null;
        var panel = document.getElementById('detail-panel');
        if (!panel || !panel.classList.contains('open')) {
          applySpotlightHalo(null);
        }
      }, 3600);
    },
    onLanguageChanged: function() {
      syncTopModeControls();
      renderDiningMarkers();
      refreshBaseHotelBeacons();
      renderGroupedShortlist();
      renderStays();
      if (window.AsiaLuxuryPWA && typeof window.AsiaLuxuryPWA.syncOfflineBanner === 'function') {
        window.AsiaLuxuryPWA.syncOfflineBanner();
      }
      if (state.currentRestaurant && document.getElementById('detail-panel').classList.contains('open')) {
        openRestaurantDetail(state.currentRestaurant.id, true);
      } else if (state.currentProperty && document.getElementById('detail-panel').classList.contains('open')) {
        renderHotelBaseButton(state.currentProperty);
        renderHotelNearbyDining(state.currentProperty);
        renderBreadcrumb();
      }
      if (document.getElementById('list-overlay').classList.contains('open')) {
        renderUnifiedListOverlay();
      }
    }
  };

  // Override fitMatchedBounds cleanly to include matched restaurants & anchors
  var _origFitMatchedBounds = window.fitMatchedBounds;
  window.fitMatchedBounds = function() {
    var bounds = [];
    var anchor = getActiveAnchorPoint();
    if (diningState.journeyMode === 'ontrip' && anchor) {
      bounds.push([anchor.lat, anchor.lng]);
      if (diningState.loaded && shouldShowRestaurants()) {
        diningState.restaurants.forEach(function(r) { if (matchesRestaurantFilter(r)) bounds.push([r.lat, r.lng]); });
      }
      if (bounds.length > 1) {
        map.flyToBounds(L.latLngBounds(bounds), { padding: [55, 55], maxZoom: 15, duration: 0.7 });
      } else {
        map.flyTo([anchor.lat, anchor.lng], 14, { duration: 0.7 });
      }
      return;
    }
    if (!shouldHideHotelCluster()) {
      asiaLuxuryProperties.forEach(function(prop) { if (matchesFilter(prop)) bounds.push([prop.lat, prop.lng]); });
    }
    if (diningState.loaded && shouldShowRestaurants()) {
      diningState.restaurants.forEach(function(r) { if (matchesRestaurantFilter(r)) bounds.push([r.lat, r.lng]); });
    }
    if (anchor) bounds.push([anchor.lat, anchor.lng]);
    if (bounds.length > 0) {
      map.flyToBounds(L.latLngBounds(bounds), { padding: [55, 55], maxZoom: 12, duration: 0.7 });
    } else if (_origFitMatchedBounds) {
      _origFitMatchedBounds();
    }
  };

  // ── 22. INITIALIZE & ASYNC LOAD JAPAN DINING & CAFÉ DATASET ───
  var initMapStyle = localStorage.getItem('asia-luxury-map-style-v2') || 'liberty';
  document.body.classList.toggle('basemap-dark', initMapStyle === 'fiord' || initMapStyle === 'satellite');
  var locateToggleBtn = document.getElementById('map-locate-toggle');
  if (locateToggleBtn) {
    locateToggleBtn.onclick = handleMapLocateToggleClick;
  }
  syncTopModeControls();

  function hydrateDiningDataset(data, isFullMonolith) {
    if (!Array.isArray(data)) return;
    diningState.restaurants = data;
    diningState.restaurantsById = {};
    diningState.hotelToNearbyRestaurants = {};

    data.forEach(function(r) {
      if (isFullMonolith) r._detailsLoaded = true;
      diningState.restaurantsById[r.id] = r;
      (r.nearby_hotels || []).forEach(function(nh) {
        var hid = nh.hotel_id;
        if (!diningState.hotelToNearbyRestaurants[hid]) {
          diningState.hotelToNearbyRestaurants[hid] = [];
        }
        diningState.hotelToNearbyRestaurants[hid].push({
          restaurant_id: r.id,
          distance_km: nh.distance_km
        });
      });
    });

    if (isFullMonolith) {
      DINING_DETAIL_REGIONS.forEach(function(reg) { diningState.detailRegionsLoaded[reg] = true; });
    }
  }

  fetch('./dining/japan-index.json?v=' + DINING_DATA_VERSION)
    .then(function(res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function(data) {
      return { data: data, isFull: false };
    })
    .catch(function() {
      return fetch('./restaurants-database-japan.json?v=' + DINING_DATA_VERSION)
        .then(function(res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(function(data) {
          return { data: data, isFull: true };
        });
    })
    .then(function(result) {
      var data = result && result.data;
      if (!Array.isArray(data)) return;
      hydrateDiningDataset(data, Boolean(result && result.isFull));

      // Ensure every Japan hotel has a sorted O(1) reverse proximity list (even beyond precomputed top-8)
      asiaLuxuryProperties.forEach(function(h) {
        if (h.country !== 'Japan') return;
        var existing = diningState.hotelToNearbyRestaurants[h.id] || [];
        var seen = {};
        existing.forEach(function(e) { seen[e.restaurant_id] = true; });
        data.forEach(function(r) {
          if (seen[r.id]) return;
          var d = haversineKm(h.lat, h.lng, r.lat, r.lng);
          if (d <= 5.0) {
            existing.push({ restaurant_id: r.id, distance_km: Math.round(d * 100) / 100 });
          }
        });
        existing.sort(function(a, b) { return a.distance_km - b.distance_km; });
        diningState.hotelToNearbyRestaurants[h.id] = existing;
      });

      diningState.loaded = true;
      var diningCountEl = document.getElementById('seg-dining-count');
      if (diningCountEl) diningCountEl.textContent = String(data.length);
      var hotelsCountEl = document.getElementById('seg-hotels-count');
      if (hotelsCountEl) hotelsCountEl.textContent = String(asiaLuxuryProperties.length);

      syncTopModeControls();
      applyFilters(false);
      renderGroupedShortlist();
      renderStays();
      updateDynamicLegend();

      // Deep link support for ?restaurant=<id>
      try {
        var rParam = new URLSearchParams(window.location.search).get('restaurant');
        if (rParam) {
          var rid = parseInt(rParam, 10);
          if (!isNaN(rid) && diningState.restaurantsById[rid]) {
            setTimeout(function() { openRestaurantDetail(rid, false); }, 250);
          }
        }
      } catch (e) {}
    })
    .catch(function(err) {
      console.error('Failed to load curated dining dataset:', err);
    });
})();
