// ═══════════════════════════════════════════════════════════
//  LANGUAGE DETECTION & I18N
// ═══════════════════════════════════════════════════════════
var LANG = (function() {
  try {
    var urlLang = new URLSearchParams(window.location.search).get('lang');
    if (urlLang === 'zh-TW' || urlLang === 'en') return urlLang;
  } catch (e) {}
  var stored = localStorage.getItem('asia-luxury-lang');
  if (stored === 'zh-TW' || stored === 'en') return stored;
  var lang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
  if (lang.indexOf('zh') === 0 && (lang.indexOf('tw') > -1 || lang.indexOf('hk') > -1 || lang.indexOf('hant') > -1)) {
    return 'zh-TW';
  }
  return 'en';
})();

var i18n = {
  'en': {
    appTitle: 'Asia Luxury Map',
    appSubtitle: 'Hotels \u00B7 Ryokans \u00B7 Michelin & Tabelog Dining',
    tabExplore: 'Explore',
    tabShortlist: 'Shortlist',
    tabStays: 'Stays',
    searchPlaceholder: 'Search hotels, restaurants, \u9280\u5ea7, \u3059\u3057...',
    filterCountry: 'Country',
    filterRegion: 'Region / City',
    filterType: 'Property Type',
    filterProgram: 'Prestige & Card Programs',
    filterChain: 'Hotel Loyalty Chain',
    filterBrand: 'Iconic Luxury Brands',
    brandsBtn: 'Brands',
    brandsPopoverTitle: 'Hotel Brands & Chains',
    brandsLoyaltyLabel: 'Loyalty Programs (Points & Status)',
    brandsIconicLabel: 'Iconic Luxury Brands',
    brandsClear: 'Clear Brands',
    brandsShowPrefix: 'Show',
    brandsHotelsUnit: 'Hotels',
    brandsAvailableAll: 'All Asia hotels',
    brandsAvailableFiltered: 'Available with active filters',
    showing: 'Showing',
    properties: 'properties',
    resetFilters: 'Reset',
    shortlistEmpty: 'No saved properties yet.<br>Tap the heart on any hotel to build your trip shortlist.',
    staysEmpty: 'No stays recorded yet.<br>Open any hotel and tap "Been There" to start tracking your travels.',
    exportCSV: 'Export CSV',
    exportJSON: 'Export JSON',
    beenThere: 'Been There',
    beenThereDone: 'Been There \u2713',
    saveToTrip: 'Save to Trip',
    saved: 'Saved \u2713',
    website: 'Website',
    maps: 'Maps',
    viewDetails: 'View Details \u2192',
    yourRating: 'Your Rating:',
    listButton: 'List',
    propertyList: 'Property List',
    activeFilters: 'Active Filters:',
    clearAll: 'Clear All',
    sortName: 'Sort: Name',
    sortCountry: 'Sort: Country',
    sortMichelin: 'Sort: Michelin Keys',
    sortCity: 'Sort: City',
    sortNewest: 'Sort: Newest',
    sortOldest: 'Sort: Oldest',
    sortMyRating: 'Sort: My Rating',
    propertiesInView: 'properties in view',
    privateOnsen: 'Private Onsen',
    quickOnsen: 'Onsen',
    quickStayed: 'Stayed',
    quick3Keys: '3 Keys',
    quick2Keys: '2 Keys',
    quick1Key: '1 Key',
    quickFHR: 'Amex FHR',
    quickEdit: 'Chase Edit',
    opened: 'Opened',
    newLabel: 'New',
    historicLabel: 'Historic',
    yearsLabel: 'yr',
    hotel: 'Hotel',
    ryokan: 'Ryokan',
    resort: 'Resort',
    staysAcross: 'stays across',
    countryLabel: 'country',
    countriesLabel: 'countries',
    averageRating: 'Average rating:',
    removedShortlist: 'Removed from shortlist',
    savedShortlist: 'Saved to your shortlist!',
    markedVisited: 'Marked as visited! Tap stars below to rate (optional).',
    removedStays: 'Removed from your stays',
    exportedAs: 'Shortlist exported as',
    staysExported: 'Stays exported as',
    showOnMap: 'Show on Map',
    locatedToast: 'Located:',
    noMatch: 'No properties match your filters or current map view.<br>Try zooming out or adjusting filters.',
    legendTitle: 'Legend',
    legendVisited: 'Been There (Stayed)',
    legendMichelin: 'Michelin Key',
    legendFHR: 'Amex FHR',
    legendEdit: 'Chase The Edit',
    legendMulti: 'Multi-Program',
    legendOther: 'Other Luxury',
    michelinKeySingular: 'Michelin Key',
    michelinKeyPlural: 'Michelin Keys',
    otherLuxury: 'Other Luxury',
    independent: 'Independent / Boutique',
    passportKicker: 'Asia Luxury Passport',
    showMyPins: 'Show My Pins on Map',
    showAllPins: 'Show All Hotels',
    nextRankPrefix: 'Next rank:',
    moreStays: 'more',
    maxRankReached: 'Highest collector rank unlocked',
    keysStayed: 'Michelin Keys',
    newCountryPrefix: 'New country unlocked:',
    stayedCountSuffix: 'pinned',
    optionalRatingHint: 'Optional \u2014 tap stars to rate',
    unratedLabel: 'Not rated',
    pinStyleLabel: 'Visited Pin Style',
    pinStylePushpin: 'Pushpin',
    pinStyleSeal: 'Check Seal',
    rankElevated: 'Rank Elevated',
    viewPassport: 'Passport',
    signInGoogle: 'Sign in with Google to Sync',
    signInMulti: 'Sign in to Sync',
    continueWithApple: 'Continue with Apple',
    continueWithGoogle: 'Continue with Google',
    signingIn: 'Signing in...',
    signOut: 'Sign out',
    cloudSynced: 'Cloud synced',
    syncingCloud: 'Syncing...',
    signedInToast: 'Signed in \u00B7 Cloud sync active',
    signedInMergedPrefix: 'Signed in \u00B7 Synced',
    signedInMergedSuffix: 'items to cloud',
    signedOutToast: 'Signed out',
    cloudSyncError: 'Cloud sync failed. Please try again.',
    cloudQuotaError: 'Daily free cloud sync quota reached. Resets at midnight Pacific.',
    authModalStayTitle: 'Save Your Travel Passport',
    authModalShortlistTitle: 'Save Your Trip Shortlist',
    authModalDesc: 'Sign in with Google to keep your stays, ratings, and trip shortlist safely synced across all your devices.',
    authModalDescMulti: 'Sign in with Apple or Google to keep your stays, ratings, and trip shortlist safely synced across all your devices.',
    authContinueDevice: 'Continue on this device only',
    authPopupBlocked: 'Sign-in popup was closed or blocked. Please try again.',
    authAppleNotEnabled: 'Apple Sign-In is not enabled in Firebase Console yet. Enable it under Authentication \u2192 Sign-in method.',
    authAccountExists: 'An account already exists with this email using another sign-in method.',
    cloudBannerTitle: 'Back up to the cloud',
    cloudBannerDesc: 'Sign in with Google to sync across devices.',
    cloudBannerDescMulti: 'Sign in with Apple or Google to sync across devices.',
    cloudBannerBtn: 'Sign in',
    slideToRate: 'Slide to rate',
    shortlistShort: 'Shortlist',
    shortlistedShort: 'Saved',
    ratedToastPrefix: 'Rated'
  },
  'zh-TW': {
    appTitle: '\u4e9e\u6d32\u9802\u7d1a\u9152\u5e97\u5730\u5716',
    appSubtitle: '\u5962\u83ef\u98ef\u5e97 \u00B7 \u6eab\u6cc9\u65c5\u9928 \u00B7 \u7c73\u5176\u6797\u8207\u98df\u3079\u30ed\u30b0\u540d\u5e97',
    tabExplore: '\u63a2\u7d22',
    tabShortlist: '\u6e05\u55ae',
    tabStays: '\u4f4f\u5bbf\u7d00\u9304',
    searchPlaceholder: '\u641c\u5c0b\u98ef\u5e97\u3001\u9910\u5ef3\u3001\u9280\u5ea7\u3001\u58fd\u53f8...',
    filterCountry: '\u570b\u5bb6',
    filterRegion: '\u5340\u57df / \u57ce\u5e02',
    filterType: '\u65c5\u5bbf\u985e\u578b',
    filterProgram: '\u5c0a\u69ae\u79ae\u9047\u8207\u4fe1\u7528\u5361\u8a08\u756b',
    filterChain: '\u9152\u5e97\u96c6\u5718\u6703\u54e1',
    filterBrand: '\u9802\u7d1a\u5962\u83ef\u54c1\u724c',
    brandsBtn: '\u54c1\u724c',
    brandsPopoverTitle: '\u98ef\u5e97\u96c6\u5718\u8207\u54c1\u724c',
    brandsLoyaltyLabel: '\u9152\u5e97\u96c6\u5718\u6703\u54e1\uff08\u9ede\u6578\u8207\u6703\u7c4d\uff09',
    brandsIconicLabel: '\u9802\u7d1a\u5962\u83ef\u54c1\u724c',
    brandsClear: '\u6e05\u9664\u54c1\u724c',
    brandsShowPrefix: '\u986f\u793a',
    brandsHotelsUnit: '\u9593\u98ef\u5e97',
    brandsAvailableAll: '\u4e9e\u6d32\u5168\u90e8\u7cbe\u9078\u98ef\u5e97',
    brandsAvailableFiltered: '\u7b26\u5408\u76ee\u524d\u7be9\u9078\u689d\u4ef6',
    showing: '\u986f\u793a',
    properties: '\u9593\u65c5\u5bbf',
    resetFilters: '\u91cd\u8a2d',
    shortlistEmpty: '\u5c1a\u672a\u5132\u5b58\u4efb\u4f55\u65c5\u5bbf\u3002<br>\u9ede\u64ca\u4efb\u4f55\u9152\u5e97\u7684\u611b\u5fc3\u5716\u793a\u52a0\u5165\u65c5\u884c\u6e05\u55ae\u3002',
    staysEmpty: '\u5c1a\u672a\u8a18\u9304\u4efb\u4f55\u4f4f\u5bbf\u3002<br>\u958b\u555f\u9152\u5e97\u4e26\u9ede\u64ca\u300c\u53bb\u904e\u300d\u958b\u59cb\u8ffd\u8e64\u60a8\u7684\u65c5\u7a0b\u3002',
    exportCSV: '\u532f\u51fa CSV',
    exportJSON: '\u532f\u51fa JSON',
    beenThere: '\u53bb\u904e',
    beenThereDone: '\u53bb\u904e \u2713',
    saveToTrip: '\u52a0\u5165\u6e05\u55ae',
    saved: '\u5df2\u5132\u5b58 \u2713',
    website: '\u5b98\u7db2',
    maps: 'Google \u5730\u5716',
    viewDetails: '\u67e5\u770b\u8a73\u60c5 \u2192',
    yourRating: '\u60a8\u7684\u8a55\u5206\uff1a',
    listButton: '\u6e05\u55ae',
    propertyList: '\u65c5\u5bbf\u6e05\u55ae',
    activeFilters: '\u5df2\u555f\u7528\u7be9\u9078\uff1a',
    clearAll: '\u5168\u90e8\u6e05\u9664',
    sortName: '\u6392\u5e8f\uff1a\u540d\u7a31',
    sortCountry: '\u6392\u5e8f\uff1a\u570b\u5bb6',
    sortMichelin: '\u6392\u5e8f\uff1a\u7c73\u5176\u6797\u661f\u9470',
    sortCity: '\u6392\u5e8f\uff1a\u57ce\u5e02',
    sortNewest: '\u6392\u5e8f\uff1a\u6700\u65b0',
    sortOldest: '\u6392\u5e8f\uff1a\u6700\u820a',
    sortMyRating: '\u6392\u5e8f\uff1a\u6211\u7684\u8a55\u5206',
    propertiesInView: '\u9593\u65c5\u5bbf\u5728\u756b\u9762\u4e2d',
    privateOnsen: '\u79c1\u4eba\u6eab\u6cc9',
    quickOnsen: '\u79c1\u4eba\u6eab\u6cc9',
    quickStayed: '\u53bb\u904e',
    quick3Keys: '3 \u661f\u9470',
    quick2Keys: '2 \u661f\u9470',
    quick1Key: '1 \u661f\u9470',
    quickFHR: 'Amex FHR',
    quickEdit: 'Chase Edit',
    opened: '\u958b\u5e55\u65bc',
    newLabel: '\u65b0\u958b\u5e55',
    historicLabel: '\u7d93\u5178\u540d\u5bbf',
    yearsLabel: '\u5e74',
    hotel: '\u9152\u5e97',
    ryokan: '\u65e5\u5f0f\u65c5\u9928',
    resort: '\u5ea6\u5047\u6751',
    staysAcross: '\u6b21\u4f4f\u5bbf\u904d\u53ca',
    countryLabel: '\u500b\u570b\u5bb6',
    countriesLabel: '\u500b\u570b\u5bb6',
    averageRating: '\u5e73\u5747\u8a55\u5206\uff1a',
    removedShortlist: '\u5df2\u5f9e\u6e05\u55ae\u4e2d\u79fb\u9664',
    savedShortlist: '\u5df2\u5132\u5b58\u5230\u60a8\u7684\u6e05\u55ae\uff01',
    markedVisited: '\u5df2\u6a19\u8a18\u70ba\u53bb\u904e\uff01\u8a55\u5206\u70ba\u9078\u586b\u3002',
    removedStays: '\u5df2\u5f9e\u4f4f\u5bbf\u7d00\u9304\u4e2d\u79fb\u9664',
    exportedAs: '\u6e05\u55ae\u5df2\u532f\u51fa\u70ba',
    staysExported: '\u4f4f\u5bbf\u7d00\u9304\u5df2\u532f\u51fa\u70ba',
    showOnMap: '\u5728\u5730\u5716\u4e0a\u5b9a\u4f4d',
    locatedToast: '\u5df2\u5b9a\u4f4d\uff1a',
    noMatch: '\u6c92\u6709\u65c5\u5bbf\u7b26\u5408\u7be9\u9078\u6216\u76ee\u524d\u5730\u5716\u7bc4\u570d\u3002<br>\u8acb\u5617\u8a66\u7e2e\u5c0f\u5730\u5716\u6216\u8abf\u6574\u7be9\u9078\u3002',
    legendTitle: '\u5716\u4f8b',
    legendVisited: '\u53bb\u904e\uff08\u5df2\u5165\u4f4f\uff09',
    legendMichelin: '\u7c73\u5176\u6797\u661f\u9470',
    legendFHR: 'Amex FHR',
    legendEdit: 'Chase The Edit',
    legendMulti: '\u591a\u9805\u79ae\u9047',
    legendOther: '\u5176\u4ed6\u9802\u7d1a\u9152\u5e97',
    michelinKeySingular: '\u628a\u7c73\u5176\u6797\u661f\u9470',
    michelinKeyPlural: '\u628a\u7c73\u5176\u6797\u661f\u9470',
    otherLuxury: '\u5176\u4ed6\u9802\u7d1a\u9152\u5e97',
    independent: '\u7368\u7acb / \u7cbe\u54c1\u9152\u5e97',
    passportKicker: '\u4e9e\u6d32\u5962\u83ef\u65c5\u5bbf\u8b77\u7167',
    showMyPins: '\u5728\u5730\u5716\u986f\u793a\u6211\u7684\u8db3\u8de1',
    showAllPins: '\u986f\u793a\u5168\u90e8\u9152\u5e97',
    nextRankPrefix: '\u4e0b\u4e00\u7b49\u7d1a\uff1a',
    moreStays: '\u9593\u9054\u6210',
    maxRankReached: '\u5df2\u89e3\u9396\u6700\u9ad8\u6536\u85cf\u5bb6\u7b49\u7d1a',
    keysStayed: '\u7c73\u5176\u6797\u661f\u9470',
    newCountryPrefix: '\u89e3\u9396\u65b0\u570b\u5bb6\uff1a',
    stayedCountSuffix: '\u9593\u5df2\u6536\u96c6',
    optionalRatingHint: '\u9078\u586b\uff1a\u9ede\u64ca\u661f\u661f\u8a55\u5206',
    unratedLabel: '\u672a\u8a55\u5206',
    pinStyleLabel: '\u53bb\u904e\u5716\u91dd\u6a23\u5f0f',
    pinStylePushpin: '\u5716\u91dd',
    pinStyleSeal: '\u5370\u7ae0',
    rankElevated: '\u7b49\u7d1a\u6649\u5347',
    viewPassport: '\u8b77\u7167',
    signInGoogle: '\u4f7f\u7528 Google \u767b\u5165\u4ee5\u540c\u6b65\u96f2\u7aef',
    signInMulti: '\u767b\u5165\u4ee5\u540c\u6b65\u96f2\u7aef',
    continueWithApple: '\u4f7f\u7528 Apple \u5e33\u865f\u7e7c\u7e8c',
    continueWithGoogle: '\u4f7f\u7528 Google \u5e33\u865f\u7e7c\u7e8c',
    signingIn: '\u767b\u5165\u4e2d...',
    signOut: '\u767b\u51fa',
    cloudSynced: '\u5df2\u540c\u6b65\u96f2\u7aef',
    syncingCloud: '\u540c\u6b65\u4e2d...',
    signedInToast: '\u5df2\u767b\u5165 \u00B7 \u96f2\u7aef\u540c\u6b65\u5df2\u555f\u7528',
    signedInMergedPrefix: '\u5df2\u767b\u5165 \u00B7 \u5df2\u540c\u6b65',
    signedInMergedSuffix: '\u7b46\u7d00\u9304\u81f3\u96f2\u7aef',
    signedOutToast: '\u5df2\u767b\u51fa',
    cloudSyncError: '\u96f2\u7aef\u540c\u6b65\u5931\u6557\uff0c\u8acb\u7a0d\u5f8c\u518d\u8a66\u3002',
    cloudQuotaError: '\u5df2\u9054\u6bcf\u65e5\u514d\u8cbb\u96f2\u7aef\u914d\u984d\uff0c\u5c07\u65bc\u592a\u5e73\u6d0b\u6642\u9593\u5348\u591c\u91cd\u7f6e\u3002',
    authModalStayTitle: '\u5132\u5b58\u60a8\u7684\u65c5\u5bbf\u8b77\u7167',
    authModalShortlistTitle: '\u5132\u5b58\u60a8\u7684\u65c5\u884c\u6e05\u55ae',
    authModalDesc: '\u4f7f\u7528 Google \u767b\u5165\uff0c\u5c07\u60a8\u7684\u53bb\u904e\u7d00\u9304\u3001\u8a55\u5206\u8207\u65c5\u884c\u6e05\u55ae\u5b89\u5168\u540c\u6b65\u81f3\u96f2\u7aef\uff0c\u8de8\u88dd\u7f6e\u96a8\u6642\u67e5\u770b\u3002',
    authModalDescMulti: '\u4f7f\u7528 Apple \u6216 Google \u767b\u5165\uff0c\u5c07\u60a8\u7684\u53bb\u904e\u7d00\u9304\u3001\u8a55\u5206\u8207\u65c5\u884c\u6e05\u55ae\u5b89\u5168\u540c\u6b65\u81f3\u96f2\u7aef\uff0c\u8de8\u88dd\u7f6e\u96a8\u6642\u67e5\u770b\u3002',
    authContinueDevice: '\u50c5\u5728\u6b64\u88dd\u7f6e\u66ab\u5b58',
    authPopupBlocked: '\u767b\u5165\u8996\u7a97\u5df2\u95dc\u9589\u6216\u88ab\u5c01\u9396\uff0c\u8acb\u518d\u8a66\u4e00\u6b21\u3002',
    authAppleNotEnabled: '\u5c1a\u672a\u5728 Firebase \u63a7\u5236\u53f0\u555f\u7528 Apple \u767b\u5165\uff0c\u8acb\u5148\u65bc Authentication \u555f\u7528 Apple \u767b\u5165\u65b9\u5f0f\u3002',
    authAccountExists: '\u6b64\u96fb\u5b50\u90f5\u4ef6\u5df2\u4f7f\u7528\u5176\u4ed6\u767b\u5165\u65b9\u5f0f\u8a3b\u518a\uff0c\u8acb\u6539\u7528\u539f\u767b\u5165\u65b9\u5f0f\u3002',
    cloudBannerTitle: '\u5099\u4efd\u4e26\u540c\u6b65\u81f3\u96f2\u7aef',
    cloudBannerDesc: '\u767b\u5165 Google \u5e33\u865f\u5373\u53ef\u8de8\u88dd\u7f6e\u4fdd\u5b58\u60a8\u7684\u7d00\u9304\u3002',
    cloudBannerDescMulti: '\u767b\u5165 Apple \u6216 Google \u5e33\u865f\u5373\u53ef\u8de8\u88dd\u7f6e\u4fdd\u5b58\u60a8\u7684\u7d00\u9304\u3002',
    cloudBannerBtn: '\u767b\u5165',
    slideToRate: '\u6ed1\u52d5\u8a55\u5206',
    shortlistShort: '\u52a0\u5165\u6e05\u55ae',
    shortlistedShort: '\u5df2\u5132\u5b58',
    ratedToastPrefix: '\u5df2\u8a55\u5206'
  }
};

function getT() { return i18n[LANG] || i18n['en']; }
// ── Bilingual Property Helpers (EN / zh-TW) ──────────────
var COUNTRY_ZH = {
  'Japan': '\u65e5\u672c', 'Thailand': '\u6cf0\u570b', 'Singapore': '\u65b0\u52a0\u5761',
  'South Korea': '\u97d3\u570b', 'Indonesia': '\u5370\u5c3c', 'Malaysia': '\u99ac\u4f86\u897f\u4e9e',
  'Taiwan': '\u53f0\u7063', 'Vietnam': '\u8d8a\u5357', 'Philippines': '\u83f2\u5f8b\u8cd3',
  'Cambodia': '\u67ec\u57d4\u5be8', 'Laos': '\u5bee\u570b', 'Bhutan': '\u4e0d\u4e39'
};
var REGION_ZH = {
  'japan-tokyo': '\u6771\u4eac', 'japan-kyoto': '\u4eac\u90fd', 'japan-osaka': '\u5927\u962a',
  'japan-hakone': '\u7bb1\u6839\u8207\u5bcc\u58eb\u5c71', 'japan-hokkaido': '\u5317\u6d77\u9053',
  'japan-okinawa': '\u6c96\u7e69', 'japan-kyushu': '\u4e5d\u5dde', 'japan-other': '\u65e5\u672c\u5176\u4ed6',
  'korea-seoul': '\u9996\u723e', 'korea-busan': '\u91dc\u5c71', 'korea-jeju': '\u6fdf\u5dde',
  'korea-other': '\u97d3\u570b\u5176\u4ed6', 'singapore': '\u65b0\u52a0\u5761',
  'thailand-bangkok': '\u66fc\u8c37', 'thailand-phuket': '\u666e\u5409\u5cf6',
  'thailand-chiangmai': '\u6e05\u9081', 'thailand-samui': '\u8607\u7f8e\u5cf6',
  'thailand-krabi': '\u5580\u6bd4', 'thailand-phangnga': '\u6500\u7259\u7063',
  'thailand-huahin': '\u83ef\u6b23', 'thailand-chiangrai': '\u6e05\u840a',
  'thailand-other': '\u6cf0\u570b\u5176\u4ed6', 'indonesia-bali': '\u5cc7\u91cc\u5cf6',
  'indonesia-jakarta': '\u96c5\u52a0\u9054', 'indonesia-jogja': '\u65e5\u60f9',
  'indonesia-sumbawa': '\u677e\u5df4\u54c7\u5cf6', 'vietnam-hcmc': '\u80e1\u5fd7\u660e\u5e02',
  'vietnam-hanoi': '\u6cb3\u5167', 'vietnam-danang': '\u5cf4\u6e2f', 'vietnam-hoian': '\u6703\u5b89',
  'vietnam-ninavan': '\u5be7\u96f2\u7063 / \u6c38\u7199\u7063', 'vietnam-condao': '\u5d11\u5d19\u5cf6',
  'vietnam-baria': '\u5ddd\u5d11 / \u982d\u9813', 'malaysia-kuala-lumpur': '\u5409\u9686\u5761',
  'malaysia-langkawi': '\u862d\u5361\u5a01', 'malaysia-penang': '\u6ab3\u57ce',
  'malaysia-johor': '\u8fea\u6c99\u9b6f\u6d77\u5cb8', 'philippines-manila': '\u99ac\u5c3c\u62c9',
  'philippines-cebu': '\u5bbf\u9727', 'philippines-elnido': '\u611b\u59ae\u5cf6',
  'philippines-sipalay': '\u897f\u5e15\u840a', 'taipei': '\u53f0\u7063\u5168\u5340',
  'cambodia-phnompenh': '\u91d1\u908a', 'cambodia-siemreap': '\u66b9\u7c92',
  'cambodia-krabey': '\u514b\u62c9\u8c9d\u5cf6', 'laos-luangprabang': '\u9f8d\u5761\u90a6',
  'bhutan': '\u4e0d\u4e39'
};
function getPropName(p) {
  if (LANG === 'zh-TW' && p.nameZh) {
    var zh = p.nameZh.trim();
    var en = (p.name || '').trim();
    if (!en || zh.toLowerCase() === en.toLowerCase()) return zh;
    if (zh.toLowerCase().indexOf(en.toLowerCase()) !== -1 || /\([A-Za-z0-9]/.test(zh)) return zh;
    return zh + ' (' + en + ')';
  }
  return p.name;
}
function getPropCity(p) { return (LANG === 'zh-TW' && p.cityZh) ? p.cityZh : p.city; }
function getPropCountry(p) { return (LANG === 'zh-TW' && (p.countryZh || COUNTRY_ZH[p.country])) ? (p.countryZh || COUNTRY_ZH[p.country]) : p.country; }
function getPropHighlight(p) { return (LANG === 'zh-TW' && p.highlightZh) ? p.highlightZh : p.highlight; }


function toggleLanguage() {
  LANG = LANG === 'en' ? 'zh-TW' : 'en';
  localStorage.setItem('asia-luxury-lang', LANG);
  applyLanguage();
  renderFilters();
  applyFilters();
  renderShortlist();
  renderStays();
  if (state.currentProperty && document.getElementById('detail-panel').classList.contains('open')) {
    openDetail(state.currentProperty.id, true);
  }
  if (document.getElementById('list-overlay').classList.contains('open')) renderListOverlay();
  refreshOpenMapQuickMenu();
}

function setLanguage(targetLang) {
  if (targetLang !== 'en' && targetLang !== 'zh-TW') return;
  if (LANG === targetLang) return;
  toggleLanguage();
}
window.setLanguage = setLanguage;

// ═══════════════════════════════════════════════════════════
//  APP STATE
// ═══════════════════════════════════════════════════════════
var state = {
  filters: {
    country: new Set(),
    region: new Set(),
    type: new Set(),
    program: new Set(),
    chain: new Set(),
    brand: new Set(),
    onsenOnly: false,
    stayedOnly: false,
    travelMonth: 0,
    primeMonthOnly: false
  },
  sectionOpen: {
    country: true,
    region: false,
    type: false,
    program: true,
    chain: true,
    brand: false
  },
  searchQuery: '',
  shortlist: JSON.parse(localStorage.getItem('asia-luxury-shortlist') || '[]'),
  stays: JSON.parse(localStorage.getItem('asia-luxury-stays') || '{}'),
  pinStyle: localStorage.getItem('asia-luxury-pin-style') || 'pushpin',
  markers: {},
  currentProperty: null,
  user: null,
  guestMode: false,
  syncingCloud: false,
  pendingAuthAction: null
};

// ═══════════════════════════════════════════════════════════
//  MAP SETUP (CartoDB Voyager — clean editorial cartography)
// ═══════════════════════════════════════════════════════════
var map = L.map('map', {
  center: [16.0, 114.0],
  zoom: 4,
  minZoom: 3,
  maxZoom: 16,
  maxBounds: [[-85, -180], [85, 180]],
  maxBoundsViscosity: 0.8,
  zoomControl: false,
  tap: true,
  bounceAtZoomLimits: false
});

var currentBaseLayers = [];
var rawSavedMapStyle = localStorage.getItem('asia-luxury-map-style-v2');
var savedMapStyle = (!rawSavedMapStyle || rawSavedMapStyle === 'street' || rawSavedMapStyle === 'voyager' || rawSavedMapStyle === 'carto-light')
  ? 'liberty'
  : rawSavedMapStyle;

function setMapStyle(styleKey) {
  currentBaseLayers.forEach(function(lyr) {
    if (map.hasLayer(lyr)) map.removeLayer(lyr);
  });
  currentBaseLayers = [];

  if (styleKey === 'street' || styleKey === 'voyager' || styleKey === 'carto-light') {
    styleKey = 'liberty';
  }

  var vectorStyles = {
    liberty: 'https://tiles.openfreemap.org/styles/liberty',
    bright: 'https://tiles.openfreemap.org/styles/bright',
    positron: 'https://tiles.openfreemap.org/styles/positron',
    fiord: 'https://tiles.openfreemap.org/styles/fiord'
  };

  if (vectorStyles[styleKey] && typeof L.maplibreGL === 'function') {
    try {
      var glLayer = L.maplibreGL({
        style: vectorStyles[styleKey],
        attribution: '&copy; <a href="https://openfreemap.org" target="_blank">OpenFreeMap</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OSM</a>'
      }).addTo(map);
      currentBaseLayers.push(glLayer);
      localStorage.setItem('asia-luxury-map-style-v2', styleKey);
      document.body.classList.toggle('basemap-dark', styleKey === 'fiord' || styleKey === 'satellite');
      if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.onBasemapChanged) {
        window.AsiaLuxuryDining.onBasemapChanged(styleKey);
      }
      // Recover automatically if iOS WebKit / Safari evicts the WebGL context
      try {
        var glMap = glLayer.getMaplibreMap && glLayer.getMaplibreMap();
        var glCanvas = glMap && glMap.getCanvas && glMap.getCanvas();
        if (glCanvas) {
          glCanvas.addEventListener('webglcontextlost', function(ev) {
            ev.preventDefault();
            setTimeout(function() {
              try {
                var curStyle = localStorage.getItem('asia-luxury-map-style-v2') || 'liberty';
                setMapStyle(curStyle);
                map.invalidateSize();
              } catch (e) {
                setMapStyle('esri');
              }
            }, 250);
          }, false);
        }
      } catch (e) {}
      return;
    } catch (err) {
      styleKey = 'esri';
    }
  }

  if (styleKey === 'satellite') {
    var sat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri &mdash; World Imagery',
      maxZoom: 18
    }).addTo(map);
    var labels = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      pane: 'overlayPane'
    }).addTo(map);
    currentBaseLayers.push(sat, labels);
  } else {
    styleKey = 'esri';
    var esriStreet = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri',
      maxZoom: 18
    }).addTo(map);
    currentBaseLayers.push(esriStreet);
  }
  localStorage.setItem('asia-luxury-map-style-v2', styleKey);
  document.body.classList.toggle('basemap-dark', styleKey === 'fiord' || styleKey === 'satellite');
  if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.onBasemapChanged) {
    window.AsiaLuxuryDining.onBasemapChanged(styleKey);
  }
}

function recoverMapCanvasOnResume() {
  try {
    map.invalidateSize();
    var needsRebuild = false;
    currentBaseLayers.forEach(function(lyr) {
      if (lyr && typeof lyr.getMaplibreMap === 'function') {
        try {
          var glMap = lyr.getMaplibreMap();
          var canvas = glMap && glMap.getCanvas && glMap.getCanvas();
          var gl = canvas && (canvas.getContext('webgl2') || canvas.getContext('webgl'));
          if (gl && typeof gl.isContextLost === 'function' && gl.isContextLost()) {
            needsRebuild = true;
          } else if (glMap) {
            glMap.resize();
          }
        } catch (e) {}
      }
    });
    if (needsRebuild) {
      setMapStyle(localStorage.getItem('asia-luxury-map-style-v2') || 'liberty');
    }
  } catch (e) {}
}

map.on('resize', function() {
  currentBaseLayers.forEach(function(lyr) {
    if (lyr && typeof lyr.getMaplibreMap === 'function') {
      try { lyr.getMaplibreMap().resize(); } catch (e) {}
    }
  });
});

document.addEventListener('visibilitychange', function() {
  if (!document.hidden) {
    setTimeout(recoverMapCanvasOnResume, 120);
  }
});
window.addEventListener('pageshow', function() {
  setTimeout(recoverMapCanvasOnResume, 120);
});

setMapStyle(savedMapStyle);
var styleSelectEl = document.getElementById('map-style-select');
if (styleSelectEl) {
  styleSelectEl.value = savedMapStyle;
  styleSelectEl.addEventListener('change', function(e) {
    setMapStyle(e.target.value);
  });
}

L.control.zoom({ position: 'topright' }).addTo(map);

var markerClusterGroup = L.markerClusterGroup({
  maxClusterRadius: 58,
  disableClusteringAtZoom: 13,
  spiderfyOnMaxZoom: true,
  showCoverageOnHover: false,
  iconCreateFunction: function(cluster) {
    var count = cluster.getChildCount();
    var visitedCount = 0;
    cluster.getAllChildMarkers().forEach(function(m) {
      if (m && m.propertyId && state.stays[m.propertyId]) visitedCount++;
    });
    var size = 'small';
    var px = 38;
    if (count > 25) { size = 'large'; px = 50; }
    else if (count > 9) { size = 'medium'; px = 44; }
    var isPushpin = state.pinStyle === 'pushpin';
    var extraClass = '';
    if (visitedCount > 0) {
      extraClass = visitedCount === count ? ' has-visited all-visited' : ' has-visited';
      if (isPushpin) extraClass += ' pin-pushpin';
    }
    var badgeHTML = visitedCount > 0
      ? '<span class="cluster-visited-badge' + (isPushpin ? ' is-pushpin' : '') + '" title="' + visitedCount + ' visited">' +
        (isPushpin ? '<i class="fas fa-thumbtack" style="font-size:7px;"></i>' : '\u2713') + visitedCount + '</span>'
      : '';
    return L.divIcon({
      html: '<div><span>' + count + '</span>' + badgeHTML + '</div>',
      className: 'marker-cluster marker-cluster-' + size + extraClass,
      iconSize: L.point(px, px)
    });
  }
});
map.addLayer(markerClusterGroup);

// ═══════════════════════════════════════════════════════════
//  SEARCH ALIASES (EN + JA + ZH)
// ═══════════════════════════════════════════════════════════
var searchAliases = {
  "japan-tokyo": ["\u6771\u4eac","\u4e1c\u4eac","tokyo","\u3057\u3093\u3058\u3085\u304f","\u65b0\u5bbf","\u304e\u3093\u3056","\u9280\u5ea7","\u516d\u672c\u6728","\u864e\u30ce\u9580","\u4e38\u306e\u5185","\u5927\u624b\u753a","\u6e0b\u8c37","\u54c1\u5ddd","\u8d64\u5742","\u6c50\u7559","\u65e5\u672c\u6a4b","\u8868\u53c2\u9053"],
  "japan-kyoto": ["\u4eac\u90fd","kyoto","\u7947\u5712","\u5d50\u5c71","\u9d28\u5ddd","\u6e05\u6c34\u5bfa","\u91d1\u95a3\u5bfa","\u6771\u5c71"],
  "japan-osaka": ["\u5927\u962a","osaka","\u6885\u7530","\u96e3\u6ce2","\u5fc3\u658e\u6a4b","\u5802\u5cf6"],
  "japan-hakone": ["\u7bb1\u6839","hakone","\u5bcc\u58eb\u5c71","fuji","\u6cb3\u53e3\u6e56","kawaguchiko","\u4f0a\u8c46","izu","\u5f37\u7f85","gora","\u4ed9\u77f3\u539f"],
  "japan-hokkaido": ["\u5317\u6d77\u9053","hokkaido","\u30cb\u30bb\u30b3","niseko","\u672d\u5e4c","sapporo","\u30c8\u30de\u30e0","tomamu","\u767b\u5225","noboribetsu","\u51fd\u9928","hakodate"],
  "japan-okinawa": ["\u6c96\u7e04","\u51b2\u7ef3","okinawa","\u90a3\u8987","naha","\u77f3\u57a3","ishigaki","\u5bae\u53e4\u5cf6","miyakojima","\u7af9\u5bcc","taketomi","\u6069\u7d0d","onna"],
  "japan-kyushu": ["\u4e5d\u5dde","kyushu","\u798f\u5ca1","fukuoka","\u535a\u591a","\u5225\u5e9c","beppu","\u7531\u5e03\u9662","yufuin","\u9ed2\u5ddd","kurokawa","\u718a\u672c","\u9577\u5d0e","\u9e7f\u5152\u5cf6","\u9ad8\u5343\u7a42","\u4e94\u5cf6"],
  "japan-other": ["\u65e5\u5149","nikko","\u5948\u826f","nara","\u76f4\u5cf6","naoshima","\u8efd\u4e95\u6fa4","karuizawa","\u4f0a\u52e2\u5fd7\u6469","\u71b1\u6d77","atami","\u9759\u5ca1","\u5e83\u5cf6","\u9ad8\u5c71","\u91d1\u6fa4","kanazawa"],
  "singapore": ["\u65b0\u52a0\u5761","singapore","marina bay","\u6ff1\u6d77\u7063","orchard","\u70cf\u7bc0\u8def","sentosa","\u8056\u6dd8\u6c99"],
  "thailand-bangkok": ["\u66fc\u8c37","bangkok","chao phraya","\u6e44\u5357\u6cb3","sukhumvit"],
  "thailand-phuket": ["\u666e\u5409","phuket"],
  "thailand-chiangmai": ["\u6e05\u9081","chiang mai"],
  "thailand-samui": ["\u8607\u7f8e\u5cf6","\u8607\u6885\u5cf6","\u82cf\u6885\u5c9b","koh samui","samui"],
  "thailand-krabi": ["\u5580\u6bd4","\u7532\u7c73","krabi"],
  "thailand-phangnga": ["\u6500\u7259","phang nga"],
  "indonesia-bali": ["\u5cc7\u91cc\u5cf6","\u5df4\u5398\u5c9b","bali","\u70cf\u5e03","ubud","seminyak","jimbaran","canggu","uluwatu","nusa dua"],
  "indonesia-jogja": ["\u65e5\u60f9","borobudur","yogyakarta"],
  "indonesia-sumbawa": ["\u677e\u5df4\u54c7","sumbawa"],
  "vietnam-hcmc": ["\u80e1\u5fd7\u660e\u5e02","ho chi minh","saigon","\u897f\u8ca2"],
  "vietnam-hanoi": ["\u6cb3\u5167","\u6cb3\u5185","hanoi"],
  "vietnam-hoian": ["\u6703\u5b89","\u4f1a\u5b89","hoi an"],
  "vietnam-danang": ["\u5cf4\u6e2f","da nang"],
  "vietnam-ninavan": ["\u5be7\u96f2\u7063","\u6c38\u7199\u7063","\u5be7\u51e1\u7063","ninh van","vinh hy","nha trang"],
  "vietnam-condao": ["\u5d11\u5d19","con dao"],
  "vietnam-baria": ["\u982d\u9813","ho tram"],
  "malaysia-kuala-lumpur": ["\u5409\u9686\u5761","kuala lumpur"],
  "malaysia-langkawi": ["\u862d\u5361\u5a01","\u5170\u5361\u5a01","langkawi"],
  "philippines-manila": ["\u99ac\u5c3c\u62c9","manila","makati"],
  "philippines-cebu": ["\u5bbf\u9727","\u5bbf\u52a1","cebu","mactan"],
  "philippines-elnido": ["\u611b\u59ae\u5cf6","\u7231\u59ae\u5c9b","el nido","palawan"],
  "taipei": ["\u53f0\u7063","\u81fa\u7063","taiwan","\u53f0\u5317","\u81fa\u5317","taipei","\u8c37\u95dc","\u53f0\u4e2d","\u65e5\u6708\u6f6d","\u5357\u6295","\u65b0\u7af9","\u9ad8\u96c4","kaohsiung","\u58be\u4e01","\u5c4f\u6771"],
  "cambodia-phnompenh": ["\u91d1\u908a","phnom penh"],
  "cambodia-siemreap": ["\u66b9\u7c92","\u5433\u54e5","siem reap"],
  "cambodia-krabey": ["krabey","koh rong"],
  "laos-luangprabang": ["\u9f8d\u5761\u90a6","\u7405\u52c3\u62c9\u90a6","luang prabang"],
  "bhutan": ["\u4e0d\u4e39","bhutan","paro","thimphu"]
};

var regionLabelMap = {
  'japan-tokyo': 'Tokyo',
  'japan-kyoto': 'Kyoto',
  'japan-osaka': 'Osaka',
  'japan-hakone': 'Hakone & Mt. Fuji',
  'japan-hokkaido': 'Hokkaido',
  'japan-okinawa': 'Okinawa',
  'japan-kyushu': 'Kyushu',
  'japan-other': 'Japan Other',
  'korea-seoul': 'Seoul',
  'korea-busan': 'Busan',
  'korea-jeju': 'Jeju',
  'korea-other': 'South Korea Other',
  'singapore': 'Singapore',
  'thailand-bangkok': 'Bangkok',
  'thailand-phuket': 'Phuket',
  'thailand-chiangmai': 'Chiang Mai',
  'thailand-samui': 'Koh Samui',
  'thailand-krabi': 'Krabi',
  'thailand-phangnga': 'Phang Nga',
  'thailand-huahin': 'Hua Hin',
  'thailand-chiangrai': 'Chiang Rai',
  'thailand-other': 'Thailand Other',
  'indonesia-bali': 'Bali',
  'indonesia-jakarta': 'Jakarta',
  'indonesia-jogja': 'Yogyakarta',
  'indonesia-sumbawa': 'Sumbawa',
  'vietnam-hcmc': 'Ho Chi Minh City',
  'vietnam-hanoi': 'Hanoi',
  'vietnam-danang': 'Da Nang',
  'vietnam-hoian': 'Hoi An',
  'vietnam-ninavan': 'Ninh Van Bay',
  'vietnam-condao': 'Con Dao',
  'vietnam-baria': 'Ho Tram / Ba Ria',
  'malaysia-kuala-lumpur': 'Kuala Lumpur',
  'malaysia-langkawi': 'Langkawi',
  'malaysia-penang': 'Penang',
  'malaysia-johor': 'Desaru Coast',
  'philippines-manila': 'Manila',
  'philippines-cebu': 'Cebu',
  'philippines-elnido': 'El Nido',
  'philippines-sipalay': 'Sipalay',
  'taipei': 'Taiwan (All Cities)',
  'cambodia-phnompenh': 'Phnom Penh',
  'cambodia-siemreap': 'Siem Reap',
  'cambodia-krabey': 'Krabey Island',
  'laos-luangprabang': 'Luang Prabang',
  'bhutan': 'Bhutan'
};

function formatRegionLabel(slug) {
  if (LANG === 'zh-TW' && REGION_ZH[slug]) return REGION_ZH[slug];
  if (regionLabelMap[slug]) return regionLabelMap[slug];
  return slug.split('-').map(function(w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' ');
}

function getFilterSections() {
  var t = getT();

  // Compute counts across full DB
  var countryCounts = {}, regionCounts = {}, typeCounts = {}, progCounts = {}, chainCounts = {}, brandCounts = {};
  var regionCountries = {};
  asiaLuxuryProperties.forEach(function(p) {
    countryCounts[p.country] = (countryCounts[p.country] || 0) + 1;
    regionCounts[p.region] = (regionCounts[p.region] || 0) + 1;
    if (!regionCountries[p.region]) regionCountries[p.region] = new Set();
    regionCountries[p.region].add(p.country);
    typeCounts[p.type] = (typeCounts[p.type] || 0) + 1;
    (p.programs || []).forEach(function(pr) { progCounts[pr] = (progCounts[pr] || 0) + 1; });
    if (p.michelinKeys === 3) progCounts['michelin-3'] = (progCounts['michelin-3'] || 0) + 1;
    if (p.michelinKeys === 2) progCounts['michelin-2'] = (progCounts['michelin-2'] || 0) + 1;
    if (p.michelinKeys === 1) progCounts['michelin-1'] = (progCounts['michelin-1'] || 0) + 1;
    (p.chains || []).forEach(function(c) { chainCounts[c] = (chainCounts[c] || 0) + 1; });
    var bKey = getPropertyBrand(p);
    if (bKey) brandCounts[bKey] = (brandCounts[bKey] || 0) + 1;
  });

  var countryOrder = ['Japan','Thailand','Singapore','South Korea','Indonesia','Malaysia','Taiwan','Vietnam','Philippines','Cambodia','Laos','Bhutan'];
  var countryOpts = countryOrder
    .filter(function(c) { return countryCounts[c] > 0; })
    .map(function(c) { return { value: c, label: (LANG === 'zh-TW' && COUNTRY_ZH[c]) ? COUNTRY_ZH[c] : c, count: countryCounts[c], color: '' }; });

  // Narrow Region options when Country filter is active
  var regionSlugs = Object.keys(regionCounts).filter(function(slug) {
    if (state.filters.country.size === 0) return true;
    var ok = false;
    state.filters.country.forEach(function(c) {
      if (regionCountries[slug] && regionCountries[slug].has(c)) ok = true;
    });
    return ok;
  }).sort(function(a, b) { return (regionCounts[b] || 0) - (regionCounts[a] || 0); });

  var regionOpts = regionSlugs.map(function(slug) {
    return { value: slug, label: formatRegionLabel(slug), count: regionCounts[slug], color: '' };
  });

  var brandOpts = LUXURY_BRANDS.map(function(b) {
    return { value: b.key, label: LANG === 'zh-TW' ? b.zh : b.en, count: brandCounts[b.key] || 0, color: '' };
  }).filter(function(o) { return o.count > 0; });

  return [
    { key: 'country', title: t.filterCountry, options: countryOpts },
    { key: 'region', title: t.filterRegion, options: regionOpts },
    {
      key: 'program',
      title: t.filterProgram,
      options: [
        { value: 'michelin-key', label: t.legendMichelin, count: progCounts['michelin-key'] || 0, color: 'gold' },
        { value: 'amex-fhr', label: 'Amex FHR', count: progCounts['amex-fhr'] || 0, color: 'navy' },
        { value: 'chase-edit', label: 'Chase The Edit', count: progCounts['chase-edit'] || 0, color: 'emerald' },
        { value: 'other-luxury', label: t.otherLuxury, count: progCounts['other-luxury'] || 0, color: 'slate' }
      ]
    },
    {
      key: 'chain',
      title: t.filterChain,
      options: CHAIN_ORDER.map(function(ck) {
        return { value: ck, label: getChainLabel(ck), count: chainCounts[ck] || 0, color: '' };
      }).filter(function(o) { return o.count > 0; })
    },
    {
      key: 'brand',
      title: t.filterBrand,
      options: brandOpts
    },
    {
      key: 'type',
      title: t.filterType,
      options: [
        { value: 'hotel', label: t.hotel, count: typeCounts['hotel'] || 0, color: '' },
        { value: 'ryokan', label: t.ryokan, count: typeCounts['ryokan'] || 0, color: '' },
        { value: 'resort', label: t.resort, count: typeCounts['resort'] || 0, color: '' }
      ].filter(function(o) { return o.count > 0; })
    }
  ];
}

// ═══════════════════════════════════════════════════════════
//  MARKER HELPERS
// ═══════════════════════════════════════════════════════════
function getMarkerColor(prop) {
  var hasMichelin = prop.programs.indexOf('michelin-key') !== -1;
  var hasFHR = prop.programs.indexOf('amex-fhr') !== -1;
  var hasEdit = prop.programs.indexOf('chase-edit') !== -1;
  var programCount = [hasMichelin, hasFHR, hasEdit].filter(Boolean).length;
  if (programCount >= 2) return { color: '#6D3BB8', icon: 'star' };
  if (hasMichelin) return { color: '#B69140', icon: 'key' };
  if (hasFHR) return { color: '#142038', icon: '' };
  if (hasEdit) return { color: '#0A6C4D', icon: '' };
  return { color: '#5B6475', icon: '' };
}

function createMarkerIcon(prop, justStamped) {
  var stay = state.stays[prop.id];
  var extraSvgStyle = '';
  if (state.filters.travelMonth > 0 && seasonalIndex[String(prop.id)]) {
    var mRating = seasonalIndex[String(prop.id)].r[state.filters.travelMonth - 1];
    if (mRating === 3) extraSvgStyle = 'filter:drop-shadow(0 0 6px rgba(182,145,64,.95));';
    else if (mRating <= 1) extraSvgStyle = 'opacity:0.45;';
  }

  // Visited "Been There" marker: Luxury Ruby-Lacquer Travel Pushpin (default) OR Brushed-Gold Check Seal
  if (stay) {
    var gid = 'v' + prop.id;
    var isFiveStar = (stay.rating || 0) >= 5;

    if (state.pinStyle === 'pushpin') {
      var capStar = isFiveStar
        ? '<path d="M20 7.2 L20.9 9.5 L23.2 10.4 L20.9 11.3 L20 13.6 L19.1 11.3 L16.8 10.4 L19.1 9.5 Z" fill="#FFF7DE" stroke="#7C5C14" stroke-width="0.6"/>'
        : '';
      var pushpinSvg =
        '<span class="pin-svg-wrap">' +
        (justStamped ? '<span class="stamp-ripple"></span>' : '') +
        '<svg xmlns="http://www.w3.org/2000/svg" width="34" height="44" viewBox="0 0 38 48"' +
        (extraSvgStyle ? ' style="' + extraSvgStyle + '"' : '') + '>' +
        '<defs>' +
        '<linearGradient id="pNeedle-' + gid + '" x1="0%" y1="0%" x2="100%" y2="0%">' +
        '<stop offset="0%" stop-color="#FFFFFF"/><stop offset="45%" stop-color="#B8C2D1"/><stop offset="100%" stop-color="#4B5565"/>' +
        '</linearGradient>' +
        '<linearGradient id="pBrass-' + gid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
        '<stop offset="0%" stop-color="#F6E09B"/><stop offset="50%" stop-color="#C89F43"/><stop offset="100%" stop-color="#7C5C14"/>' +
        '</linearGradient>' +
        '<linearGradient id="pRuby-' + gid + '" x1="15%" y1="0%" x2="85%" y2="100%">' +
        '<stop offset="0%" stop-color="#E23E51"/><stop offset="55%" stop-color="#B31F31"/><stop offset="100%" stop-color="#70101D"/>' +
        '</linearGradient>' +
        '</defs>' +
        // Ground shadow & puncture point anchored right at the needle tip (14, 43)
        '<ellipse cx="18.2" cy="43.8" rx="6.6" ry="2.2" fill="rgba(20,32,56,0.28)"/>' +
        '<circle cx="14" cy="43" r="1.45" fill="rgba(20,32,56,0.55)"/>' +
        // Tapered polished steel needle piercing straight into (14, 43)
        '<polygon points="18.2,26.6 21.1,27.6 14.0,43.0" fill="url(#pNeedle-' + gid + ')" stroke="#334155" stroke-width="0.55" stroke-linejoin="round"/>' +
        '<line x1="18.9" y1="27.4" x2="14.5" y2="41.4" stroke="rgba(255,255,255,0.75)" stroke-width="0.7" stroke-linecap="round"/>' +
        // Sculpted tilted ruby-lacquer & brushed-gold pushpin body
        '<g transform="rotate(19 20 20)">' +
        // Outer white halo silhouette for crisp contrast over every map style
        '<path d="M12.4 24.4 C12.4 26.8 27.6 26.8 27.6 24.4 L27.6 22.8 C27.6 21.1 25.0 20.1 23.8 19.7 L23.5 14.7 C26.0 13.8 27.4 11.9 27.4 9.7 C27.4 6.6 24.1 4.4 20.0 4.4 C15.9 4.4 12.6 6.6 12.6 9.7 C12.6 11.9 14.0 13.8 16.5 14.7 L16.2 19.7 C15.0 20.1 12.4 21.1 12.4 22.8 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round"/>' +
        // Brushed-gold brass lower flange
        '<ellipse cx="20" cy="24.3" rx="7.6" ry="2.55" fill="url(#pBrass-' + gid + ')" stroke="#7C5C14" stroke-width="0.55"/>' +
        '<ellipse cx="20" cy="23.0" rx="7.6" ry="2.35" fill="url(#pRuby-' + gid + ')"/>' +
        // Tapered lacquer neck
        '<path d="M16.5 14.2 L23.5 14.2 L24.1 22.6 C22.5 23.4 17.5 23.4 15.9 22.6 Z" fill="url(#pRuby-' + gid + ')"/>' +
        '<path d="M17.4 14.8 L18.5 14.8 L18.1 22.2 L17.0 22.0 Z" fill="rgba(255,255,255,0.22)"/>' +
        // Brushed-gold collar ring under dome
        '<ellipse cx="20" cy="14.3" rx="4.2" ry="1.25" fill="url(#pBrass-' + gid + ')"/>' +
        // Glossy ruby-crimson domed cap
        '<ellipse cx="20" cy="10.2" rx="7.5" ry="5.4" fill="url(#pRuby-' + gid + ')" stroke="url(#pBrass-' + gid + ')" stroke-width="1.05"/>' +
        // Specular lacquer highlight crescent
        '<path d="M14.7 8.8 C15.4 6.5 18.6 5.6 21.8 6.1" fill="none" stroke="rgba(255,255,255,0.52)" stroke-width="1.5" stroke-linecap="round"/>' +
        capStar +
        '</g>' +
        '</svg></span>';

      return L.divIcon({
        html: pushpinSvg,
        className: 'custom-marker is-visited is-pushpin' + (justStamped ? ' just-stamped' : ''),
        iconSize: [34, 44],
        iconAnchor: [13, 40],
        popupAnchor: [4, -36],
        tooltipAnchor: [4, -38]
      });
    }

    var crownStar = isFiveStar
      ? '<path d="M18 1.2 L19.1 4.1 L22 5.2 L19.1 6.3 L18 9.2 L16.9 6.3 L14 5.2 L16.9 4.1 Z" fill="#FFF7DE" stroke="#8C6D27" stroke-width="0.7"/>'
      : '';
    var visitedSvg =
      '<span class="pin-svg-wrap">' +
      (justStamped ? '<span class="stamp-ripple"></span>' : '') +
      '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="42" viewBox="0 0 36 47"' +
      (extraSvgStyle ? ' style="' + extraSvgStyle + '"' : '') + '>' +
      '<defs>' +
      '<linearGradient id="gRim-' + gid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#F0D588"/><stop offset="48%" stop-color="#C69D42"/><stop offset="100%" stop-color="#8B6920"/>' +
      '</linearGradient>' +
      '<linearGradient id="gGem-' + gid + '" x1="15%" y1="0%" x2="85%" y2="100%">' +
      '<stop offset="0%" stop-color="#118E66"/><stop offset="100%" stop-color="#064A34"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<path d="M18 4C9.716 4 3 10.716 3 19c0 11.2 15 26 15 26s15-14.8 15-26C33 10.716 26.284 4 18 4z" fill="url(#gRim-' + gid + ')" stroke="#FFFFFF" stroke-width="1.9"/>' +
      '<circle cx="18" cy="18.8" r="10.4" fill="url(#gGem-' + gid + ')" stroke="#FAF8F4" stroke-width="1.35"/>' +
      '<path d="M13.1 19.0 L16.4 22.3 L23.3 15.2" fill="none" stroke="#FFFFFF" stroke-width="2.55" stroke-linecap="round" stroke-linejoin="round"/>' +
      crownStar +
      '</svg></span>';

    return L.divIcon({
      html: visitedSvg,
      className: 'custom-marker is-visited' + (justStamped ? ' just-stamped' : ''),
      iconSize: [32, 42],
      iconAnchor: [16, 41],
      popupAnchor: [0, -37],
      tooltipAnchor: [0, -39]
    });
  }

  var mc = getMarkerColor(prop);
  var innerText = '';
  if (prop.michelinKeys > 0 && mc.icon === 'key') {
    innerText = String(prop.michelinKeys);
  } else if (mc.icon === 'star') {
    innerText = prop.michelinKeys > 0 ? String(prop.michelinKeys) : '\u2605';
  }

  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="31" viewBox="0 0 32 42"' +
    (extraSvgStyle ? ' style="' + extraSvgStyle + '"' : '') + '>' +
    '<path d="M16 1C7.716 1 1 7.716 1 16c0 11.4 15 25 15 25s15-13.6 15-25C31 7.716 24.284 1 16 1z" fill="' + mc.color + '" stroke="rgba(255,255,255,.9)" stroke-width="1.8"/>' +
    '<circle cx="16" cy="14" r="7" fill="rgba(255,255,255,.22)"/>' +
    (innerText ? '<text x="16" y="18" text-anchor="middle" font-size="11" font-weight="700" font-family="Inter,sans-serif" fill="#fff">' + innerText + '</text>' : '') +
    '</svg>';

  return L.divIcon({
    html: svg,
    className: 'custom-marker',
    iconSize: [24, 31],
    iconAnchor: [12, 31],
    popupAnchor: [0, -29],
    tooltipAnchor: [0, -30]
  });
}

function getProgramBadges(prop) {
  var t = getT();
  var badges = [];
  if (prop.michelinKeys > 0) {
    badges.push({
      text: prop.michelinKeys + ' ' + (prop.michelinKeys > 1 ? t.michelinKeyPlural : t.michelinKeySingular),
      cls: 'michelin'
    });
  }
  if (prop.programs.indexOf('amex-fhr') !== -1) badges.push({ text: 'Amex FHR', cls: 'fhr' });
  if (prop.programs.indexOf('chase-edit') !== -1) badges.push({ text: 'Chase The Edit', cls: 'edit' });
  if (prop.programs.indexOf('other-luxury') !== -1) badges.push({ text: t.otherLuxury, cls: 'other' });
  return badges;
}

var CHAIN_ORDER = [
  'marriott-bonvoy',
  'ihg-one-rewards',
  'world-of-hyatt',
  'accor-all',
  'gha-discovery',
  'hilton-honors',
  'shangri-la-circle',
  'independent'
];

var LUXURY_BRANDS = [
  { key: 'four-seasons', en: 'Four Seasons', zh: '\u56db\u5b63\u9152\u5e97 (Four Seasons)', shortZh: '\u56db\u5b63', re: /^four seasons/i },
  { key: 'hoshino', en: 'Hoshinoya / Hoshino', zh: '\u8679\u5915\u8afe\u96c5\u30fb\u661f\u91ce', shortZh: '\u661f\u91ce', re: /hoshinoya|hoshino resorts|kai yufuin/i },
  { key: 'aman', en: 'Aman', zh: '\u5b89\u7e35 (Aman)', shortZh: '\u5b89\u7e35', re: /\baman(?!a)/i },
  { key: 'fufu', en: 'Fufu', zh: '\u3075\u3075 (Fufu)', shortZh: 'Fufu', re: /^fufu\b/i },
  { key: 'capella', en: 'Capella', zh: '\u5609\u4f69\u6a02 (Capella)', shortZh: '\u5609\u4f69\u6a02', re: /^capella\b/i },
  { key: 'mandarin-oriental', en: 'Mandarin Oriental', zh: '\u6587\u83ef\u6771\u65b9', shortZh: '\u6587\u83ef\u6771\u65b9', re: /^mandarin oriental/i },
  { key: 'como', en: 'COMO', zh: 'COMO', shortZh: 'COMO', re: /^como\b/i },
  { key: 'hiramatsu', en: 'Hiramatsu', zh: '\u5e73\u677e (Hiramatsu)', shortZh: '\u5e73\u677e', re: /hiramatsu/i },
  { key: 'peninsula', en: 'The Peninsula', zh: '\u534a\u5cf6\u9152\u5e97', shortZh: '\u534a\u5cf6', re: /^the peninsula/i },
  { key: 'rosewood', en: 'Rosewood', zh: '\u7470\u9e97 (Rosewood)', shortZh: '\u7470\u9e97', re: /^rosewood\b/i }
];

function getPropertyBrand(prop) {
  if (!prop || !prop.name) return '';
  for (var i = 0; i < LUXURY_BRANDS.length; i++) {
    if (LUXURY_BRANDS[i].re.test(prop.name)) return LUXURY_BRANDS[i].key;
  }
  return '';
}

function getBrandLabel(brandKey) {
  for (var i = 0; i < LUXURY_BRANDS.length; i++) {
    if (LUXURY_BRANDS[i].key === brandKey) {
      return LANG === 'zh-TW' ? LUXURY_BRANDS[i].zh : LUXURY_BRANDS[i].en;
    }
  }
  return brandKey;
}

function getBrandShortLabel(brandKey) {
  for (var i = 0; i < LUXURY_BRANDS.length; i++) {
    if (LUXURY_BRANDS[i].key === brandKey) {
      return LANG === 'zh-TW' ? LUXURY_BRANDS[i].shortZh : LUXURY_BRANDS[i].en;
    }
  }
  return brandKey;
}

function getChainLabel(chain) {
  var labels = {
    'world-of-hyatt': 'World of Hyatt',
    'marriott-bonvoy': 'Marriott Bonvoy',
    'hilton-honors': 'Hilton Honors',
    'ihg-one-rewards': 'IHG One Rewards',
    'accor-all': 'Accor (ALL)',
    'gha-discovery': 'GHA DISCOVERY',
    'shangri-la-circle': 'Shangri-La Circle',
    'independent': getT().independent
  };
  return labels[chain] || chain;
}

function getChainShortLabel(chain) {
  var labels = {
    'world-of-hyatt': 'Hyatt',
    'marriott-bonvoy': 'Marriott',
    'hilton-honors': 'Hilton',
    'ihg-one-rewards': 'IHG',
    'accor-all': 'Accor',
    'gha-discovery': 'GHA',
    'shangri-la-circle': 'Shangri-La',
    'independent': LANG === 'zh-TW' ? '\u7368\u7acb' : 'Independent'
  };
  return labels[chain] || chain;
}

function getTypeLabel(type) {
  var t = getT();
  if (type === 'ryokan') return t.ryokan;
  if (type === 'resort') return t.resort;
  return t.hotel;
}

// ═══════════════════════════════════════════════════════════
//  MARKERS & POPUPS (Dynamic Language)
// ═══════════════════════════════════════════════════════════
function buildPopupHTML(prop) {
  var mc = getMarkerColor(prop);
  var t = getT();
  var badges = getProgramBadges(prop);
  var chainBadges = prop.chains.map(function(c) { return { text: getChainLabel(c), cls: 'chain' }; });
  var allBadges = badges.concat(chainBadges);
  var stay = state.stays[prop.id];
  var visitedLine = '';
  if (stay) {
    var parts = [t.beenThereDone];
    if (stay.rating > 0) {
      var stars = '';
      for (var s = 0; s < 5; s++) stars += s < stay.rating ? '\u2605' : '\u2606';
      parts.push(stars);
    }
    if (stay.date) parts.push(stay.date);
    var vIcon = state.pinStyle === 'pushpin' ? 'fa-thumbtack' : 'fa-check-circle';
    visitedLine = '<div class="popup-visited-line"><i class="fas ' + vIcon + '"></i> <span>' + parts.join(' \u00B7 ') + '</span></div>';
  }

  return '<div class="popup-content">' +
    '<div class="popup-accent' + (stay ? ' is-visited' : '') + '" style="background:' + mc.color + '"></div>' +
    '<h3>' + getPropName(prop) + '</h3>' +
    '<div class="popup-city">' + getPropCity(prop) + ', ' + getPropCountry(prop) + ' \u00B7 ' + getTypeLabel(prop.type) + '</div>' +
    visitedLine +
    '<div class="popup-badges">' +
    allBadges.map(function(b) { return '<span class="program-badge ' + b.cls + '" style="padding:2px 8px;font-size:10px;">' + b.text + '</span>'; }).join('') +
    '</div>' +
    '<div class="popup-actions">' +
    '<button class="view-btn" onclick="openDetail(' + prop.id + ')">' + t.viewDetails + '</button>' +
    '<button class="popup-been-btn' + (stay ? ' active' : '') + '" onclick="event.stopPropagation(); toggleBeenThere(' + prop.id + ', this)" title="' + t.beenThere + '">' +
    '<i class="fas ' + (stay ? (state.pinStyle === 'pushpin' ? 'fa-thumbtack' : 'fa-check') : 'fa-thumbtack') + '"></i> ' + (stay ? t.beenThereDone : t.beenThere) +
    '</button>' +
    '</div>' +
    '</div>';
}

function isTouchOnlyPointer() {
  return !!(window.matchMedia && window.matchMedia('(hover: none)').matches && !window.matchMedia('(pointer: fine)').matches);
}

function buildHotelTooltipHTML(prop) {
  var mc = getMarkerColor(prop);
  var t = getT();
  var stay = state.stays[prop.id];
  var dotColor = stay ? '#0A6C4D' : mc.color;
  var metaParts = [];

  metaParts.push(escapeHtml(getTypeLabel(prop.type)));
  metaParts.push(escapeHtml(getPropCity(prop)));

  if (prop.michelinKeys > 0) {
    var keyLabel = prop.michelinKeys + ' ' + (prop.michelinKeys > 1 ? t.michelinKeyPlural : t.michelinKeySingular);
    metaParts.push('<span class="aht-key">' + escapeHtml(keyLabel) + '</span>');
  } else if (prop.programs && prop.programs.indexOf('amex-fhr') !== -1) {
    metaParts.push('Amex FHR');
  } else if (prop.programs && prop.programs.indexOf('chase-edit') !== -1) {
    metaParts.push('Chase Edit');
  }

  if (stay) {
    metaParts.push('<span class="aht-visited">\u2713 ' + escapeHtml(t.beenThereDone) + '</span>');
  }

  return '<div class="aht-head">' +
      '<span class="aht-dot" style="background:' + dotColor + '"></span>' +
      '<span class="aht-title">' + escapeHtml(getPropName(prop)) + '</span>' +
    '</div>' +
    '<div class="aht-meta">' + metaParts.join('<span class="aht-sep">\u00B7</span>') + '</div>';
}

function createMarkers() {
  asiaLuxuryProperties.forEach(function(prop) {
    var isVisited = !!state.stays[prop.id];
    var marker = L.marker([prop.lat, prop.lng], {
      icon: createMarkerIcon(prop),
      zIndexOffset: isVisited ? 650 : 0
    });
    marker.propertyId = prop.id;
    marker.bindTooltip(function() { return buildHotelTooltipHTML(prop); }, {
      direction: 'top',
      offset: [0, -2],
      opacity: 1,
      className: 'atlas-hover-tooltip'
    });
    marker.bindPopup(function() { return buildPopupHTML(prop); }, { maxWidth: 295, closeButton: true });
    marker.on('add', function() { bindMarkerLongPress(marker, prop); });
    marker.on('tooltipopen', function() {
      if (marker.isPopupOpen() || isTouchOnlyPointer()) {
        marker.closeTooltip();
      }
    });
    marker.on('contextmenu', function(e) {
      if (e.originalEvent) e.originalEvent.preventDefault();
      marker.closeTooltip();
      map.closePopup();
      openMapQuickMenu(prop);
    });
    marker.on('popupopen', function() {
      marker.closeTooltip();
      if (Date.now() < suppressMarkerClickUntil) {
        marker.closePopup();
      }
    });
    marker.on('click', function() {
      marker.closeTooltip();
      if (Date.now() < suppressMarkerClickUntil) {
        marker.closePopup();
        return;
      }
      closeMapQuickMenu();
      state.currentProperty = prop;
    });
    state.markers[prop.id] = marker;
  });
}

// ═══════════════════════════════════════════════════════════
//  MAP LONG-PRESS QUICK-ACTION & SLIDE-TO-RATE MENU
// ═══════════════════════════════════════════════════════════
var activeQuickMenuPropId = null;
var suppressMarkerClickUntil = 0;

function bindMarkerLongPress(marker, prop) {
  var el = marker && marker.getElement ? marker.getElement() : null;
  if (!el || el.dataset.lpBound === '1') return;
  el.dataset.lpBound = '1';
  el.style.webkitTouchCallout = 'none';
  el.style.userSelect = 'none';
  el.style.webkitUserSelect = 'none';

  var holdTimer = null;
  var startX = 0;
  var startY = 0;
  var triggered = false;

  function cancelHold() {
    if (holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
  }

  function startHold(x, y) {
    cancelHold();
    startX = x;
    startY = y;
    triggered = false;
    holdTimer = setTimeout(function() {
      holdTimer = null;
      triggered = true;
      suppressMarkerClickUntil = Date.now() + 550;
      if (navigator.vibrate) {
        try { navigator.vibrate(14); } catch (e) {}
      }
      map.closePopup();
      openMapQuickMenu(prop);
    }, 420);
  }

  function checkMove(x, y) {
    if (!holdTimer) return;
    if (Math.hypot(x - startX, y - startY) > 10) {
      cancelHold();
    }
  }

  el.addEventListener('touchstart', function(e) {
    if (!e.touches || e.touches.length !== 1) { cancelHold(); return; }
    startHold(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  el.addEventListener('touchmove', function(e) {
    if (!e.touches || e.touches.length !== 1) { cancelHold(); return; }
    checkMove(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  el.addEventListener('touchend', function(e) {
    cancelHold();
    if (triggered) {
      e.preventDefault();
      triggered = false;
    }
  }, { passive: false });

  el.addEventListener('touchcancel', cancelHold, { passive: true });

  el.addEventListener('mousedown', function(e) {
    if (e.button !== 0) return;
    startHold(e.clientX, e.clientY);
  });
  el.addEventListener('mousemove', function(e) {
    checkMove(e.clientX, e.clientY);
  });
  el.addEventListener('mouseup', cancelHold);
  el.addEventListener('mouseleave', cancelHold);
}

function positionMapQuickMenu(prop) {
  var menu = document.getElementById('map-quick-menu');
  if (!menu || !prop) return;
  var pt = map.latLngToContainerPoint([prop.lat, prop.lng]);
  var rect = map.getContainer().getBoundingClientRect();
  var anchorX = rect.left + pt.x;
  var anchorY = rect.top + pt.y;

  var menuW = menu.offsetWidth || 256;
  var menuH = menu.offsetHeight || 152;
  var margin = 12;

  var left = Math.round(anchorX - menuW / 2);
  left = Math.max(margin, Math.min(window.innerWidth - menuW - margin, left));

  var top = Math.round(anchorY - menuH - 28);
  if (top < margin) {
    top = Math.round(anchorY + 22);
  }
  top = Math.max(margin, Math.min(window.innerHeight - menuH - margin, top));

  menu.style.left = left + 'px';
  menu.style.top = top + 'px';
}

function renderMapQuickMenu(prop) {
  var menu = document.getElementById('map-quick-menu');
  if (!menu || !prop) return;
  var t = getT();
  var stay = state.stays[prop.id];
  var isVisited = !!stay;
  var isSaved = state.shortlist.indexOf(prop.id) !== -1;
  var isPushpin = state.pinStyle === 'pushpin';
  var beenIcon = isVisited ? (isPushpin ? 'fa-thumbtack' : 'fa-check') : (isPushpin ? 'fa-thumbtack' : 'fa-check');
  var currentRating = isVisited ? (stay.rating || 0) : 0;

  var ratingHTML = '';
  if (isVisited) {
    var starsHTML = '';
    for (var s = 1; s <= 5; s++) {
      starsHTML += '<span class="mqm-star-item' + (s <= currentRating ? ' filled' : '') + '" data-star="' + s + '"><i class="' + (s <= currentRating ? 'fas' : 'far') + ' fa-star"></i></span>';
    }
    var pct = (currentRating / 5) * 100;
    ratingHTML =
      '<div class="mqm-rating">' +
        '<div class="mqm-rating-head">' +
          '<span>' + t.slideToRate + '</span>' +
          '<span class="mqm-rating-val" id="mqm-rating-val">' + (currentRating > 0 ? (currentRating + ' / 5') : t.unratedLabel) + '</span>' +
        '</div>' +
        '<div class="mqm-star-track" id="mqm-star-track" role="slider" aria-label="' + escapeHtml(t.slideToRate) + '" aria-valuemin="1" aria-valuemax="5" aria-valuenow="' + currentRating + '">' +
          starsHTML +
          '<div class="mqm-star-rail"><div class="mqm-star-rail-fill" id="mqm-star-rail-fill" style="width:' + pct + '%"></div></div>' +
        '</div>' +
      '</div>';
  }

  menu.innerHTML =
    '<div class="mqm-header">' +
      '<div class="mqm-title-wrap">' +
        '<div class="mqm-title">' + escapeHtml(getPropName(prop)) + '</div>' +
        '<div class="mqm-sub">' + escapeHtml(getPropCity(prop) + ', ' + getPropCountry(prop)) + '</div>' +
      '</div>' +
      '<button type="button" class="mqm-close" id="mqm-close-btn" aria-label="Close"><i class="fas fa-times"></i></button>' +
    '</div>' +
    '<div class="mqm-actions">' +
      '<button type="button" class="mqm-btn been' + (isVisited ? ' active' : '') + (isVisited && isPushpin ? ' is-pushpin' : '') + '" id="mqm-been-btn">' +
        '<i class="fas ' + beenIcon + '"></i> <span>' + (isVisited ? t.beenThereDone : t.beenThere) + '</span>' +
      '</button>' +
      '<button type="button" class="mqm-btn shortlist' + (isSaved ? ' saved' : '') + '" id="mqm-shortlist-btn">' +
        '<i class="' + (isSaved ? 'fas' : 'far') + ' fa-heart"></i> <span>' + (isSaved ? t.shortlistedShort : t.shortlistShort) + '</span>' +
      '</button>' +
    '</div>' +
    ratingHTML;

  var closeBtn = document.getElementById('mqm-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeMapQuickMenu);

  var beenBtn = document.getElementById('mqm-been-btn');
  if (beenBtn) {
    beenBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      toggleBeenThere(prop.id, beenBtn);
    });
  }

  var slBtn = document.getElementById('mqm-shortlist-btn');
  if (slBtn) {
    slBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      toggleShortlistFromList(prop.id);
    });
  }

  var track = document.getElementById('mqm-star-track');
  if (track) {
    bindQuickMenuSlideRating(track, prop.id);
  }
}

function bindQuickMenuSlideRating(track, propId) {
  var activePointerId = null;
  var startX = 0;
  var moved = false;
  var previewVal = state.stays[propId] ? (state.stays[propId].rating || 0) : 0;
  var initialRating = previewVal;

  function calcStarFromX(clientX) {
    var rect = track.getBoundingClientRect();
    var ratio = (clientX - rect.left) / Math.max(1, rect.width);
    var clamped = Math.max(0, Math.min(1, ratio));
    return Math.min(5, Math.max(1, Math.ceil(clamped * 5)));
  }

  function applyPreview(val, highlightCurrent) {
    previewVal = val;
    var items = track.querySelectorAll('.mqm-star-item');
    items.forEach(function(item, idx) {
      var starNum = idx + 1;
      var filled = starNum <= val;
      item.classList.toggle('filled', filled);
      item.classList.toggle('current', !!(highlightCurrent && starNum === val));
      var icon = item.querySelector('i');
      if (icon) icon.className = (filled ? 'fas' : 'far') + ' fa-star';
    });
    var fillEl = document.getElementById('mqm-star-rail-fill');
    if (fillEl) fillEl.style.width = ((val / 5) * 100) + '%';
    var valEl = document.getElementById('mqm-rating-val');
    if (valEl) valEl.textContent = val > 0 ? (val + ' / 5') : getT().unratedLabel;
    track.setAttribute('aria-valuenow', String(val));
  }

  track.addEventListener('pointerdown', function(e) {
    e.preventDefault();
    e.stopPropagation();
    activePointerId = e.pointerId;
    startX = e.clientX;
    moved = false;
    initialRating = state.stays[propId] ? (state.stays[propId].rating || 0) : 0;
    try { track.setPointerCapture(e.pointerId); } catch (err) {}
    track.classList.add('is-sliding');
    var v = calcStarFromX(e.clientX);
    applyPreview(v, true);
  });

  track.addEventListener('pointermove', function(e) {
    if (activePointerId !== e.pointerId) return;
    e.preventDefault();
    if (Math.abs(e.clientX - startX) > 4) moved = true;
    var v = calcStarFromX(e.clientX);
    if (v !== previewVal) {
      applyPreview(v, true);
      if (navigator.vibrate) {
        try { navigator.vibrate(6); } catch (err) {}
      }
    }
  });

  function finishSlide(e, commit) {
    if (activePointerId !== e.pointerId) return;
    activePointerId = null;
    try { track.releasePointerCapture(e.pointerId); } catch (err) {}
    track.classList.remove('is-sliding');
    track.querySelectorAll('.mqm-star-item.current').forEach(function(item) {
      item.classList.remove('current');
    });
    if (!commit) {
      applyPreview(initialRating, false);
      return;
    }
    var finalVal = (!moved && previewVal === initialRating) ? 0 : previewVal;
    applyPreview(finalVal, false);
    if (finalVal !== initialRating) {
      setStayRating(propId, finalVal, { showToast: true });
    }
  }

  track.addEventListener('pointerup', function(e) { finishSlide(e, true); });
  track.addEventListener('pointercancel', function(e) { finishSlide(e, false); });
}

function openMapQuickMenu(prop) {
  var menu = document.getElementById('map-quick-menu');
  if (!menu || !prop) return;
  activeQuickMenuPropId = prop.id;
  renderMapQuickMenu(prop);
  positionMapQuickMenu(prop);
  menu.classList.add('open');
  menu.setAttribute('aria-hidden', 'false');
}

function closeMapQuickMenu() {
  var menu = document.getElementById('map-quick-menu');
  activeQuickMenuPropId = null;
  if (!menu) return;
  menu.classList.remove('open');
  menu.setAttribute('aria-hidden', 'true');
}

function refreshOpenMapQuickMenu(targetId) {
  if (!activeQuickMenuPropId) return;
  if (targetId && targetId !== activeQuickMenuPropId) return;
  var prop = asiaLuxuryProperties.find(function(p) { return p.id === activeQuickMenuPropId; });
  if (!prop) { closeMapQuickMenu(); return; }
  renderMapQuickMenu(prop);
  positionMapQuickMenu(prop);
}

(function initMapQuickMenuDismiss() {
  document.addEventListener('pointerdown', function(e) {
    if (!activeQuickMenuPropId) return;
    if (e.target.closest('#map-quick-menu')) return;
    if (e.target.closest('#auth-modal-overlay')) return;
    closeMapQuickMenu();
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && activeQuickMenuPropId) closeMapQuickMenu();
  });
  map.on('movestart zoomstart', closeMapQuickMenu);
})();

// ═══════════════════════════════════════════════════════════
//  RENDER FILTERS (Preserves Active State + Smart Country->Region)
// ═══════════════════════════════════════════════════════════
function renderFilters() {
  var hotelContainer = document.getElementById('filters-container');
  var locContainer = document.getElementById('filters-location-container');
  var sections = getFilterSections();

  function renderSectionHTML(section) {
    var hasActive = state.filters[section.key] && state.filters[section.key].size > 0;
    var isOpen = state.sectionOpen[section.key] || hasActive || (section.key === 'region' && state.filters.country.size > 0);

    return '<div class="filter-section">' +
      '<div class="filter-section-header" data-sec="' + section.key + '" onclick="toggleSection(this)">' +
      '<h3>' + section.title + ' <span class="filter-active-dot' + (hasActive ? ' show' : '') + '"></span></h3>' +
      '<i class="fas fa-chevron-down chevron' + (isOpen ? ' open' : '') + '"></i></div>' +
      '<div class="filter-options' + (isOpen ? '' : ' collapsed') + '" data-section="' + section.key + '">' +
      section.options.map(function(opt) {
        var active = state.filters[section.key].has(opt.value) ? ' active' : '';
        return '<button class="filter-chip ' + opt.color + active + '" data-filter="' + section.key + '" data-value="' + opt.value + '">' +
          opt.label + ' <span class="chip-count">' + opt.count + '</span></button>';
      }).join('') +
      '</div></div>';
  }

  function bindChips(root) {
    if (!root) return;
    root.querySelectorAll('.filter-chip').forEach(function(chip) {
      chip.addEventListener('click', function() {
        var section = chip.dataset.filter;
        var value = chip.dataset.value;
        if (state.filters[section].has(value)) {
          state.filters[section].delete(value);
        } else {
          state.filters[section].add(value);
        }
        // If Country changed, prune regions outside selected countries & refresh region chips
        if (section === 'country') {
          if (state.filters.country.size > 0) {
            var allowedRegions = new Set();
            asiaLuxuryProperties.forEach(function(p) {
              if (state.filters.country.has(p.country)) allowedRegions.add(p.region);
            });
            state.filters.region.forEach(function(r) {
              if (!allowedRegions.has(r)) state.filters.region.delete(r);
            });
            state.sectionOpen.region = true;
          }
          renderFilters();
        } else {
          chip.classList.toggle('active');
          var dot = chip.closest('.filter-section').querySelector('.filter-active-dot');
          if (dot) dot.classList.toggle('show', state.filters[section].size > 0);
        }
        applyFilters(true);
      });
    });
  }

  if (locContainer) {
    var locSections = sections.filter(function(s) { return s.key === 'country' || s.key === 'region'; });
    var hotelSections = sections.filter(function(s) { return s.key !== 'country' && s.key !== 'region'; });
    locContainer.innerHTML = locSections.map(renderSectionHTML).join('');
    if (hotelContainer) hotelContainer.innerHTML = hotelSections.map(renderSectionHTML).join('');
    bindChips(locContainer);
    bindChips(hotelContainer);
  } else if (hotelContainer) {
    hotelContainer.innerHTML = sections.map(renderSectionHTML).join('');
    bindChips(hotelContainer);
  }
}

function toggleSection(header) {
  var key = header.dataset.sec;
  var options = header.nextElementSibling;
  var chevron = header.querySelector('.chevron');
  var willOpen = options.classList.contains('collapsed');
  options.classList.toggle('collapsed');
  chevron.classList.toggle('open');
  if (key) state.sectionOpen[key] = willOpen;
}

// ═══════════════════════════════════════════════════════════
//  FILTERING LOGIC
// ═══════════════════════════════════════════════════════════
function matchesNonBrandFilters(prop) {
  var f = state.filters;

  if (f.country.size > 0 && !f.country.has(prop.country)) return false;
  if (f.region.size > 0 && !f.region.has(prop.region)) return false;
  if (f.type.size > 0 && !f.type.has(prop.type)) return false;
  if (f.onsenOnly && !prop.privateOnsen) return false;
  if (f.stayedOnly && !state.stays[prop.id]) return false;
  if (f.primeMonthOnly && f.travelMonth > 0) {
    var sEntry = seasonalIndex[String(prop.id)];
    if (!sEntry || sEntry.r[f.travelMonth - 1] !== 3) return false;
  }

  if (f.program.size > 0) {
    var programMatch = false;
    f.program.forEach(function(p) {
      if (p === 'michelin-key' && prop.programs.indexOf('michelin-key') !== -1) programMatch = true;
      if (p === 'michelin-3' && prop.michelinKeys === 3) programMatch = true;
      if (p === 'michelin-2' && prop.michelinKeys === 2) programMatch = true;
      if (p === 'michelin-1' && prop.michelinKeys === 1) programMatch = true;
      if (p === 'amex-fhr' && prop.programs.indexOf('amex-fhr') !== -1) programMatch = true;
      if (p === 'chase-edit' && prop.programs.indexOf('chase-edit') !== -1) programMatch = true;
      if (p === 'other-luxury' && prop.programs.indexOf('other-luxury') !== -1) programMatch = true;
    });
    if (!programMatch) return false;
  }

  if (state.searchQuery) {
    var q = state.searchQuery.toLowerCase().trim();
    if (q) {
      var chainSearchText = (prop.chains || []).map(function(c) { return c + ' ' + getChainLabel(c) + ' ' + getChainShortLabel(c); }).join(' ');
      var brandKey = getPropertyBrand(prop);
      var brandSearchText = brandKey ? (brandKey + ' ' + getBrandLabel(brandKey)) : '';
      var searchable = (prop.name + ' ' + (prop.nameZh || '') + ' ' + prop.city + ' ' + (prop.cityZh || '') + ' ' + prop.country + ' ' + (COUNTRY_ZH[prop.country] || '') + ' ' + prop.region + ' ' + prop.type + ' ' + prop.highlight + ' ' + (prop.highlightZh || '') + ' ' + chainSearchText + ' ' + brandSearchText).toLowerCase();
      if (searchable.indexOf(q) === -1) {
        var aliases = searchAliases[prop.region] || [];
        var aliasMatch = aliases.some(function(a) { return a.toLowerCase().indexOf(q) !== -1; });
        if (!aliasMatch) return false;
      }
    }
  }

  return true;
}

function matchesFilter(prop) {
  if (!matchesNonBrandFilters(prop)) return false;

  var f = state.filters;
  if (f.chain.size > 0 || f.brand.size > 0) {
    var cbMatch = false;
    if (f.chain.size > 0) {
      f.chain.forEach(function(c) {
        if (prop.chains && prop.chains.indexOf(c) !== -1) cbMatch = true;
      });
    }
    if (!cbMatch && f.brand.size > 0) {
      var pBrand = getPropertyBrand(prop);
      if (pBrand && f.brand.has(pBrand)) cbMatch = true;
    }
    if (!cbMatch) return false;
  }

  return true;
}

function applyFilters(flyToRegion) {
  markerClusterGroup.clearLayers();
  var count = 0;
  var matchedBounds = [];
  var showHotels = !(window.AsiaLuxuryDining && window.AsiaLuxuryDining.shouldHideHotelCluster && window.AsiaLuxuryDining.shouldHideHotelCluster());

  if (showHotels) {
    asiaLuxuryProperties.forEach(function(prop) {
      if (matchesFilter(prop)) {
        markerClusterGroup.addLayer(state.markers[prop.id]);
        matchedBounds.push([prop.lat, prop.lng]);
        count++;
      }
    });
  }

  var mc = document.getElementById('match-count');
  if (mc) mc.textContent = count;
  updateQuickPills();
  updateFilterBar();
  syncBrandFilterUI();

  if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.onFiltersChanged) {
    window.AsiaLuxuryDining.onFiltersChanged(flyToRegion, count, matchedBounds);
  } else if (flyToRegion && matchedBounds.length > 0) {
    var bounds = L.latLngBounds(matchedBounds);
    map.flyToBounds(bounds, { padding: [60, 60], maxZoom: 11, duration: 0.7 });
  }

  if (document.getElementById('list-overlay').classList.contains('open')) {
    renderListOverlay();
  }
}

// ═══════════════════════════════════════════════════════════
//  QUICK FILTER PILLS & ACTIVE FILTER BAR
// ═══════════════════════════════════════════════════════════
function updateQuickPills() {
  document.querySelectorAll('.quick-pill').forEach(function(pill) {
    var q = pill.dataset.quick;
    if (!q) return;
    var active = false;
    if (q === 'prime-month') {
      active = state.filters.primeMonthOnly;
      pill.style.display = state.filters.travelMonth > 0 ? 'inline-flex' : 'none';
    } else if (q === 'onsen') active = state.filters.onsenOnly;
    else if (q === 'stayed') active = state.filters.stayedOnly;
    else active = state.filters.program.has(q);
    pill.classList.toggle('active', active);
  });
}

document.getElementById('quick-filters').addEventListener('click', function(e) {
  var pill = e.target.closest('.quick-pill');
  if (!pill) return;
  var q = pill.dataset.quick;
  if (!q) return;
  if (q === 'prime-month') {
    state.filters.primeMonthOnly = !state.filters.primeMonthOnly;
  } else if (q === 'onsen') {
    state.filters.onsenOnly = !state.filters.onsenOnly;
  } else if (q === 'stayed') {
    state.filters.stayedOnly = !state.filters.stayedOnly;
  } else {
    if (state.filters.program.has(q)) state.filters.program.delete(q);
    else state.filters.program.add(q);
    renderFilters();
  }
  applyFilters(false);
});

function updateFilterBar() {
  var bar = document.getElementById('filter-bar');
  var chipsContainer = document.getElementById('filter-bar-chips');
  var t = getT();

  var hasFilters = state.filters.onsenOnly || state.filters.stayedOnly || Boolean(state.searchQuery.trim());
  ['country', 'region', 'type', 'program', 'chain', 'brand'].forEach(function(k) {
    if (state.filters[k].size > 0) hasFilters = true;
  });

  if (!hasFilters) {
    bar.style.display = 'none';
    return;
  }

  bar.style.display = 'flex';
  var chipsHTML = '';
  var labelMap = {};
  getFilterSections().forEach(function(sec) {
    sec.options.forEach(function(opt) {
      labelMap[sec.key + '|' + opt.value] = opt.label;
    });
  });

  ['country', 'region', 'type', 'program', 'chain', 'brand'].forEach(function(sectionKey) {
    state.filters[sectionKey].forEach(function(val) {
      var label = labelMap[sectionKey + '|' + val] || formatRegionLabel(val);
      chipsHTML += '<span class="filter-bar-chip" data-section="' + sectionKey + '" data-value="' + val + '">' + label + ' <span class="chip-x">\u2715</span></span>';
    });
  });

  if (state.filters.onsenOnly) {
    chipsHTML += '<span class="filter-bar-chip" data-section="onsen" data-value="1">' + t.privateOnsen + ' <span class="chip-x">\u2715</span></span>';
  }
  if (state.filters.stayedOnly) {
    chipsHTML += '<span class="filter-bar-chip" data-section="stayed" data-value="1">' + t.quickStayed + ' <span class="chip-x">\u2715</span></span>';
  }
  if (state.searchQuery.trim()) {
    chipsHTML += '<span class="filter-bar-chip" data-section="search" data-value="1">"' + state.searchQuery.replace(/</g, '&lt;') + '" <span class="chip-x">\u2715</span></span>';
  }

  chipsContainer.innerHTML = chipsHTML;
  chipsContainer.querySelectorAll('.filter-bar-chip').forEach(function(chip) {
    chip.addEventListener('click', function() {
      var sec = chip.dataset.section;
      var val = chip.dataset.value;
      if (sec === 'search') {
        state.searchQuery = '';
        document.getElementById('search-input').value = '';
        document.getElementById('search-clear').classList.remove('visible');
      } else if (sec === 'onsen') {
        state.filters.onsenOnly = false;
      } else if (sec === 'stayed') {
        state.filters.stayedOnly = false;
      } else {
        state.filters[sec].delete(val);
        renderFilters();
      }
      applyFilters();
    });
  });
}

function applyLanguage() {
  var t = getT();
  document.getElementById('app-title').textContent = t.appTitle;
  document.getElementById('app-subtitle').textContent = t.appSubtitle;
  document.querySelector('[data-tab="explore"]').innerHTML = '<i class="fas fa-compass"></i> ' + t.tabExplore;
  document.querySelector('[data-tab="shortlist"]').innerHTML = '<i class="fas fa-heart"></i> ' + t.tabShortlist + ' <span class="badge" id="shortlist-count">' + state.shortlist.length + '</span>';
  document.querySelector('[data-tab="stays"]').innerHTML = '<i class="fas fa-suitcase"></i> ' + t.tabStays + ' <span class="badge" id="stays-count">' + Object.keys(state.stays).length + '</span>';
  document.getElementById('search-input').placeholder = t.searchPlaceholder;
  var listGridSvg = '<svg class="ui-pill-svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.75" y="2.75" width="5.75" height="5.75" rx="1.4"/><rect x="11.5" y="2.75" width="5.75" height="5.75" rx="1.4"/><rect x="2.75" y="11.5" width="5.75" height="5.75" rx="1.4"/><rect x="11.5" y="11.5" width="5.75" height="5.75" rx="1.4"/></svg>';
  document.getElementById('list-toggle').innerHTML = listGridSvg + ' <span>' + t.listButton + '</span>';
  document.querySelector('.list-overlay-title').innerHTML = listGridSvg + ' ' + t.propertyList + ' <span class="list-overlay-count" id="list-overlay-count">0 ' + t.propertiesInView + '</span>';
  document.getElementById('filter-bar').querySelector('.filter-bar-label').innerHTML = '<i class="fas fa-filter"></i> ' + t.activeFilters;
  document.getElementById('filter-bar-clear').innerHTML = '<i class="fas fa-times"></i> ' + t.clearAll;
  syncBrandFilterUI();
  document.getElementById('detail-website').innerHTML = '<i class="fas fa-external-link-alt"></i> ' + t.website;
  document.getElementById('detail-gmaps').innerHTML = '<i class="fas fa-map-marked-alt"></i> ' + t.maps;
  var detailFlyEl = document.getElementById('detail-fly-btn');
  if (detailFlyEl) {
    detailFlyEl.title = t.showOnMap;
    detailFlyEl.setAttribute('aria-label', t.showOnMap);
  }
  document.querySelector('.rating-label').textContent = t.yourRating;
  document.querySelector('.legend h4').textContent = t.legendTitle;

  var legendSpans = document.querySelectorAll('.legend-item span');
  var legendLabels = [t.legendVisited, t.legendMichelin, t.legendFHR, t.legendEdit, t.legendMulti, t.legendOther];
  legendSpans.forEach(function(el, i) { if (legendLabels[i]) el.textContent = legendLabels[i]; });
  syncPinStyleUI();

  var quickMap = {
    'michelin-key': (LANG === 'zh-TW' ? '\u7c73\u5176\u6797\u661f\u9470' : 'Key'),
    'amex-fhr': t.quickFHR,
    'chase-edit': t.quickEdit,
    'onsen': t.quickOnsen,
    'stayed': t.quickStayed
  };
  document.querySelectorAll('.quick-pill').forEach(function(pill) {
    var span = pill.querySelector('span');
    if (span && quickMap[pill.dataset.quick]) span.textContent = quickMap[pill.dataset.quick];
  });

  var langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.textContent = LANG === 'en' ? 'EN / \u7e41' : '\u7e41 / EN';
    langBtn.className = 'lang-toggle' + (LANG === 'zh-TW' ? ' zh' : '');
  }
  var menuLangLabel = document.getElementById('menu-lang-label');
  if (menuLangLabel) {
    menuLangLabel.innerHTML = '<i class="fas fa-globe"></i> <span>' + (LANG === 'zh-TW' ? '\u8a9e\u8a00' : 'Language') + '</span>';
  }
  document.querySelectorAll('.menu-lang-btn').forEach(function(b) {
    b.classList.toggle('active', b.dataset.setLang === LANG);
  });
  var listBackBtn = document.getElementById('list-back-btn');
  if (listBackBtn) {
    var backLbl = LANG === 'zh-TW' ? '\u5730\u5716' : 'Map';
    var backTitle = LANG === 'zh-TW' ? '\u8fd4\u56de\u5730\u5716' : 'Back to Map';
    listBackBtn.innerHTML = '<i class="fas fa-arrow-left"></i> <span>' + backLbl + '</span>';
    listBackBtn.title = backTitle;
    listBackBtn.setAttribute('aria-label', backTitle);
  }

  var matchSpan = document.getElementById('match-count');
  var curCount = matchSpan ? matchSpan.textContent : '0';
  var resultCount = document.querySelector('.result-count');
  if (resultCount) {
    resultCount.innerHTML = t.showing + ' <span id="match-count">' + curCount + '</span> ' + t.properties;
  }

  var resetBtn = document.getElementById('reset-btn');
  if (resetBtn) resetBtn.innerHTML = '<i class="fas fa-undo"></i> ' + t.resetFilters;

  var sortSelect = document.getElementById('list-sort');
  if (sortSelect) {
    var prevVal = sortSelect.value || 'name';
    sortSelect.innerHTML = '<option value="name">' + t.sortName + '</option>' +
      '<option value="country">' + t.sortCountry + '</option>' +
      '<option value="michelinKeys">' + t.sortMichelin + '</option>' +
      '<option value="city">' + t.sortCity + '</option>' +
      '<option value="newest">' + t.sortNewest + '</option>' +
      '<option value="oldest">' + t.sortOldest + '</option>' +
      '<option value="myRating">' + t.sortMyRating + '</option>';
    sortSelect.value = prevVal;
  }

  if (typeof renderAccountBar === 'function') renderAccountBar();
  if (typeof syncAuthModalLanguage === 'function') syncAuthModalLanguage();
  if (typeof updateSeoForProperty === 'function') {
    var detailOpen = document.getElementById('detail-panel') && document.getElementById('detail-panel').classList.contains('open');
    updateSeoForProperty(detailOpen ? state.currentProperty : null, true);
  }
}

document.getElementById('filter-bar-clear').addEventListener('click', function() {
  document.getElementById('reset-btn').click();
});

// ═══════════════════════════════════════════════════════════
//  SEARCH & KEYBOARD SHORTCUTS
// ═══════════════════════════════════════════════════════════
var searchInput = document.getElementById('search-input');
var searchClear = document.getElementById('search-clear');

searchInput.addEventListener('input', function(e) {
  state.searchQuery = e.target.value;
  searchClear.classList.toggle('visible', Boolean(state.searchQuery));
  applyFilters();
});

searchInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && state.searchQuery.trim()) {
    applyFilters(true);
  }
});

searchClear.addEventListener('click', function() {
  state.searchQuery = '';
  searchInput.value = '';
  searchClear.classList.remove('visible');
  applyFilters();
  searchInput.focus();
});

document.addEventListener('keydown', function(e) {
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT') {
    e.preventDefault();
    if (document.getElementById('sidebar').classList.contains('collapsed')) openSidebar();
    searchInput.focus();
  } else if (e.key === 'Escape') {
    var bPop = document.getElementById('brand-filter-popover');
    if (bPop && bPop.classList.contains('open')) closeBrandFilterPopover();
    else if (document.getElementById('detail-panel').classList.contains('open')) closeDetail();
    else if (document.getElementById('list-overlay').classList.contains('open')) closeListView();
    else if (isMobile() && !document.getElementById('sidebar').classList.contains('collapsed')) closeSidebar();
  }
});

// ═══════════════════════════════════════════════════════════
//  TOP-BAR BRANDS & LOYALTY CHAINS POPOVER
// ═══════════════════════════════════════════════════════════
function closeBrandFilterPopover() {
  var pop = document.getElementById('brand-filter-popover');
  var btn = document.getElementById('brand-filter-btn');
  if (pop) {
    pop.classList.remove('open');
    pop.setAttribute('aria-hidden', 'true');
  }
  if (btn) btn.setAttribute('aria-expanded', 'false');
}
window.closeBrandFilterPopover = closeBrandFilterPopover;

function renderBrandPopover() {
  var pop = document.getElementById('brand-filter-popover');
  if (!pop) return;
  var t = getT();

  // Compute live availability counts under all non-brand filters
  var chainCounts = {};
  var brandCounts = {};
  var eligibleTotal = 0;
  var matchedTotal = 0;
  asiaLuxuryProperties.forEach(function(p) {
    if (!matchesNonBrandFilters(p)) return;
    eligibleTotal++;
    (p.chains || []).forEach(function(c) { chainCounts[c] = (chainCounts[c] || 0) + 1; });
    var bKey = getPropertyBrand(p);
    if (bKey) brandCounts[bKey] = (brandCounts[bKey] || 0) + 1;
    if (matchesFilter(p)) matchedTotal++;
  });

  var f = state.filters;
  var hasContext = f.country.size > 0 || f.region.size > 0 || f.type.size > 0 || f.program.size > 0 || f.onsenOnly || f.stayedOnly || (f.primeMonthOnly && f.travelMonth > 0) || Boolean(state.searchQuery.trim());
  var contextParts = [];
  f.country.forEach(function(c) { contextParts.push((LANG === 'zh-TW' && COUNTRY_ZH[c]) ? COUNTRY_ZH[c] : c); });
  f.region.forEach(function(r) { contextParts.push(formatRegionLabel(r)); });
  var subText = hasContext
    ? ((contextParts.length > 0 ? contextParts.slice(0, 2).join(', ') + ' \u00B7 ' : t.brandsAvailableFiltered + ' \u00B7 ') + eligibleTotal + ' ' + t.brandsHotelsUnit)
    : (t.brandsAvailableAll + ' \u00B7 ' + eligibleTotal + ' ' + t.brandsHotelsUnit);

  var chainChipsHTML = CHAIN_ORDER.map(function(ck) {
    var cnt = chainCounts[ck] || 0;
    var active = f.chain.has(ck);
    return '<button type="button" class="bfp-chip' + (active ? ' active' : '') + (cnt === 0 ? ' is-empty' : '') + '" data-bfp-chain="' + ck + '">' +
      '<span>' + getChainLabel(ck) + '</span>' +
      '<span class="bfp-chip-count">' + cnt + '</span>' +
    '</button>';
  }).join('');

  var brandChipsHTML = LUXURY_BRANDS.map(function(b) {
    var cnt = brandCounts[b.key] || 0;
    var active = f.brand.has(b.key);
    var lbl = LANG === 'zh-TW' ? b.zh : b.en;
    return '<button type="button" class="bfp-chip' + (active ? ' active' : '') + (cnt === 0 ? ' is-empty' : '') + '" data-bfp-brand="' + b.key + '">' +
      '<span>' + lbl + '</span>' +
      '<span class="bfp-chip-count">' + cnt + '</span>' +
    '</button>';
  }).join('');

  var selectedCount = f.chain.size + f.brand.size;
  var doneLabel = t.brandsShowPrefix + ' ' + matchedTotal + ' ' + t.brandsHotelsUnit;

  pop.innerHTML =
    '<div class="bfp-header">' +
      '<div>' +
        '<div class="bfp-title"><i class="fas fa-hotel"></i> ' + t.brandsPopoverTitle + '</div>' +
        '<div class="bfp-sub">' + subText + '</div>' +
      '</div>' +
      '<button type="button" class="bfp-close" id="bfp-close-btn" aria-label="Close"><i class="fas fa-times"></i></button>' +
    '</div>' +
    '<div class="bfp-section">' +
      '<div class="bfp-label">' + t.brandsLoyaltyLabel + '</div>' +
      '<div class="bfp-chips">' + chainChipsHTML + '</div>' +
    '</div>' +
    '<div class="bfp-section">' +
      '<div class="bfp-label">' + t.brandsIconicLabel + '</div>' +
      '<div class="bfp-chips">' + brandChipsHTML + '</div>' +
    '</div>' +
    '<div class="bfp-footer">' +
      '<button type="button" class="bfp-reset" id="bfp-reset-btn"' + (selectedCount === 0 ? ' disabled' : '') + '>' + t.brandsClear + '</button>' +
      '<button type="button" class="bfp-done" id="bfp-done-btn">' + doneLabel + '</button>' +
    '</div>';

  pop.querySelectorAll('[data-bfp-chain]').forEach(function(chip) {
    chip.addEventListener('click', function() {
      var val = chip.dataset.bfpChain;
      if (state.filters.chain.has(val)) state.filters.chain.delete(val);
      else state.filters.chain.add(val);
      renderFilters();
      applyFilters(true);
    });
  });

  pop.querySelectorAll('[data-bfp-brand]').forEach(function(chip) {
    chip.addEventListener('click', function() {
      var val = chip.dataset.bfpBrand;
      if (state.filters.brand.has(val)) state.filters.brand.delete(val);
      else state.filters.brand.add(val);
      renderFilters();
      applyFilters(true);
    });
  });

  var closeBtn = document.getElementById('bfp-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeBrandFilterPopover);
  var doneBtn = document.getElementById('bfp-done-btn');
  if (doneBtn) doneBtn.addEventListener('click', function() {
    closeBrandFilterPopover();
    if (state.filters.chain.size > 0 || state.filters.brand.size > 0) fitMatchedBounds();
  });
  var resetBtn = document.getElementById('bfp-reset-btn');
  if (resetBtn) resetBtn.addEventListener('click', function() {
    state.filters.chain.clear();
    state.filters.brand.clear();
    renderFilters();
    applyFilters(false);
  });
}

function syncBrandFilterUI() {
  var btn = document.getElementById('brand-filter-btn');
  var lbl = document.getElementById('brand-filter-btn-label');
  var badge = document.getElementById('brand-filter-badge');
  var t = getT();
  var totalSel = state.filters.chain.size + state.filters.brand.size;

  if (btn && lbl) {
    btn.classList.toggle('has-active', totalSel > 0);
    btn.title = t.brandsPopoverTitle;
    if (totalSel === 0) {
      lbl.textContent = t.brandsBtn;
      if (badge) badge.style.display = 'none';
    } else if (totalSel === 1) {
      var singleText = state.filters.chain.size === 1
        ? getChainShortLabel(Array.from(state.filters.chain)[0])
        : getBrandShortLabel(Array.from(state.filters.brand)[0]);
      lbl.textContent = singleText;
      if (badge) badge.style.display = 'none';
    } else {
      lbl.textContent = t.brandsBtn;
      if (badge) {
        badge.textContent = String(totalSel);
        badge.style.display = 'inline-flex';
      }
    }
  }

  var pop = document.getElementById('brand-filter-popover');
  if (pop && pop.classList.contains('open')) {
    renderBrandPopover();
  }
}

(function initBrandFilterControl() {
  var btn = document.getElementById('brand-filter-btn');
  var pop = document.getElementById('brand-filter-popover');
  if (!btn || !pop) return;

  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    var diningPop = document.getElementById('dining-filter-popover');
    if (diningPop && diningPop.classList.contains('open')) {
      diningPop.classList.remove('open');
      diningPop.setAttribute('aria-hidden', 'true');
    }
    var willOpen = !pop.classList.contains('open');
    if (willOpen) {
      renderBrandPopover();
      pop.classList.add('open');
      pop.setAttribute('aria-hidden', 'false');
      btn.setAttribute('aria-expanded', 'true');
    } else {
      closeBrandFilterPopover();
    }
  });

  document.addEventListener('click', function(e) {
    if (!pop.classList.contains('open')) return;
    if (pop.contains(e.target) || btn.contains(e.target)) return;
    closeBrandFilterPopover();
  });
})();

// ═══════════════════════════════════════════════════════════
//  RESET & FIT ALL
// ═══════════════════════════════════════════════════════════
document.getElementById('reset-btn').addEventListener('click', function() {
  state.filters = { country: new Set(), region: new Set(), type: new Set(), program: new Set(), chain: new Set(), brand: new Set(), onsenOnly: false, stayedOnly: false, travelMonth: 0, primeMonthOnly: false };
  var ms = document.getElementById('month-select'); if (ms) ms.value = '0';
  var mp = document.getElementById('month-select-pill'); if (mp) mp.classList.remove('active');
  state.searchQuery = '';
  searchInput.value = '';
  searchClear.classList.remove('visible');
  if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.resetDiningFilters) {
    window.AsiaLuxuryDining.resetDiningFilters(true);
  }
  renderFilters();
  applyFilters();
  if (!(window.AsiaLuxuryDining && window.AsiaLuxuryDining.isOnTripMode && window.AsiaLuxuryDining.isOnTripMode())) {
    map.setView([16.0, 114.0], 4);
  }
});

function fitMatchedBounds() {
  var bounds = [];
  asiaLuxuryProperties.forEach(function(prop) { if (matchesFilter(prop)) bounds.push([prop.lat, prop.lng]); });
  if (bounds.length > 0) map.flyToBounds(L.latLngBounds(bounds), { padding: [50, 50], maxZoom: 11, duration: 0.7 });
  else map.setView([16.0, 114.0], 4);
}
var fitCtrl = L.control({ position: 'topright' });
fitCtrl.onAdd = function() {
  var div = L.DomUtil.create('div', 'leaflet-bar leaflet-control');
  div.innerHTML = '<a href="#" class="leaflet-fit-btn" title="Fit All Results"><i class="fas fa-globe-asia"></i></a>';
  div.querySelector('a').addEventListener('click', function(e) { e.preventDefault(); fitMatchedBounds(); });
  return div;
};
fitCtrl.addTo(map);

var inlineClear = document.getElementById('inline-clear-btn');
if (inlineClear) {
  inlineClear.addEventListener('click', function(e) {
    e.stopPropagation();
    document.getElementById('reset-btn').click();
  });
}

var _origUpdateFilterBar = updateFilterBar;
updateFilterBar = function() {
  _origUpdateFilterBar();
  var bar = document.getElementById('filter-bar');
  if (bar) bar.style.display = 'none';
  var cnt = 0;
  ['country', 'region', 'type', 'program', 'chain', 'brand'].forEach(function(k) { cnt += state.filters[k].size; });
  if (state.filters.onsenOnly) cnt++;
  if (state.filters.stayedOnly) cnt++;
  if (state.filters.primeMonthOnly) cnt++;
  if (state.filters.travelMonth > 0) cnt++;
  if (state.searchQuery.trim()) cnt++;
  if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.getActiveDiningFilterCount) {
    cnt += window.AsiaLuxuryDining.getActiveDiningFilterCount();
  }
  var btn = document.getElementById('inline-clear-btn');
  if (btn) {
    btn.style.display = cnt > 0 ? 'inline-flex' : 'none';
    var sp = btn.querySelector('span');
    if (sp) sp.textContent = (LANG === 'zh-TW' ? '\u6e05\u9664' : 'Clear') + ' (' + cnt + ')';
  }
  ['menu-filter-badge', 'list-menu-badge'].forEach(function(id) {
    var badge = document.getElementById(id);
    if (!badge) return;
    if (cnt > 0) {
      badge.textContent = String(cnt);
      badge.style.display = 'inline-flex';
    } else {
      badge.style.display = 'none';
    }
  });
};

var fitOldEl = document.getElementById('fit-all-btn');
if (fitOldEl) fitOldEl.addEventListener('click', function() {
  var bounds = [];
  asiaLuxuryProperties.forEach(function(prop) {
    if (matchesFilter(prop)) bounds.push([prop.lat, prop.lng]);
  });
  if (bounds.length > 0) {
    map.flyToBounds(L.latLngBounds(bounds), { padding: [50, 50], maxZoom: 11, duration: 0.7 });
  } else {
    map.setView([16.0, 114.0], 4);
  }
});

// ═══════════════════════════════════════════════════════════
//  DETAIL PANEL
// ═══════════════════════════════════════════════════════════
function getHotelMapsUrl(prop) {
  if (!prop) return 'https://www.google.com/maps';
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
window.getHotelMapsUrl = getHotelMapsUrl;

function openDetail(id, skipFly) {
  if (id >= 10001 && window.AsiaLuxuryDining && window.AsiaLuxuryDining.openRestaurantDetail) {
    window.AsiaLuxuryDining.openRestaurantDetail(id, skipFly);
    return;
  }
  var prop = asiaLuxuryProperties.find(function(p) { return p.id === id; });
  if (!prop) return;
  state.currentProperty = prop;
  state.currentRestaurant = null;
  map.closePopup();

  var hotelContent = document.getElementById('detail-hotel-content');
  var restContent = document.getElementById('detail-restaurant-content');
  var jpSub = document.getElementById('detail-jp-subtitle');
  var bookingBox = document.getElementById('detail-booking-status');
  var detailActionsEl = document.getElementById('detail-actions');
  if (detailActionsEl && bookingBox && bookingBox.parentNode && detailActionsEl.parentNode !== bookingBox.parentNode) {
    bookingBox.parentNode.insertBefore(detailActionsEl, bookingBox);
  }
  if (hotelContent) hotelContent.style.display = 'block';
  if (restContent) { restContent.style.display = 'none'; restContent.innerHTML = ''; }
  if (jpSub) { jpSub.style.display = 'none'; jpSub.innerHTML = ''; }
  if (bookingBox) bookingBox.style.display = 'none';

  var t = getT();
  var heroEl = document.querySelector('.detail-hero');
  heroEl.className = 'detail-hero ' + (prop.michelinKeys > 0 ? 'michelin' : prop.type);

  document.getElementById('detail-name').textContent = getPropName(prop);
  document.getElementById('detail-location').querySelector('span').textContent = getPropCity(prop) + ', ' + getPropCountry(prop);

  var typeBadge = document.getElementById('detail-type');
  typeBadge.textContent = getTypeLabel(prop.type);
  typeBadge.className = 'type-badge ' + prop.type;

  var badgesContainer = document.getElementById('detail-badges');
  var programBadges = getProgramBadges(prop);
  var chainBadges = prop.chains.map(function(c) { return { text: getChainLabel(c), cls: 'chain' }; });
  badgesContainer.innerHTML = programBadges.concat(chainBadges).map(function(b) {
    return '<span class="program-badge ' + b.cls + '">' + b.text + '</span>';
  }).join('');

  document.getElementById('detail-highlight').textContent = getPropHighlight(prop);

  var metaContainer = document.getElementById('detail-meta');
  var metaHTML = '';
  if (prop.openYear) {
    var age = 2026 - prop.openYear;
    var cls = 'year';
    if (age <= 2) cls = 'year new';
    else if (age > 50) cls = 'year historic';
    var suffix = age <= 2 ? (' \u00B7 ' + t.newLabel) : age > 50 ? (' \u00B7 ' + t.historicLabel) : (' \u00B7 ' + age + ' ' + t.yearsLabel);
    metaHTML += '<span class="detail-meta-item ' + cls + '"><i class="fas fa-calendar"></i> ' + t.opened + ' ' + prop.openYear + suffix + '</span>';
  }
  if (prop.privateOnsen) {
    metaHTML += '<span class="detail-meta-item onsen"><i class="fas fa-hot-tub"></i> ' + t.privateOnsen + '</span>';
  }
  metaContainer.innerHTML = metaHTML;

  var websiteBtn = document.getElementById('detail-website');
  if (prop.website) {
    websiteBtn.href = prop.website;
    websiteBtn.style.display = 'inline-flex';
  } else {
    websiteBtn.style.display = 'none';
  }

  var gmapsBtn = document.getElementById('detail-gmaps');
  gmapsBtn.href = getHotelMapsUrl(prop);

  renderDetailSeasonal(prop);
  updateSaveButton(prop.id);
  updateStaySection(prop.id);

  closeMapQuickMenu();
  if (isMobile()) closeSidebar();

  document.getElementById('detail-overlay').classList.add('open');
  document.getElementById('detail-panel').classList.add('open');
  updateSeoForProperty(prop);

  if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.onHotelDetailOpened) {
    window.AsiaLuxuryDining.onHotelDetailOpened(prop);
  }

  if (!skipFly) map.flyTo([prop.lat, prop.lng], 13, { duration: 0.7 });
}

function closeDetail() {
  document.getElementById('detail-overlay').classList.remove('open');
  document.getElementById('detail-panel').classList.remove('open');
  state.currentRestaurant = null;
  updateSeoForProperty(null);
  if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.onDetailClosed) {
    window.AsiaLuxuryDining.onDetailClosed();
  }
}

var TARGET_FLY_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<circle cx="12" cy="12" r="5.5"></circle>' +
  '<circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"></circle>' +
  '<line x1="12" y1="2.5" x2="12" y2="5.5"></line>' +
  '<line x1="12" y1="18.5" x2="12" y2="21.5"></line>' +
  '<line x1="2.5" y1="12" x2="5.5" y2="12"></line>' +
  '<line x1="18.5" y1="12" x2="21.5" y2="12"></line>' +
'</svg>';

function flyToVenueOnMap(id) {
  var isRestaurant = id >= 10001;
  var target = isRestaurant
    ? (window.AsiaLuxuryDining && window.AsiaLuxuryDining.getRestaurantById ? window.AsiaLuxuryDining.getRestaurantById(id) : null)
    : asiaLuxuryProperties.find(function(p) { return p.id === id; });
  if (!target || typeof target.lat !== 'number' || typeof target.lng !== 'number') return;

  if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.ensureVenueVisibleOnMap) {
    window.AsiaLuxuryDining.ensureVenueVisibleOnMap(id);
  }

  closeDetail();
  var listOverlay = document.getElementById('list-overlay');
  if (listOverlay && listOverlay.classList.contains('open')) closeListView();
  ['taxi-card-modal', 'concierge-modal', 'base-hotel-picker-modal'].forEach(function(mid) {
    var m = document.getElementById(mid);
    if (m) {
      m.classList.remove('open');
      m.classList.remove('taxi-magnify-open');
      m.setAttribute('aria-hidden', 'true');
    }
  });
  var gsd = document.getElementById('global-search-dropdown');
  if (gsd) {
    gsd.classList.remove('open');
    gsd.setAttribute('aria-hidden', 'true');
  }
  closeMapQuickMenu();
  if (isMobile()) closeSidebar();

  var targetZoom = Math.max(isRestaurant ? 16 : 15, map.getZoom());
  map.flyTo([target.lat, target.lng], targetZoom, { duration: 0.75 });

  if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.pulseSpotlightAt) {
    window.AsiaLuxuryDining.pulseSpotlightAt(isRestaurant ? 'restaurant' : 'hotel', id, target.lat, target.lng);
  }

  var venueName = isRestaurant
    ? (LANG === 'zh-TW' ? (target.name_zh || target.name) : (target.name || target.name_zh))
    : getPropName(target);
  showToast(getT().locatedToast + ' ' + venueName);
}
window.flyToVenueOnMap = flyToVenueOnMap;

document.getElementById('detail-close').addEventListener('click', closeDetail);
document.getElementById('detail-overlay').addEventListener('click', closeDetail);
var detailFlyBtnEl = document.getElementById('detail-fly-btn');
if (detailFlyBtnEl) {
  detailFlyBtnEl.addEventListener('click', function() {
    var activeObj = state.currentRestaurant || state.currentProperty;
    if (activeObj) flyToVenueOnMap(activeObj.id);
  });
}

// Mobile swipe-to-close
(function() {
  var startY = 0, currentY = 0, dragging = false;
  var panel = document.getElementById('detail-panel');
  panel.addEventListener('touchstart', function(e) {
    if (!panel.classList.contains('open')) return;
    if (!e.target.closest('.detail-hero')) return;
    startY = e.touches[0].clientY;
    dragging = true;
    panel.style.transition = 'none';
  }, { passive: true });
  panel.addEventListener('touchmove', function(e) {
    if (!dragging) return;
    currentY = e.touches[0].clientY;
    var diff = currentY - startY;
    if (diff > 0) panel.style.transform = 'translateY(' + diff + 'px)';
  }, { passive: true });
  panel.addEventListener('touchend', function() {
    if (!dragging) return;
    dragging = false;
    panel.style.transition = '';
    if (currentY - startY > 90) closeDetail();
    panel.style.transform = '';
    startY = 0; currentY = 0;
  });
})();

// ═══════════════════════════════════════════════════════════
//  SHORTLIST
// ═══════════════════════════════════════════════════════════
function updateSaveButton(id) {
  var btn = document.getElementById('detail-save');
  var t = getT();
  var isSaved = state.shortlist.indexOf(id) !== -1;
  btn.className = 'save-btn' + (isSaved ? ' saved' : '');
  btn.innerHTML = isSaved ? '<i class="fas fa-heart"></i> ' + t.saved : '<i class="far fa-heart"></i> ' + t.saveToTrip;
  if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.onSaveButtonUpdated) {
    window.AsiaLuxuryDining.onSaveButtonUpdated(id, isSaved);
  }
}

function performToggleShortlist(id) {
  var idx = state.shortlist.indexOf(id);
  var added = false;
  if (idx > -1) {
    state.shortlist.splice(idx, 1);
    showToast(getT().removedShortlist);
  } else {
    state.shortlist.push(id);
    added = true;
    showToast(getT().savedShortlist);
  }
  localStorage.setItem('asia-luxury-shortlist', JSON.stringify(state.shortlist));
  updateSaveButton(id);
  renderShortlist();
  updateShortlistCount();
  if (document.getElementById('list-overlay').classList.contains('open')) renderListOverlay();
  refreshOpenMapQuickMenu(id);
  if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.onShortlistChanged) {
    window.AsiaLuxuryDining.onShortlistChanged(id, added);
  }

  if (state.user && window.AsiaLuxuryCloud) {
    var op = added
      ? window.AsiaLuxuryCloud.addShortlistItem(id)
      : window.AsiaLuxuryCloud.removeShortlistItem(id);
    op.catch(handleCloudWriteError);
  }
}

document.getElementById('detail-save').addEventListener('click', function() {
  var activeObj = state.currentProperty || state.currentRestaurant;
  if (!activeObj) return;
  var id = activeObj.id;
  var alreadySaved = state.shortlist.indexOf(id) !== -1;
  if (alreadySaved) {
    performToggleShortlist(id);
  } else {
    requireCloudAuthOrGuest('shortlist', function() {
      if (state.shortlist.indexOf(id) !== -1) {
        showToast(getT().signedInToast);
        return;
      }
      performToggleShortlist(id);
    });
  }
});

function updateShortlistCount() {
  var el = document.getElementById('shortlist-count');
  if (el) el.textContent = state.shortlist.length;
}

function renderShortlist() {
  if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.renderGroupedShortlist) {
    window.AsiaLuxuryDining.renderGroupedShortlist();
    return;
  }
  var container = document.getElementById('shortlist-content');
  var t = getT();
  var bannerHTML = buildCloudSyncBannerHTML();
  if (state.shortlist.length === 0) {
    container.innerHTML = bannerHTML + '<div class="shortlist-empty"><i class="far fa-heart"></i><p>' + t.shortlistEmpty + '</p></div>';
    return;
  }
  var items = state.shortlist.map(function(id) {
    var prop = asiaLuxuryProperties.find(function(p) { return p.id === id; });
    if (!prop) return '';
    var mc = getMarkerColor(prop);
    return '<div class="shortlist-item" onclick="openDetail(' + prop.id + ')">' +
      '<div class="sl-pin" style="background:' + mc.color + '"></div>' +
      '<div class="sl-info"><div class="sl-name">' + getPropName(prop) + '</div><div class="sl-city">' + getPropCity(prop) + ', ' + getPropCountry(prop) + ' \u00B7 ' + getTypeLabel(prop.type) + '</div></div>' +
      '<div class="sl-item-actions">' +
      '<button type="button" class="sl-fly" onclick="event.stopPropagation(); flyToVenueOnMap(' + prop.id + ')" title="' + t.showOnMap + '" aria-label="' + t.showOnMap + '">' + TARGET_FLY_SVG + '</button>' +
      '<button class="sl-remove" onclick="event.stopPropagation(); removeFromShortlist(' + prop.id + ')" title="Remove"><i class="fas fa-times"></i></button></div></div>';
  }).join('');

  container.innerHTML = bannerHTML + items + '<div class="export-btns">' +
    '<button class="export-btn" onclick="exportShortlist(\'csv\')"><i class="fas fa-file-csv"></i> ' + t.exportCSV + '</button>' +
    '<button class="export-btn" onclick="exportShortlist(\'json\')"><i class="fas fa-code"></i> ' + t.exportJSON + '</button></div>';
}

function removeFromShortlist(id) {
  state.shortlist = state.shortlist.filter(function(i) { return i !== id; });
  localStorage.setItem('asia-luxury-shortlist', JSON.stringify(state.shortlist));
  renderShortlist();
  updateShortlistCount();
  var activeObj = state.currentProperty || state.currentRestaurant;
  if (activeObj && activeObj.id === id) updateSaveButton(id);
  if (document.getElementById('list-overlay').classList.contains('open')) renderListOverlay();
  refreshOpenMapQuickMenu(id);
  if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.onShortlistChanged) {
    window.AsiaLuxuryDining.onShortlistChanged(id, false);
  }
  showToast(getT().removedShortlist);
  if (state.user && window.AsiaLuxuryCloud) {
    window.AsiaLuxuryCloud.removeShortlistItem(id).catch(handleCloudWriteError);
  }
}

function exportShortlist(format) {
  if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.exportUnifiedShortlist) {
    window.AsiaLuxuryDining.exportUnifiedShortlist(format);
    return;
  }
  var items = state.shortlist.map(function(id) { return asiaLuxuryProperties.find(function(p) { return p.id === id; }); }).filter(Boolean);
  if (items.length === 0) return;
  var blob, filename;
  if (format === 'csv') {
    var headers = ['Name', 'City', 'Country', 'Type', 'Chains', 'Programs', 'Michelin Keys', 'Latitude', 'Longitude', 'Website'];
    var rows = items.map(function(p) {
      return ['"' + p.name + '"', p.city, p.country, p.type, '"' + p.chains.map(getChainLabel).join('; ') + '"', '"' + p.programs.join('; ') + '"', p.michelinKeys, p.lat, p.lng, p.website];
    });
    var csv = [headers.join(',')].concat(rows.map(function(r) { return r.join(','); })).join('\n');
    blob = new Blob([csv], { type: 'text/csv' });
    filename = 'asia-luxury-shortlist.csv';
  } else {
    blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
    filename = 'asia-luxury-shortlist.json';
  }
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
  showToast(getT().exportedAs + ' ' + format.toUpperCase());
}

// ═══════════════════════════════════════════════════════════
//  BEEN THERE & RATING
// ═══════════════════════════════════════════════════════════
function updateStaySection(id) {
  var stay = state.stays[id];
  var t = getT();
  var beenBtn = document.getElementById('detail-been-there');
  var ratingDiv = document.getElementById('detail-rating');
  var ratingText = document.getElementById('rating-text');
  var stars = document.querySelectorAll('#star-rating i');

  if (stay) {
    var r = stay.rating || 0;
    beenBtn.classList.add('active');
    beenBtn.innerHTML = '<i class="fas ' + (state.pinStyle === 'pushpin' ? 'fa-thumbtack' : 'fa-check-circle') + '"></i> ' + t.beenThereDone;
    ratingDiv.style.display = 'flex';
    stars.forEach(function(s, i) {
      s.className = i < r ? 'fas fa-star active' : 'far fa-star';
    });
    ratingText.textContent = r > 0
      ? (r + '/5' + (stay.date ? ' \u00B7 ' + stay.date : ''))
      : (t.optionalRatingHint + (stay.date ? ' \u00B7 ' + stay.date : ''));
  } else {
    beenBtn.classList.remove('active');
    beenBtn.innerHTML = '<i class="fas fa-suitcase"></i> ' + t.beenThere;
    ratingDiv.style.display = 'none';
    stars.forEach(function(s) { s.className = 'far fa-star'; });
    ratingText.textContent = '';
  }
}

function syncPinStyleUI() {
  var t = getT();
  var isPushpin = state.pinStyle === 'pushpin';
  var dot = document.getElementById('legend-visited-dot');
  if (dot) {
    dot.classList.toggle('is-pushpin', isPushpin);
    dot.innerHTML = '<i class="fas ' + (isPushpin ? 'fa-thumbtack' : 'fa-check') + '" style="font-size:7px"></i>';
  }
  var titleEl = document.getElementById('legend-style-title');
  if (titleEl) titleEl.textContent = t.pinStyleLabel;
  document.querySelectorAll('[data-pin-style]').forEach(function(btn) {
    var st = btn.dataset.pinStyle;
    btn.classList.toggle('active', st === state.pinStyle);
    var sp = btn.querySelector('span');
    if (sp) sp.textContent = st === 'pushpin' ? t.pinStylePushpin : t.pinStyleSeal;
  });
}

function setVisitedPinStyle(style) {
  if (style !== 'pushpin' && style !== 'seal') return;
  state.pinStyle = style;
  localStorage.setItem('asia-luxury-pin-style', style);
  syncPinStyleUI();
  updateMapMarkers();
  renderStays();
  if (state.currentProperty && document.getElementById('detail-panel').classList.contains('open')) {
    updateStaySection(state.currentProperty.id);
  }
  if (state.currentProperty) {
    var m = state.markers[state.currentProperty.id];
    if (m && m.isPopupOpen && m.isPopupOpen()) {
      m.setPopupContent(buildPopupHTML(state.currentProperty));
    }
  }
  if (document.getElementById('list-overlay').classList.contains('open')) {
    renderListOverlay();
  }
  refreshOpenMapQuickMenu();
  if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.onPinStyleChanged) {
    window.AsiaLuxuryDining.onPinStyleChanged(style);
  }
  if (state.user && window.AsiaLuxuryCloud) {
    window.AsiaLuxuryCloud.updatePinStyle(style).catch(handleCloudWriteError);
  }
}

function getCollectorTier(count) {
  var isZh = LANG === 'zh-TW';
  var tiers = [
    { min: 1, next: 3, en: 'First Stamp', zh: '\u521d\u555f\u884c\u65c5' },
    { min: 3, next: 6, en: 'Discerning Traveler', zh: '\u54c1\u5473\u884c\u5bb6' },
    { min: 6, next: 15, en: 'Grand Connoisseur', zh: '\u5962\u83ef\u9451\u8cde\u5bb6' },
    { min: 15, next: 30, en: 'Asia Luminary', zh: '\u4e9e\u6d32\u540d\u5bbf\u6536\u85cf\u5bb6' },
    { min: 30, next: null, en: 'Master Collector', zh: '\u6bbf\u5802\u7d1a\u65c5\u5bbf\u5927\u5e2b' }
  ];
  var current = tiers[0];
  for (var i = 0; i < tiers.length; i++) {
    if (count >= tiers[i].min) current = tiers[i];
  }
  var nextTier = null;
  for (var j = 0; j < tiers.length; j++) {
    if (tiers[j].min > count) { nextTier = tiers[j]; break; }
  }
  return {
    name: isZh ? current.zh : current.en,
    nextName: nextTier ? (isZh ? nextTier.zh : nextTier.en) : null,
    nextTarget: nextTier ? nextTier.min : null,
    prevTarget: current.min
  };
}

function getPassportProgressPct(count, tier) {
  if (!count || count <= 0) return 0;
  if (!tier || !tier.nextTarget) return 100;
  return Math.min(100, Math.round(((count - tier.prevTarget + 1) / (tier.nextTarget - tier.prevTarget + 1)) * 100));
}

function buildBarTicksHTML(tier) {
  if (!tier || !tier.nextTarget) return '';
  var steps = tier.nextTarget - tier.prevTarget + 1;
  if (steps < 2 || steps > 15) return '';
  var ticks = '';
  for (var i = 1; i < steps; i++) {
    var leftPct = ((i / steps) * 100).toFixed(2);
    ticks += '<span style="position:absolute;top:0;bottom:0;left:' + leftPct + '%;width:1px;background:rgba(15,26,46,.42);"></span>';
  }
  return '<div class="passport-bar-ticks" aria-hidden="true">' + ticks + '</div>';
}

function buildOdometerHTML(prevVal, newVal, animate) {
  if (!animate || prevVal === newVal) return String(newVal);
  return '<span class="odometer-slot"><span class="odometer-track">' +
    '<span class="odometer-val">' + prevVal + '</span>' +
    '<span class="odometer-val">' + newVal + '</span>' +
    '</span></span>';
}

function prefersReducedMotion() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function clearElementTimers(el) {
  if (!el || !el._animTimers) return;
  el._animTimers.forEach(function(tid) { clearTimeout(tid); });
  el._animTimers = [];
}

function scheduleElementTimer(el, fn, ms) {
  if (!el._animTimers) el._animTimers = [];
  var tid = setTimeout(fn, ms);
  el._animTimers.push(tid);
  return tid;
}

function animatePassportProgressElements(rootEl, opts) {
  if (!rootEl || !opts) return;
  clearElementTimers(rootEl);

  var fillEl = rootEl.querySelector('.passport-bar-fill, .ppt-bar-fill');
  var tierEl = rootEl.querySelector('.passport-tier, .ppt-tier');
  var tracks = rootEl.querySelectorAll('.odometer-track');

  if (prefersReducedMotion()) {
    tracks.forEach(function(tr) { tr.classList.add('rolled'); });
    if (fillEl) fillEl.style.width = opts.newPct + '%';
    if (tierEl) tierEl.textContent = opts.newTierName;
    return;
  }

  scheduleElementTimer(rootEl, function() {
    tracks.forEach(function(tr) { tr.classList.add('rolled'); });
  }, 95);

  if (fillEl) {
    if (!opts.rankedUp) {
      scheduleElementTimer(rootEl, function() {
        fillEl.classList.add('is-advancing');
        fillEl.style.width = opts.newPct + '%';
      }, 140);
      scheduleElementTimer(rootEl, function() {
        fillEl.classList.remove('is-advancing');
      }, 1080);
    } else {
      scheduleElementTimer(rootEl, function() {
        fillEl.classList.add('is-advancing');
        fillEl.style.width = '100%';
      }, 140);
      scheduleElementTimer(rootEl, function() {
        rootEl.classList.remove('is-rankup-flash');
        void rootEl.offsetWidth;
        rootEl.classList.add('is-rankup-flash');
        if (tierEl) {
          tierEl.textContent = opts.newTierName;
          tierEl.classList.remove('tier-just-revealed');
          void tierEl.offsetWidth;
          tierEl.classList.add('tier-just-revealed');
        }
        fillEl.classList.remove('is-advancing');
        fillEl.style.transition = 'none';
        fillEl.style.width = '0%';
        void fillEl.offsetWidth;
        fillEl.style.transition = '';
        fillEl.classList.add('is-advancing');
        fillEl.style.width = opts.newPct + '%';
      }, 720);
      scheduleElementTimer(rootEl, function() {
        fillEl.classList.remove('is-advancing');
        rootEl.classList.remove('is-rankup-flash');
      }, 1780);
    }
  }
}

function playStampChime(isMilestone) {
  try {
    if (prefersReducedMotion()) return;
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    var ctx = new AudioCtx();
    var now = ctx.currentTime;
    var notes = isMilestone ? [587.33, 880.0, 1174.66] : [587.33, 880.0];
    notes.forEach(function(freq, idx) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.068);
      var peak = idx === 2 ? 0.038 : 0.05;
      gain.gain.setValueAtTime(0.0001, now + idx * 0.068);
      gain.gain.exponentialRampToValueAtTime(peak, now + idx * 0.068 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.068 + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.068);
      osc.stop(now + idx * 0.068 + 0.4);
    });
    setTimeout(function() { if (ctx.close) ctx.close(); }, 720);
  } catch (e) {}
}

function triggerBeenButtonSheen(el) {
  if (!el || prefersReducedMotion()) return;
  el.classList.remove('been-just-stamped');
  void el.offsetWidth;
  el.classList.add('been-just-stamped');
  setTimeout(function() {
    if (el) el.classList.remove('been-just-stamped');
  }, 680);
}

function pulseStaysTabBadge() {
  var el = document.getElementById('stays-count');
  if (!el || prefersReducedMotion()) return;
  el.classList.remove('badge-tick');
  void el.offsetWidth;
  el.classList.add('badge-tick');
  setTimeout(function() {
    if (el) el.classList.remove('badge-tick');
  }, 600);
}

var passportToastHideTimer = null;
var passportToastHovered = false;

function hidePassportProgressCard() {
  var card = document.getElementById('passport-progress-toast');
  if (!card) return;
  if (passportToastHideTimer) {
    clearTimeout(passportToastHideTimer);
    passportToastHideTimer = null;
  }
  clearElementTimers(card);
  card.classList.remove('show', 'is-rankup-flash');
}

function showPassportProgressCard(animData) {
  var card = document.getElementById('passport-progress-toast');
  if (!card || !animData) return;

  var plainToast = document.getElementById('toast');
  if (plainToast) plainToast.classList.remove('show');

  if (passportToastHideTimer) {
    clearTimeout(passportToastHideTimer);
    passportToastHideTimer = null;
  }
  clearElementTimers(card);

  var t = getT();
  var isPushpin = state.pinStyle === 'pushpin';
  var kickerText = animData.rankedUp
    ? ('\u2605 ' + t.rankElevated)
    : (animData.isNewCountry
      ? (t.newCountryPrefix + ' ' + animData.countryLabel)
      : t.passportKicker);

  var initialTierTitle = animData.rankedUp ? animData.prevTierName : animData.newTierName;
  var progressLabel = animData.tier.nextTarget
    ? (t.nextRankPrefix + ' ' + animData.tier.nextName + ' (' + (animData.tier.nextTarget - animData.newCount) + ' ' + t.moreStays + ')')
    : t.maxRankReached;

  var countryNumHTML = buildOdometerHTML(animData.prevCountriesCount, animData.newCountriesCount, animData.isNewCountry);
  var stayNumHTML = buildOdometerHTML(animData.prevCount, animData.newCount, true);
  var countryWord = animData.newCountriesCount === 1 ? t.countryLabel : t.countriesLabel;

  card.innerHTML =
    '<button type="button" class="ppt-close" aria-label="Close"><i class="fas fa-times"></i></button>' +
    '<div class="ppt-top">' +
      '<div class="ppt-seal-wrap">' +
        '<div class="ppt-seal' + (isPushpin ? ' is-pushpin' : '') + ' is-stamping" aria-hidden="true">' +
          '<i class="fas ' + (isPushpin ? 'fa-thumbtack' : 'fa-check') + '"></i>' +
        '</div>' +
        '<span class="seal-halo" aria-hidden="true"></span>' +
      '</div>' +
      '<div class="ppt-heading">' +
        '<div class="ppt-kicker">' + kickerText + '</div>' +
        '<div class="ppt-tier">' + initialTierTitle + '</div>' +
      '</div>' +
      '<div class="ppt-counter">' +
        '<span class="progress-delta" aria-hidden="true">+1</span>' +
        '<div class="ppt-count-main">' +
          '<span>' + stayNumHTML + '</span>' +
          '<span class="ppt-count-total">/' + animData.totalProps + '</span>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="ppt-bar-wrap">' +
      '<div class="ppt-bar-track">' +
        buildBarTicksHTML(animData.tier) +
        '<div class="ppt-bar-fill' + (isPushpin ? ' is-pushpin-bar' : '') + '" style="width:' + animData.prevPct + '%">' +
          '<span class="bar-sheen-clip"></span>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="ppt-meta">' +
      '<span class="ppt-meta-left">' + progressLabel + '</span>' +
      '<span class="ppt-meta-right">' +
        '<span class="ppt-country-pill"><strong>' + countryNumHTML + '</strong>/' + animData.totalCountries + ' ' + countryWord + '</span>' +
        '<span>' + t.viewPassport + ' \u203A</span>' +
      '</span>' +
    '</div>';

  var closeBtn = card.querySelector('.ppt-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      hidePassportProgressCard();
    });
  }

  card.classList.remove('is-rankup-flash');
  card.classList.add('show');
  animatePassportProgressElements(card, animData);

  var duration = (animData.rankedUp || animData.isNewCountry) ? 5000 : 4200;
  passportToastHideTimer = setTimeout(function() {
    if (!passportToastHovered) hidePassportProgressCard();
  }, duration);
}

(function initPassportProgressToastEvents() {
  var card = document.getElementById('passport-progress-toast');
  if (!card) return;
  card.addEventListener('mouseenter', function() {
    passportToastHovered = true;
    if (passportToastHideTimer) {
      clearTimeout(passportToastHideTimer);
      passportToastHideTimer = null;
    }
  });
  card.addEventListener('mouseleave', function() {
    passportToastHovered = false;
    if (card.classList.contains('show')) {
      passportToastHideTimer = setTimeout(hidePassportProgressCard, 1500);
    }
  });
  card.addEventListener('click', function() {
    hidePassportProgressCard();
    openStaysTab();
  });
})();

function toggleBeenThere(id, triggerEl) {
  var wasVisited = !!state.stays[id];
  if (wasVisited) {
    performToggleBeenThere(id, triggerEl);
  } else {
    requireCloudAuthOrGuest('stay', function() {
      if (state.stays[id]) {
        showToast(getT().signedInToast);
        return;
      }
      performToggleBeenThere(id, triggerEl);
    });
  }
}

function performToggleBeenThere(id, triggerEl) {
  if (id >= 10001 && window.AsiaLuxuryDining && window.AsiaLuxuryDining.performToggleDined) {
    window.AsiaLuxuryDining.performToggleDined(id, triggerEl);
    return;
  }
  var prop = asiaLuxuryProperties.find(function(p) { return p.id === id; });
  if (!prop) return;
  var t = getT();
  var wasVisited = !!state.stays[id];
  var fromPopup = !!(triggerEl && triggerEl.classList && triggerEl.classList.contains('popup-been-btn'));

  var prevStayIds = Object.keys(state.stays).filter(function(sid) { return parseInt(sid, 10) < 10000; });
  var prevCount = prevStayIds.length;
  var prevCountrySet = {};
  prevStayIds.forEach(function(sid) {
    var sp = asiaLuxuryProperties.find(function(p) { return p.id === parseInt(sid, 10); });
    if (sp) prevCountrySet[sp.country] = true;
  });
  var prevCountriesCount = Object.keys(prevCountrySet).length;
  var hadCountryBefore = !!prevCountrySet[prop.country];
  var prevTier = prevCount > 0 ? getCollectorTier(prevCount) : null;
  var prevPct = prevCount > 0 ? getPassportProgressPct(prevCount, prevTier) : 0;

  var animData = null;
  var stayDateStr = new Date().toISOString().slice(0, 7);

  if (wasVisited) {
    delete state.stays[id];
    state.pendingPassportAnim = null;
    hidePassportProgressCard();
    showToast(t.removedStays);
  } else {
    state.stays[id] = { rating: 0, date: stayDateStr };
    var newCount = Object.keys(state.stays).filter(function(sid) { return parseInt(sid, 10) < 10000; }).length;
    var newCountriesCount = hadCountryBefore ? prevCountriesCount : (prevCountriesCount + 1);
    var newTier = getCollectorTier(newCount);
    var newPct = getPassportProgressPct(newCount, newTier);
    var rankedUp = !!(prevTier && newTier.name !== prevTier.name);
    var isNewCountry = !hadCountryBefore;

    var allCountries = {};
    asiaLuxuryProperties.forEach(function(p) { allCountries[p.country] = true; });

    animData = {
      prevCount: prevCount,
      newCount: newCount,
      prevCountriesCount: prevCountriesCount,
      newCountriesCount: newCountriesCount,
      prevPct: prevPct,
      newPct: newPct,
      prevTierName: prevTier ? prevTier.name : newTier.name,
      newTierName: newTier.name,
      rankedUp: rankedUp,
      isNewCountry: isNewCountry,
      countryLabel: getPropCountry(prop),
      totalProps: asiaLuxuryProperties.length,
      totalCountries: Object.keys(allCountries).length,
      tier: newTier,
      ts: Date.now()
    };

    playStampChime(rankedUp || isNewCountry);
  }

  localStorage.setItem('asia-luxury-stays', JSON.stringify(state.stays));
  if (state.currentProperty && state.currentProperty.id === id) {
    updateStaySection(id);
    if (!wasVisited) triggerBeenButtonSheen(document.getElementById('detail-been-there'));
  }
  updateStaysCount();
  if (!wasVisited) pulseStaysTabBadge();

  var staysTabEl = document.getElementById('tab-stays');
  var sidebarEl = document.getElementById('sidebar');
  var staysVisible = !!(staysTabEl && staysTabEl.classList.contains('active') && sidebarEl && !sidebarEl.classList.contains('collapsed'));

  if (animData) {
    if (staysVisible) {
      state.pendingPassportAnim = null;
      renderStays(animData);
    } else {
      state.pendingPassportAnim = animData;
      renderStays();
    }
    showPassportProgressCard(animData);
  } else {
    renderStays();
  }

  updateMapMarkers(wasVisited ? null : id);
  applyFilters();

  var marker = state.markers[id];
  if (marker && marker.isPopupOpen && marker.isPopupOpen()) {
    marker.setPopupContent(buildPopupHTML(prop));
    if (!wasVisited && fromPopup) {
      var popupEl = marker.getPopup && marker.getPopup().getElement();
      var freshBtn = popupEl ? popupEl.querySelector('.popup-been-btn') : null;
      if (freshBtn) triggerBeenButtonSheen(freshBtn);
    }
  }

  refreshOpenMapQuickMenu(id);

  if (state.user && window.AsiaLuxuryCloud) {
    var cloudOp = wasVisited
      ? window.AsiaLuxuryCloud.deleteStay(id)
      : window.AsiaLuxuryCloud.createStay(id, 0, stayDateStr);
    cloudOp.catch(handleCloudWriteError);
  }
}

function setStayRating(id, newRating, opts) {
  if (!state.stays[id]) return;
  var clamped = Math.max(0, Math.min(5, parseInt(newRating, 10) || 0));
  state.stays[id].rating = clamped;
  localStorage.setItem('asia-luxury-stays', JSON.stringify(state.stays));

  if ((state.currentProperty && state.currentProperty.id === id) || (state.currentRestaurant && state.currentRestaurant.id === id)) {
    updateStaySection(id);
  }
  renderStays();
  updateMapMarkers();
  if (id >= 10001 && window.AsiaLuxuryDining && window.AsiaLuxuryDining.refreshDiningMarkers) {
    window.AsiaLuxuryDining.refreshDiningMarkers();
  }

  var prop = asiaLuxuryProperties.find(function(p) { return p.id === id; });
  var marker = state.markers[id];
  if (prop && marker && marker.isPopupOpen && marker.isPopupOpen()) {
    marker.setPopupContent(buildPopupHTML(prop));
  }
  if (document.getElementById('list-overlay').classList.contains('open')) {
    renderListOverlay();
  }
  refreshOpenMapQuickMenu(id);

  if (opts && opts.showToast) {
    var t = getT();
    showToast(clamped > 0 ? (t.ratedToastPrefix + ' ' + clamped + '/5 \u2605') : t.unratedLabel);
  }

  if (state.user && window.AsiaLuxuryCloud) {
    window.AsiaLuxuryCloud.updateStayRating(id, clamped).catch(handleCloudWriteError);
  }
}

document.getElementById('detail-been-there').addEventListener('click', function() {
  var activeObj = state.currentProperty || state.currentRestaurant;
  if (!activeObj) return;
  toggleBeenThere(activeObj.id, this);
});

document.getElementById('star-rating').addEventListener('click', function(e) {
  var star = e.target.closest('i');
  var activeObj = state.currentProperty || state.currentRestaurant;
  if (!star || !activeObj) return;
  var rating = parseInt(star.dataset.star, 10);
  var id = activeObj.id;
  if (!state.stays[id]) return;
  // Tap the currently selected star again to clear rating back to unrated (0)
  var newRating = state.stays[id].rating === rating ? 0 : rating;
  setStayRating(id, newRating);
});

document.getElementById('star-rating').addEventListener('mouseover', function(e) {
  var star = e.target.closest('i');
  if (!star) return;
  var rating = parseInt(star.dataset.star, 10);
  document.querySelectorAll('#star-rating i').forEach(function(s, i) {
    s.className = i < rating ? 'fas fa-star hover' : 'far fa-star';
  });
});

document.getElementById('star-rating').addEventListener('mouseout', function() {
  var activeObj = state.currentProperty || state.currentRestaurant;
  if (!activeObj) return;
  var stay = state.stays[activeObj.id];
  if (!stay) return;
  document.querySelectorAll('#star-rating i').forEach(function(s, i) {
    s.className = i < stay.rating ? 'fas fa-star active' : 'far fa-star';
  });
});

// ═══════════════════════════════════════════════════════════
//  MY STAYS & PASSPORT COLLECTOR PROGRESS
// ═══════════════════════════════════════════════════════════
function updateStaysCount() {
  var el = document.getElementById('stays-count');
  if (el) el.textContent = Object.keys(state.stays).length;
}

function showMyVisitedPins() {
  state.filters.stayedOnly = !state.filters.stayedOnly;
  applyFilters();
  renderStays();
  if (state.filters.stayedOnly) {
    var coords = [];
    Object.keys(state.stays).forEach(function(id) {
      var p = asiaLuxuryProperties.find(function(x) { return x.id === parseInt(id, 10); });
      if (p) coords.push([p.lat, p.lng]);
    });
    if (coords.length === 1) {
      map.setView(coords[0], 12, { animate: true });
    } else if (coords.length > 1) {
      map.fitBounds(L.latLngBounds(coords), { padding: [55, 55], maxZoom: 12 });
    }
    if (isMobile()) closeSidebar();
  }
}

function renderStays(animData) {
  var container = document.getElementById('stays-content');
  var stayIds = Object.keys(state.stays);
  var t = getT();
  var bannerHTML = buildCloudSyncBannerHTML();

  if (stayIds.length === 0) {
    container.innerHTML = bannerHTML + '<div class="shortlist-empty"><i class="fas fa-suitcase"></i><p>' + t.staysEmpty + '</p></div>';
    return;
  }

  var stays = stayIds.map(function(id) {
    var prop = asiaLuxuryProperties.find(function(p) { return p.id === parseInt(id, 10); });
    return prop ? { prop: prop, stay: state.stays[id] } : null;
  }).filter(Boolean).sort(function(a, b) {
    return (b.stay.rating || 0) - (a.stay.rating || 0) || a.prop.name.localeCompare(b.prop.name);
  });

  var isPushpin = state.pinStyle === 'pushpin';
  var pinDotStyle = isPushpin
    ? 'background:linear-gradient(145deg,#C82D3F,#861624);border:1.5px solid #F0D588;'
    : 'background:linear-gradient(145deg,#0D7D59,#074F38);border:1.5px solid #D8B25E;';

  var items = stays.map(function(entry) {
    var prop = entry.prop, stay = entry.stay;
    var r = stay.rating || 0;
    var ratingRowHTML = '';
    if (r > 0) {
      var starsHTML = '';
      for (var i = 0; i < 5; i++) {
        starsHTML += '<i class="' + (i < r ? 'fas' : 'far') + ' fa-star" style="font-size:13px;color:' + (i < r ? '#E59D1C' : '#D4CFC4') + '"></i>';
      }
      ratingRowHTML = '<div style="margin-top:4px;display:flex;align-items:center;gap:6px;">' + starsHTML +
        '<span style="font-size:10.5px;color:#888E99;">' + r + '/5' + (stay.date ? ' \u00B7 ' + stay.date : '') + '</span></div>';
    } else {
      ratingRowHTML = '<div style="margin-top:4px;font-size:10.5px;color:#888E99;">' +
        t.unratedLabel + (stay.date ? ' \u00B7 ' + stay.date : '') + '</div>';
    }
    return '<div class="shortlist-item" onclick="openDetail(' + prop.id + ')">' +
      '<div class="sl-pin" style="' + pinDotStyle + '"></div>' +
      '<div class="sl-info"><div class="sl-name">' + getPropName(prop) + '</div><div class="sl-city">' + getPropCity(prop) + ', ' + getPropCountry(prop) + '</div>' +
      ratingRowHTML + '</div>' +
      '<div class="sl-item-actions">' +
      '<button type="button" class="sl-fly" onclick="event.stopPropagation(); flyToVenueOnMap(' + prop.id + ')" title="' + t.showOnMap + '" aria-label="' + t.showOnMap + '">' + TARGET_FLY_SVG + '</button>' +
      '<button class="sl-remove" onclick="event.stopPropagation(); removeStay(' + prop.id + ')" title="Remove"><i class="fas fa-times"></i></button></div></div>';
  }).join('');

  var ratedStays = stays.filter(function(s) { return (s.stay.rating || 0) > 0; });
  var avgRatingText = ratedStays.length > 0
    ? ('\u2605 ' + (ratedStays.reduce(function(sum, s) { return sum + s.stay.rating; }, 0) / ratedStays.length).toFixed(1) + '/5')
    : '';
  var totalKeys = stays.reduce(function(sum, s) { return sum + (s.prop.michelinKeys || 0); }, 0);
  var countries = [];
  stays.forEach(function(s) {
    var cName = getPropCountry(s.prop);
    if (countries.indexOf(cName) === -1) countries.push(cName);
  });

  var allCountries = {};
  asiaLuxuryProperties.forEach(function(p) { allCountries[p.country] = true; });
  var totalCountryCount = Object.keys(allCountries).length;

  var tier = getCollectorTier(stays.length);
  var pct = getPassportProgressPct(stays.length, tier);
  var progressLabel = tier.nextTarget
    ? (t.nextRankPrefix + ' ' + tier.nextName + ' (' + (tier.nextTarget - stays.length) + ' ' + t.moreStays + ')')
    : t.maxRankReached;

  var shouldAnim = !!(animData && animData.newCount === stays.length);
  var initialPct = shouldAnim ? animData.prevPct : pct;
  var initialTierTitle = (shouldAnim && animData.rankedUp) ? animData.prevTierName : tier.name;
  var stayMetricHTML = shouldAnim
    ? buildOdometerHTML(animData.prevCount, animData.newCount, true)
    : String(stays.length);
  var countryMetricHTML = (shouldAnim && animData.isNewCountry)
    ? buildOdometerHTML(animData.prevCountriesCount, animData.newCountriesCount, true)
    : String(countries.length);

  var passportHTML =
    '<div class="passport-card" id="passport-card">' +
      '<div class="passport-top">' +
        '<div>' +
          '<div class="passport-kicker">' + t.passportKicker + '</div>' +
          '<div class="passport-tier">' + initialTierTitle + '</div>' +
        '</div>' +
        '<div class="passport-seal-wrap">' +
          '<div class="passport-seal' + (isPushpin ? ' is-pushpin' : '') + (shouldAnim ? ' is-stamping' : '') + '" aria-hidden="true"><i class="fas ' + (isPushpin ? 'fa-thumbtack' : 'fa-check') + '"></i></div>' +
          (shouldAnim ? '<span class="seal-halo" aria-hidden="true"></span>' : '') +
        '</div>' +
      '</div>' +
      '<div class="passport-metrics">' +
        '<span class="passport-metric-anchor">' +
          (shouldAnim ? '<span class="progress-delta" aria-hidden="true">+1</span>' : '') +
          '<strong>' + stayMetricHTML + '</strong>&nbsp;/ ' + asiaLuxuryProperties.length + ' ' + t.properties +
        '</span>' +
        '<span class="passport-sep">\u00B7</span>' +
        '<span><strong>' + countryMetricHTML + '</strong> / ' + totalCountryCount + ' ' + (countries.length === 1 ? t.countryLabel : t.countriesLabel) + '</span>' +
        (totalKeys > 0 ? '<span class="passport-sep">\u00B7</span><span><strong>' + totalKeys + '</strong> ' + t.keysStayed + '</span>' : '') +
      '</div>' +
      '<div class="passport-bar-wrap">' +
        '<div class="passport-bar-track">' +
          buildBarTicksHTML(tier) +
          '<div class="passport-bar-fill' + (isPushpin ? ' is-pushpin-bar' : '') + '" style="width:' + initialPct + '%"><span class="bar-sheen-clip"></span></div>' +
        '</div>' +
        '<div class="passport-bar-meta"><span>' + progressLabel + '</span>' + (avgRatingText ? '<span>' + avgRatingText + '</span>' : '') + '</div>' +
      '</div>' +
      '<button class="passport-show-btn" onclick="showMyVisitedPins()">' +
        '<i class="fas fa-thumbtack"></i> ' + (state.filters.stayedOnly ? t.showAllPins : t.showMyPins) +
      '</button>' +
      '<div class="passport-style-row">' +
        '<span class="passport-style-label">' + t.pinStyleLabel + '</span>' +
        '<div class="pin-style-switch">' +
          '<button type="button" data-pin-style="pushpin" class="' + (isPushpin ? 'active' : '') + '" onclick="setVisitedPinStyle(\'pushpin\')"><i class="fas fa-thumbtack"></i> <span>' + t.pinStylePushpin + '</span></button>' +
          '<button type="button" data-pin-style="seal" class="' + (!isPushpin ? 'active' : '') + '" onclick="setVisitedPinStyle(\'seal\')"><i class="fas fa-check"></i> <span>' + t.pinStyleSeal + '</span></button>' +
        '</div>' +
      '</div>' +
    '</div>';

  var diningPassportHTML = (window.AsiaLuxuryDining && window.AsiaLuxuryDining.buildDiningPassportHTML)
    ? window.AsiaLuxuryDining.buildDiningPassportHTML()
    : '';

  if (stays.length === 0 && diningPassportHTML) {
    container.innerHTML = bannerHTML + diningPassportHTML;
    return;
  }

  container.innerHTML = bannerHTML + passportHTML +
    items + diningPassportHTML + '<div class="export-btns">' +
    '<button class="export-btn" onclick="exportStays(\'csv\')"><i class="fas fa-file-csv"></i> ' + t.exportCSV + '</button>' +
    '<button class="export-btn" onclick="exportStays(\'json\')"><i class="fas fa-code"></i> ' + t.exportJSON + '</button></div>';

  if (shouldAnim) {
    var cardEl = document.getElementById('passport-card');
    if (cardEl) animatePassportProgressElements(cardEl, animData);
  }
}

function removeStay(id) {
  delete state.stays[id];
  localStorage.setItem('asia-luxury-stays', JSON.stringify(state.stays));
  updateStaysCount();
  renderStays();
  updateMapMarkers();
  applyFilters();
  var activeObj = state.currentProperty || state.currentRestaurant;
  if (activeObj && activeObj.id === id) updateStaySection(id);
  refreshOpenMapQuickMenu(id);
  showToast(getT().removedStays);
  if (state.user && window.AsiaLuxuryCloud) {
    window.AsiaLuxuryCloud.deleteStay(id).catch(handleCloudWriteError);
  }
}

function exportStays(format) {
  var stayIds = Object.keys(state.stays);
  if (stayIds.length === 0) return;
  var items = stayIds.map(function(id) {
    var prop = asiaLuxuryProperties.find(function(p) { return p.id === parseInt(id, 10); });
    if (!prop) return null;
    return Object.assign({}, prop, { myRating: state.stays[id].rating || null, stayDate: state.stays[id].date });
  }).filter(Boolean);

  var blob, filename;
  if (format === 'csv') {
    var headers = ['Name', 'City', 'Country', 'Type', 'Michelin Keys', 'Programs', 'Open Year', 'Private Onsen', 'My Rating', 'Stay Date', 'Latitude', 'Longitude'];
    var rows = items.map(function(p) {
      return ['"' + p.name + '"', p.city, p.country, p.type, p.michelinKeys, '"' + p.programs.join('; ') + '"', p.openYear || '', p.privateOnsen ? 'Yes' : 'No', p.myRating || '', p.stayDate, p.lat, p.lng];
    });
    var csv = [headers.join(',')].concat(rows.map(function(r) { return r.join(','); })).join('\n');
    blob = new Blob([csv], { type: 'text/csv' });
    filename = 'my-hotel-stays.csv';
  } else {
    blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
    filename = 'my-hotel-stays.json';
  }
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
  showToast(getT().staysExported + ' ' + format.toUpperCase());
}

function updateMapMarkers(justStampedId) {
  asiaLuxuryProperties.forEach(function(prop) {
    var marker = state.markers[prop.id];
    if (marker) {
      var isVisited = !!state.stays[prop.id];
      marker.setIcon(createMarkerIcon(prop, justStampedId === prop.id));
      marker.setZIndexOffset(isVisited ? 650 : 0);
      bindMarkerLongPress(marker, prop);
    }
  });
  if (markerClusterGroup && markerClusterGroup.refreshClusters) {
    markerClusterGroup.refreshClusters();
  }
}

// ═══════════════════════════════════════════════════════════
//  TABS & SIDEBAR
// ═══════════════════════════════════════════════════════════
function openStaysTab() {
  document.querySelectorAll('.tab-btn').forEach(function(b) { b.classList.remove('active'); });
  document.querySelectorAll('.tab-content').forEach(function(tc) { tc.classList.remove('active'); });
  var staysBtn = document.querySelector('[data-tab="stays"]');
  if (staysBtn) staysBtn.classList.add('active');
  var staysTab = document.getElementById('tab-stays');
  if (staysTab) staysTab.classList.add('active');
  if (document.getElementById('sidebar').classList.contains('collapsed')) openSidebar();
  if (isMobile() && document.getElementById('detail-panel').classList.contains('open')) closeDetail();
  if (state.pendingPassportAnim && (Date.now() - state.pendingPassportAnim.ts) < 15000) {
    var pending = state.pendingPassportAnim;
    state.pendingPassportAnim = null;
    renderStays(pending);
  }
}

document.querySelectorAll('.tab-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.tab-btn').forEach(function(b) { b.classList.remove('active'); });
    document.querySelectorAll('.tab-content').forEach(function(tc) { tc.classList.remove('active'); });
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    if (btn.dataset.tab === 'stays' && state.pendingPassportAnim && (Date.now() - state.pendingPassportAnim.ts) < 15000) {
      var pending = state.pendingPassportAnim;
      state.pendingPassportAnim = null;
      renderStays(pending);
    }
  });
});

function isMobile() { return window.innerWidth <= 768; }

function openSidebar() {
  document.getElementById('sidebar').classList.remove('collapsed');
  if (isMobile()) document.getElementById('sidebar-overlay').classList.add('visible');
  setTimeout(function() { map.invalidateSize(); }, 350);
}

function closeSidebar() {
  document.getElementById('sidebar').classList.add('collapsed');
  document.getElementById('sidebar-overlay').classList.remove('visible');
  setTimeout(function() { map.invalidateSize(); }, 350);
}

document.getElementById('sidebar-toggle').addEventListener('click', function() {
  var sidebar = document.getElementById('sidebar');
  if (sidebar.classList.contains('collapsed')) openSidebar();
  else closeSidebar();
});

document.getElementById('sidebar-overlay').addEventListener('click', closeSidebar);

map.on('click', function() {
  if (isMobile() && !document.getElementById('sidebar').classList.contains('collapsed')) closeSidebar();
});

map.on('moveend', function() {
  if (document.getElementById('list-overlay').classList.contains('open')) renderListOverlay();
});

if (isMobile()) document.getElementById('sidebar').classList.add('collapsed');

window.addEventListener('resize', function() {
  if (!isMobile()) {
    document.getElementById('sidebar-overlay').classList.remove('visible');
    document.getElementById('sidebar').classList.remove('collapsed');
  }
  setTimeout(function() { map.invalidateSize(); }, 120);
});

// ═══════════════════════════════════════════════════════════
//  TOAST
// ═══════════════════════════════════════════════════════════
var toastHideTimer = null;
function showToast(msg) {
  hidePassportProgressCard();
  var toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.add('show');
  if (toastHideTimer) clearTimeout(toastHideTimer);
  toastHideTimer = setTimeout(function() { toast.classList.remove('show'); }, 2400);
}

// ═══════════════════════════════════════════════════════════
//  LIST VIEW (Viewport-Filtered Responsive Grid)
// ═══════════════════════════════════════════════════════════
function openListView() {
  closeMapQuickMenu();
  document.getElementById('list-overlay').classList.add('open');
  document.getElementById('list-toggle').classList.add('active');
  renderListOverlay();
}

function closeListView() {
  document.getElementById('list-overlay').classList.remove('open');
  document.getElementById('list-toggle').classList.remove('active');
}

function renderListOverlay() {
  if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.renderUnifiedListOverlay) {
    window.AsiaLuxuryDining.renderUnifiedListOverlay();
    return;
  }
  var container = document.getElementById('list-overlay-body');
  var prevScrollTop = container ? container.scrollTop : 0;
  var countEl = document.getElementById('list-overlay-count');
  var sortSelect = document.getElementById('list-sort');
  var t = getT();

  var bounds = map.getBounds();
  var filtered = asiaLuxuryProperties.filter(function(p) {
    if (!matchesFilter(p)) return false;
    return bounds.contains([p.lat, p.lng]);
  });

  var sortBy = sortSelect.value;
  filtered.sort(function(a, b) {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'country') return a.country.localeCompare(b.country) || a.name.localeCompare(b.name);
    if (sortBy === 'michelinKeys') return b.michelinKeys - a.michelinKeys || a.name.localeCompare(b.name);
    if (sortBy === 'city') return a.city.localeCompare(b.city) || a.name.localeCompare(b.name);
    if (sortBy === 'newest') return (b.openYear || 0) - (a.openYear || 0) || a.name.localeCompare(b.name);
    if (sortBy === 'oldest') return (a.openYear || 9999) - (b.openYear || 9999) || a.name.localeCompare(b.name);
    if (sortBy === 'myRating') {
      var ra = state.stays[a.id] ? (state.stays[a.id].rating || 0) : -1;
      var rb = state.stays[b.id] ? (state.stays[b.id].rating || 0) : -1;
      return rb - ra || a.name.localeCompare(b.name);
    }
    return 0;
  });

  countEl.textContent = filtered.length + ' ' + t.propertiesInView;

  if (filtered.length === 0) {
    container.innerHTML = '<div class="shortlist-empty"><i class="fas fa-search"></i><p>' + t.noMatch + '</p></div>';
    return;
  }

  var cardsHTML = filtered.map(function(prop) {
    var mc = getMarkerColor(prop);
    var isSaved = state.shortlist.indexOf(prop.id) !== -1;
    var stay = state.stays[prop.id];
    var badges = getProgramBadges(prop);
    var chainBadges = prop.chains.map(function(c) { return { text: getChainLabel(c), cls: 'chain' }; });
    var allBadges = badges.concat(chainBadges);

    var yearBadge = '';
    if (prop.openYear) {
      var age = 2026 - prop.openYear;
      var cls = 'established';
      var label = prop.openYear + ' \u00B7 ' + age + t.yearsLabel;
      if (age <= 2) { cls = 'new'; label = prop.openYear + ' \u00B7 ' + t.newLabel; }
      else if (age <= 5) { cls = 'recent'; }
      else if (age > 50) { cls = 'historic'; label = prop.openYear + ' \u00B7 ' + t.historicLabel; }
      yearBadge = '<span class="list-card-year ' + cls + '">' + label + '</span>';
    }

    var onsenBadge = prop.privateOnsen
      ? '<span class="list-card-onsen"><i class="fas fa-hot-tub"></i> ' + t.privateOnsen + '</span>'
      : '';

    var seasonBadge = '';
    if (state.filters.travelMonth > 0 && seasonalIndex[String(prop.id)]) {
      var sInf = seasonalIndex[String(prop.id)];
      var sr = sInf.r[state.filters.travelMonth - 1];
      var mLbl = getMonthShort(state.filters.travelMonth);
      var rText = sr === 3 ? getT().primeLabel : sr === 2 ? getT().shoulderLabel : sr === 0 ? getT().closedLabel : getT().avoidLabel;
      seasonBadge = '<span class="list-card-season r' + sr + '">' + mLbl + ' \u00B7 ' + (sr > 0 ? sr + '/3 ' : '') + rText + '</span>';
    }
    var stayBadge = '';
    if (stay) {
      var starsHTML = '';
      if ((stay.rating || 0) > 0) {
        starsHTML = ' ';
        for (var i = 0; i < 5; i++) {
          starsHTML += '<i class="' + (i < stay.rating ? 'fas' : 'far') + ' fa-star" style="font-size:9px;color:' + (i < stay.rating ? '#E59D1C' : '#D4CFC4') + '"></i>';
        }
      }
      var sbIcon = state.pinStyle === 'pushpin' ? 'fa-thumbtack' : 'fa-check-circle';
      stayBadge = '<span class="stay-badge"><i class="fas ' + sbIcon + '"></i> ' + t.beenThereDone + starsHTML + '</span>';
    }

    var isPushpin = state.pinStyle === 'pushpin';
    var beenActionIcon = isPushpin ? 'fa-thumbtack' : 'fa-check';
    var beenActionCls = 'list-card-action been' + (stay ? ' active' : '') + (stay && isPushpin ? ' is-pushpin' : '');

    return '<div class="list-card" onclick="openDetail(' + prop.id + '); closeListView();">' +
      '<div class="list-card-pin" style="background:' + mc.color + '"></div>' +
      '<div class="list-card-info">' +
      '<div class="list-card-name">' + getPropName(prop) + '</div>' +
      '<div class="list-card-location"><i class="fas fa-map-marker-alt"></i> ' + getPropCity(prop) + ', ' + getPropCountry(prop) + ' \u00B7 ' + getTypeLabel(prop.type) + '</div>' +
      '<div class="list-card-badges">' + allBadges.map(function(b) { return '<span class="list-card-badge ' + b.cls + '">' + b.text + '</span>'; }).join('') + '</div>' +
      ((yearBadge || onsenBadge || stayBadge || seasonBadge) ? '<div class="list-card-meta">' + seasonBadge + yearBadge + onsenBadge + stayBadge + '</div>' : '') +
      '<div class="list-card-highlight">' + getPropHighlight(prop) + '</div></div>' +
      '<div class="list-card-actions">' +
      '<button type="button" class="' + beenActionCls + '" onclick="event.stopPropagation(); toggleBeenThereFromList(' + prop.id + ', this)" title="' + (stay ? t.beenThereDone : t.beenThere) + '" aria-label="' + (stay ? t.beenThereDone : t.beenThere) + '" aria-pressed="' + (stay ? 'true' : 'false') + '"><i class="fas ' + beenActionIcon + '"></i></button>' +
      '<button type="button" class="list-card-action heart ' + (isSaved ? 'saved' : '') + '" onclick="event.stopPropagation(); toggleShortlistFromList(' + prop.id + ')" title="' + (isSaved ? t.saved : t.saveToTrip) + '" aria-label="' + (isSaved ? t.saved : t.saveToTrip) + '" aria-pressed="' + (isSaved ? 'true' : 'false') + '"><i class="' + (isSaved ? 'fas' : 'far') + ' fa-heart"></i></button>' +
      '<button type="button" class="list-card-action fly" onclick="event.stopPropagation(); flyToVenueOnMap(' + prop.id + ')" title="' + t.showOnMap + '" aria-label="' + t.showOnMap + '">' + TARGET_FLY_SVG + '</button>' +
      '</div></div>';
  }).join('');

  container.innerHTML = '<div class="list-grid">' + cardsHTML + '</div>';
  container.scrollTop = prevScrollTop;
}

function toggleBeenThereFromList(id, btnEl) {
  toggleBeenThere(id, btnEl);
}

function toggleShortlistFromList(id) {
  var alreadySaved = state.shortlist.indexOf(id) !== -1;
  if (alreadySaved) {
    performToggleShortlist(id);
  } else {
    requireCloudAuthOrGuest('shortlist', function() {
      if (state.shortlist.indexOf(id) !== -1) {
        showToast(getT().signedInToast);
        return;
      }
      performToggleShortlist(id);
    });
  }
}

document.getElementById('list-toggle').addEventListener('click', function() {
  if (document.getElementById('list-overlay').classList.contains('open')) closeListView();
  else openListView();
});

document.getElementById('list-overlay-close').addEventListener('click', closeListView);
var listCloseMobileEl = document.getElementById('list-overlay-close-mobile');
if (listCloseMobileEl) listCloseMobileEl.addEventListener('click', closeListView);
var listBackBtnEl = document.getElementById('list-back-btn');
if (listBackBtnEl) listBackBtnEl.addEventListener('click', closeListView);
document.getElementById('list-sort').addEventListener('change', renderListOverlay);

// ═══════════════════════════════════════════════════════════
//  GOOGLE SIGN-IN & CLOUD SYNC (FIREBASE AUTH + FIRESTORE)
// ═══════════════════════════════════════════════════════════
var GOOGLE_G_SVG =
  '<svg class="google-g-icon" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>' +
    '<path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>' +
    '<path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>' +
    '<path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>' +
  '</svg>';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function handleCloudWriteError(err) {
  var msg = err && err.message ? String(err.message) : '';
  var t = getT();
  if (msg.indexOf('Quota exceeded') !== -1) {
    showToast(t.cloudQuotaError);
  } else {
    showToast(t.cloudSyncError);
  }
}

var ENABLE_APPLE_SIGNIN = false;

function buildCloudSyncBannerHTML() {
  if (state.user) return '';
  var t = getT();
  var desc = ENABLE_APPLE_SIGNIN ? t.cloudBannerDescMulti : t.cloudBannerDesc;
  var action = ENABLE_APPLE_SIGNIN ? "openAuthModal('stay')" : 'triggerGoogleSignIn()';
  var icon = ENABLE_APPLE_SIGNIN ? '<i class="fas fa-cloud"></i>' : GOOGLE_G_SVG;
  return '<div class="cloud-sync-banner">' +
    '<div class="cloud-sync-banner-text"><strong>' + t.cloudBannerTitle + '</strong>' + desc + '</div>' +
    '<button type="button" class="cloud-sync-banner-btn" onclick="' + action + '">' +
      icon + '<span>' + t.cloudBannerBtn + '</span>' +
    '</button>' +
  '</div>';
}

function renderAccountBar() {
  var bar = document.getElementById('account-bar');
  if (!bar) return;
  var t = getT();

  if (state.user) {
    var name = state.user.displayName || state.user.email || 'Traveler';
    var initial = name.trim().charAt(0).toUpperCase() || 'T';
    var avatarHTML = state.user.photoURL
      ? '<img class="account-avatar" src="' + escapeHtml(state.user.photoURL) + '" alt="" referrerpolicy="no-referrer">'
      : '<div class="account-avatar" aria-hidden="true">' + escapeHtml(initial) + '</div>';
    var statusText = state.syncingCloud ? t.syncingCloud : t.cloudSynced;
    bar.innerHTML =
      '<div class="account-signed-in">' +
        '<div class="account-user">' +
          avatarHTML +
          '<div class="account-meta">' +
            '<div class="account-name">' + escapeHtml(name) + '</div>' +
            '<div class="account-cloud-sub"><i class="fas fa-cloud"></i> ' + statusText + '</div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="account-signout-btn" onclick="triggerGoogleSignOut()">' + t.signOut + '</button>' +
      '</div>';
  } else {
    var action = ENABLE_APPLE_SIGNIN ? "openAuthModal('stay')" : 'triggerGoogleSignIn()';
    var icon = ENABLE_APPLE_SIGNIN
      ? '<i class="fas fa-cloud" style="color:var(--gold-dark);font-size:12px;"></i>'
      : GOOGLE_G_SVG;
    var label = ENABLE_APPLE_SIGNIN ? t.signInMulti : t.signInGoogle;
    bar.innerHTML =
      '<button type="button" class="google-signin-btn" id="sidebar-google-signin" onclick="' + action + '">' +
        icon + '<span>' + label + '</span>' +
      '</button>';
  }
}

var currentAuthModalReason = 'stay';

function syncAuthModalLanguage() {
  var t = getT();
  var kicker = document.getElementById('auth-modal-kicker');
  var title = document.getElementById('auth-modal-title');
  var desc = document.getElementById('auth-modal-desc');
  var appleBtn = document.getElementById('auth-modal-apple-btn');
  var appleLabel = document.getElementById('auth-modal-apple-label');
  var googleLabel = document.getElementById('auth-modal-google-label');
  var guestBtn = document.getElementById('auth-modal-guest-btn');
  var crest = document.getElementById('auth-modal-crest');

  if (kicker) kicker.textContent = t.passportKicker;
  if (title) title.textContent = currentAuthModalReason === 'shortlist' ? t.authModalShortlistTitle : t.authModalStayTitle;
  if (desc) desc.textContent = ENABLE_APPLE_SIGNIN ? t.authModalDescMulti : t.authModalDesc;
  if (appleBtn) appleBtn.hidden = !ENABLE_APPLE_SIGNIN;
  if (appleLabel) appleLabel.textContent = t.continueWithApple;
  if (googleLabel) googleLabel.textContent = t.continueWithGoogle;
  if (guestBtn) guestBtn.textContent = t.authContinueDevice;
  if (crest) {
    crest.innerHTML = currentAuthModalReason === 'shortlist'
      ? '<i class="fas fa-heart"></i>'
      : '<i class="fas fa-passport"></i>';
  }
}

function openAuthModal(reason) {
  currentAuthModalReason = reason || 'stay';
  syncAuthModalLanguage();
  var errEl = document.getElementById('auth-modal-error');
  if (errEl) {
    errEl.style.display = 'none';
    errEl.textContent = '';
  }
  var overlay = document.getElementById('auth-modal-overlay');
  if (overlay) overlay.classList.add('open');
}

function closeAuthModal(clearPending) {
  var overlay = document.getElementById('auth-modal-overlay');
  if (overlay) overlay.classList.remove('open');
  if (clearPending) state.pendingAuthAction = null;
}

function requireCloudAuthOrGuest(reason, actionFn) {
  if (state.user || state.guestMode || !window.AsiaLuxuryCloud) {
    actionFn();
    return;
  }
  state.pendingAuthAction = { reason: reason, run: actionFn };
  openAuthModal(reason);
}

var explicitSignInRequested = false;

function triggerProviderSignIn(provider, fromModal) {
  if (!window.AsiaLuxuryCloud) {
    showToast(getT().cloudSyncError);
    return;
  }
  var t = getT();
  var appleBtn = document.getElementById('auth-modal-apple-btn');
  var googleBtn = document.getElementById('auth-modal-google-btn');
  var sidebarBtn = document.getElementById('sidebar-google-signin');
  var errEl = document.getElementById('auth-modal-error');
  if (errEl) { errEl.style.display = 'none'; errEl.textContent = ''; }
  if (appleBtn) appleBtn.disabled = true;
  if (googleBtn) googleBtn.disabled = true;
  if (sidebarBtn) sidebarBtn.disabled = true;

  explicitSignInRequested = true;
  var signInPromise = provider === 'apple'
    ? window.AsiaLuxuryCloud.signInWithApple()
    : window.AsiaLuxuryCloud.signInWithGoogle();

  signInPromise
    .then(function() {
      closeAuthModal(false);
    })
    .catch(function(err) {
      explicitSignInRequested = false;
      var code = err && err.code ? String(err.code) : '';
      var isCancelled = code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request' || code === 'auth/popup-blocked';
      var message = t.cloudSyncError;
      if (isCancelled) {
        message = t.authPopupBlocked;
      } else if (provider === 'apple' && (code === 'auth/operation-not-allowed' || code === 'auth/invalid-credential')) {
        message = t.authAppleNotEnabled;
      } else if (code === 'auth/account-exists-with-different-credential') {
        message = t.authAccountExists;
      }
      if (fromModal && errEl) {
        errEl.textContent = message;
        errEl.style.display = 'block';
      } else {
        showToast(message);
      }
    })
    .finally(function() {
      if (appleBtn) appleBtn.disabled = false;
      if (googleBtn) googleBtn.disabled = false;
      if (sidebarBtn) sidebarBtn.disabled = false;
    });
}

function triggerGoogleSignIn(fromModal) {
  triggerProviderSignIn('google', fromModal);
}

function triggerAppleSignIn(fromModal) {
  triggerProviderSignIn('apple', fromModal);
}

function triggerGoogleSignOut() {
  if (!window.AsiaLuxuryCloud) return;
  window.AsiaLuxuryCloud.signOutUser().catch(function() {
    showToast(getT().cloudSyncError);
  });
}

function refreshAllPersonalUI() {
  syncPinStyleUI();
  updateShortlistCount();
  updateStaysCount();
  renderShortlist();
  renderStays();
  updateMapMarkers();
  applyFilters();
  if (state.currentProperty && document.getElementById('detail-panel').classList.contains('open')) {
    updateSaveButton(state.currentProperty.id);
    updateStaySection(state.currentProperty.id);
  }
  if (document.getElementById('list-overlay').classList.contains('open')) {
    renderListOverlay();
  }
  refreshOpenMapQuickMenu();
}

var cloudBridgeBound = false;
var hadSignedInUser = false;

function bindCloudBridge() {
  if (cloudBridgeBound || !window.AsiaLuxuryCloud) return;
  cloudBridgeBound = true;

  window.AsiaLuxuryCloud.onAuthChange(function(user) {
    if (user) {
      hadSignedInUser = true;
      state.user = user;
      state.guestMode = false;
      state.syncingCloud = true;
      renderAccountBar();

      var localStaysCopy = Object.assign({}, state.stays);
      var localShortlistCopy = state.shortlist.slice();
      var localPinStyle = state.pinStyle === 'seal' ? 'seal' : 'pushpin';
      var localTripSpine = (window.AsiaLuxuryDining && typeof window.AsiaLuxuryDining.getTripSpineLocalState === 'function')
        ? window.AsiaLuxuryDining.getTripSpineLocalState()
        : null;
      var wasExplicit = explicitSignInRequested;
      explicitSignInRequested = false;

      window.AsiaLuxuryCloud.syncAfterSignIn(localStaysCopy, localShortlistCopy, localPinStyle, localTripSpine)
        .then(function(result) {
          state.stays = result.stays || {};
          state.shortlist = result.shortlist || [];
          state.pinStyle = result.pinStyle || 'pushpin';
          localStorage.setItem('asia-luxury-stays', JSON.stringify(state.stays));
          localStorage.setItem('asia-luxury-shortlist', JSON.stringify(state.shortlist));
          localStorage.setItem('asia-luxury-pin-style', state.pinStyle);
          if (window.AsiaLuxuryDining && typeof window.AsiaLuxuryDining.applyCloudTripSpine === 'function') {
            window.AsiaLuxuryDining.applyCloudTripSpine({
              baseHotelIds: result.baseHotelIds || [],
              activeBaseHotelId: result.activeBaseHotelId || null,
              bookings: result.bookings || {}
            });
          }
          state.syncingCloud = false;
          renderAccountBar();
          refreshAllPersonalUI();

          var pending = state.pendingAuthAction;
          state.pendingAuthAction = null;
          if (pending && typeof pending.run === 'function') {
            pending.run();
          } else if (wasExplicit) {
            var t = getT();
            if (result.mergedLocalCount > 0) {
              showToast(t.signedInMergedPrefix + ' ' + result.mergedLocalCount + ' ' + t.signedInMergedSuffix);
            } else {
              showToast(t.signedInToast);
            }
          }
        })
        .catch(function(err) {
          state.syncingCloud = false;
          renderAccountBar();
          handleCloudWriteError(err);
        });
    } else {
      var signedOutNow = hadSignedInUser;
      hadSignedInUser = false;
      state.user = null;
      state.syncingCloud = false;
      if (signedOutNow) {
        state.stays = {};
        state.shortlist = [];
        state.pendingPassportAnim = null;
        localStorage.removeItem('asia-luxury-stays');
        localStorage.removeItem('asia-luxury-shortlist');
        if (window.AsiaLuxuryDining && typeof window.AsiaLuxuryDining.clearCloudTripSpineOnSignOut === 'function') {
          window.AsiaLuxuryDining.clearCloudTripSpineOnSignOut();
        }
        hidePassportProgressCard();
        refreshAllPersonalUI();
        showToast(getT().signedOutToast);
      }
      renderAccountBar();
    }
  });
}

(function initAuthModalControls() {
  var overlay = document.getElementById('auth-modal-overlay');
  var closeBtn = document.getElementById('auth-modal-close');
  var appleBtn = document.getElementById('auth-modal-apple-btn');
  var googleBtn = document.getElementById('auth-modal-google-btn');
  var guestBtn = document.getElementById('auth-modal-guest-btn');

  if (closeBtn) closeBtn.addEventListener('click', function() { closeAuthModal(true); });
  if (overlay) {
    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) closeAuthModal(true);
    });
  }
  if (appleBtn) {
    appleBtn.addEventListener('click', function() { triggerProviderSignIn('apple', true); });
  }
  if (googleBtn) {
    googleBtn.addEventListener('click', function() { triggerProviderSignIn('google', true); });
  }
  if (guestBtn) {
    guestBtn.addEventListener('click', function() {
      state.guestMode = true;
      var pending = state.pendingAuthAction;
      closeAuthModal(true);
      if (pending && typeof pending.run === 'function') {
        pending.run();
      }
    });
  }
})();

window.addEventListener('asia-luxury-cloud-ready', bindCloudBridge);

// ═══════════════════════════════════════════════════════════
//  DYNAMIC SEO METADATA & DEEP-LINKING (?hotel=<id>)
// ═══════════════════════════════════════════════════════════
var DEFAULT_SEO_TITLE_EN = 'Asia Luxury Hotels & Resorts \u2014 Interactive Map';
var DEFAULT_SEO_TITLE_ZH = '\u4e9e\u6d32\u9802\u7d1a\u9152\u5e97\u5730\u5716 \u2014 \u7c73\u5176\u6797\u661f\u9470\u3001Amex FHR \u8207\u5b63\u7bc0\u65c5\u904a\u6307\u5357';
var DEFAULT_SEO_DESC_EN = 'Explore 378 Michelin Key hotels, ryokans, Amex FHR & Chase Edit resorts across 12 Asian countries with 12-month seasonal guides and your travel passport.';
var DEFAULT_SEO_DESC_ZH = '\u63a2\u7d22\u4e9e\u6d32 12 \u570b 378 \u9593\u7c73\u5176\u6797\u661f\u9470\u9152\u5e97\u3001\u65e5\u5f0f\u6eab\u6cc9\u65c5\u9928\u3001Amex FHR \u8207 Chase Edit \u5ea6\u5047\u6751\uff0c\u9644 12 \u500b\u6708\u5b63\u7bc0\u6587\u5316\u6307\u5357\u8207\u96f2\u7aef\u65c5\u5bbf\u8b77\u7167\u3002';

function setMetaContent(selector, value) {
  var el = document.querySelector(selector);
  if (el) el.setAttribute('content', value);
}

function updateSeoForProperty(prop, skipUrlChange) {
  var isZh = LANG === 'zh-TW';
  document.documentElement.lang = isZh ? 'zh-Hant' : 'en';
  var baseUrl = window.location.origin + window.location.pathname;
  var canonicalUrl = baseUrl;
  var title = isZh ? DEFAULT_SEO_TITLE_ZH : DEFAULT_SEO_TITLE_EN;
  var desc = isZh ? DEFAULT_SEO_DESC_ZH : DEFAULT_SEO_DESC_EN;

  var existingHotelLd = document.getElementById('hotel-jsonld');
  if (existingHotelLd && existingHotelLd.parentNode) {
    existingHotelLd.parentNode.removeChild(existingHotelLd);
  }

  if (prop) {
    var pName = getPropName(prop);
    var pCity = getPropCity(prop);
    var pCountry = getPropCountry(prop);
    var pHighlight = getPropHighlight(prop) || '';
    title = pName + ' \u2014 ' + pCity + ', ' + pCountry + ' | ' + (isZh ? '\u4e9e\u6d32\u9802\u7d1a\u9152\u5e97\u5730\u5716' : 'Asia Luxury Map');
    desc = (pHighlight.length > 155 ? pHighlight.slice(0, 152).trim() + '...' : pHighlight) || desc;
    canonicalUrl = baseUrl + '?hotel=' + prop.id;

    if (!skipUrlChange) {
      try {
        var params = new URLSearchParams(window.location.search);
        params.set('hotel', String(prop.id));
        window.history.replaceState(null, '', window.location.pathname + '?' + params.toString());
      } catch (e) {}
    }

    var schemaType = prop.type === 'resort' ? 'Resort' : 'Hotel';
    var hotelSchema = {
      '@context': 'https://schema.org',
      '@type': schemaType,
      'name': prop.name,
      'alternateName': prop.nameZh || undefined,
      'description': prop.highlight || desc,
      'url': prop.website || canonicalUrl,
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': prop.city,
        'addressCountry': prop.country
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': prop.lat,
        'longitude': prop.lng
      }
    };
    var ldScript = document.createElement('script');
    ldScript.type = 'application/ld+json';
    ldScript.id = 'hotel-jsonld';
    ldScript.textContent = JSON.stringify(hotelSchema);
    document.head.appendChild(ldScript);
  } else if (!skipUrlChange) {
    try {
      var cleanParams = new URLSearchParams(window.location.search);
      if (cleanParams.has('hotel')) {
        cleanParams.delete('hotel');
        var qs = cleanParams.toString();
        window.history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : ''));
      }
    } catch (e) {}
  }

  document.title = title;
  setMetaContent('meta[name="description"]', desc);
  setMetaContent('meta[property="og:title"]', title);
  setMetaContent('meta[property="og:description"]', desc);
  setMetaContent('meta[property="og:url"]', canonicalUrl);
  setMetaContent('meta[name="twitter:title"]', title);
  setMetaContent('meta[name="twitter:description"]', desc);
  var canonicalEl = document.getElementById('canonical-link');
  if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);
}

// ═══════════════════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════════════════
applyLanguage();
createMarkers();
renderFilters();
applyFilters();
renderShortlist();
updateShortlistCount();
renderStays();
updateStaysCount();
renderAccountBar();
bindCloudBridge();

(function openDeepLinkedHotel() {
  var opened = false;
  try {
    var hotelParam = new URLSearchParams(window.location.search).get('hotel');
    if (hotelParam) {
      var hid = parseInt(hotelParam, 10);
      if (!isNaN(hid) && asiaLuxuryProperties.some(function(p) { return p.id === hid; })) {
        opened = true;
        setTimeout(function() { openDetail(hid, false); }, 250);
      }
    }
  } catch (e) {}
  if (!opened) updateSeoForProperty(null, true);
})();

// ═══════════════════════════════════════════════════════════
//  V1.2 SEASONAL CULTURAL GUIDE & TRAVEL MONTH MODULE
// ═══════════════════════════════════════════════════════════
var seasonalIndex = {};
var seasonalCache = {};

Object.assign(i18n['en'], {
  anyMonth: 'Any Month',
  seasonalGuideTitle: 'Seasonal & Cultural Guide',
  primeLabel: 'Prime',
  shoulderLabel: 'Good / Shoulder',
  avoidLabel: 'Low Season',
  closedLabel: 'Closed',
  crowdsLow: 'Low Crowds',
  crowdsMod: 'Moderate Crowds',
  crowdsHigh: 'High Crowds',
  crowdsPeak: 'Peak Crowds',
  rainLow: 'Low Rain',
  rainMod: 'Mod. Rain',
  rainHigh: 'High Rain',
  upcomingEvents: 'Upcoming Dated Events',
  topExperiences: 'Top Cultural Experiences',
  insiderTipLabel: 'Insider Tip:',
  scopeOnProperty: 'On-Property',
  scopeConcierge: 'Concierge Access',
  scopeNearby: 'Nearby Cultural',
  prime3Only: '3\u2605 Prime',
  loadingGuide: 'Loading seasonal guide...'
});

Object.assign(i18n['zh-TW'], {
  anyMonth: '\u4efb\u4f55\u6708\u4efd',
  seasonalGuideTitle: '\u5b63\u7bc0\u8207\u6df1\u5ea6\u6587\u5316\u6307\u5357',
  primeLabel: '\u6700\u4f73\u5b63\u7bc0',
  shoulderLabel: '\u5e73\u5b63\u4f73\u9078',
  avoidLabel: '\u5b63\u7bc0\u8f03\u5f31',
  closedLabel: '\u4f11\u9928',
  crowdsLow: '\u4eba\u6f6e\u5c11',
  crowdsMod: '\u4eba\u6f6e\u9069\u4e2d',
  crowdsHigh: '\u4eba\u6f6e\u8f03\u591a',
  crowdsPeak: '\u65fa\u5b63\u5c16\u5cf0',
  rainLow: '\u5c11\u96e8',
  rainMod: '\u9069\u4e2d\u964d\u96e8',
  rainHigh: '\u591a\u96e8',
  upcomingEvents: '\u8fd1\u671f\u9650\u5b9a\u6d3b\u52d5',
  topExperiences: '\u7cbe\u9078\u6587\u5316\u9ad4\u9a57',
  insiderTipLabel: '\u884c\u5bb6\u5efa\u8b70\uff1a',
  scopeOnProperty: '\u9928\u5167\u9ad4\u9a57',
  scopeConcierge: '\u79ae\u8cd3\u79c1\u623f',
  scopeNearby: '\u5468\u908a\u6587\u5316',
  prime3Only: '3\u2605 \u6700\u4f73',
  loadingGuide: '\u8f09\u5165\u5b63\u7bc0\u6307\u5357\u4e2d...'
});

var MONTH_SHORT_EN = ['','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var MONTH_SHORT_ZH = ['','1\u6708','2\u6708','3\u6708','4\u6708','5\u6708','6\u6708','7\u6708','8\u6708','9\u6708','10\u6708','11\u6708','12\u6708'];
function getMonthShort(m) { return LANG === 'zh-TW' ? MONTH_SHORT_ZH[m] : MONTH_SHORT_EN[m]; }

function syncSeasonalLang() {
  var t = getT();
  var ms = document.getElementById('month-select');
  if (ms) {
    var prev = ms.value || '0';
    var opts = '<option value="0">' + t.anyMonth + '</option>';
    for (var m = 1; m <= 12; m++) opts += '<option value="' + m + '">' + getMonthShort(m) + '</option>';
    ms.innerHTML = opts;
    ms.value = prev;
  }
  var pp = document.getElementById('prime-month-pill');
  if (pp && pp.querySelector('span')) pp.querySelector('span').textContent = t.prime3Only;
  if (state.currentProperty && document.getElementById('detail-panel').classList.contains('open')) {
    renderDetailSeasonal(state.currentProperty);
  }
  if (window.AsiaLuxuryDining && window.AsiaLuxuryDining.onLanguageChanged) {
    window.AsiaLuxuryDining.onLanguageChanged();
  }
  if (window.AsiaLuxuryConcierge && window.AsiaLuxuryConcierge.refreshLanguage) {
    window.AsiaLuxuryConcierge.refreshLanguage();
  }
}

var _origApplyLanguage = applyLanguage;
applyLanguage = function() {
  _origApplyLanguage();
  syncSeasonalLang();
};

var _origToggleLanguage = toggleLanguage;
toggleLanguage = function() {
  _origToggleLanguage();
  syncSeasonalLang();
};

var monthSel = document.getElementById('month-select');
if (monthSel) {
  monthSel.addEventListener('change', function(e) {
    var val = parseInt(e.target.value, 10) || 0;
    state.filters.travelMonth = val;
    if (val === 0) state.filters.primeMonthOnly = false;
    var pill = document.getElementById('month-select-pill');
    if (pill) pill.classList.toggle('active', val > 0);
    updateMapMarkers();
    applyFilters(false);
  });
}

function renderDetailSeasonal(prop, selectedMonth) {
  var box = document.getElementById('detail-seasonal');
  if (!box) return;
  var idx = seasonalIndex[String(prop.id)];
  if (!idx) {
    box.style.display = 'none';
    box.innerHTML = '';
    return;
  }
  box.style.display = 'block';
  var t = getT();

  var activeM = selectedMonth || (state.filters.travelMonth > 0 ? state.filters.travelMonth : (new Date().getMonth() + 1));

  function draw(guide) {
    var stripHTML = '';
    for (var m = 1; m <= 12; m++) {
      var r = idx.r[m - 1];
      var st = idx.s ? idx.s[m - 1] : 'o';
      var cls = st === 'c' ? 'r0' : ('r' + r);
      var sel = m === activeM ? ' selected' : '';
      var scoreLbl = st === 'c' ? '\u00D7' : (r === 3 ? '\u26053' : String(r));
      stripHTML += '<button class="month-cell ' + cls + sel + '" data-m="' + m + '"><span class="m-abbr">' + getMonthShort(m) + '</span><span class="m-score">' + scoreLbl + '</span></button>';
    }

    var bodyHTML = '';
    if (!guide) {
      bodyHTML = '<div style="font-size:12px;color:var(--text-muted);padding:8px 0;">' + t.loadingGuide + '</div>';
    } else {
      var mo = guide.months[String(activeM)];
      var rateCls = mo.propertyStatus === 'closed' ? 'rate-1' : ('rate-' + mo.visitRating);
      var rateTxt = mo.propertyStatus === 'closed' ? t.closedLabel : (mo.visitRating === 3 ? ('3/3 ' + t.primeLabel) : mo.visitRating === 2 ? ('2/3 ' + t.shoulderLabel) : ('1/3 ' + t.avoidLabel));
      var crowdMap = { low: t.crowdsLow, moderate: t.crowdsMod, high: t.crowdsHigh, peak: t.crowdsPeak };
      var rainMap = { low: t.rainLow, moderate: t.rainMod, high: t.rainHigh };
      var w = mo.weather || {};

      var todayISO = new Date().toISOString().slice(0, 10);
      var activeEvents = (mo.oneTimeEvents || []).filter(function(ev) {
        return !ev.endDate || ev.endDate >= todayISO;
      });

      var eventsHTML = activeEvents.length ? ('<div class="s-subhead"><i class="fas fa-star"></i> ' + t.upcomingEvents + '</div>' + activeEvents.map(function(ev) {
        return '<div class="s-event"><div class="s-event-dates">' + ev.startDate + (ev.endDate && ev.endDate !== ev.startDate ? ' \u2013 ' + ev.endDate : '') + '</div><div class="s-event-title">' + ev.title + '</div><div class="s-event-note">' + ev.note + '</div></div>';
      }).join('')) : '';

      var scopeLbl = { 'on-property': t.scopeOnProperty, 'concierge-access': t.scopeConcierge, 'nearby-cultural': t.scopeNearby };
      var actsHTML = (mo.topActivities && mo.topActivities.length) ? ('<div class="s-subhead"><i class="fas fa-compass"></i> ' + t.topExperiences + '</div>' + mo.topActivities.map(function(a) {
        return '<div class="s-activity"><div class="s-act-head"><span class="s-act-title">' + a.title + '</span><span class="s-scope ' + a.scope + '">' + (scopeLbl[a.scope] || a.scope) + '</span></div><div class="s-act-detail">' + a.detail + '</div></div>';
      }).join('')) : '';

      var tagZhMap = {
        'cherry-blossom': '\u8cde\u6afb', 'autumn-foliage': '\u8cde\u6953', 'festivals': '\u796d\u5178\u6176\u5178',
        'culinary-peak': '\u65ec\u5473\u7f8e\u98df', 'onsen-season': '\u540d\u6e6f\u6ce1\u6e6f', 'beach-weather': '\u6d77\u6ff1\u5ea6\u5047',
        'ski-snow': '\u96ea\u666f\u7c89\u96ea', 'wildlife-nature': '\u81ea\u7136\u79d8\u5883', 'art-design': '\u85dd\u8853\u5efa\u7bc9',
        'wellness-retreat': '\u8eab\u5fc3\u7642\u7652', 'shoulder-sweet-spot': '\u5e73\u5b63\u79d8\u5883', 'monsoon-risk': '\u96e8\u5b63\u98a8\u96aa',
        'extreme-heat': '\u9177\u6691\u7559\u610f', 'seasonal-closure': '\u5b63\u7bc0\u4f11\u9928'
      };
      var tagsHTML = (mo.tags || []).map(function(tg) {
        var lbl = (LANG === 'zh-TW' && tagZhMap[tg]) ? tagZhMap[tg] : tg.replace(/-/g, ' ');
        return '<span class="s-tag">#' + lbl + '</span>';
      }).join('');

      bodyHTML = '<div class="seasonal-card">' +
        '<div class="seasonal-card-top"><div class="seasonal-month-name">' + mo.monthName + '</div></div>' +
        '<div class="seasonal-pills">' +
        '<span class="s-pill ' + rateCls + '">' + rateTxt + '</span>' +
        '<span class="s-pill crowd"><i class="fas fa-users"></i> ' + (crowdMap[mo.crowdLevel] || mo.crowdLevel) + '</span>' +
        '<span class="s-pill weather"><i class="fas fa-cloud-sun"></i> ' + w.tempMinC + '\u2013' + w.tempMaxC + '\u00B0C \u00B7 ' + (rainMap[w.rainLevel] || '') + '</span>' +
        '</div>' +
        (tagsHTML ? '<div class="s-tags">' + tagsHTML + '</div>' : '') +
        '<div class="s-reason">' + mo.ratingReason + '</div>' +
        '<div class="s-body">' + mo.seasonalHighlights + '</div>' +
        eventsHTML + actsHTML +
        (mo.insiderTip ? '<div class="s-tip"><strong><i class="fas fa-lightbulb"></i> ' + t.insiderTipLabel + '</strong> ' + mo.insiderTip + '</div>' : '') +
        '</div>';
    }

    box.innerHTML = '<div class="seasonal-header"><div class="seasonal-title"><i class="fas fa-calendar-check"></i> ' + t.seasonalGuideTitle + '</div></div>' +
      (guide && guide.annualOverview ? '<div class="seasonal-overview">' + guide.annualOverview + '</div>' : '') +
      '<div class="month-strip">' + stripHTML + '</div>' +
      bodyHTML;

    box.querySelectorAll('.month-cell').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var m = parseInt(btn.dataset.m, 10);
        renderDetailSeasonal(prop, m);
      });
    });
  }

  var cacheKey = LANG + ':' + prop.id;
  if (seasonalCache[cacheKey]) {
    draw(seasonalCache[cacheKey]);
  } else {
    draw(null);
    var primaryUrl = (LANG === 'zh-TW' ? 'seasonal/guides-zh/' : 'seasonal/guides/') + prop.id + '.json';
    fetch(primaryUrl)
      .then(function(r) {
        if (r.ok) return r.json();
        if (LANG === 'zh-TW') return fetch('seasonal/guides/' + prop.id + '.json').then(function(r2) { return r2.ok ? r2.json() : null; });
        return null;
      })
      .then(function(data) {
        if (data) {
          seasonalCache[cacheKey] = data;
          if (state.currentProperty && state.currentProperty.id === prop.id) draw(data);
        }
      }).catch(function() {});
  }
}

fetch('seasonal/index.json?v=20261217j')
  .then(function(r) { return r.ok ? r.json() : {}; })
  .then(function(data) {
    seasonalIndex = data || {};
    syncSeasonalLang();
    updateMapMarkers();
    if (document.getElementById('list-overlay').classList.contains('open')) renderListOverlay();
  }).catch(function() {});
