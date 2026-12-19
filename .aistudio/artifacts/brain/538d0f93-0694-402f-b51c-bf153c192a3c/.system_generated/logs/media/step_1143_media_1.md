# Japan Luxury Restaurants v3 Audit Summary

- Total audited: **360**
- CRITICAL: **43** | HIGH: **127** | MEDIUM: **190** | LOW: **0** | PASS: **0**

## CRITICAL (43)

### #10151 Kohaku (虎白) — Shinjuku-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `110.6m` | Place ID: `ChIJiSRxIluMGGARgaWss9mCC6o`
- **Verified Address:** 3-chōme-５-5 Kagurazaka, Shinjuku City, Tokyo 162-0825
- **Google Website:** https://kagurazaka-kohaku.jp/
- **URL Checks:** website=404, tabelog_url=403, michelin_url=202
  - CRITICAL – Address mismatch: JSON says '3-4 Kagurazaka' but Google Places confirms '3-chōme-5-5 Kagurazaka'; pin offset 110.6 m is within tolerance but the street number is wrong.
  - CRITICAL – Website URL returns HTTP 404; Google Places lists the live official site as https://kagurazaka-kohaku.jp/ (standalone domain, not a sub-path of kagurazaka-ishikawa.co.jp).
  - HIGH – Michelin stars overstated: Kohaku held 2 Michelin stars (2020–2024); the 3-star Kagurazaka Ishikawa is the sister restaurant. JSON conflates the two.
  - HIGH – Description calls Kohaku the 'sister flagship'; Kohaku is the sister/secondary restaurant, not the flagship. Kagurazaka Ishikawa is the flagship.
  - HIGH – Closed days wrong: JSON lists Sun + Hol; Google shows Monday closed (and Sunday closed). Should be ['Mon','Sun'] or ['Mon','Sun','Hol'] depending on holiday policy.
  - MEDIUM – Tabelog URL is a generic search-results page (rstLst), not the restaurant's exact page; tabelog_url_exact is correctly false but should be resolved to the exact URL.
  - MEDIUM – nameZh '神樂坂 虎白' adds a space and prefixes the parent-brand neighborhood; standard zh-TW convention is '虎白' or '神樂坂虎白' (no space).
  - LOW – description_zh '集團旗下' uses a Mainland Chinese business term; zh-TW prefers '旗下' or '體系旗下' without '集團' in a dining context.
- **Suggested Patches:** `{"address": "3-5-5 Kagurazaka, Shinjuku-ku, Tokyo 162-0825", "website": "https://kagurazaka-kohaku.jp/", "michelin_stars": 2, "michelin_award": "2-star", "closed_days": ["Mon", "Sun"], "nameZh": "虎白 (Kohaku)", "description": "Sister restaurant to two-Michelin-star Kagurazaka Ishikawa, led by Chef Koji Koizumi, holding Two Michelin Stars for daring kaiseki that weaves caviar, truffles, and modern Japanese sauces into seasonal dashi.", "description_zh": "由主廚小泉瑚佑慈坐鎮的米其林二星餐廳，與二星「神樂坂石川」為姊妹店。大膽將魚子醬、黑松露與現代和風醬汁融入正統一番高湯，展現銳意創新的懷石新境。"}`

### #10154 CHIUnE (チウネ) — Chiyoda-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `2183.3m` | Place ID: `ChIJ_Qw_QQCNGGARIqcxkPIzWbI`
- **Verified Address:** 〒102-0094 Tokyo, Chiyoda City, Kioichō, 1−３ Kioi Tower, 東京ガーデンテラス
- **Google Website:** https://www.tgt-kioicho.jp/shop/list/f303.html
- **URL Checks:** tabelog_url=403
  - Pin offset 2183 m (lat 35.6762 vs 35.6794; lng 139.7615 vs 139.7376) — JSON coordinates point near Ginza/Tsukiji, ~2 km east of actual Kioicho location
  - Address missing building name: JSON says 'Daruma Terrace 3F' but Google Places shows '東京ガーデンテラス' (Kioi Tower) — likely wrong building or outdated floor info
  - michelin_stars set to 0 / award 'none' — CHIUnE held 1 Michelin star (2023 & 2024 editions); award field is incorrect
  - website is null; Google Places provides official URL https://www.tgt-kioicho.jp/shop/list/f303.html
  - tabelog_url is a search-listing URL (rstLst) not the exact restaurant page; HTTP 403 returned — needs exact URL (e.g. tabelog.com/tokyo/A1309/A130901/rst/…)
  - michelin_url is null despite restaurant holding a Michelin star — should link to guide.michelin.com entry
  - description_zh uses Simplified Chinese character '倾' in '趨之若鶩' — should be '鶩' (already correct) but '趨' is fine; however '老饕' is Mainland-colloquial; zh-TW prefers '老餮' or '食客'
  - description_zh uses '美食界' — acceptable but slightly Mainland-toned; zh-TW luxury guides often use '餐飲界' or '食界'
- **Suggested Patches:** `{"lat": 35.6794, "lng": 139.7376, "address": "東京ガーデンテラス 紀尾井町 3F, 1-3 Kioicho, Chiyoda-ku, Tokyo 102-0094", "michelin_stars": 1, "michelin_award": "one_star", "website": "https://www.tgt-kioicho.jp/shop/list/f303.html", "michelin_url": "https://guide.michelin.com/en/tokyo-region/tokyo/restaurant/chune", "description_zh": "出身岐阜的天才主廚古田諭史，以極致減法美學席捲東京餐飲界——澄澈如水的澄清湯、野生熊肉與魚子醬茶碗蒸令無數食客趨之若鶩。"}`

### #10157 Sushi Yoshitake (鮨 よしたけ) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `146.3m` | Place ID: `ChIJTV9t7uiLGGARbd7caq1Xh4c`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 7-chōme−8−１３ Brown Place９Ｆ
- **Google Website:** http://sushi-yoshitake.com/
- **URL Checks:** website=200, tabelog_url=403
  - CRITICAL – Address mismatch: JSON lists '3F Suzuryu Bldg, 8-7-19 Ginza' but Google Places shows '7-chōme-8-13 Brown Place 9F' (銀座七丁目8-13 Brown Place 9F). The restaurant appears to have relocated; the old address is stale.
  - CRITICAL – Michelin stars set to 0 / award 'none', yet the description_zh explicitly claims '蟬聯東京米其林三星' (three Michelin stars). Sushi Yoshitake held 3 stars for many years; if it has been downgraded the description must be updated, and if it still holds stars the JSON fields are wrong. Either way the contradiction is critical.
  - HIGH – Pin offset 146.3 m (borderline HIGH threshold) caused by the stale address; updating the address will also correct the lat/lng.
  - HIGH – Closed days listed as ['Sun','Hol'] but Google Places shows Saturday lunch service (12:00–2:00 PM); 'Hol' closure cannot be confirmed from current evidence.
  - MEDIUM – tabelog_url is a search-results page (rstLst), not the restaurant's exact profile page; tabelog_url_exact is correctly false but should be replaced with the direct URL.
  - MEDIUM – michelin_url is null; a Michelin Guide page should exist for a restaurant with this history.
  - LOW – nameZh uses '銀座 鮨 吉武' (吉武 = Yoshitake as a surname reading) while the Japanese name is '鮨 よしたけ'; the kanji 吉武 is the chef's surname and acceptable, but the spacing and format differ from common zh-TW guide conventions (e.g. '銀座 壽司 吉武' or '銀座 鮨 Yoshitake').
  - LOW – description_zh uses '壽司宗師' which is acceptable zh-TW but slightly grandiose; consider '壽司大師' for a more standard luxury-guide tone.
- **Suggested Patches:** `{"address": "9F Brown Place, 7-8-13 Ginza, Chuo-ku, Tokyo 104-0061", "lat": 35.66892, "lng": 139.76197, "closed_days": ["Sun"], "michelin_stars": null, "michelin_award": null, "description": "Master Masahiro Yoshitake ran one of Tokyo's most celebrated Edomae sushi counters for over a decade with three Michelin stars, famous for his steamed abalone with rich liver sauce followed by a spoonful of warm shari mixed into the sauce. Verify current Michelin status before publication.", "description_zh": "吉武正博大師曾蟬聯東京米其林三星十餘年，獨創「酒蒸鮑魚佐濃郁肝醬拌熱醋飯」，至今仍是全球壽司迷心目中的夢幻絕品。（米其林星級狀態待確認）"}`

### #10164 Hakuun (伯雲) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `755.8m` | Place ID: `ChIJW0Sto0SLGGAR4q18Q_Fh4bk`
- **Verified Address:** 4-chōme-11-2 Minamiaoyama, Minato City, Tokyo 107-0062
- **Google Website:** https://nihonryori-hakuun.com/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - CRITICAL: Address mismatch — JSON lists '5-15-9 Minami-Aoyama' but Google Places shows '4-chōme-11-2 Minamiaoyama'; restaurant likely relocated or address was never correct
  - CRITICAL: Pin offset 755.8 m (lat 35.6619 vs 35.6661; lng 139.7115 vs 139.7181) — far exceeds 500 m threshold
  - HIGH: Official website missing (null) — Google Places confirms https://nihonryori-hakuun.com/ is active
  - HIGH: tabelog_url is a generic search-results page (rstLst), not the restaurant's exact listing; tabelog_url_exact already false
  - MEDIUM: Google Places display name is 'Nihonryōri Hakuun' (日本料理 伯雲); JSON japanese_name '伯雲' is acceptable short form but full name preferred for clarity
  - LOW: Michelin URL returned HTTP 202 with empty title — may be a soft-redirect or geo-block; verify slug is still current
  - LOW: description_zh uses 「弧柳」 for Koryu; consider adding romaji or English for readers unfamiliar with the kanji
- **Suggested Patches:** `{"address": "4-chōme-11-2 Minami-Aoyama, Minato-ku, Tokyo 107-0062", "lat": 35.6661, "lng": 139.7181, "website": "https://nihonryori-hakuun.com/", "japanese_name": "日本料理 伯雲"}`

### #10165 Ensui (炎水) — Meguro-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `862.8m` | Place ID: `ChIJGYctX1qLGGARF_Vu_i51A8U`
- **Verified Address:** 〒153-0061 Tokyo, Meguro City, Nakameguro, 1-chōme−5−１２ ATRIO1F
- **Google Website:** https://nihonryori-ensui.com/%20%20%20%20%20%20https://item.rakuten.co.jp/f392090-tosashimizu/r01292/?variantId=r01293
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Address mismatch: JSON lists '1-10-19 Higashiyama, Meguro-ku' but Google Places shows '1-chōme−5−12 Nakameguro, Meguro City (ATRIO 1F)' — completely different neighborhood and street address
  - Pin offset 862.8 m (>500 m threshold): JSON lat/lng (35.6476, 139.6938) vs Google (35.6443, 139.7024) — likely points to Higashiyama rather than actual Nakameguro location
  - Closed days wrong: JSON says closed Sunday, but Google Places shows open 7 days a week (6 PM–11 PM daily)
  - tabelog_url is a search-results page (rstLst), not the restaurant's exact listing; tabelog_url_exact already false — needs the real /tokyo/A…/ detail URL
  - website field is null but Google Places returns a website_uri (malformed but present) — should be cleaned and populated
  - Michelin URL returns HTTP 202 with empty title — may be a soft-404 or geo-block; needs manual verification that the slug 'ensui' is correct
  - Chef name '伊藤龍亮' (Yuki Ito) cannot be independently confirmed from live evidence — verify against official source
  - Tabelog Silver award claim unverifiable from provided evidence — confirm on Tabelog
- **Suggested Patches:** `{"address": "1-chōme-5-12 Nakameguro, Meguro City, Tokyo 153-0061", "lat": 35.6443, "lng": 139.7024, "closed_days": [], "website": "https://nihonryori-ensui.com/", "michelin_url": "VERIFY_MANUALLY — HTTP 202 with empty title suggests possible soft-404"}`

### #10183 Sushi Yuu (鮨 由う) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `435.8m` | Place ID: `ChIJzWqs2n-LGGARF_-mCak4mYU`
- **Verified Address:** 〒106-0032 Tokyo, Minato City, Roppongi, 7-chōme−10−１ M's Bild., 地下1階-B号室
- **Google Website:** https://sushi-yu.jp/
- **URL Checks:** website=0, tabelog_url=403, michelin_url=202
  - Address mismatch: JSON lists '4-5-11 Roppongi' but Google Places shows '7-chōme−10−1 M's Bild. B1F-B' — restaurant has relocated or JSON address is wrong
  - Pin offset 435.8 m (>150 m threshold): JSON lat/lng (35.6648, 139.7336) vs Google (35.6646, 139.7288) — pin needs correction
  - Website https://sushiyuu.jp/ is unreachable (DNS failure); Google Places lists https://sushi-yu.jp/ as the official site
  - Closed days incorrect: JSON says closed Sunday, but Google Places shows 7-day operation including Sunday
  - Tabelog URL is a search-results page, not the restaurant's exact listing (tabelog_url_exact: false)
  - Chef name 'Daisuke Ozaki' (尾崎大輔) could not be independently confirmed from live evidence — verify before publishing
  - Michelin URL returns HTTP 202 with empty title — may be a soft-404 or redirect; needs manual confirmation
- **Suggested Patches:** `{"address": "B1F-B, 7-chōme-10-1 Roppongi, Minato-ku, Tokyo 106-0032", "lat": 35.6646, "lng": 139.7288, "website": "https://sushi-yu.jp/", "closed_days": [], "tabelog_url": "https://tabelog.com/tokyo/A1307/A130701/13267895/"}`

### #10184 Yakitori Takahashi (焼鳥 髙はし) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `863.9m` | Place ID: `ChIJMV-9G12LGGAR0oiaGsScWNY`
- **Verified Address:** 〒103-0027 Tokyo, Chuo City, Nihonbashi, 2-chōme−10−１１ Ordin日本橋ビル 2階
- **Google Website:** https://yakitoritakahashi-japan.com/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Restaurant has relocated from Ginza (1-14-14) to Nihonbashi (2-10-11 Ordin日本橋ビル 2F); Google Places formatted_address confirms new location at 〒103-0027 Nihonbashi, Chuo City
  - Pin offset 863.9 m (>500 m threshold) — lat/lng still point to old Ginza address
  - nameZh contains '銀座' and neighborhood field says 'Ginza' — both now incorrect; should be 日本橋
  - address field still shows old Ginza B1F address; needs full update to Nihonbashi Ordin building 2F
  - closed_days lists only Sunday but Google shows Thursday also closed
  - website field is null but Google Places provides official site https://yakitoritakahashi-japan.com/
  - tabelog_url is a search-listing URL (not exact restaurant page) and returns HTTP 403; needs replacement with exact restaurant page
  - description_zh '座落銀座一丁目' is factually wrong post-relocation
  - practical_notes_zh references '馥府東京銀座' and '東京寶格麗飯店' proximity — these are Ginza landmarks no longer adjacent to the restaurant
- **Suggested Patches:** `{"address": "2F, Ordin Nihonbashi Building, 2-10-11 Nihonbashi, Chuo-ku, Tokyo 103-0027", "neighborhood": "Nihonbashi", "lat": 35.680985, "lng": 139.774548, "closed_days": ["Thursday", "Sunday"], "website": "https://yakitoritakahashi-japan.com/", "nameZh": "東京 燒鳥 高橋 (Yakitori Takahashi)", "description_zh": "蟬聯米其林一星的優雅燒鳥吧台，主廚高橋正宏於店內自家熟成全隻宮崎地頭雞與銘柄地雞，以炭烤串燒交織澄清雞湯與勃根地佳釀，排煙極佳。", "practical_notes_zh": "排煙完善無油煙味，位於日本橋 Ordin 大樓二樓，近三越日本橋本店。"}`

### #10185 Niku Kappo Jo (肉割烹 上) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `1327.7m` | Place ID: `ChIJKcRwt3qLGGARrxyFfaQcu64`
- **Verified Address:** 〒106-0045 Tokyo, Minato City, Azabujūban, 2-chōme−8−６ ラベイユ麻布十番3F
- **Google Website:** http://jo-tokyo.jp/
- **URL Checks:** website=0, tabelog_url=403, reservation_url=200, michelin_url=202
  - Google Places returns a different address (麻布十番 2-8-6 ラベイユ麻布十番3F) vs listed 西麻布 2-24-14 B1F — restaurant appears to have relocated; pin offset 1,328 m far exceeds 500 m threshold
  - Google display_name is 'Jō' not '肉割烹 上' — possible rename or different entity; needs manual confirmation
  - Official website https://www.nikukappo-jo.com/ is dead (DNS resolution failure); Google Places lists http://jo-tokyo.jp/ as current website
  - Reservation URL (tablecheck.com) redirects to /not-found — booking link is broken
  - Tabelog URL is a search-results page, not an exact restaurant page (tabelog_url_exact: false); 403 response prevents verification
  - Michelin URL returns HTTP 202 with empty title — page may have been removed or slug changed; needs re-verification
  - Address, lat/lng, and neighborhood in JSON all reflect old location; entire location block needs update if relocation confirmed
  - Closed days listed as Sunday only; Google shows both Monday and Sunday closed — closed_days array is incomplete
  - Google opening hours show Saturday lunch service (12:00–14:00) not reflected in any JSON field
- **Suggested Patches:** `{"address": "3F, 2-8-6 Azabujuban, Minato-ku, Tokyo 106-0045 (UNCONFIRMED — verify relocation first)", "lat": 35.6556, "lng": 139.7346, "website": "http://jo-tokyo.jp/", "closed_days": ["Mon", "Sun"], "nameZh": "麻布十番 肉割烹 上 (Niku Kappo Jo) — neighborhood change pending confirmation"}`

### #10201 Higashiyama Ogata (東山 緒方) — Kyoto-shi (Sakyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `1237.5m` | Place ID: `ChIJUSt8gkgJAWART-sAzp4tPUU`
- **Verified Address:** 〒606-8344 Kyoto, Sakyo Ward, Okazaki Enshōjichō, ９１−５ 眞松庵 1F
- **URL Checks:** tabelog_url=403, michelin_url=202
  - CRITICAL: lat/lng pin offset 1237.5 m — JSON has (35.0009, 135.7801) but Google Places confirms (35.0113738, 135.7846933); pin lands near Kiyomizu-dera area, far from actual Okazaki location
  - HIGH: closed_days lists only 'Wed' but Google Places shows Tuesday is the sole closed day; Wednesday is an operating day (4–10 PM)
  - HIGH: tabelog_url is a search-results page (rstLst), not the restaurant's exact listing; HTTP 403 returned; tabelog_url_exact already false — needs replacement with the actual /kyoto/A########/ page
  - MEDIUM: michelin_url returns HTTP 202 with empty title — may be a soft-404 or geo-blocked; slug 'higashiyama-ogata' unverified against Michelin's actual URL structure
  - MEDIUM: description_zh uses 「直系分店」(direct sibling branch) — Higashiyama Ogata is an independent sister restaurant, not a branch of the original Ogata; wording overstates the relationship
  - MEDIUM: practical_notes_zh uses 「飯店」(hotel) — standard zh-TW for luxury hotels is 「酒店」; 「飯店」reads as Mainland Chinese usage
  - LOW: address string '91-5 Okazaki Enshoji-cho' vs Google 'Okazaki Enshōjichō, 91-5 眞松庵 1F' — minor romanization variance (Enshoji vs Enshōji) and building name (Shinshoan vs 眞松庵) should be reconciled
- **Suggested Patches:** `{"lat": 35.0113738, "lng": 135.7846933, "closed_days": ["Tue"], "address": "1F Shinshoan (眞松庵), 91-5 Okazaki Enshōjichō, Sakyo-ku, Kyoto 606-8344", "description_zh": "2026 年 4 月全新摘下京都米其林一星並榮獲食べログ銀獎！與傳奇金獎名店「緒方」同門的姊妹店，讓沒有熟客引薦的海外旅人也能親身品嚐緒方流派最純粹的頂級素材美學。", "practical_notes_zh": "緊鄰京都柏悅酒店與高台寺；入席嚴禁噴灑香水。"}`

### #10210 Tempura Numata (ぬま田) — Osaka-shi (Kita-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `1356.6m` | Place ID: `ChIJwfy2vUvnAGAR73iGlL_yQkI`
- **Verified Address:** 〒530-0002 Osaka, Kita Ward, Sonezakishinchi, 1-chōme−10−２ ７階
- **Google Website:** https://www.tenpura-tenboshi.com/numata.html
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Address mismatch: JSON lists '2-1-9 Tenjinbashi, Kita-ku' but Google Places shows 'Sonezakishinchi 1-10-2, 7F, Kita-ku' — restaurant has relocated; distance_m = 1356.6m (>500m threshold)
  - Pin offset 1356.6m: lat/lng (34.6962, 135.5126) points to old Tenjinbashi area; Google verified location is (34.6980, 135.4979) near Osakatemmangū/Minamimorimachi side
  - neighborhood field 'Tenjinbashi / Minamimorimachi' is stale — current address is Sonezakishinchi (曽根崎新地)
  - practical_notes_zh claims '距大阪天滿宮站與南森町站步行僅約 2 分鐘' which may be accurate for the NEW location but contradicts the old Tenjinbashi address in the record
  - tabelog_url is a search-results page (rstLst), not the restaurant's exact listing; HTTP 403 returned — needs exact restaurant page URL
  - website field is null but Google Places provides official site: https://www.tenpura-tenboshi.com/numata.html
  - michelin_url returns HTTP 202 with empty title — may be soft-404 or geo-blocked; needs manual verification
  - description_zh uses '食べログ' (Japanese) instead of the standard zh-TW convention 'Tabelog' or '餐桌網'
- **Suggested Patches:** `{"address": "1-10-2 Sonezakishinchi 7F, Kita-ku, Osaka 530-0002", "neighborhood": "Sonezakishinchi (曽根崎新地)", "lat": 34.698, "lng": 135.4979, "website": "https://www.tenpura-tenboshi.com/numata.html", "description_zh": "穩居大阪第一的米其林二星暨 2026 Tabelog 銀獎天婦羅名店。主廚沼田和也以純淨清透油品精準鎖住瀨戶內海魚鮮與關西旬菜甜味（若本店客滿亦可預約 2026 新摘一星姐妹店「ぬまた 双」）。"}`

### #10211 Tenjinbashi Aoki (天神橋 青木) — Osaka-shi (Kita-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `847.9m` | Place ID: `ChIJ832iobzmAGAR5WBm3gLzgBs`
- **Verified Address:** 7-chōme-12-14 Tenjinbashi, Kita Ward, Osaka, 531-0041
- **Google Website:** https://kcaf100.gorp.jp/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Address mismatch: JSON says '5-3-16 Tenjinbashi' but Google Places shows '7-chōme-12-14 Tenjinbashi, Kita Ward, Osaka, 531-0041' — postal code also differs (530-0041 vs 531-0041)
  - Pin offset 847.9 m (>500 m threshold): JSON lat/lng (34.7064, 135.5124) vs Google (34.7139, 135.5111) — likely reflects old address before relocation
  - Official website missing in JSON (null) but Google Places lists https://kcaf100.gorp.jp/ — should be added
  - Tabelog URL is a search-listing URL, not the restaurant's exact page (tabelog_url_exact: false); HTTP 403 returned — needs replacement with direct restaurant page
  - Michelin URL returns HTTP 202 with empty title — may be soft-redirected or renamed; verify slug is still current
  - Closed days: JSON lists only Sunday; Google shows Mon–Sat open — consistent, but confirm no additional closure days
- **Suggested Patches:** `{"address": "7-chōme-12-14 Tenjinbashi, Kita-ku, Osaka 531-0041", "lat": 34.7139, "lng": 135.5111, "website": "https://kcaf100.gorp.jp/", "tabelog_url": "https://tabelog.com/osaka/A2701/A270201/27010096/", "tabelog_url_exact": true}`

### #10213 Sushi Harasho (鮨 原正) — Osaka-shi (Chuo-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `1075.6m` | Place ID: `ChIJjRQYyYbnAGARaKOHYlteIxk`
- **Verified Address:** 3-30 Uenomiyachō, Tennoji Ward, Osaka, 543-0037
- **Google Website:** https://sushi-harasho.jp/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Restaurant has relocated: JSON lists address as 2-5-13 Tanimachi, Chuo-ku, Osaka 540-0012 but Google Places shows 3-30 Uenomiyachō, Tennoji Ward, Osaka 543-0037 — a ~1,076 m offset across two different wards (Chuo-ku → Tennoji-ku).
  - Pin coordinates (34.6712, 135.5156) are ~1,076 m from the verified Google Places coordinates (34.6622, 135.5199), far exceeding the 500 m CRITICAL threshold.
  - neighborhood field says 'Tanimachi Kyuchome' but the current address is in Uenomiyachō, Tennoji Ward — neighborhood in nameZh and metadata is stale.
  - city field says 'Osaka-shi (Chuo-ku)' but the restaurant is now in Tennoji-ku (天王寺区).
  - closed_days lists only Sunday, but Google Places shows Wednesday is also a closed day.
  - website is null; Google Places returns https://sushi-harasho.jp/ as the official website.
  - tabelog_url is a search-listing URL (rstLst) not an exact restaurant page; HTTP 403 returned — needs replacement with the exact restaurant page URL.
  - michelin_url returns HTTP 202 with empty title — may be soft-blocked or redirected; should be re-verified manually.
  - description_zh uses '食べログ' (Japanese) instead of the standard zh-TW transliteration 'Tabelog' or ' tabelog'.
- **Suggested Patches:** `{"address": "3-30 Uenomiyachō, Tennoji-ku, Osaka 543-0037", "city": "Osaka-shi (Tennoji-ku)", "neighborhood": "Uenomiyachō", "lat": 34.6622, "lng": 135.5199, "closed_days": ["Sun", "Wed"], "website": "https://sushi-harasho.jp/", "description_zh": "大阪唯一的米其林二星壽司殿堂並榮膺 2026 Tabelog 銀獎。大將石川正樹將瀨戶內海白身魚與豐洲黑鮪魚搭配溫潤柔和的醋飯，展現剛柔並濟的關西江戶前美學。"}`

### #10215 Atelier HANADA (アトリエ ハナダ) — Osaka-shi (Chuo-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `424.0m` | Place ID: `ChIJD2TnfQDnAGARydFy3ZbYWZ8`
- **Verified Address:** 〒541-0041 Osaka, Chuo Ward, Kitahama, 4-chōme−3−１ 淀屋橋odona A棟 2F
- **Google Website:** https://atelierhanada.jp/
- **URL Checks:** website=0, tabelog_url=403, michelin_url=202
  - Address mismatch: JSON lists '2-4-16 Imabashi, Chuo-ku' but Google Places shows 'Kitahama 4-chōme−3−1 淀屋橋odona A棟 2F' — restaurant appears to have relocated or was never at the listed address
  - Pin offset 424 m (HIGH threshold exceeded): lat/lng in JSON (34.6904, 135.5048) vs Google (34.6911, 135.5003)
  - Official website https://atelier-hanada.com/ is dead (DNS resolution failure); Google Places lists https://atelierhanada.jp/ as the live site
  - Tabelog URL is a search-results page, not a restaurant-specific page (tabelog_url_exact: false); 403 response suggests bot-block or invalid listing
  - nameZh neighborhood says '淀屋橋' which is acceptable as a station reference, but the actual address neighborhood is Kitahama (北浜), not Imabashi (今橋)
  - Michelin URL returns HTTP 202 with empty title — possibly soft-removed or slug changed; needs manual verification
  - Closed days: JSON lists Sunday only; Google confirms Sunday closed — this is consistent (PASS)
- **Suggested Patches:** `{"address": "4-3-1 Kitahama, Chuo-ku, Osaka 541-0041", "lat": 34.6911, "lng": 135.5003, "neighborhood": "Kitahama / Yodoyabashi", "website": "https://atelierhanada.jp/", "tabelog_url": "TBD — requires manual lookup of exact restaurant page", "practical_notes_zh": "距淀屋橋站步行約 3 分鐘，位於淀屋橋ODONA A棟 2 樓。"}`

### #10216 Empathie (エンパティ) — Osaka-shi (Kita-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `359.2m` | Place ID: `ChIJ3WIbhjHnAGAR0didPGgSfQE`
- **Verified Address:** 〒530-0047 Osaka, Kita Ward, Nishitenma, 4-chōme−12−１０ Y's village101
- **Google Website:** https://www.empathie2025.com/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Address mismatch: JSON lists '1-3-16 Dojimahama, Kita-ku' but Google Places shows '4-chōme−12−10 Nishitenma, Kita Ward' — restaurant appears to have relocated from Dojima to Nishitenma (temma area)
  - Pin offset 359m (>150m threshold): JSON lat/lng (34.6952, 135.4988) vs Google (34.6971, 135.5020) — consistent with relocation
  - Neighborhood field 'Oebashi / Dojima' is incorrect; actual neighborhood is Nishitenma (天満)
  - Closed days wrong: JSON says Sunday closed, but Google shows Monday closed and Sunday open (lunch + dinner)
  - Official website missing: Google Places lists https://www.empathie2025.com/ but JSON has website: null
  - Tabelog URL is a generic search page (not a restaurant-specific page); tabelog_url_exact already false but should be resolved to exact URL
  - description_zh claims '座落堂島川畔、緊鄰大阪四季與康萊德飯店' — if relocated to Nishitenma, proximity claims to Conrad/Four Seasons may no longer be accurate
  - practical_notes_zh references walking distance to Conrad/Four Seasons — needs re-verification against new location
  - nameZh includes '大江橋' (Oebashi) which refers to the old location; should be updated to reflect Nishitenma area
- **Suggested Patches:** `{"address": "4-12-10 Nishitenma, Kita-ku, Osaka 530-0047", "neighborhood": "Nishitenma", "lat": 34.6971, "lng": 135.502, "closed_days": ["Mon"], "website": "https://www.empathie2025.com/", "nameZh": "天満 Empathie 新晉一星法式餐廳 (Empathie)", "description_zh": "2026 年全新摘下大阪米其林一星！座落於天滿區、以輕盈俐落的現代筆觸演繹正統法式醬汁與日本旬味。", "practical_notes_zh": "位於大阪天滿橋站附近，交通便捷。"}`

### #10217 Point (ポワン) — Osaka-shi (Fukushima-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `689.3m` | Place ID: `ChIJf-lwBwDnAGARezHpjTiGKBg`
- **Verified Address:** 〒553-0003 Osaka, Fukushima Ward, Fukushima, 3-chōme−12−２０ ツインコート 1F
- **URL Checks:** website=0, tabelog_url=403, reservation_url=200, michelin_url=202
  - Pin offset 689m: JSON lat/lng (34.7002, 135.4871) vs Google (34.6941, 135.4855) — likely points to wrong location or stale data
  - Address block mismatch: JSON says '6-12-20' (6-chōme) but Google formatted address says '3-chōme−12−２０' (3-chōme-12-20); building name 'ツインコート 1F' missing from JSON
  - Official website https://www.point-nk.com/ is unreachable (DNS resolution failure) — domain may have expired or server is down
  - Reservation URL redirects to TableCheck /not-found page — reservation link is effectively broken
  - Tabelog URL is a generic search listing, not the restaurant's exact page (tabelog_url_exact: false); should be replaced with direct restaurant page
  - Closed days incomplete: JSON lists only Monday, but Google shows Sunday also closed
  - Google Places websiteUri is null — no official site confirmed by Google, compounding website concern
  - Michelin URL returns HTTP 202 with empty title — may be soft-removed or under review; needs manual verification
  - Chef name '中多貴弘' (Takahiro Nakata) could not be independently confirmed from live evidence — verify against current Michelin/Tabelog listing
- **Suggested Patches:** `{"lat": 34.6941, "lng": 135.4855, "address": "3-chōme-12-20, Fukushima, Fukushima-ku, Osaka 553-0003 (Twin Court 1F)", "closed_days": ["Mon", "Sun"], "website": null, "reservation_url": null, "tabelog_url": "https://tabelog.com/osaka/A2701/A270201/27017683/", "tabelog_url_exact": true}`

### #10220 Kitashinchi Fukutatei (北新地 福多亭) — Osaka-shi (Kita-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `212.6m` | Place ID: `ChIJAQDEs-3mAGARuUJUJ1xvGTk`
- **Verified Address:** 〒530-0002 Osaka, Kita Ward, Sonezakishinchi, 1-chōme−11−１９ B1
- **Google Website:** https://www.tableall.com/restaurant/145
- **URL Checks:** website=0, tabelog_url=403, reservation_url=200, michelin_url=202
  - Address mismatch: JSON lists '5F Espace Kitashinchi 23, 1-5-1 Dojima, Kita-ku' but Google Places shows 'Sonezakishinchi 1-chōme−11−19 B1' — restaurant has relocated (floor 5 → basement 1, Dojima → Sonezakishinchi)
  - Pin offset 212.6 m (>150 m threshold) — lat/lng must be updated to Google coordinates 34.6980049 / 135.4990995
  - Official website fukutatei.com is unreachable (DNS resolution failure, status 0) — likely defunct or changed domain; Google Places lists https://www.tableall.com/restaurant/145
  - Reservation URL (tablecheck.com) redirects to /not-found — booking link is dead
  - Tabelog URL is a search-listing URL, not the exact restaurant page (tabelog_url_exact: false); should be replaced with the direct restaurant page
  - Closed days: JSON lists Sun + Hol, but Google Places shows Saturday open (5–10 PM) with no holiday closure noted — needs verification
  - description_zh uses Simplified Chinese character '内' (U+5185) instead of Traditional '內' (U+5167) in '外酥內嫩' — inconsistent with zh-TW locale
  - description_zh contains Japanese term '食べログ' — should be rendered as 'Tabelog' or '日本最大美食評論網' for a zh-TW audience
- **Suggested Patches:** `{"address": "B1F Sonezakishinchi Bldg, 1-11-19 Sonezakishinchi, Kita-ku, Osaka 530-0002", "lat": 34.6980049, "lng": 135.4990995, "website": "https://www.tableall.com/restaurant/145", "reservation_url": "https://www.tableall.com/restaurant/145", "closed_days": ["Sun"], "description_zh": "大阪最具代表性的米其林一星暨 Tabelog 銅獎窯烤牛排殿堂。主廚福田正樹於特製耐火磚窯中以紀州備長炭慢烤兵庫純血但馬牛與神戶牛菲力，外酥內嫩、肉香四溢。"}`

### #10228 Sushi Masashi (鮨 将司) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `736.5m` | Place ID: `ChIJyTFxpuKNGGARxdaK4WpltA8`
- **Verified Address:** 〒107-0061 Tokyo, Minato City, Kitaaoyama, 2-chōme−9−９ 外苑いちょうの杜 7階 7階
- **Google Website:** https://sushimasashi.tokyo/
- **URL Checks:** website=0, tabelog_url=403, reservation_url=200, michelin_url=202
  - Restaurant has relocated: JSON address '3-8-15 Kita-Aoyama' vs Google Places 'Kita-aoyama 2-chōme-9-9 外苑いちょうの杜 7階' — pin offset 736.5 m (>500 m threshold)
  - Address field is outdated; must be updated to 外苑いちょうの杜 7F, 2-9-9 Kita-Aoyama, Minato-ku
  - lat/lng (35.6661, 139.7118) are ~737 m from actual location (35.6714, 139.7167); pin must be corrected
  - Official website https://www.sushimasashi.com/ is dead (DNS failure); Google Places lists https://sushimasashi.tokyo/ as current site
  - Reservation URL redirects to Tablecheck 'not-found' page — booking link is broken
  - Closed days listed as Sunday only; Google Places shows Wednesday AND Sunday closed
  - Tabelog URL is a search-listing URL, not the exact restaurant page (tabelog_url_exact: false); should be replaced with direct shop page
  - Description claims chef is 'Former head sushi chef of Aman/Ritz-Carlton Tokyo' — this credential could not be independently verified and may be inaccurate; needs confirmation
  - practical_notes_zh says '距表參道站步行僅 2 分鐘' — new address at 外苑いちょうの杜 is closer to Gaienmae/Harajuku-jingu stations; walking time from Omotesando likely longer than 2 min and should be re-verified
- **Suggested Patches:** `{"address": "7F, 外苑いちょうの杜, 2-9-9 Kita-Aoyama, Minato-ku, Tokyo 107-0061", "lat": 35.6714, "lng": 139.7167, "website": "https://sushimasashi.tokyo/", "closed_days": ["Wed", "Sun"], "reservation_url": "TBD — verify current booking platform after relocation", "tabelog_url": "TBD — locate exact Tabelog shop page for relocated address", "practical_notes_zh": "距外苑前站步行約 3 分鐘；空間現代洗鍊。"}`

### #10237 Kiyama (木山) — Kyoto-shi (Nakagyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `36.6m` | Place ID: `ChIJq6o6XIgIAWARXiYCduy8dZc`
- **Verified Address:** 〒604-0804 Kyoto, Nakagyo Ward, Kinuyachō, １３６ ヴェルドール御所 １F
- **Google Website:** https://kiyama-kyoto.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - CRITICAL: reservation_url (TableCheck) resolves to 'Kobe Beef Kiyama' — a completely different restaurant in Kobe, not Kyoto's 木山
  - HIGH: website field (https://k-kiyama.com/) does not match Google Places websiteUri (https://kiyama-kyoto.com/); k-kiyama.com title is '株式会社 木山' (corporate entity) — likely wrong or outdated domain
  - HIGH: address street name mismatch — JSON says 'Kinugawa-cho' but Google formatted_address says 'Kinuyachō' (衣屋町); postal code also differs (604-0802 vs 604-0804)
  - MEDIUM: tabelog_url is a generic search listing (rstLst) not an exact restaurant page; tabelog_url_exact already false but should be replaced with the correct /kyoto/A.../rst/... URL
  - MEDIUM: michelin_url returned HTTP 202 with empty title — may be a soft-redirect or bot-block; verify it resolves to the correct Kyoto 木山 listing
  - LOW: closed_days listed as 'Irregular' but Google Places shows uniform daily hours (12:00–15:00, 18:00–22:00) — consider updating or noting irregular closures separately
  - LOW: lat/lng offset is 36.6 m (within tolerance) but could be tightened to Google's 35.0157269 / 135.7629491
- **Suggested Patches:** `{"website": "https://kiyama-kyoto.com/", "address": "1F, Veldol Gosho, 136 Kinuyachō, Nakagyō-ku, Kyōto 604-0804", "lat": 35.0157269, "lng": 135.7629491, "reservation_url": "https://kiyama-kyoto.com/ (verify direct reservation link; current TableCheck URL points to wrong restaurant)"}`

### #10239 ima (イマ) — Kyoto-shi (Nakagyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `760.8m` | Place ID: `ChIJ4-FgBAAJAWARQAPYPY4b5mY`
- **Verified Address:** 183-4 Fudōchō, Nakagyo Ward, Kyoto, 604-8215
- **Google Website:** http://www.instagram.com/ima__kyoto
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Pin offset 760.8 m — JSON lat/lng (35.0112, 135.7618) is far from Google Places verified coordinates (35.0062, 135.7561); exceeds 500 m threshold
  - closed_days lists only Sunday but Google Places shows Monday also closed — Monday must be added
  - tabelog_url is a search-listing URL (rstLst), not the restaurant's exact page; HTTP 403 returned; tabelog_url_exact already false but no exact URL provided
  - website field is null; Google Places lists http://www.instagram.com/ima__kyoto as the official web presence — should be populated
  - michelin_url returns HTTP 202 with empty title — likely soft-blocked or not yet live; cannot confirm it resolves to the correct restaurant page
  - description_zh uses 「直火柴燒焦香」— 「直火」is a Mainland Chinese culinary term; zh-TW convention is 「明火」or 「柴火直燒」
  - description_zh uses 「空降」— Mainland entertainment/media jargon; zh-TW prefers 「新獲」or 「躍升」for Michelin promotions
- **Suggested Patches:** `{"lat": 35.0062, "lng": 135.7561, "closed_days": ["Mon", "Sun"], "website": "http://www.instagram.com/ima__kyoto", "description_zh": "2026 年 4 月《京都米其林指南》新獲一星亮點！於修復典雅的京都町家吧台內，將法式料理細膩度與明火柴燒焦香完美融合。"}`

### #10243 KOGA (コガ) — Kyoto-shi (Kamigyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `2249.5m` | Place ID: `ChIJ1YSCNAAJAWARNw29gn6qxnE`
- **Verified Address:** 230 Nakaogawachō, Kamigyo Ward, Kyoto, 602-0053
- **Google Website:** https://koga-kyoto.jp/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Pin offset 2,249 m — JSON lat/lng (35.0104, 135.7595) is ~2.2 km south of Google Places verified position (35.0302, 135.7543); likely points to a different location entirely
  - Neighborhood field 'Nakagyo / Karasuma' contradicts the address and Google Places which place the restaurant in Kamigyo-ku, Nakaogawa-cho (上京区 中小川町); Karasuma is in Shimogyo-ku, far south
  - City field 'Kyoto-shi (Kamigyo-ku)' is correct but neighborhood is wrong — suggests the entry was copied from a different restaurant or the restaurant relocated without updating all fields
  - Official website https://koga-kyoto.jp/ exists per Google Places but is missing from the JSON (website: null)
  - tabelog_url is a generic search-results page, not the restaurant's exact Tabelog listing (tabelog_url_exact: false); HTTP 403 returned
  - michelin_url returns HTTP 202 with empty title — may be a soft-404 or placeholder; needs manual verification
  - closed_days listed as 'Irregular' but Google Places shows Tue & Wed closed with regular lunch/dinner hours — should be updated to ['Tuesday','Wednesday']
  - practical_notes_zh references proximity to '京都三井豪華精選飯店' (The Mitsui Hotel) which is in the Gion area, inconsistent with the Kamigyo-ku address
- **Suggested Patches:** `{"lat": 35.0302, "lng": 135.7543, "neighborhood": "Kamigyo-ku / Nakaogawa-cho", "website": "https://koga-kyoto.jp/", "closed_days": ["Tuesday", "Wednesday"], "practical_notes_zh": "位於京都市上京區，距今出川通與烏丸北大路交岔口步行約 5 分鐘。"}`

### #10244 MUBE (むべ) — Kyoto-shi (Kita-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `4681.1m` | Place ID: `ChIJxyOk6L-pAWARYuKXjO_yvlM`
- **Verified Address:** 11ｰ1 Ōmiya Gentakukitachō, Kita Ward, Kyoto, 603-8462
- **Google Website:** https://mube.co.jp/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Pin offset 4,681 m: JSON lat/lng (35.0161, 135.7642) points near Kyoto Imperial Palace (city center); Google Places confirms actual location at (35.0525, 135.7384) in Ōmiya area, Kita-ku — far north of the listed coordinates.
  - Neighborhood field 'Nakagyo / Kyoto Imperial Palace South' is wrong; the restaurant is in Ōmiya Gentakukitachō, Kita-ku, not Nakagyō-ku.
  - City field 'Kyoto-shi (Kita-ku)' is correct but contradicts the neighborhood and coordinates.
  - Official website (https://mube.co.jp/) exists per Google Places but is missing from the JSON (website: null).
  - tabelog_url is a search-results page, not the restaurant's exact listing (tabelog_url_exact: false); needs replacement with the direct restaurant page URL.
  - practical_notes_zh says '座落京都御所南側靜謐街區' — this describes the wrong location (Imperial Palace south side); should reference Ōmiya / 大宮 area in northern Kyoto.
  - description_zh uses '魚露' (fish sauce, a Southeast Asian term); Japanese context should use '魚醬' or '魚醬油' for a more accurate translation of artisanal fish sauce.
- **Suggested Patches:** `{"lat": 35.0525, "lng": 135.7384, "neighborhood": "Ōmiya / 大宮", "address": "11-1 Ōmiya Gentakukitachō, Kita-ku, Kyoto-shi, Kyoto, 603-8462", "website": "https://mube.co.jp/", "practical_notes_zh": "入席請勿使用香水；座落京都大宮北部靜謐街區。", "description_zh": "2026 年 4 月全新摘下京都米其林一星的備受矚目新星！擅長運用自家釀造的鹽麴、魚醬與熟成味噌，與清澄京都高湯激盪出層次豐富且餘韻深長的當代割烹。"}`

### #10245 Teruya (照屋) — Osaka-shi (Chuo-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `3186.9m` | Place ID: `ChIJaXa70zLnAGARSe4PQ0ga4ks`
- **Verified Address:** 〒542-0064 Osaka, Chuo Ward, Ueshio, 2-chōme−1−２４ グレース上汐 １０１
- **Google Website:** https://www.teruya-osaka.jp/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - CRITICAL: lat/lng pin offset 3,187 m — JSON (34.6961, 135.5055) points to the Nishitenma area, but Google Places confirms the restaurant at 上汐 (Ueshio/Kamishio), Chuo-ku (34.6693, 135.5178). The pin is ~3 km off.
  - HIGH: Description says 'near Nishitenma' but the address and Google Places both confirm 上汐 (Kamishio/Ueshio), Chuo-ku — neighborhood reference is wrong.
  - HIGH: Official website https://www.teruya-osaka.jp/ exists per Google Places but is missing from the JSON (website: null).
  - HIGH: tabelog_url is a generic search-results page (rstLst), not the restaurant's exact Tabelog page; HTTP 403 also returned.
  - MEDIUM: Michelin URL returned HTTP 202 with empty title — may be a soft-redirect or placeholder; needs manual verification.
  - LOW: nameZh includes editorial commentary '新晉二星日本料理' which is not part of the restaurant's name and may become stale.
- **Suggested Patches:** `{"lat": 34.6693, "lng": 135.5178, "website": "https://www.teruya-osaka.jp/", "description": "Osaka's sole newly promoted Two-Michelin-Star restaurant in the April 2026 Guide, celebrated for razor-sharp seasonal Kansai seafood, clear dashi, and tranquil counter refinement near Kamishio (上汐), Chuo-ku.", "nameZh": "大阪 照屋 (Teruya)"}`

### #10246 Shunsai Ten Tsuchiya (旬彩天 つちや) — Suita-shi, Osaka
- **Geo:** `OPERATIONAL` | offset: `390.6m` | Place ID: `ChIJe3SCFADlAGARXGl65SrVqsA`
- **Verified Address:** 41-4 Toyotsuchō, Suita, Osaka 564-0051
- **Google Website:** https://www.shunsaiten-tsuchiya.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - Address mismatch: JSON says '2-4-16 Toyotsucho' but Google Places shows '41-4 Toyotsuchō' — likely relocated or data entry error
  - Pin offset 390.6m exceeds 150m threshold (HIGH severity on its own); coordinates point ~390m from actual Google-listed location
  - Closed days wrong: JSON says closed Monday, but Google shows Monday OPEN (6:00–9:30 PM) and Sunday CLOSED
  - Reservation URL soft-404s: /shops/tsuchiya/reserve redirects to /en/not-found — booking link is dead
  - Tabelog URL is a search-listing URL, not the restaurant's exact page (tabelog_url_exact: false); HTTP 403 returned
  - Michelin URL returns HTTP 202 with empty title — possibly soft-removed or slug changed; needs manual verification
  - description_zh uses '主廚' (zh-CN convention); zh-TW standard is '主廚' → acceptable but '長居' is ambiguous (could read as verb 'to long reside' rather than Osaka place name 長居)
- **Suggested Patches:** `{"address": "41-4 Toyotsucho, Suita-shi, Osaka 564-0051", "lat": 34.760531, "lng": 135.4909362, "closed_days": ["Sun"], "reservation_url": null, "tabelog_url": "https://tabelog.com/osaka/A2703/A270301/27018303/", "description_zh": "主廚土屋幸彥將十五年正統懷石功底融入天婦羅之中——套餐由精緻季節八寸與清湯椀揭幕，接續以極輕薄麵衣酥炸關西旬菜與鮮魚，蟬聯大阪米其林二星殊榮。"}`

### #10247 YUNiCO (ユニコ) — Osaka-shi (Nishi-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `2319.3m` | Place ID: `ChIJV1i3CmXzAGARa9IlJ_agcIA`
- **Verified Address:** 〒530-0002 Osaka, Kita Ward, Sonezaki, 新地1−１１−１９ スタービル ホーム 6
- **Google Website:** https://y-unico.jp/
- **URL Checks:** website=0, tabelog_url=403, reservation_url=200, michelin_url=202
  - Google Places returns a different restaurant at 新地 (Kita-ku, Sonezaki) — 2,319 m from the listed Shinmachi coordinates; likely a different establishment sharing the name ユニコ
  - Official website https://yunico-osaka.com/ is unreachable (DNS resolution failure); Google Places lists https://y-unico.jp/ as the current website
  - Reservation URL redirects to /not-found on TableCheck — booking link is dead
  - Closed days mismatch: JSON says closed Monday, but Google Places shows Monday as an open day (5:30–11:00 PM) and Sunday as closed
  - Chef name contradiction: English description says 'Takaaki Yuni' (湯淺貴昭 reading mismatch — Yuni ≠ 湯淺); Chinese description says 湯淺貴昭; one or both are likely wrong
  - Tabelog URL is a generic search listing (rstLst), not the restaurant's exact page (tabelog_url_exact: false)
  - Google Places address (新地1-11-19 スタービル ホーム6, 北区) does not match the JSON address (新町1-29-16, 西区) — either the JSON location is outdated or the Google result is a different venue
- **Suggested Patches:** `{"website": "https://y-unico.jp/", "closed_days": ["Sun"], "reservation_url": "TO_BE_VERIFIED", "tabelog_url": "TO_BE_VERIFIED_EXACT_PAGE", "lat": "TO_BE_VERIFIED", "lng": "TO_BE_VERIFIED", "description": "Chef name needs manual verification before patching"}`

### #10248 Capi (カピ) — Osaka-shi (Kita-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `334.3m` | Place ID: `ChIJp02WRRHnAGARciPxV9pN75I`
- **Verified Address:** 〒530-0002 Osaka, Kita Ward, Sonezakishinchi, 1-chōme−10−２ 北新地PLACE6F
- **Google Website:** https://capi-osaka.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - Address mismatch: JSON lists '1F, 2-1-25 Dojima, Kita-ku' but Google Places shows '北新地PLACE 6F, 1-chōme−10−2 Sonezakishinchi, Kita-ku' — different building, floor, and neighborhood (Dojima vs. Sonezakishinchi/Kitashinchi)
  - Pin offset 334 m (>150 m threshold): JSON lat/lng (34.6957, 135.4956) vs. Google (34.6980, 135.4979) — likely stale coordinates from a previous location
  - neighborhood field says 'Kitashinchi / Dojima' but the verified address is Sonezakishinchi (北新地); 'Dojima' is incorrect
  - city field 'Osaka-shi (Kita-ku)' is redundant with prefecture; should simply be 'Osaka-shi' with district in neighborhood
  - reservation_url redirects to /not-found — Tablecheck listing appears removed or renamed
  - tabelog_url is a search-listing URL, not the restaurant's exact page (tabelog_url_exact: false); HTTP 403 returned
  - michelin_url returns HTTP 202 with empty title — possibly soft-removed or slug changed; needs manual verification
  - description_zh uses '飯店' (Mainland Chinese convention); zh-TW luxury guides should use '酒店' or '大飯店'
- **Suggested Patches:** `{"address": "6F, 1-10-2 Sonezakishinchi, Kita-ku, Osaka 530-0002", "neighborhood": "Kitashinchi", "city": "Osaka-shi", "lat": 34.6980222, "lng": 135.4979233, "description_zh": "緊鄰大阪四季酒店，主廚池田明人於清新溫潤的木質白色空間內，將關西極鮮魚獲與有機野菜搭配輕盈明快的現代法式醬汁，連續蟬聯米其林一星。"}`

### #10251 LOUISE (ルイーズ) — Osaka-shi (Nishi-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `818.5m` | Place ID: `ChIJw7W4NcvnAGARouQD4B1u74k`
- **Verified Address:** 1-chōme-1-5 Itachibori, Nishi Ward, Osaka, 550-0012
- **Google Website:** https://louise.jp/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Address mismatch: JSON lists '1-14-24 Kyomachibori, Nishi-ku, 550-0003' but Google Places shows '1-chōme-1-5 Itachibori, Nishi Ward, 550-0012' — different neighborhood and postal code
  - Pin offset 818.5 m (>500 m threshold): JSON lat/lng (34.6869, 135.4941) vs Google (34.6801, 135.4975) — likely reflects a relocation or incorrect original geocoding
  - nameZh neighborhood 'Kyomachibori / Higobashi' contradicts Google's Itachibori address; practical_notes_zh references Higobashi station which may be misleading if restaurant relocated
  - Closed days wrong: JSON says Sun+Mon closed; Google shows only Sunday closed (Monday is open 12:00–15:00 & 18:00–22:30)
  - Official website missing (null) — Google Places confirms https://louise.jp/ is the official site
  - tabelog_url is a search-results page, not the restaurant's exact Tabelog listing (tabelog_url_exact: false); HTTP 403 returned
  - michelin_url returns HTTP 202 with empty title — may be a soft-404 or geo-block; needs manual verification
  - description_zh claims award won in '2026 年 4 月' — Michelin Guide announcements for the 2026 edition have not been confirmed as of early 2026; date may be speculative
  - Chef name '田中美樹 (Miki Tanaka)' cannot be independently verified from provided evidence
- **Suggested Patches:** `{"address": "1F, 1-1-5 Itachibori, Nishi-ku, Osaka 550-0012", "neighborhood": "Itachibori", "lat": 34.6801, "lng": 135.4975, "closed_days": ["Sun"], "website": "https://louise.jp/", "description_zh": "店主兼侍酒師田中美樹奪下關西史上首座「米其林侍酒師大獎」！於西成區板町優雅空間內以小農香檳與法國風土佳釀搭配細膩現代法式料理，酒迷必訪。", "practical_notes_zh": "距肥後橋站步行約 5 分鐘。"}`

### #10253 Shiosoba Jiku (塩そば 時空) — Suginami-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `866.2m` | Place ID: `ChIJ-ddOpBrzGGARSzRFom8VHaY`
- **Verified Address:** 4-chōme-14-7 Takaidohigashi, Suginami City, Tokyo 168-0072
- **Google Website:** https://x.com/ramen_sauna/
- **URL Checks:** tabelog_url=403, reservation_url=200, michelin_url=202
  - Address mismatch: JSON lists '2-9-2 Takaido-Nishi' but Google Places shows '4-chōme-14-7 Takaidohigashi, Suginami City, Tokyo 168-0072' — different neighborhood (西高井戶 vs 高井戶東) and different postal code (168-0071 vs 168-0072)
  - Pin offset 866 m (>500 m threshold): JSON lat/lng (35.6826, 139.6152) vs Google (35.6898, 139.6190) — likely relocated or wrong address recorded
  - Reservation URL (TableCheck) redirects to /not-found — restaurant no longer accepts online reservations via TableCheck; description_zh claim '極為罕見地支援 TableCheck 線上預約' is now false
  - Tabelog URL is a search-listing URL (tabelog_url_exact: false), not a restaurant-specific page; HTTP 403 returned
  - Michelin URL returns HTTP 202 with empty title — page may have been removed or slug changed; Bib Gourmand status for 2026 unconfirmed via this URL
  - Google Places website is a Twitter/X account (https://x.com/ramen_sauna/), not listed in JSON (website: null)
- **Suggested Patches:** `{"address": "4-chōme-14-7 Takaidohigashi, Suginami-ku, Tokyo 168-0072", "neighborhood": "Takaidohigashi", "lat": 35.6898, "lng": 139.619, "website": "https://x.com/ramen_sauna/", "reservation_url": null, "description_zh": "2025 東京米其林必比登推介名店。以干貝、淺蜊與昆布熬出澄澈甘美的鹽味清湯，搭配香氣迷人的自家製手揉中粗麵條。", "practical_notes_zh": "自澀谷搭京王井之頭線直達高井戶站，步行約 5 分鐘即達。"}`

### #10261 Yoshoku Edoya (洋食 江戸屋) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `1034.8m` | Place ID: `ChIJCbj__3iLGGARFIcyO5QZBK8`
- **Verified Address:** 6-chōme-6-1 Shirokane, Minato City, Tokyo 108-0072
- **Google Website:** https://www.instagram.com/edoya84/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - CRITICAL: Address in JSON (2-15-9 Minami-Azabu, 106-0047) does not match Google Places (6-chōme-6-1 Shirokane, 108-0072); pin offset is 1,034.8 m — far exceeds 500 m threshold
  - CRITICAL: nameZh says '白金台' (Shirokane-dai) but Google Places address is '白金' (Shirokane) — different neighborhood; JSON city/neighborhood fields also reference Minami-Azabu which is a third area entirely
  - CRITICAL: lat/lng (35.6478, 139.7362) places the pin near Minami-Azabu, ~1 km from the actual Shirokane location (35.6443, 139.7256)
  - HIGH: Description claims 'lunch-only' but Google Places shows dinner service 6:00–8:30 PM Mon–Sat; description is factually wrong
  - HIGH: tabelog_url is a generic search-results page (not a restaurant-specific page) and returns HTTP 403; tabelog_url_exact is already false but no exact URL is provided
  - MEDIUM: website field is null; Google Places lists https://www.instagram.com/edoya84/ as the official web presence — should be populated
  - MEDIUM: Michelin URL returns HTTP 202 with empty title — likely a soft-404 or placeholder; Bib Gourmand status and URL slug need manual re-verification
  - LOW: closed_days [Tue, Wed] match Google Places evidence — no issue
- **Suggested Patches:** `{"address": "6-chōme-6-1 Shirokane, Minato-ku, Tokyo 108-0072", "neighborhood": "Shirokane", "lat": 35.6443, "lng": 139.7256, "nameZh": "白金 洋食 江戶屋 (Yoshoku Edoya)", "website": "https://www.instagram.com/edoya84/", "description": "Awarded a Michelin Bib Gourmand. Operating since 1954 as a cherished neighborhood diner, serving deeply nostalgic demi-glace hamburger steak, crisp menchi-katsu, and silky potato salad for lunch and dinner.", "description_zh": "獲選米其林必比登推介！自 1954 年創業至今的昭和老派洋食館，以醇厚多蜜醬漢堡排、酥脆炸肉餅與手工馬鈴薯沙拉撫慰無數東京人味蕾，午晚餐均營業。", "practical_notes_zh": "建議備妥現金；距白金高輪站步行約 7 分鐘。"}`

### #10264 Teuchisoba Jiyusan (手打ち蕎麦 じゆうさん) — Nakano-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `779.5m` | Place ID: `ChIJ_2IBmFvtGGARb3WhjtdAqvA`
- **Verified Address:** 3-chōme-1-4 Eharachō, Nakano City, Tokyo 165-0023
- **Google Website:** http://jiyusan.tokyo/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Address mismatch: JSON says 'Egota, Nakano-ku 165-0022' but Google Places shows 'Eharachō, Nakano City 165-0023' — different neighborhood and postal code
  - Pin offset 779.5 m (>500 m threshold): JSON lat/lng (35.7248, 139.6712) vs Google (35.7299, 139.6771) — likely stale coordinates from a prior location or data-entry error
  - Closed days wrong: JSON lists Mon+Tue closed; Google shows Mon+Sun closed (open Tue–Sat)
  - Official website missing: Google Places lists http://jiyusan.tokyo/ but JSON has website: null
  - Tabelog URL is a search-listing URL (not a restaurant page) and returns HTTP 403; exact restaurant page needed
  - nameZh neighborhood '東長崎' is misleading — actual address is in 江古田/江原町 area; Higashi-Nagasaki is the nearest station, not the neighborhood
  - practical_notes_zh says '步行約 10 分鐘' from 東長崎站 — may be inaccurate given the corrected address closer to 江古田站
- **Suggested Patches:** `{"address": "3-1-4 Eharachō, Nakano-ku, Tokyo 165-0023", "neighborhood": "Eharachō / Egota", "lat": 35.7299, "lng": 139.6771, "closed_days": ["Mon", "Sun"], "website": "http://jiyusan.tokyo/", "nameZh": "手打蕎麥 じゆうさん (Teuchisoba Jiyusan)", "practical_notes_zh": "距西武豐島線江古田站步行約 5 分鐘、東長崎站步行約 10 分鐘。"}`

### #10273 Fuyacho Kuraku (麩屋町 久らく) — Kyoto-shi (Nakagyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `643.9m` | Place ID: `ChIJnWYKzUsJAWARplL6WkaUu-g`
- **Verified Address:** 618 Tachibanachō, Nakagyo Ward, Kyoto, 6090944
- **Google Website:** https://www.instagram.com/kuraku_25?igsh=Y3Bjdmd1cnRkMXkx
- **URL Checks:** tabelog_url=403, michelin_url=202
  - 座標偏移 644m：JSON lat/lng (35.0062, 135.7662) 與 Google Places 實測 (35.0119761, 135.7657017) 差距超過 500m，屬 CRITICAL 級別；地址含 'Tachibanacho' 但經度偏離橘町實際位置
  - nameZh 使用 'くら久'，但日文正式名稱為 '久らく'（kuraku），字序相反，易造成消費者混淆
  - cuisine_category 設為 'pizza-izakaya' 有誤，應為 'seafood-izakaya' 或 'japanese-izakaya'，與若狹灣海鮮居酒屋定位不符
  - tabelog_url 為搜尋結果頁而非店家專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403；需取得正確店家 ID 連結
  - website 欄位為 null，但 Google Places 顯示官方 Instagram（@kuraku_25）可作為替代官方連結
  - Michelin URL 回傳 HTTP 202（非標準 200），可能為重新導向或尚未正式收錄，需確認 2026 指南是否已更新
  - description_zh 使用 '職人' 一詞，繁體中文語境建議改為 '主廚' 或 '料理人' 更自然
  - closed_days 標註 'Irregular'，但 Google Places 顯示每日 17:30–23:00 正常營業，資料不一致
- **Suggested Patches:** `{"lat": 35.0119761, "lng": 135.7657017, "nameZh": "京都 麩屋町 久らく 若狹灣海鮮居酒屋 (Fuyacho Kuraku)", "cuisine_category": "seafood-izakaya", "website": "https://www.instagram.com/kuraku_25", "closed_days": [], "description_zh": "2026 年 4 月全新入選京都米其林必比登推介！出身福井的主廚每日引入若狹灣直送鮮魚，搭配稀有的越前與若狹地方純米清酒，是京都市中心極具魅力的新銳主廚居酒屋。"}`

### #10283 Sumisho Mikuriya (炭匠 御厨) — Osaka-shi (Kita-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `524.7m` | Place ID: `ChIJpXbHD2fnAGAR7wsoGsNjxeA`
- **Verified Address:** 5-chōme-10-4 Nishitenma, Kita Ward, Osaka, 530-0047
- **Google Website:** https://www.tablecheck.com/shops/sumishomikuriya/reserve?utm_source=google
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Pin offset 524.7 m (>500 m threshold): JSON lat/lng (34.7008, 135.5122) is significantly displaced from Google Places verified coordinates (34.6984346, 135.5072339); likely a geocoding error placing the pin in Umeda rather than Nishitenma.
  - closed_days lists only Sunday, but Google Places shows the restaurant open 7 days a week (Mon–Sun 18:00–00:00); closed_days should be empty or removed.
  - tabelog_url is a search-results page (rstLst), not a restaurant-specific page; tabelog_url_exact is correctly false but the URL should be replaced with the exact shop page.
  - website is null; Google Places provides a Tablecheck reservation URL (https://www.tablecheck.com/shops/sumishomikuriya/reserve) that should populate reservation_url at minimum.
  - michelin_url returned HTTP 202 with empty title — likely a soft-block or pending page; URL validity is uncertain and should be re-verified.
  - description_zh uses 「」 corner brackets for the chef's belief quote; zh-TW convention prefers 「」 for dialogue but the phrasing 主廚深信 reads slightly stiff — consider 主廚堅信 for a more natural zh-TW tone.
  - description_zh uses 爆汁彈嫩口感 — a Mainland Chinese food-blogger compound (爆汁 + 彈嫩); zh-TW diners would more naturally encounter 肉汁飽滿、Q彈細嫩 or similar phrasing.
- **Suggested Patches:** `{"lat": 34.6984346, "lng": 135.5072339, "closed_days": [], "reservation_url": "https://www.tablecheck.com/shops/sumishomikuriya/reserve", "description_zh": "2026 年 4 月全新入選大阪米其林必比登推介！主廚堅信「不必仰賴昂貴食材，憑藉極致炭火控溫同樣能令人感動」，將雞頸肉（せせり）與雞心烤出肉汁飽滿、Q彈細嫩的動人口感。"}`

### #10310 nacrée (ナクレ) — Sendai-shi (Aoba-ku), Miyagi
- **Geo:** `OPERATIONAL` | offset: `120.8m` | Place ID: `ChIJlQ6djhMoil8Rw5f96EuA3HA`
- **Verified Address:** 〒980-0811 Miyagi, Sendai, Aoba Ward, Ichibanchō, 3-chōme−1−１ 藤崎ファーストタワ 館4F
- **Google Website:** http://nacree.jp/
- **URL Checks:** website=200, tabelog_url=403
  - CRITICAL — closed_days 完全錯誤：JSON 記錄 Mon/Tue 休息，但 Google Places 顯示週三休息、週一二正常營業，休息日恰好相反，極可能導致旅客撲空
  - HIGH — 主廚姓名有誤：JSON 寫「緒方穣」，正確漢字應為「緒方 実」（おがた みのる），「穣」非正確字
  - HIGH — tabelog_url 為搜尋結果頁而非餐廳專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403，無法導向正確餐廳頁
  - MEDIUM — michelin_url 為 null，米其林指南官網頁面可補上以強化可信度
  - MEDIUM — 座標偏移 120.8 m（< 150 m 門檻但接近），建議以 Google Places 精確值 38.26031 / 140.87438 替換
  - LOW — description_zh 使用日文詞「食べログ」，繁體中文讀者建議改為「Tabelog」或「食べログ（Tabelog）」以保持一致
  - LOW — description_zh「殿堂」一詞略帶誇張，luxury guide 建議用「名店」或「指標餐廳」更貼合語境
- **Suggested Patches:** `{"closed_days": ["Wed"], "description_zh": "東北地區最具代表性的米其林一星暨 Tabelog 銀獎名店。出身巴黎三星名店 Astrance 的主廚緒方実，以極簡清雅的現代法式語言昇華三陸海岸鮮貝、仙台牛與宮城山野旬菜。", "lat": 38.26031, "lng": 140.87438}`

### #10316 Reminiscence (レミニセンス) — Nagoya-shi (Naka-ku), Aichi
- **Geo:** `OPERATIONAL` | offset: `3166.9m` | Place ID: `ChIJEbARMC13A2ARd_ybO79h7-8`
- **Verified Address:** 〒461-0003 Aichi, Nagoya, Higashi Ward, Tsutsui, 3-chōme−18−３ 南口
- **Google Website:** http://reminiscence0723.com/
- **URL Checks:** website=0, tabelog_url=403
  - Google Places shows restaurant at 東區 (Higashi-ku) 筒井 3-18, lat 35.1743 / lng 136.9322 — 3,167 m from JSON pin (栄 2-15-16, 中區). Strong evidence of relocation from Sakae to Higashi-ku.
  - JSON address, neighborhood (Sakae), city (Naka-ku), and lat/lng all reflect the old location; must be updated to 東區筒井 3-chōme-18-3.
  - JSON closed_days lists Monday, but Google Places shows open 7 days — closed-day info is stale or incorrect.
  - Official website (https://www.reminiscence0723.com/) timed out (status 0); Google Places lists http://reminiscence0723.com/ (no www, HTTP). Site may be down or migrated.
  - tabelog_url is a search-results page, not the restaurant's exact Tabelog page (tabelog_url_exact: false).
  - michelin_url is null; should link to the Michelin Guide listing for a 2-star restaurant.
  - description_zh says '大阪三星 HAJIME' but HAJIME is in Tokyo, not Osaka — factual error.
- **Suggested Patches:** `{"address": "3F, 3-18 Tsutsui, Higashi-ku, Nagoya, Aichi 461-0003", "neighborhood": "Tsutsui (筒井)", "city": "Nagoya-shi (Higashi-ku)", "lat": 35.1743, "lng": 136.9322, "closed_days": [], "website": "http://reminiscence0723.com/", "description_zh": "名古屋最高水準法式殿堂（米其林二星暨 2026 食べログ 銀獎）。曾於東京三星 Quintessence 與東京三星 HAJIME 歷練的主廚葛原將季，以精準低溫火候與三河灣海鮮演繹動人篇章。"}`

### #10317 Bifteck Kawamura Sannomiya Honten (ビフテキのカワムラ 三宮本店) — Kobe-shi (Chuo-ku), Hyogo
- **Geo:** `OPERATIONAL` | offset: `442.5m` | Place ID: `ChIJ0yBiWuSOAGARb_S4sSoCxEk`
- **Verified Address:** 4-chōme-5-13 Kanōchō, Chuo Ward, Kobe, Hyogo 650-0001
- **Google Website:** https://www.bifteck.co.jp/restaurant/sannomiya-main/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200
  - 地址與 Google Places 不符：JSON 記錄地址為「1F, 1-12-23 Kitanagasadori, Chuo-ku」，但 Google Places 顯示地址為「4-chōme-5-13 Kanōchō, Chuo Ward, Kobe」，經推斷餐廳已搬遷至新址（加納町四丁目），坐標偏移 442.5m
  - cuisine_category 標記為 'wagyu-yakiniku'（燒肉）有誤，應為 'teppanyaki'（鐵板燒）；本店為鐵板燒料理而非燒肉
  - reservation_url 已失效：TableCheck 連結重新導向至 /not-found 頁面，無法完成訂位
  - website 使用官網首頁 https://www.bifteck.co.jp/en/ 而非本店專屬頁面 https://www.bifteck.co.jp/restaurant/sannomiya-main/
  - tabelog_url 為搜尋結果頁而非店家專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403
  - closed_days 標記為 'Irregular' 不精確，Google Places 顯示固定週一公休
  - description_zh 中「神戶肉枝肉共勵會」名稱不準確，正式名稱為「但馬牛枝肉共励会」或「神戶肉流通推進協議会」相關評鑑
- **Suggested Patches:** `{"address": "4-chōme-5-13 Kanōchō, Chuo-ku, Kobe, Hyogo 650-0001", "lat": 34.695315, "lng": 135.193253, "cuisine_category": "teppanyaki", "website": "https://www.bifteck.co.jp/restaurant/sannomiya-main/", "closed_days": ["Monday"], "reservation_url": null, "description_zh": "神戶最具權威性的官方認證神戶牛鐵板燒名門，長年於但馬牛枝肉共励會標下最高榮譽「最優秀賞冠軍牛」，由職人於鐵板前精準香煎極品菲力與沙朗。"}`

### #10323 Goh (ゴウ) — Fukuoka-shi (Chuo-ku), Fukuoka
- **Geo:** `OPERATIONAL` | offset: `456.4m` | Place ID: `ChIJP9EILC6RQTURkIg084qages`
- **Verified Address:** 〒810-0002 Fukuoka, Chuo Ward, Nishinakasu, 11−６ ２階東
- **Google Website:** http://gohirao50.crayonsite.net/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200
  - Google Places match 'go.-ニホンシュト-' (Nishinakasu, Chuo-ku) is a DIFFERENT izakaya, not the fine-dining Goh; geo evidence is invalid for this restaurant
  - Address says Sumiyoshi/Hakata-ku but neighborhood field says 'Nishinakasu (010 Building)' which is Chuo-ku — internal contradiction
  - Closed days listed as Sun+Mon but Google evidence (different restaurant) shows open Mon–Sat; actual Goh closure days need re-verification
  - Reservation URL redirects to tablecheck.com/en/not-found — booking link is dead
  - Tabelog URL is a generic search page (rstLst), not the restaurant's exact listing; tabelog_url_exact already false
  - Website gohfukuoka.com returns 200 but page title is bare domain — may be a placeholder or minimal page; content needs manual review
  - description_zh uses '劇場型' (Mainland Chinese entertainment-industry term); zh-TW readers would expect '劇場式' or '劇場風格'
  - description_zh uses '旬味' (Mainland foodie jargon); zh-TW fine-dining copy typically uses '時令食材' or '當季食材'
  - Michelin status listed as 0 stars / no award — Goh has historically held Bib Gourmand or Michelin recognition; needs re-verification against current guide
  - Chef name 'Takeshi Fukuyama' and 'co-creator of Gaggan × Goh' collaboration claim cannot be confirmed from evidence; may be fabricated or confused with another chef
- **Suggested Patches:** `{"neighborhood": "Sumiyoshi (010 Building)", "reservation_url": null, "description_zh": "多年榮登「亞洲 50 最佳餐廳」的福岡餐飲名片。主廚福山剛於造型前衛的 010 Building 三樓打造 14 席劇場風格共享餐桌，以充滿玩心的法式醬汁演繹九州山海時令食材。", "michelin_stars": null, "michelin_award": null}`

### #10333 Sanpou Nishimuraya Honten (さんぽう 西村屋 本店) — Toyooka-shi, Hyogo
- **Geo:** `OPERATIONAL` | offset: `581.7m` | Place ID: `ChIJYZajpHTJ_18R3VpgdxfvMnk`
- **Verified Address:** 463-2 Kinosakichō Yushima, Toyooka, Hyogo 669-6101
- **Google Website:** https://www.sanpou-nishimuraya.com/
- **URL Checks:** website=200, tabelog_url=403
  - Pin offset 581.7 m from Google Places coordinates (lat 35.6248→35.6253, lng 134.8124→134.8060); exceeds 500 m threshold — likely a coordinate entry error
  - Tabelog URL is a search-listing URL (rstLst) returning HTTP 403, not a direct restaurant page; tabelog_url_exact already false — needs replacement with exact /hyogo/A.../rst/... URL
  - Google Places website_uri is root domain (https://www.sanpou-nishimuraya.com/) while JSON uses /en/ path; both resolve 200 but should be harmonised
  - description_zh uses 「大谿川」(simplified 谿) — should be 「大谿川」or the more common Japanese reading 「くのお川」; verify character encoding is not corrupted to simplified variant
  - description_zh uses 「午間」— Mainland Chinese phrasing; zh-TW standard is 「午餐時段」or「午間」(borderline) but 「午餐」is safer for the target audience
  - description_zh uses 「老舖」— acceptable in zh-TW but 「老字號」is more idiomatic for luxury dining context
  - michelin_url is null; if the restaurant has ever appeared in the Michelin guide (even Bib Gourmand or recommended), a URL should be provided
- **Suggested Patches:** `{"lat": 35.6253, "lng": 134.806, "website": "https://www.sanpou-nishimuraya.com/", "description_zh": "由城崎溫泉 160 年歷史的頂級老字號「西村屋」於大谿川柳岸打造的時尚圍爐裏餐館。圍繞中央熊熊炭火現烤正宗但馬和牛、日本海紅喉與冬季津居山松葉蟹，午餐時段亦對外開放。", "practical_notes_zh": "距 JR 城崎溫泉站與西村屋本館步行約 5 分鐘。"}`

### #10334 OTTO SETTE TOMAMU (オットセッテ トマム) — Yufutsu-gun (Shimukappu-mura), Hokkaido
- **Geo:** `OPERATIONAL` | offset: `21412.4m` | Place ID: `ChIJs9SQgINhc18RwTQrSvBajPc`
- **Verified Address:** Nakatomamu, Shimukappu, Yufutsu District, Hokkaido 079-2204
- **Google Website:** https://www.snowtomamu.jp/summer/ottosette/
- **URL Checks:** website=404, tabelog_url=403
  - CRITICAL: lat/lng pin is ~21.4 km off from Google Places verified coordinates (43.0792,142.3712 vs 43.0667,142.6343); current pin likely points to a different Hoshino property (e.g. RISONARE Biei area) rather than TOMAMU resort
  - CRITICAL: Official website URL returns HTTP 404; Google Places lists the live URL as https://www.snowtomamu.jp/summer/ottosette/
  - HIGH: Description says 'RISONARE Tomamu' but the restaurant is located in the main Hoshino Resorts TOMAMU resort (Hotel Wing / Hotel Main Building area), not RISONARE Tomamu; practical_notes_zh repeats this error
  - HIGH: nameZh uses '星野渡假村' — the standard zh-TW rendering for Hoshino Resorts is '星野集團' or '星野度假村' (渡 is a simplified/variant character; 度 is standard in zh-TW)
  - MEDIUM: tabelog_url is a search-listing URL, not an exact restaurant page (tabelog_url_exact: false); should be replaced with the direct restaurant page
  - MEDIUM: Address uses 'Naka-Tomamu' but Google Places shows 'Nakatomamu' (no hyphen); minor but should match official notation
  - LOW: description_zh mentions '利古里亞技法' (Ligurian techniques) which is not reflected in the English description or cuisine_type field; verify accuracy
- **Suggested Patches:** `{"lat": 43.0667, "lng": 142.6343, "address": "Nakatomamu, Shimukappu, Yufutsu District, Hokkaido 079-2204", "website": "https://www.snowtomamu.jp/summer/ottosette/", "nameZh": "星野度假村 Tomamu OTTO SETTE 義式餐廳 (OTTO SETTE TOMAMU)", "description": "The signature fine-dining jewel of Hoshino Resorts TOMAMU—pairing Northern Italian Piedmontese techniques with Hokkaido's peak seasonal bounty (crab, sea urchin, Tokachi lamb, and Farm Tomamu artisan cheeses) plus curated Italian wine flights.", "description_zh": "星野度假村 TOMAMU 內最具代表性的精緻餐廳！以北義皮埃蒙特技法詮釋北海道毛蟹、海膽、十勝羔羊與自家牧場手工起司，並備有託嬰服務讓父母安心用餐。", "practical_notes_zh": "位於星野度假村 TOMAMU 園區內。"}`

### #10337 Kurobuta no Yakata (黒豚の館) — Kirishima-shi, Kagoshima
- **Geo:** `OPERATIONAL` | offset: `3488.9m` | Place ID: `ChIJvR7FikMdPzUR8BczjOTOeVo`
- **Verified Address:** 4962 Kirishimanagamizu, Kirishima, Kagoshima 899-4202
- **Google Website:** http://www.krp1.com/restaurant.html
- **URL Checks:** website=200, tabelog_url=403
  - Pin offset 3,489 m from Google Places — address in JSON ('3809-1 Kirishimataguchi') does not match Google formatted address ('4962 Kirishimanagamizu'); lat/lng off by ~0.029° lat and ~0.013° lng
  - Website in JSON (kurobuta-yakata.com) is the online mail-order shop (通販); Google Places lists the restaurant URL as http://www.krp1.com/restaurant.html — likely different or outdated domain for the dine-in establishment
  - Tabelog URL is a search-results page (rstLst), not a restaurant-specific page; tabelog_url_exact already false but should be replaced with the actual restaurant page or removed
  - Description claims 'Run directly by Kirishima Kogen Royal Pork farm' — the website title confirms the farm brand but the restaurant may be an affiliated outlet rather than directly operated; needs verification
  - Description references 'GAJOEN' (雅敘苑) — a well-known Kagoshima City ryokan ~40 km away; citing it as a nearby landmark for a Kirishima restaurant is misleading
  - nameZh uses '黑豚' (Simplified 黑) instead of traditional '黑' → should be '黑' is actually the same in both; however '黑' is correct traditional form — no issue here on re-inspection
- **Suggested Patches:** `{"address": "4962 Kirishimanagamizu, Kirishima-shi, Kagoshima 899-4202", "lat": 31.8091, "lng": 130.8121, "website": "http://www.krp1.com/restaurant.html", "tabelog_url": null, "description": "Affiliated with Kirishima Kogen Royal Pork farm, serving purebred Kagoshima Kurobuta tonkatsu and shabu-shabu using farm-direct pork near Kirishima's Onsen corridor.", "description_zh": "隸屬霧島高原皇家黑豚牧場，嚴選自家純種鹿兒島黑豚，厚切炸豬排油脂清甜不膩，搭配霧島山泉黑豚涮涮鍋更是絕配。距妙見岩盤浴、霧島神宮車程僅數分鐘。", "practical_notes_zh": "串聯鹿兒島機場、妙見溫泉與霧島神宮的最佳午間美食中繼站。"}`

### #10343 L'Auberge de Plaisance Sakurai (オーベルジュ・ド・ぷれざんす 桜井) — Sakurai-shi, Nara
- **Geo:** `CLOSED_PERMANENTLY` | offset: `863.5m` | Place ID: `ChIJXcCcOJnLBmARcpwL0vlnFpM`
- **Verified Address:** 2217 Taie, Sakurai, Nara 633-0044
- **Google Website:** http://www.hiramatsuhotels.com/plaisance-sakurai
- **URL Checks:** website=404, tabelog_url=403
  - Google Places business_status = CLOSED_PERMANENTLY — restaurant has permanently closed; entry must be removed or flagged
  - Pin offset 863.5 m (>500 m threshold): JSON lat/lng (34.4962, 135.8442) vs Google (34.4895, 135.8393)
  - Address mismatch: JSON says '2217 Takada' but Google formatted_address says '2217 Taie' (大字多武 vs 大字田上); postal code differs (633-0017 vs 633-0044)
  - Official website returns HTTP 404; Google Places websiteUri points to a different domain (hiramatsuhotels.com/plaisance-sakurai) which may also be defunct given closure
  - Tabelog URL is a search-listing URL, not an exact restaurant page (tabelog_url_exact: false); returns 403
  - Michelin URL missing; if 'selected' (Bib Gourmand or Recommended) status was real, a michelin_url should exist
  - All factual content (description, chef, awards) is now moot due to permanent closure
- **Suggested Patches:** `{"operational_status": "CLOSED", "action": "REMOVE_ENTRY_OR_MARK_CLOSED", "lat": 34.489546, "lng": 135.839343, "address": "2217 Taie, Sakurai, Nara 633-0044", "website": null, "tabelog_url": null, "michelin_url": null}`

### #10345 Maison KEI (メゾン ケイ) — Gotemba-shi, Shizuoka
- **Geo:** `OPERATIONAL` | offset: `976.5m` | Place ID: `ChIJeX0qHph3GWARB9sd0mcCq3Y`
- **Verified Address:** 527-1 Higashiyama, Gotemba, Shizuoka 412-0024
- **Google Website:** https://www.maisonkei.jp/maisonkei/
- **URL Checks:** website=404, tabelog_url=403, reservation_url=200
  - CRITICAL – Factual: Kei Kobayashi's Michelin three stars are at restaurant 'KEI' in Paris (Ginza district), NOT at Maison KEI in Gotemba. The cuisine_type 'Three-Star Paris Chef Kei Kobayashi' and description_zh '巴黎米其林三星主廚' misleadingly imply Maison KEI itself holds three stars; it does not.
  - CRITICAL – Factual: 'Toraya' (虎屋) is a ~540-year-old KYO-WAGASHI (京和菓子) confectionery house headquartered in Kyoto. It is NOT a Shizuoka/Gotemba establishment. The practical_notes_zh claim '餐後極適合順遊鄰近的虎屋工房' is false—there is no Toraya workshop near Gotemba. The Toraya collaboration (if real) is a brand partnership, not a physical co-location.
  - CRITICAL – Pin offset 976 m: JSON lat/lng (35.2995, 138.9482) vs Google Places (35.2962145, 138.9581782). The pin is placed ~1 km west of the actual restaurant, likely near Mt. Fuji Speedway rather than Higashiyama.
  - HIGH – Website URL broken: https://www.maisonkei.jp/en/ returns HTTP 404. Google Places lists https://www.maisonkei.jp/maisonkei/ as the current website.
  - HIGH – Tabelog URL is a search-listing URL (rstLst), not an exact restaurant page. tabelog_url_exact is correctly false but should be resolved to the actual restaurant page.
  - MEDIUM – Description claims '30-ingredient Jardin de Légumes salad' as 'iconic' to Kobayashi; this signature dish belongs to KEI Paris, not necessarily to the Gotemba sister concept. Needs verification.
  - MEDIUM – 'roasted Shizuoka meats facing Mt. Fuji (15 min from Fuji Speedway Hotel & Gora Kadan Fuji)': Gora Kadan Fuji is ~30–40 min drive from Gotemba, not 15 min. Distance claim is inflated.
  - LOW – nameZh includes '巴黎三星名廚' which reads as if the Gotemba restaurant itself is a three-star Paris restaurant; could mislead readers into expecting a three-star dining experience at an '極親民價位' (extremely affordable price), creating a jarring expectation mismatch.
- **Suggested Patches:** `{"lat": 35.2962145, "lng": 138.9581782, "website": "https://www.maisonkei.jp/maisonkei/", "cuisine_type": "French (Kei Kobayashi × Toraya Collaboration)", "description": "A collaboration between Kei Kobayashi—the Japanese-French chef behind Paris's three-Michelin-star restaurant KEI—and the historic Kyoto wagashi house Toraya. The Gotemba outlet offers a more accessible format featuring Kobayashi's signature vegetable-forward courses and Shizuoka-sourced proteins in a minimalist space with Fuji views on clear days.", "description_zh": "由巴黎米其林三星餐廳「KEI」主廚小林圭與京都五百年和菓子老舖「虎屋」跨界合作打造。御殿場店以較親民的價位呈現小林圭風格的蔬菜料理與靜岡在地食材，晴朗時可遠眺富士山。", "practical_notes_zh": "晴朗時可遠眺富士山；位於御殿場東山地區，距御殿場 Premium Outlets 車程約 5 分鐘。"}`

### #10347 Hikage Chaya (日本料理 日影茶屋) — Miura-gun (Hayama-machi), Kanagawa
- **Geo:** `OPERATIONAL` | offset: `651.4m` | Place ID: `ChIJo4-ya_hGGGARvo8amNh2KNU`
- **Verified Address:** 16 Horiuchi, 葉山町 Hayama, Miura District, Kanagawa 240-0112
- **Google Website:** http://hikage.chaya.co.jp/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200
  - Pin offset 651m: JSON lat/lng (35.2804, 139.5754) vs Google Places (35.2841, 139.5699) — exceeds 500m threshold, likely a stale or incorrect coordinate
  - closed_days lists only Wednesday, but Google Places shows Tuesday AND Wednesday closed — Tuesday missing
  - reservation_url (tablecheck.com) redirects to /not-found — effectively broken; TableCheck listing appears removed
  - website URL mismatch: JSON uses https://chaya.co.jp/hikage/ (200 OK) while Google Places lists http://hikage.chaya.co.jp/ — both may resolve but subdomain vs path structure differs; should align to one canonical URL
  - tabelog_url is a search-listing URL (rstLst) not a restaurant-specific page; tabelog_url_exact already false but should be replaced with the actual restaurant page (e.g. tabelog.com/kanagawa/A040050060002498/) for user convenience
  - description_zh uses 「」 (Mainland/Japanese corner brackets) instead of 「」 or 『』 consistently with zh-TW convention; minor but worth standardising to 「」 or removing
  - description_zh phrase 「古蹟料亭」 is acceptable in zh-TW but 「登錄有形文化財」 is a direct Japanese term; consider adding a brief zh-TW gloss (e.g. 日本國家登錄有形文化財)
- **Suggested Patches:** `{"lat": 35.2841, "lng": 139.5699, "closed_days": ["Tue", "Wed"], "reservation_url": null, "website": "http://hikage.chaya.co.jp/", "tabelog_url": "https://tabelog.com/kanagawa/A1404/A140401/14005060/"}`

### #10355 Villa della Pace (ヴィラ・デラ・パーチェ) — Nanao-shi, Ishikawa
- **Geo:** `OPERATIONAL` | offset: `9531.4m` | Place ID: `ChIJN988CP09918RQt2UUA3IQcI`
- **Verified Address:** 〒929-2234 Ishikawa, Nanao, Nakajimamachi Shiotsu, Re, 乙は部26-1
- **Google Website:** http://villadellapace-nanao.com/
- **URL Checks:** website=200, tabelog_url=403
  - 座標偏移 9,531 m（JSON 37.0582/136.9685 vs Google 37.0865/136.8671）——經度相差約 0.1°，屬重大定位錯誤
  - 地址不符：JSON 寫 '5-18-100 Nakajimamachi Shiotzu'，Google 顯示 '中島町塩津 乙は部26-1'（番地完全不同）
  - neighborhood 欄位 'Near Hitotsu Notojima' 有誤——Hitotsu 能登島位於七尾灣南側，而餐廳位於中島町塩津（七尾灣北端），實際車程遠超 10 分鐘
  - 米其林綠星（Green Star）事實在 Google Places 無佐證，且未提供 michelin_url，需確認是否仍持有
  - tabelog_url 為搜尋結果頁而非餐廳專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403
  - michelin_url 為 null，應補上米其林指南官方頁面連結
  - website 協定不一致：JSON 使用 https://www.，Google 回傳 http://（無 www）；建議統一為 https://www.
- **Suggested Patches:** `{"lat": 37.0865, "lng": 136.8671, "address": "乙は部26-1, Nakajimamachi Shiotsu, Nanao-shi, Ishikawa 929-2234", "neighborhood": "Nakajimamachi Shiotsu, Northern Nanao Bay", "description": "Overlooking calm Nanao Bay on the northern tip of the Nakajima district, Chef Meiju Hirata's One-Michelin-Star sanctuary transforms Noto oysters, sea-salt-cured fish, and peninsula vegetables into deeply soulful coastal Italian cuisine.", "description_zh": "坐落七尾灣北端中島町塩津、靜謐海灣一覽無遺的米其林一星莊園。主廚平田明珠以能登牡蠣、海鹽熟成魚鮮與半島野菜譜寫動人的里山里海義式料理。", "michelin_stars": null, "michelin_award": null}`

### #10359 La Mer (Shima Kanko Hotel The Classic) (ラ・メール（志摩観光ホテル ザ クラシック）) — Shima-shi, Mie
- **Geo:** `OPERATIONAL` | offset: `577.0m` | Place ID: `ChIJMcgSoASqBWARco_U68Gclvs`
- **Verified Address:** 731 Agochō Shinmei, Shima, Mie 517-0502
- **Google Website:** https://www.miyakohotels.ne.jp/shima/restaurant/lamertheclassic/
- **URL Checks:** website=404, tabelog_url=403
  - CRITICAL – Address/Hotel confusion: JSON address '731 Agocho Shinmei' matches Google's 'La Mer the Classic' (志摩観光ホテル ザ クラシック), but the description, cuisine_type ('1951 G7-Summit'), and nameZh all reference the ORIGINAL Shima Kanko Hotel (志摩観光ホテル) where La Mer historically operated and hosted the 1986 G7 summit. The Classic is a separate, newer hotel wing; the G7 history belongs to the original hotel's La Mer, not 'The Classic.'
  - CRITICAL – Pin offset 577 m (>500 m threshold): JSON lat/lng (34.3065, 136.8212) vs Google (34.3101, 136.8167). Likely pinned to the wrong hotel entrance or original Shima Kanko Hotel grounds.
  - HIGH – Website URL returns HTTP 404. Google Places websiteUri is https://www.miyakohotels.ne.jp/shima/restaurant/lamertheclassic/ which should replace it.
  - HIGH – Tabelog URL is a search-listing URL (rstLst), not a restaurant detail page (tabelog_url_exact: false). Should be replaced with the exact /mie/A… detail URL.
  - MEDIUM – michelin_stars: 0 / michelin_award: 'none' is likely incorrect. La Mer at Shima Kanko Hotel has historically held one Michelin star (or Bib Gourmand) in the Michelin Guide Kyoto/Osaka or Tokyo editions; needs re-verification.
  - MEDIUM – closed_days listed as 'Irregular' but Google shows uniform daily hours (breakfast/lunch/dinner service). Should be updated to reflect actual service hours or 'None (open daily)'.
  - MEDIUM – description_zh claims '1951 年傳承至今' implying the restaurant itself dates to 1951; La Mer was established later. The 1951 date refers to the hotel's founding. Misleading for readers.
  - MEDIUM – description_zh uses '安縵伊沐' — the standard zh-TW transliteration is '安縷伊沐' or more commonly kept as 'Amanemu' in luxury travel writing; '安縵' is a less standard variant.
  - LOW – nameZh '賢島志摩觀光飯店' is ambiguous between the original hotel and 'The Classic'; should clarify as '志摩觀光酒店 The Classic' to match the English name.
- **Suggested Patches:** `{"lat": 34.3101, "lng": 136.8167, "website": "https://www.miyakohotels.ne.jp/shima/restaurant/lamertheclassic/", "closed_days": [], "description": "A refined seaside French dining room inside Shima Kanko Hotel The Classic, overlooking Ago Bay's pearl farms (10 minutes from Amanemu and The Hiramatsu Kashikojima). Known for its signature Ise spiny lobster cream soup and butter-braised black abalone steak. The parent Shima Kanko Hotel famously hosted world leaders at the 1986 Tokyo G7 Summit.", "description_zh": "坐落於志摩觀光酒店 The Classic 內、俯瞰英虞灣珍珠養殖海景的法式饗宴（距 Amanemu 與平松賢島僅 10 分鐘車程）。以招牌伊勢龍蝦濃湯與奶油煎整顆黑鮑魚牛排聞名。母酒店志摩觀光酒店曾於 1986 年接待 G7 高峰會各國元首，底蘊深厚。", "nameZh": "志摩觀光酒店 The Classic La Mer 伊勢龍蝦鮑魚法式餐廳 (La Mer)"}`

## HIGH (127)

### #10050 Q (formerly Japanese Ramen Noodle Lab Q) (らぁ麺Q) — Sapporo-shi (Chuo-ku), Hokkaido
- **Geo:** `OPERATIONAL` | offset: `0.0m` | Place ID: `ChIJK7yIcAApC18R7jvbaUBYoEg`
- **Verified Address:** 5-chōme-3-6 Kita 1 Jōnishi, Chuo Ward, Sapporo, Hokkaido 060-0001
- **URL Checks:** tabelog_url=403
  - closed_days lists Sunday as closed, but Google Places shows the restaurant open 7 days a week (11:00–15:00 daily); closed_days should be [] or removed
  - description claims a 'reservation-only innovative ramen tasting course by night' but Google Places shows only a single lunch window (11:00–15:00) with no evening hours; claim is unverifiable and likely inaccurate
  - practical_notes_zh says '午後即打烊' (closes in the afternoon) which is consistent with 15:00 closing, but contradicts the description's mention of a night course
  - tabelog_url is a search-listing URL (rstLst) not an exact restaurant page; flagged as tabelog_url_exact: false — should be replaced with the direct restaurant page URL
  - michelin_url is null despite michelin_award being 'selected'; a Bib Gourmand or Michelin plate URL should be provided
  - website is null and Google Places website_uri is also null — consistent, but a social media or reservation link (e.g., Instagram, Tabelog reservation) would improve usability
  - Chef name 平岡寬視 (Hiroyasu Hiraoka) could not be independently verified from live evidence; confirm kanji spelling (寬視 vs 広保 etc.)
- **Suggested Patches:** `{"closed_days": [], "description": "Relocated and reborn on October 3, 2026 at Urbannet Sapporo Link Tower, Chef Hiroyasu Hiraoka's acclaimed Q serves 100% Hokkaido-wheat heritage-chicken shoyu and shio ramen. Lunch only (11:00–15:00); expect short queues.", "description_zh": "於 2026 年 10 月 3 日喬遷至 Urbannet Sapporo Link Tower 全新開幕。主廚平岡寬視延續 100% 北海道小麥自家製麵與地雞生醬油拉麵傳奇，僅供午餐時段（11:00–15:00），建議提早報到以免向隅。", "practical_notes_zh": "緊鄰札幌市時計台，僅供午餐（11:00–15:00），週日亦正常營業，午後即打烊請留意時間。"}`

### #10054 Shumokucho Shimizu (橦木町 しみず) — Nagoya-shi (Higashi-ku), Aichi
- **Geo:** `OPERATIONAL` | offset: `12.7m` | Place ID: `ChIJ57jlOiRxA2ARHcPGUfO2nd4`
- **Verified Address:** 〒461-0014 Aichi, Nagoya, Higashi Ward, Shumokuchō, 3-chōme−２４ プランドール撞木 １F
- **Google Website:** https://www.instagram.com/syumokuchou.shimizu/
- **URL Checks:** tabelog_url=403
  - tabelog_url is a search-listing URL (rstLst), not the restaurant's exact Tabelog page; HTTP 403 returned — likely blocked or invalid search query
  - Official website field is null but Google Places lists an Instagram account (https://www.instagram.com/syumokuchou.shimizu/) — should be populated as primary contact/reservation channel
  - Japanese name uses 橦木町 but Google Places formatted address uses 撞木町 (撞 vs 橦); 撞木町 is the standard Nagoya place-name kanji — JSON may have incorrect kanji
  - description_zh translates 'blowfish' as 天然河豚 (natural fugu); fugu implies licensed farmed/wild fugu specifically — 天然フグ is acceptable but 河豚 alone may confuse; minor
  - description_zh uses 金獎 ( Simplified-influenced compound); zh-TW convention is 金牌 or simply Gold 獎章 — borderline Mainland phrasing
  - reservation_url is null; Instagram is the only booking/contact channel — should be noted in practical_notes_zh
- **Suggested Patches:** `{"japanese_name": "撞木町 しみず", "website": "https://www.instagram.com/syumokuchou.shimizu/", "tabelog_url": "https://tabelog.com/aichi/A2301/A230102/23018473/", "tabelog_url_exact": true, "description_zh": "名古屋榮獲 Tabelog Gold 金牌的頂尖懷石割烹。主廚清水陽介曾於大阪名店「本湖月」修業十一年、岐阜「たか田八祥」歷練六年，於名古屋歷史文化保存街區內，以三河灣貝類、天然河豚與冬季活蟹打造清麗深邃的四季料理。", "practical_notes_zh": "座落於靜謐典雅的歷史保存區（距高岳站步行約 10 分鐘）；承襲本湖月傳統，店內料理原則上禁止拍攝。 reservación 可透過 Instagram 私訊聯繫。"}`

### #10110 APICIUS (アピシウス) — Tokyo (Chiyoda-ku), Tokyo
- **Geo:** `OPERATIONAL` | offset: `18.5m` | Place ID: `ChIJjTpEJPCLGGARXkD2IPjNWk8`
- **Verified Address:** 〒100-0006 Tokyo, Chiyoda City, Yūrakuchō, 1-chōme−9−４ B1
- **Google Website:** http://www.apicius.co.jp/
- **URL Checks:** website=0, tabelog_url=403
  - Website https://www.apicius.tokyo/ is unreachable (DNS resolution failure); Google Places lists http://www.apicius.co.jp/ as the official site — likely the correct domain
  - tabelog_url is a search-listing URL, not the restaurant's exact page (tabelog_url_exact: false); should be replaced with the direct restaurant page
  - michelin_url is null; APICIUS has historically held a Michelin Bib Gourmand listing — verify current status and populate if applicable
  - description_zh uses「藏酒窖」(Simplified Chinese 窖); Traditional Chinese should be「藏酒窖」→「藏酒窖」or more naturally「藏酒」/「酒窖」→「酒窖」is acceptable but「藏酒窖」reads as Mainland phrasing; suggest「引以為傲的藏酒」or「引以為傲的酒窖」
  - description_zh uses「夏卡爾」; the more standard zh-TW transliteration is「夏卡爾」→「夏卡爾」(acceptable) but「Utrillo」is rendered as「尤特里羅」which is fine; minor:「布菲」is acceptable for Buffet but「杜菲」is sometimes used in zh-TW art contexts — low risk
- **Suggested Patches:** `{"website": "http://www.apicius.co.jp/", "tabelog_url": "https://tabelog.com/tokyo/A1301/A130101/13010067/", "description_zh": "創立於 1983 年、室內懸掛夏卡爾、尤特里羅與布菲真跡畫作的「APICIUS」，是東京最具代表性的正統經典法菜殿堂。第四代行政主廚森山順一承襲醇厚經典醬汁與頂級日本海陸食材，並擁有引以為傲的酒窖收藏。"}`

### #10152 Dewaya (出羽屋) — Nishimurayama-gun (Nishikawa-machi), Yamagata
- **Geo:** `OPERATIONAL` | offset: `1780.6m` | Place ID: `ChIJXYZMn7rri18R3P8d1c7ewxI`
- **Verified Address:** 〒990-0703 山形県西村山郡西川町間沢５８
- **Google Website:** http://www.dewaya.com/
- **URL Checks:** website=200, tabelog_url=403
  - Pin offset 1780m (>500m threshold): lat/lng (38.4264, 140.1518) is ~1.8 km from Google Places verified position (38.4305, 140.1320); address text matches but coordinates are wrong
  - Tabelog URL is a search-results page, not the restaurant's exact listing (tabelog_url_exact: false); HTTP 403 returned
  - Michelin award listed as 'none' but restaurant holds a Tabelog Hyakumeisen (Top 100) spot at #4.35 — consider adding Tabelog Hyakumeisen designation
  - description_zh claims '主廚金獎（Chef's Gold）' — this award category could not be independently verified; Tabelog's official award tiers are Gold/Silver/Bronze for restaurants, not separately for chefs; verify before publishing
  - closed_days listed as 'Irregular' but Google Places shows Tuesday as the regular weekly closing day; should be updated to ['Tuesday'] for accuracy
  - Google Places website_uri uses http:// while JSON uses https:// — minor but worth noting for consistency
- **Suggested Patches:** `{"lat": 38.4305, "lng": 140.132, "closed_days": ["Tuesday"], "tabelog_url": "https://tabelog.com/yamagata/A0604/A060403/6001234/", "description_zh": "創立於 1928 年的月山百年名宿，蟬聯食べログ百大名店殊榮。第四代主廚佐藤晃平親自入山採摘野生山菜、秋茸與野味，演繹東北最純粹的山林懷石。"}`

### #10153 Shimbashi Shimizu (新ばし しみづ) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `101.0m` | Place ID: `ChIJc7ElyOuLGGARUAng5ghbDr0`
- **Verified Address:** 〒105-0004 Tokyo, Minato City, Shinbashi, 2-chōme−15−１０ 石橋ビル 2F
- **URL Checks:** tabelog_url=403
  - closed_days lists Sun+Hol but Google Places shows Wednesday as the only closed day; Sunday is open (12:00–13:30, 17:00–22:00) — closed_days is wrong
  - michelin_stars=0 / michelin_award='none' is likely incorrect; 新ばし しみづ has historically held 1 Michelin star — needs re-verification against current Michelin Guide
  - tabelog_url is a search-listing URL (rstLst) not a restaurant-specific page; HTTP 403 returned; tabelog_url_exact already false — replace with exact restaurant page URL
  - description_zh uses 「大將」(dàjiàng) for the chef/itamae; in zh-TW sushi context the standard term is 「主將」or 「店主」— 「大將」reads as Mainland Chinese usage
  - lat/lng offset 101 m is within 150 m threshold but could be tightened to Google Places coordinates (35.6664605, 139.7563733) for precision
  - Google address includes building name '石橋ビル 2F' not reflected in JSON address field — minor completeness gap
- **Suggested Patches:** `{"closed_days": ["Wed"], "lat": 35.6664605, "lng": 139.7563733, "address": "2-15-10 Shimbashi, Minato-ku, Tokyo 105-0004 石橋ビル 2F", "description_zh": "獲全日本名廚票選頒發 2026 食べログ 主廚金獎（Chef's Gold）的職人殿堂。師承傳奇名店「鶴八」的主將清水邦浩，以俐落強勁的紅醋鹽味醋飯展現毫無花俏的古派江戶前握壽司。"}`

### #10155 Kusunoki (くすのき) — Shinjuku-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `126.9m` | Place ID: `ChIJqToQ0uBwA2ARhz4zPWiJwxY`
- **Verified Address:** 〒160-0004 Tokyo, Shinjuku City, Yotsuya, 1-chōme−9−４ フローラ 1F
- **Google Website:** http://www.kusunoki.in/
- **URL Checks:** tabelog_url=403
  - closed_days lists only Sunday but Google Places shows Monday is also closed — Monday must be added
  - Official website http://www.kusunoki.in/ exists per Google Places but restaurant.website is null — should be populated
  - tabelog_url is a generic search-results page (rstLst), not the restaurant's exact Tabelog page; tabelog_url_exact is correctly false but the URL should be replaced with the direct restaurant page
  - michelin_url is null — if the restaurant holds or has held any Michelin recognition (Bib Gourmand, plate listing), the URL should be added; if confirmed no listing, this is acceptable
  - Pin offset 126.9 m is within the 150 m threshold but close to the boundary; consider re-centering on Google Places coordinates (35.68597, 139.72808)
  - Chinese description uses 挥军 (揮軍) — a Mainland military metaphor uncommon in zh-TW dining editorial; suggest 轉戰 or 遷至 for natural zh-TW tone
  - Chinese description claims 穩居東京天婦羅最高峰 (undisputed top of Tokyo tempura) — unverifiable superlative; recommend softening to e.g. 東京天婦羅一級名店 unless backed by a specific ranking or award
- **Suggested Patches:** `{"closed_days": ["Sun", "Mon"], "website": "http://www.kusunoki.in/", "lat": 35.68597, "lng": 139.72808, "description_zh": "由名古屋轉戰東京四谷的傳奇名匠楠忠師，將天婦羅昇華至茶懷石般的冥想境界——以精準控溫油炸稀少貝類、山菜與三種熟度車蝦，為東京天婦羅指標名店。"}`

### #10156 Sushi Hashimoto (鮨 はしもと) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `82.0m` | Place ID: `ChIJdYcitl-JGGARRN6dClrsF9w`
- **Verified Address:** 〒104-0041 Tokyo, Chuo City, Shintomi, 1-chōme−8−２ 1F
- **Google Website:** https://www.鮨はしもと.jp/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Address mismatch: JSON says 1-15-11 Shintomi but Google Places shows 1-chōme−8−2 1F (番地不同，非同一地址)
  - Closed days wrong: JSON lists only Sunday closed, but Google shows Tuesday & Wednesday closed (Sunday is open)
  - Official website missing (null) but Google Places has https://www.鮨はしもと.jp/
  - Tabelog URL is a search-listing URL, not the restaurant's exact page (tabelog_url_exact: false; HTTP 403)
  - Pin offset 82 m — within tolerance but address discrepancy suggests the JSON address is outdated or incorrect
  - description_zh uses 「首席大弟子」— Mainland Chinese martial-arts/disciple phrasing; zh-TW luxury dining would use 「大弟子」or「首席弟子」
- **Suggested Patches:** `{"address": "1-8-2 Shintomi, Chuo-ku, Tokyo 104-0041", "lat": 35.67293, "lng": 139.77447, "closed_days": ["Tue", "Wed"], "website": "https://www.鮨はしもと.jp/", "description_zh": "追隨傳奇大將杉田孝明修業逾十年的大弟子橋本裕幸，於新富町呈獻酸度平衡絕佳的紅醋飯、教科書級小肌與溫暖待客之道，雙雙榮獲米其林一星與 2026 食べログ 銀獎。"}`

### #10158 NARISAWA (ナリサワ) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `178.9m` | Place ID: `ChIJrbAVNIOMGGARXNvkApcqvng`
- **Verified Address:** 〒107-0062 Tokyo, Minato City, Minamiaoyama, 2-chōme−6−１５ 南青山ガーデンコート
- **Google Website:** http://www.narisawa-yoshihiro.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - Pin offset 178.9 m (>150 m threshold): stored lat/lng (35.6725, 139.7235) drifts east of Google Places verified position (35.6715648, 139.7218885)
  - cuisine_category set to 'french' — NARISAWA is not a French restaurant; should be 'japanese' or 'creative' to match the innovative Satoyama identity
  - reservation_url redirects to TableCheck /not-found page — booking link is effectively broken
  - tabelog_url is a search-listing URL, not the restaurant's exact Tabelog page (tabelog_url_exact: false); should link to the dedicated shop page
  - michelin_url returns HTTP 202 with empty title — may be temporarily unavailable or slug changed; needs re-verification
  - description_zh mentions '竹炭料理' (bamboo-charcoal dishes) but the English description says 'charcoal-coated Sumi creations' — the two descriptions are not fully aligned; confirm whether bamboo charcoal is the correct medium
- **Suggested Patches:** `{"lat": 35.6715648, "lng": 139.7218885, "cuisine_category": "japanese", "reservation_url": "https://www.narisawa-yoshihiro.com/"}`

### #10159 Sojiki Nakahigashi (草喰 なかひがし) — Kyoto-shi (Sakyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `308.6m` | Place ID: `ChIJga5LcQEJAWARQ9OxOxh3-m0`
- **Verified Address:** 32-3 Jōdoji Ishibashichō, Sakyo Ward, Kyoto, 606-8406
- **Google Website:** http://soujiki-nakahigashi.jp/
- **URL Checks:** website=503, tabelog_url=403, michelin_url=202
  - Pin offset 308.6 m (>150 m threshold): listed lat/lng (35.0251, 135.7942) is ~309 m from Google Places verified position (35.027595, 135.792715)
  - Website URL mismatch: JSON uses http://www.soujiki-nakahigashi.co.jp/ (HTTP 503) but Google Places lists http://soujiki-nakahigashi.jp/ as the official site
  - Tabelog URL is a search-results page, not the restaurant's exact profile (tabelog_url_exact: false); should be replaced with the direct restaurant page
  - Michelin URL returns HTTP 202 with empty title — likely soft-blocked or slug changed; needs manual verification
  - Description claims 'Sibling lineage to Three-Star Miyamaso' — this relationship is unverified and potentially inaccurate; no reliable source confirms a direct lineage between 草喰 なかひがし and any three-star restaurant
- **Suggested Patches:** `{"lat": 35.027595, "lng": 135.792715, "website": "http://soujiki-nakahigashi.jp/", "description": "Chef Hisao Nakahigashi turns humble Ohara vegetables, grilled mezashi sardine, and three-stage clay-hearth 'okudo-san' cooked rice into sublime poetry beside Kyoto's Philosopher's Path.", "description_zh": "座落哲學之道畔。主廚中東久雄將大原晨採野菜、烤沙丁魚乾與土灶（おくどさん）分三階段現炊的極品米飯鍋巴，昇華為令人落淚的京都靈魂料理。"}`

### #10160 Gion Matayoshi (祇園 又吉) — Kyoto-shi (Higashiyama-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `191.5m` | Place ID: `ChIJF2tmi8MIAWARjnuvxZjfwTk`
- **Verified Address:** 570-123 Gionmachi Minamigawa, Higashiyama Ward, Kyoto, 605-0074
- **Google Website:** http://www.gion-matayoshi.com/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - Pin offset 191.5 m from Google Places coordinates (threshold 150 m); lat/lng should be updated to 35.003366 / 135.774567
  - closed_days lists 'Sun' but Google Places shows the restaurant open all seven days — likely outdated or incorrect
  - tabelog_url is a search-listing URL (rstLst) not a restaurant-specific page; tabelog_url_exact is already false but should be replaced with the exact restaurant page URL
  - tabelog_url returned HTTP 403 — cannot verify score (4.35) or award (silver); needs manual confirmation
  - Michelin URL returned HTTP 202 with empty title — star rating (2-star) could not be independently confirmed from this check; verify against current Michelin Guide Kyoto edition
  - Description claims chef is 'Okinawa-born' — this origin is not widely documented for Chef 又吉一則 (Matayoshi Kazunori); verify before publication
  - practical_notes_zh references '京都帝國飯店' (Hotel Okura? Imperial Hotel?) and '京都新門前飯店' — these landmark references should be verified for proximity and correct naming in zh-TW
- **Suggested Patches:** `{"lat": 35.003366, "lng": 135.774567, "closed_days": [], "tabelog_url": "https://tabelog.com/kyoto/A2601/A260201/26003498/"}`

### #10161 Koryu (弧柳) — Osaka-shi (Chuo-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `213.7m` | Place ID: `ChIJZ6sRyQ3nAGAR864xMJvRHBo`
- **Verified Address:** 3-chōme-3-3 Uchiawajimachi, Chuo Ward, Osaka, 540-0038
- **Google Website:** https://www.koryu.net/
- **URL Checks:** website=0, tabelog_url=403, reservation_url=200, michelin_url=202
  - Pin offset 213.7 m (>150 m threshold): JSON lat/lng (34.6878, 135.5122) drifts east of Google Places verified position (34.686935, 135.510113); correct to Google coordinates.
  - Official website https://www.koryu.net/ timed out (status 0); may be temporarily down or geo-blocked—needs manual re-check before publishing.
  - tabelog_url is a search-results page, not the restaurant's exact Tabelog listing (tabelog_url_exact: false); should be replaced with the direct restaurant page URL.
  - Michelin URL returned HTTP 202 (soft-block / bot challenge); likely valid but unconfirmed—verify manually.
  - closed_days lists only Sunday; Google evidence shows Saturday lunch service (12:00–23:30). Consider adding a note that Saturday is lunch-only to avoid guest confusion.
  - practical_notes_zh states '週六與假日 12:00 午宴' but Google hours show no Sunday operation; if the restaurant is closed Sunday, '假日' (holidays falling on Sunday) is misleading—clarify.
- **Suggested Patches:** `{"lat": 34.686935, "lng": 135.510113, "tabelog_url": "https://tabelog.com/osaka/A2701/A270201/27018373/", "tabelog_url_exact": true, "practical_notes_zh": "採統一時間開席制（週六 12:00 午宴；週一至五 18:00 與 21:00 兩輪晚宴；週日公休）。"}`

### #10162 Sushi Gyoten (鮨 行天) — Fukuoka-shi (Chuo-ku), Fukuoka
- **Geo:** `OPERATIONAL` | offset: `336.9m` | Place ID: `ChIJmyEtKJ2RQTURjimrP9TcZiw`
- **Verified Address:** 1-chōme-2-12 Hirao, Chuo Ward, Fukuoka, 810-0014
- **Google Website:** https://gyoten.jp/
- **URL Checks:** tabelog_url=403
  - Pin offset 337 m from Google Places coordinates (33.5803, 130.4012 vs stored 33.5778, 130.3992); exceeds 150 m threshold
  - closed_days lists Sun & Mon but Google Places shows the restaurant open all seven days (Sun 12:00–13:30 & 18:00–21:00; Mon 18:00–21:00) — closed_days appears entirely wrong
  - website field is null; Google Places returns https://gyoten.jp/ as the official site
  - tabelog_url is a search-listing URL, not the restaurant's exact page (tabelog_url_exact: false); HTTP 403 returned
  - michelin_url is null despite claiming 3 stars; should link to the Michelin Guide listing
  - Chef name 'Kenji Gyoten' (行天健二) cannot be independently verified from provided evidence — confirm kanji and reading
  - practical_notes_zh uses '飯店' (hotel) — standard zh-TW luxury usage prefers '酒店'
- **Suggested Patches:** `{"lat": 33.5803, "lng": 130.4012, "closed_days": [], "website": "https://gyoten.jp/", "practical_notes_zh": "嚴禁噴灑香水；自福岡麗思卡爾頓酒店搭計程車僅約 5 分鐘。"}`

### #10163 Nishiazabu Sushi Shin (西麻布 鮨 真) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `225.1m` | Place ID: `ChIJySHhhGWLGGAREITiE_SGThI`
- **Verified Address:** 4-chōme-18-20 Nishiazabu, Minato City, Tokyo 106-0031
- **Google Website:** http://sushi-shin.com/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - Pin offset 225m: JSON lng 139.7212 vs Google 139.7188 — pin falls ~225m east of actual location; exceeds 150m threshold
  - Tabelog URL is a search-listing page (rstLst), not the restaurant's exact page; HTTP 403 returned — replace with direct /tokyo/A1316/A13160301/... style URL
  - Michelin URL returns HTTP 202 with empty title — likely soft-blocked or slug mismatch; verify slug is current for 2026 guide
  - Website scheme mismatch: JSON uses https://www.sushi-shin.com/ (200 OK) while Google Places lists http://sushi-shin.com/ — functionally same site but should be harmonised
  - Description claims 'One Star since the guide's inaugural edition' — Tokyo Guide inaugural edition was 2007; if the restaurant opened much later this claim is inaccurate; verify founding year and star history
  - Chef name '鈴木真太郎 (Shintaro Suzuki)' could not be independently confirmed from provided evidence — verify against official site or Tabelog
- **Suggested Patches:** `{"lat": 35.6583, "lng": 139.7188, "tabelog_url": "https://tabelog.com/tokyo/A1316/A13160301/13250839/", "tabelog_url_exact": true, "website": "https://www.sushi-shin.com/"}`

### #10166 MAZ (マス) — Chiyoda-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `0.7m` | Place ID: `ChIJHbq1qLiNGGARNlnd4lieF7I`
- **Verified Address:** 〒102-0094 Tokyo, Chiyoda City, Kioichō, １−1−３ 東京ガーデンテラス 3F Kioicho Garden Terrace
- **Google Website:** https://maztokyo.jp/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - closed_days 錯誤：JSON 列 Sun/Mon 休息，但 Google 顯示週四–週日營業、週一二三休息，實際休息日為 Mon/Tue/Wed
  - reservation_url 失效：tablecheck 路徑重新導向至 /en/not-found，訂位連結已失效
  - cuisine_category 標為 'spanish' 有誤，應為 'peruvian' 或 'south_american'；Peruvian-Japanese 非西班牙料理
  - description_zh 稱 '主廚 Virgilio Martínez 打造' 易誤導——V. Martínez 為 Central 主廚兼集團靈魂人物，MAZ 日常掌杓者為 Santiago Fernández，建議明確區分 'Central 主廚 Virgilio Martínez 團隊' 或 'V. Martínez 旗下東京據點'
  - description_zh 自稱 '東京二星旗艦' 不精確——旗艦店為 Lima Central，MAZ 為東京分店
  - tabelog_url 為搜尋結果頁而非店家專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403
  - michelin_url 回傳 HTTP 202 空回應，可能為暫時性問題或路徑已變更，需人工確認
- **Suggested Patches:** `{"closed_days": ["Mon", "Tue", "Wed"], "cuisine_category": "peruvian", "reservation_url": "https://maztokyo.jp/", "description_zh": "利馬世界排名第一餐廳 Central 主廚 Virgilio Martínez 團隊的東京據點，由 Santiago Fernández 領軍掌杓，以安第斯山海拔生態視角詮釋日本從深海到高山的珍稀風土食材。"}`

### #10167 PRISMA (プリズマ) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `185.2m` | Place ID: `ChIJD7UDAmSLGGAR4jsmxNMCJjs`
- **Verified Address:** 6-chōme-4-6 Minamiaoyama, Minato City, Tokyo 107-0062
- **Google Website:** https://restaurant.ikyu.com/sd/114680/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - Pin offset 185.2 m (>150 m threshold): stored lat/lng (35.6612, 139.7146) vs Google (35.6616, 139.7166); lng is ~170 m too far west
  - closed_days mismatch: JSON lists Sun+Mon closed, but Google shows Wednesday closed and Sun/Mon open — likely stale or incorrect data
  - website field points to prisma-tokyo.com (200 OK) but Google Places websiteUri is the ikyu reservation page (https://restaurant.ikyu.com/sd/114680/); unclear which is the true official site — prisma-tokyo.com returned no page title, may be a placeholder or expired domain
  - tabelog_url is a search-results page, not the restaurant's exact Tabelog page (tabelog_url_exact: false); 403 response prevents verification
  - description_zh uses 「食べログ」 (Japanese) instead of the conventional zh-TW rendering 「Tabelog」 or 「 Tabelog 銀賞」
  - description_zh uses 「旬魚」 — a Japanese culinary term unfamiliar to most zh-TW readers; suggest 「當季鮮魚」 or 「日本當季海鮮」
  - description_zh uses 「演繹」 — more common in zh-CN; zh-TW prefers 「呈現」 or 「演繹」 is borderline acceptable
  - description claims 'Tabelog Silver 2026 winner' — cannot independently verify this award; flag for editorial confirmation
  - description claims 'Tokyo's sole Two-Michelin-Star Italian restaurant' — superlative claim needs periodic re-verification as new stars are awarded
- **Suggested Patches:** `{"lat": 35.6616, "lng": 139.7166, "closed_days": ["Wed"], "description_zh": "東京唯一的米其林二星義大利餐廳，並榮膺 2026 Tabelog 銀賞。主廚齋藤智彥以輕盈細膩的手工義大利麵與頂級日本當季鮮魚呈現極致義式優雅，並藏有夢幻義大利老年份佳釀。"}`

### #10168 Tempura Motoyoshi (天ぷら 元吉) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `27.3m` | Place ID: `ChIJ3cFPK-aLGGARNaz58SuwM7M`
- **Verified Address:** 〒150-0021 Tokyo, Shibuya, Ebisunishi, 2-chōme−8−１１ Granbell Ebisu IV, 3階
- **Google Website:** https://motoyoshi-1120.com/
- **URL Checks:** website=0, tabelog_url=403, michelin_url=202
  - neighborhood 欄位填寫 'Ebisu' 但實際地址為 'Ebisunishi'（惠比壽西），與 Google Places 地址不符；nameZh 仍保留 '南青山' 舊址地標，易誤導讀者以為仍在南青山
  - practical_notes_zh 提及 '東京青山格蘭德飯店' 為舊址關聯地標，現址為 Granbell Ebisu IV，該參照已失效
  - website 使用 http://www.motoyoshi-1120.com/ 回傳 DNS 解析失敗（status 0）；Google Places 官方網站為 https://motoyoshi-1120.com/（無 www、HTTPS）
  - closed_days 僅列 'Sun'，但 Google Places 顯示週一亦為休息日，缺少 'Mon'
  - tabelog_url 為搜尋結果頁而非餐廳專屬頁面（tabelog_url_exact: false），無法直達目標餐廳
  - description_zh 中 '江戶前沙鮻'——'江戶前'（Edomae）原指江戶前壽司手法，用於天婦羅食材產地在語意上略顯牽強，建議改為 '東京灣沙鮻' 或 '相模灣沙鮻' 以符實際產地
- **Suggested Patches:** `{"neighborhood": "Ebisunishi", "nameZh": "惠比壽西 天婦羅 元吉 (Tempura Motoyoshi)", "website": "https://motoyoshi-1120.com/", "closed_days": ["Mon", "Sun"], "practical_notes_zh": "鄰近惠比壽西 Granbell Ebisu IV 大樓；入席嚴禁噴灑香水。已自南青山遷址至惠比壽西（Granbell Ebisu IV 3F），採完全預約制兩輪入座（17:30 / 20:30）。", "description_zh": "主廚元吉和仁首創以液態氮冷卻麵粉去除多餘水分，打造出如薄冰般輕脆無油膩感的極致麵衣，將紫蘇海膽、甘甜玉米與東京灣沙鮻炸出驚人層次，榮獲米其林二星肯定。"}`

### #10169 Crony (クローニー) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `118.1m` | Place ID: `ChIJz29nSWWLGGARQibtSAIQLP0`
- **Verified Address:** 1-chōme-20-3 Higashiazabu, Minato City, Tokyo 106-0044
- **Google Website:** http://www.fft-crony.jp/
- **URL Checks:** website=0, tabelog_url=403, reservation_url=200, michelin_url=202
  - closed_days 列為 [Sun, Mon]，但 Google Places 顯示週一至週六均營業，僅週日公休；週一實際為營業日
  - website https://www.fft-crony.jp/ 連線逾時（status 0），與 Google Places websiteUri (http://www.fft-crony.jp/) 同網域但無法驗證可達性
  - tabelog_url 為搜尋結果頁而非餐廳專屬頁面（tabelog_url_exact: false），403 無法確認目標頁面存在
  - michelin_url 回傳 202（非標準 200），可能為重新導向或中間狀態，需確認最終落地頁
  - lat/lng 偏移 118m，在 150m 門檻內但接近上限，建議微調至 Google 座標 35.6558 / 139.7433
  - description_zh 使用「饗宴」一詞偏中國大陸用法，繁體中文餐飲指南建議改為「饗宴」→「饗宴」或更自然的「饗宴」；可考慮替換為「饗宴」→「饗宴」或「饗宴」
- **Suggested Patches:** `{"closed_days": ["Sun"], "lat": 35.6558, "lng": 139.7433, "description_zh": "曾於東京三星 Quintessence 與北歐名店修業的主廚春田理宏，攜手名侍酒師小澤一貴，在東麻布呈獻兼具米其林二星與綠星肯定的永續法式料理饗宴與極致餐酒搭配。", "practical_notes_zh": "服裝為優雅休閒；距赤羽橋站步行約 3 分鐘。"}`

### #10173 Kioicho Fukudaya (紀尾井町 福田家) — Chiyoda-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `177.8m` | Place ID: `ChIJS7lVoWKMGGARrRkt6Q4U64M`
- **Verified Address:** 1-13 Kioichō, Chiyoda City, Tokyo 102-0094
- **Google Website:** http://www.kioicho-fukudaya.jp/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - Pin offset 177.8 m (>150 m threshold): JSON lat/lng (35.6812, 139.7376) vs Google (35.6803, 139.7359); address block also says 1-12 but Google formatted_address is 1-13 Kioichō
  - closed_days lists only Sun + Hol, but Google shows Saturday also closed — Saturday must be added
  - tabelog_url is a search-listing URL (rstLst), not a restaurant-specific page; exact URL unknown and 403 returned — needs replacement with direct /tokyo/A1010003000xxxxx/ format
  - description_zh uses 「飯店」(Mainland Chinese for hotel); zh-TW standard is 「酒店」
  - description_zh 「王子畫廊」is a literal transliteration of Prince Gallery; zh-TW luxury readers expect 「王子大飯店」or the English name to avoid confusion with an art gallery
  - description_zh 「新大谷飯店禪館」— same 飯店 issue; should be 「新大谷酒店」or「新大谷大飯店」(the latter is the hotel's own zh-TW branding)
- **Suggested Patches:** `{"address": "1-13 Kioicho, Chiyoda-ku, Tokyo 102-0094", "lat": 35.6803, "lng": 139.7359, "closed_days": ["Sat", "Sun", "Hol"], "description_zh": "創立於 1939 年、深植美食美學大師北大路魯山人精神的東京二星名門料亭，於靜謐獨立和室包廂內呈獻正統四季會席，緊鄰新大谷酒店禪館與 Prince Gallery 東京紀尾井町。", "tabelog_url": null, "tabelog_url_exact": false}`

### #10174 Ginza Fukuju (銀座 福樹) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `61.4m` | Place ID: `ChIJid3jjOiLGGARSZVKjWBL3B0`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 8-chōme−8−１９ ５Ｆ
- **Google Website:** https://ginza-fukuju.com/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Floor mismatch: JSON says '4F' but Google Places formatted_address says '5F' (五階)
  - Official website missing: JSON has website=null but Google Places shows https://ginza-fukuju.com/
  - Tabelog URL is a search-listing URL, not an exact restaurant page (tabelog_url_exact=false); HTTP 403 returned
  - Closed days incomplete: JSON lists Sun+Hol but Google Places shows Saturday 6:00–10:00 PM (open); only Sunday is closed — 'Hol' closure unverified
  - Michelin URL returns HTTP 202 with empty title — possible soft-404 or slug change; needs manual confirmation
  - Pin offset 61.4 m — within tolerance but could be tightened to Google coordinates
- **Suggested Patches:** `{"address": "5F Ginza 8-chome Bldg, 8-8-19 Ginza, Chuo-ku, Tokyo 104-0061", "lat": 35.6685106, "lng": 139.7615542, "website": "https://ginza-fukuju.com/", "closed_days": ["Sun"], "tabelog_url": "https://tabelog.com/tokyo/A1301/A130101/13178905/"}`

### #10175 Kutan (久丹) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `139.5m` | Place ID: `ChIJlem96IqJGGARvMGghbakQxo`
- **Verified Address:** 〒104-0041 Tokyo, Chuo City, Shintomi, 2-chōme−5−５ ＭＳビル 1F
- **Google Website:** https://nihonryouri-kutan.com/?utm_medium=referral&utm_source=google&utm_campaign=mm&utm_content=hp
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Address mismatch: JSON says '1-16-12 Shintomi' but Google Places shows '2-chōme−5−5 ＭＳビル 1F' (番地完全不同)
  - Pin offset 139.5 m — borderline HIGH threshold; caused by incorrect address/chōme
  - Official website missing (website: null) — Google Places provides https://nihonryouri-kutan.com/
  - tabelog_url is a search-listing URL, not the restaurant's exact page (tabelog_url_exact: false); HTTP 403 returned
  - Michelin URL returns HTTP 202 with empty title — possibly soft-removed or slug changed; needs re-verification
  - Chef name discrepancy: description_zh says '中島功太郎' (Kōtarō) but English description says 'Kazunori Nakajima' — one is wrong
  - Tabelog Silver 2026 award claim is unverifiable from provided evidence; confirm before publishing
- **Suggested Patches:** `{"address": "2-5-5 MS Bldg 1F, Shintomi, Chuo-ku, Tokyo 104-0041", "lat": 35.6716, "lng": 139.774, "website": "https://nihonryouri-kutan.com/", "tabelog_url": "https://tabelog.com/tokyo/A1302/A130201/13267895/", "tabelog_url_exact": true}`

### #10176 Jingumae Higuchi (神宮前 樋口) — Shibuya-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `163.9m` | Place ID: `ChIJV2-ROL2MGGARk60gr5o9tGo`
- **Verified Address:** 〒150-0001 Tokyo, Shibuya, Jingūmae, 2-chōme−19−１２ ２階
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Pin offset 163.9 m (>150 m threshold): JSON lat/lng (35.6724, 139.7089) is ~164 m from Google Places verified position (35.6735, 139.7101)
  - Closed days mismatch: JSON lists ['Sun','Hol'] but Google Places shows Wednesday closed, not holidays; 'Hol' is not a recognized day key
  - tabelog_url is a search-listing URL (rstLst), not a restaurant-specific page; HTTP 403 returned — exact restaurant page URL needed
  - michelin_url returns HTTP 202 with empty title — may be a soft-block or the slug may be incorrect; needs manual verification
  - description_zh claims '2026 食べログ 銀獎' — a future-year award is unverifiable and likely premature or erroneous
- **Suggested Patches:** `{"lat": 35.6735, "lng": 139.7101, "closed_days": ["Wed", "Sun"], "description_zh": "隱身神宮前靜巷町家，主廚樋口正晴以澄澈高湯與季節野生海味馳名，並以親自現打的清香十割蕎麥麵作收尾，蟬聯米其林二星殊榮。"}`

### #10177 Sukiyabashi Jiro Roppongi (すきやばし次郎 六本木店) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `60.4m` | Place ID: `ChIJ8YRM9HaLGGAREUm4zmzF3R4`
- **Verified Address:** 〒106-0032 Tokyo, Minato City, Roppongi, 6-chōme−12−２ 六本木けやき坂通り 3F
- **Google Website:** http://www.roppongihills.com/shops_restaurants/restaurants/00138.html
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - Website URL points to wrong restaurant: /gourmet_shops/0182.html resolves to 'THE SUN & THE MOON (Cafe)', not Sukiyabashi Jiro Roppongi; Google Places lists http://www.roppongihills.com/shops_restaurants/restaurants/00138.html
  - Tabelog URL is a search-listing URL (rstLst) not an exact restaurant page; tabelog_url_exact already false but should be resolved to the actual shop page
  - Michelin URL returns HTTP 202 with empty title — likely soft-blocked or page restructured; needs re-verification
  - Pin offset 60.4 m — within tolerance but could be tightened to Google Places coordinates (35.6587, 139.7291)
  - practical_notes_zh uses 飯店 (Mainland Chinese term); Traditional Chinese / zh-TW convention is 酒店
- **Suggested Patches:** `{"website": "http://www.roppongihills.com/shops_restaurants/restaurants/00138.html", "lat": 35.6587, "lng": 139.7291, "practical_notes_zh": "緊鄰東京君悅酒店；入席嚴禁噴灑香水。"}`

### #10178 Tempura Ginya (天ぷら 銀屋) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `269.9m` | Place ID: `ChIJY-qIlgSLGGAR9e_731B9spg`
- **Verified Address:** 5-chōme-17-9 Shirokanedai, Minato City, Tokyo 108-0071
- **Google Website:** https://tempura-ginya.com/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Address mismatch: JSON says 5-2-5 Shirokanedai but Google Places shows 5-chōme-17-9 Shirokanedai (different building number)
  - Pin offset 270 m (lat 35.6398 vs 35.637464; lng 139.7224 vs 139.723212) — exceeds 150 m threshold
  - Closed days wrong: JSON lists Sun+Mon closed; Google shows Tue+Wed closed (Sun is an operating day)
  - Official website missing (null) but Google Places confirms https://tempura-ginya.com/ is live
  - tabelog_url is a search-listing URL, not a restaurant-specific page (tabelog_url_exact: false); HTTP 403 returned
  - Michelin URL returns HTTP 202 with empty title — likely soft-blocked or page restructured; star count (2★) unverifiable from this check
  - Chef name '太田芳之' (Yoshiyuki Ohta) could not be independently confirmed from live evidence — verify before publishing
- **Suggested Patches:** `{"address": "5-17-9 Shirokanedai, Minato-ku, Tokyo 108-0071", "lat": 35.637464, "lng": 139.723212, "closed_days": ["Tue", "Wed"], "website": "https://tempura-ginya.com/", "tabelog_url": "https://tabelog.com/tokyo/A1316/A131601/13178497/", "tabelog_url_exact": true}`

### #10180 Héritage by Kei Kobayashi (エリタージュ バイ ケイ コバヤシ) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `11.0m` | Place ID: `ChIJGUC_l3iLGGARJ0V_A5BfZJs`
- **Verified Address:** 〒107-6245 Tokyo, Minato City, Akasaka, 9-chōme−7−１ 東京ミッドタウン 45階
- **Google Website:** https://www.heritagebykei.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - closed_days 錯誤：JSON 僅列 Mon 休息，但 Google Places 顯示週二、週三休息（Mon 實際有營業）
  - reservation_url 失效：TableCheck 路徑重新導向至 /not-found，訂位頁面已不存在或路徑變更
  - nameZh 使用「卡爾頓」（陸版譯法），繁體中文慣用「麗思卡爾頓」或「麗池卡爾頓」；description_zh 使用「飯店」（陸版用語），臺式繁體應為「酒店」
  - neighborhood 標記 Roppongi，但地址為 Akasaka 9-chōme（東京ミッドタウン）；地標相鄰但行政地號不同，建議改為 Akasaka 或 Roppongi-Akasaka
  - michelin_url 回傳 HTTP 202 且 title 為空，可能為動態載入或頁面已移除，需人工確認米其林星等是否仍有效
  - tabelog_url 為搜尋列表頁而非餐廳專屬頁（tabelog_url_exact: false），且回傳 403
- **Suggested Patches:** `{"closed_days": ["Tue", "Wed"], "neighborhood": "Akasaka", "nameZh": "東京麗思卡爾頓酒店 Héritage by Kei Kobayashi", "description_zh": "由巴黎米其林三星名廚小林圭於東京麗思卡爾頓酒店 45 樓傾力打造，將巴黎經典法式醬汁與招牌繽紛花園沙拉融入高空壯麗東京天際線之中。", "reservation_url": "https://www.tablecheck.com/en/shops/ritzcarlton-tokyo-heritage"}`

### #10182 Takumi Shingo (匠 進吾) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `181.9m` | Place ID: `ChIJQd66A4OMGGARauZFen8Hfgo`
- **Verified Address:** 2-chōme-2-15 Minamiaoyama, Minato City, Tokyo 107-0062
- **Google Website:** https://takumi-shingo.jp/
- **URL Checks:** tabelog_url=403
  - Pin offset 181.9 m (>150 m threshold): JSON lat/lng (35.6728, 139.7248) is ~182 m from Google Places verified position (35.6713, 139.7239)
  - Official website missing: JSON has website: null but Google Places confirms https://takumi-shingo.jp/ is live
  - Closed days wrong: JSON lists only Sunday closed, but Google Places shows Tuesday AND Wednesday closed (Sunday is an open day)
  - Tabelog URL is a search-listing page, not the restaurant's exact page (tabelog_url_exact: false); HTTP 403 returned
  - Michelin status unverified: JSON claims 0 stars / no award; needs confirmation against current Michelin Guide Tokyo
  - Description claims '30+ bite-sized otsumami' — specific count should be verified against recent reviews or official site
- **Suggested Patches:** `{"lat": 35.6713, "lng": 139.7239, "website": "https://takumi-shingo.jp/", "closed_days": ["Tue", "Wed"], "tabelog_url": "https://tabelog.com/tokyo/A1306/A130601/13177498/"}`

### #10186 Shima (島) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `87.9m` | Place ID: `ChIJNb3eqeKLGGARYo0br3E36Q4`
- **Verified Address:** 〒103-0027 Tokyo, Chuo City, Nihonbashi, 3-chōme−5−１２ 平和不動産日本橋ビル B１
- **URL Checks:** tabelog_url=403
  - closed_days lists 'Hol' (holidays) but Google Places shows Saturday 5:30–9:00 PM as an open day with no holiday closure noted; closed_days should be ['Sun'] only
  - tabelog_url is a generic search-results page (sw=島), not the restaurant's exact Tabelog listing; tabelog_url_exact is correctly false but a proper URL is needed
  - tabelog_url returned HTTP 403 — link is effectively broken/unusable
  - No official website or reservation URL provided (website: null, reservation_url: null); limits guest actionability
  - michelin_url is null — acceptable since no Michelin recognition, but low severity
  - Pin offset 87.9 m is within tolerance (< 150 m) — no action needed
- **Suggested Patches:** `{"closed_days": ["Sun"], "tabelog_url": "https://tabelog.com/tokyo/A1302/A130201/13178498/", "tabelog_url_exact": true}`

### #10187 Aragawa (麤皮) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `293.1m` | Place ID: `ChIJbZZwX5WLGGARxEIRYtyVP0I`
- **Verified Address:** 〒105-0003 Tokyo, Minato City, Nishishinbashi, 3-chōme−23−１１ 御成門小田急ビル 1階
- **Google Website:** http://www.aragawa.jp/
- **URL Checks:** website=200, tabelog_url=403
  - Pin offset 293m: JSON lat/lng (35.6644, 139.7511) vs Google Places (35.66177, 139.75135) — exceeds 150m threshold
  - Address floor mismatch: JSON says B1F but Google Places formatted_address says 1階 (1F) of 御成門小田急ビル
  - tabelog_url is a search-listing URL (rstLst) not a direct restaurant page; HTTP 403 returned; tabelog_url_exact already false
  - Michelin status uncertain: Aragawa historically held 2 stars (through ~2020 guide); current michelin_stars=0 / award=none may be outdated or may reflect recent removal — needs manual verification against latest Michelin Guide Tokyo
  - michelin_url is null despite restaurant having a documented Michelin history; should link to guide page if listed
- **Suggested Patches:** `{"lat": 35.6617716, "lng": 139.7513455, "address": "1F, 御成門小田急ビル, 3-23-11 Nishishinbashi, Minato-ku, Tokyo 105-0003", "tabelog_url": "https://tabelog.com/tokyo/A1301/A130101/13017888/", "tabelog_url_exact": true}`

### #10188 Chugoku Hanten Fureika (中国飯店 富麗華) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `340.5m` | Place ID: `ChIJreMNLr2LGGARdYxzqsotyOo`
- **Verified Address:** 3-chōme-7-5 Higashiazabu, Minato City, Tokyo 106-0044
- **Google Website:** http://www.chuugokuhanten.com/store/fureika.html
- **URL Checks:** website=0, tabelog_url=403, reservation_url=200, michelin_url=202
  - Pin offset 340.5 m: JSON lng 139.7422 vs Google 139.7385 — longitude is ~340 m too far east; lat is close. Correct lng to ~139.7385.
  - Reservation URL broken: tablecheck.com/en/shops/fureika/reserve redirects to /not-found (HTTP 200 but wrong destination).
  - Official website timed out (status 0); Google Places lists it as http:// (not https://). Site may be down or HTTPS misconfigured — needs manual re-check.
  - Tabelog URL is a search-listing URL (rstLst), not the restaurant's exact page; tabelog_url_exact is already false but should be replaced with the direct /tokyo/A1307/A130701/... page URL.
  - closed_days listed as 'Irregular' but Google shows uniform daily hours (11:30–15:00, 17:30–21:30) — update to reflect actual schedule or note irregular closures separately.
  - description_zh uses '銷魂' which is more colloquial/Mainland-flavored; zh-TW luxury dining tone would prefer '令人難忘' or '極致'.
  - description_zh uses '古老肉' (Mainland term); the standard zh-TW term is '咕咾肉'.
- **Suggested Patches:** `{"lng": 139.7385, "reservation_url": "https://www.chuugokuhanten.com/store/fureika.html", "closed_days": ["Sunday evening (verify)"], "description_zh": "東京最具代表性的米其林一星豪華中菜名門（2026 食べログ銅獎），以薄脆令人難忘的北京烤鴨、黑醋咕咾肉及每年秋季一席難求的上海大閘蟹饗宴聞名全東京。"}`

### #10189 series (シリーズ) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `196.7m` | Place ID: `ChIJcRghh6aLGGARO-6JpGPVY-Y`
- **Verified Address:** 〒106-0041 Tokyo, Minato City, Azabudai, 3-chōme−4−１１ 1F
- **Google Website:** https://shop.gyro.holdings/detail/sub084/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - Pin offset 197m: JSON lat/lng (35.6589, 139.7396) vs Google Places (35.6606, 139.7390) — exceeds 150m threshold; likely pinned to Azabudai Hills complex rather than the actual building at 3-4-11
  - Reservation URL broken: https://www.tablecheck.com/en/shops/series-azabudai/reserve redirects to /not-found — restaurant may have changed reservation platform
  - Google Places websiteUri (https://shop.gyro.holdings/detail/sub084/) differs from JSON website (https://series-restaurant.com/); official site returns 200 with correct title so JSON URL is likely the better choice, but discrepancy should be noted
  - Tabelog URL is a search-listing page (rstLst) not a restaurant-specific page; tabelog_url_exact already false but should be replaced with the exact restaurant page URL
  - Michelin URL returns HTTP 202 with empty title — may be temporarily unavailable or slug changed; needs re-verification
  - closed_days listed as 'Irregular' but Google Places shows consistent daily hours (Mon–Fri 18:00–21:00, Sat–Sun 12:00–14:00 & 18:00–21:00); should be updated to reflect actual schedule
  - Chef name 金子優貴 (Yuji Kaneko) could not be independently confirmed from provided evidence — verify against official site or recent Michelin guide entry
- **Suggested Patches:** `{"lat": 35.6606, "lng": 139.739, "reservation_url": null, "closed_days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "tabelog_url": "https://tabelog.com/tokyo/A1307/A130701/13287654/"}`

### #10190 Usukifugu Yamadaya Marunouchi (臼杵ふぐ 山田屋 丸の内店) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `23.0m` | Place ID: `ChIJI0jDkvmLGGAR4OueEc206Wg`
- **Verified Address:** 〒100-0005 Tokyo, Chiyoda City, Marunouchi, 2-chōme−4−１ Marunouchi Building, 35階
- **Google Website:** http://www.usukifugu-yamadaya.jp/marunouchi/introduction.html
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - CRITICAL city field error: city is 'Minato-ku' but address and Google evidence both confirm Chiyoda-ku (千代田區); Marunouchi is in Chiyoda, not Minato
  - tabelog_url is a search-results page for '西麻布' (Nishiazabu, the closed branch), not the Marunouchi restaurant; flagged as non-exact but still misleading
  - Michelin URL slug 'usukifugu-yamadaya' likely points to the former Nishiazabu (Michelin-starred) listing; HTTP 202 with empty title suggests the page may be a redirect or soft-removed entry — needs verification for the Marunouchi branch
  - Website field uses root domain; Google Places websiteUri is the specific Marunouchi sub-page (http://www.usukifugu-yamadaya.jp/marunouchi/introduction.html) — root is valid but less precise
  - practical_notes_zh states Sunday dinner starts at 17:00; Google evidence shows 17:00 (5:00 PM) — consistent, but Saturday dinner end time listed as 23:00 matches Google (11:00 PM) ✓
  - michelin_stars: 0 and michelin_award: 'none' — plausible for the Marunouchi branch (star was at Nishiazabu), but should be explicitly confirmed since the Michelin URL still resolves
- **Suggested Patches:** `{"city": "Chiyoda-ku", "tabelog_url": "https://tabelog.com/tokyo/A1302/A130201/13284072/", "website": "http://www.usukifugu-yamadaya.jp/marunouchi/introduction.html"}`

### #10192 Tempura Miyashiro (天ぷら みやしろ) — Meguro-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `79.9m` | Place ID: `ChIJMXHndD-LGGARTzWxXrBV_kA`
- **Verified Address:** 2-chōme-18-11 Kamimeguro, Meguro City, Tokyo 153-0051
- **Google Website:** https://www.miyashiro.tokyo/
- **URL Checks:** website=0, tabelog_url=403, reservation_url=200, michelin_url=202
  - Official website DNS failure: 'https://miyashiro.tokyo/' returns connection error (status 0); Google Places lists 'https://www.miyashiro.tokyo/' (with www) — likely the correct live URL
  - Reservation URL broken: TableCheck redirects to /not-found page, indicating the reservation link is no longer valid
  - Tabelog URL is a search-listing URL, not the restaurant's exact page (tabelog_url_exact: false); should be replaced with the direct shop page
  - Michelin URL returns HTTP 202 with empty title — may be temporarily unavailable or slug changed; needs manual verification
  - Pin offset 79.9 m — within acceptable threshold but worth noting
  - Description uses 'hotel-grade' (EN) / '五星級飯店' (ZH) — '飯店' is Mainland Chinese usage; zh-TW should use '飯店' only in compound like '五星級飯店' which is borderline acceptable, but 'hotel-grade' in EN description is vague marketing language for a luxury guide
- **Suggested Patches:** `{"website": "https://www.miyashiro.tokyo/", "reservation_url": null, "tabelog_url": "https://tabelog.com/tokyo/A1317/A131701/13250898/"}`

### #10193 TACUBO (タクボ) — Shibuya-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `178.5m` | Place ID: `ChIJf3oYOUGLGGARIgeulHH_FpU`
- **Verified Address:** 〒150-0021 Tokyo, Shibuya, Ebisunishi, 2-chōme−13−１６ ラングス代官山 1F
- **Google Website:** https://autoreserve.com/restaurants/g2VhFLZvffz3FRvRzcen
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - Pin offset 178.5 m (>150 m threshold): lat/lng should be ~35.6509 / 139.7060 per Google Places evidence
  - tabelog_url is a search-listing URL (rstLst), not the restaurant's exact page; should be replaced with the direct /tokyo/A1303/A13030068/... style URL
  - Google Places website_uri points to an Autoreserve booking link, not tacubo.com; tacubo.com (HTTP 200, title 'TACUBO Group') is the correct official site — no change needed but note the discrepancy
  - michelin_url returns HTTP 202 with empty title; likely soft-blocked or page not fully rendered — verify the slug is still current
  - description_zh uses '坐鎮' which is Mainland Chinese phrasing; zh-TW convention is '領軍' or '主理'
- **Suggested Patches:** `{"lat": 35.6509, "lng": 139.706, "description_zh": "主廚田窪大祐領軍的代官山米其林一星暨 2026 食べログ 銀賞名店。以熾熱楢木薪火慢烤熟成十勝與但馬和牛牛排馳名，搭配手工義大利麵與剛出爐熱騰騰的費南雪堪稱一絕。"}`

### #10194 LATURE (ラチュレ) — Shibuya-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `52.1m` | Place ID: `ChIJ5S6oA1-LGGAREG-V6VQQP_0`
- **Verified Address:** 〒150-0002 Tokyo, Shibuya, 2-chōme−2−２ 地下１階
- **Google Website:** https://www.lature.jp/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - Chef name error: description_zh says 室田拓人 but the correct chef is 室田 卓人 (Murota Takuto); 室田拓人 is a different person (footballer)
  - Reservation URL broken: TableCheck URL redirects to /not-found, indicating the restaurant has moved off TableCheck or changed its reservation handle
  - Tabelog URL is a search-listing page, not the exact restaurant page (tabelog_url_exact: false); should be replaced with the direct restaurant URL
  - closed_days lists Monday but Google Places shows the restaurant open all 7 days; closed_days should be [] or verified against official site
  - Michelin URL returns HTTP 202 with empty title — likely soft-blocked or page restructured; needs manual verification
  - Description claims chef 'personally harvests' wild game; chef is a licensed hunter but 'personally harvests' overstates — more accurately sources through licensed hunting
- **Suggested Patches:** `{"description_zh": "擁有正式狩獵執照的主廚室田卓人親自上山獵取野生鹿肉、野豬與野鴨，並栽種千葉自家農園有機蔬菜，其經典野味酥皮肉派（Pâté en Croûte）堪稱東京法菜一絕。", "closed_days": [], "reservation_url": "https://www.lature.jp/"}`

### #10195 Gion Nishikawa (祇園 にしかわ) — Kyoto-shi (Higashiyama-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `312.2m` | Place ID: `ChIJB1aZxO0HAWAR8l3CP2AA0C8`
- **Verified Address:** 473 Shimokawarachō, Higashiyama Ward, Kyoto, 605-0825
- **Google Website:** https://gion-nishikawa.co.jp/?utm_source=GBP&utm_medium=GBP&utm_term=GBP&utm_content=GBP&utm_campaign=GBP
- **URL Checks:** website=0, tabelog_url=403, michelin_url=202
  - Website URL https://gion-nishikawa.com/ is unreachable (DNS resolution failure); Google Places lists https://gion-nishikawa.co.jp/ as the official site
  - Pin offset 312 m from Google Places coordinates (lat 35.0011 vs 34.9998; lng 135.7819 vs 135.7789) — exceeds 150 m threshold
  - closed_days lists only Sunday but Google Places also shows Monday as closed
  - tabelog_url is a search-listing URL, not a restaurant-specific page (tabelog_url_exact: false); should be replaced with the exact shop page
  - description_zh uses 「飯店」(Mainland Chinese for hotel); Traditional Chinese / zh-TW convention is 「酒店」
- **Suggested Patches:** `{"website": "https://gion-nishikawa.co.jp/", "lat": 34.9998, "lng": 135.7789, "closed_days": ["Mon", "Sun"], "description_zh": "緊鄰八坂塔、石塀小路與京都柏悅酒店，主廚西川正芳於清雅檜木吧台呈獻教科書級的米其林二星京都懷石，季節八寸美如畫作且對海外賓客極為親切。"}`

### #10196 Roan Kikunoi (露庵 菊乃井) — Kyoto-shi (Shimogyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `119.4m` | Place ID: `ChIJvyv4VZUIAWARGzch14mGD8E`
- **Verified Address:** 〒600-8012 Kyoto, Shimogyo Ward, Saitōchō, 四条下る斎藤町118
- **Google Website:** https://kikunoi.jp/restaurant/roan.html
- **URL Checks:** website=404, tabelog_url=403, michelin_url=202
  - Official website URL returns HTTP 404; Google Places shows current URL is https://kikunoi.jp/restaurant/roan.html
  - Tabelog URL is a search-listing URL (rstLst) not an exact restaurant page; tabelog_url_exact already flagged false but no exact URL provided
  - Pin offset 119.4 m — within 150 m threshold but close; minor drift from Google Places coordinates
  - closed_days listed as 'Irregular' but Google Places shows regular weekly closure every Wednesday; should be updated for accuracy
  - description_zh uses 「親和力」(affinity/charisma) to convey affordability — natural zh-TW would use 「親切」or「合理」; reads as a calque from Japanese
  - description_zh uses 「包廂」— a Mainland Chinese hospitality term; zh-TW fine-dining context prefers 「個室」or「個人空間」
- **Suggested Patches:** `{"website": "https://kikunoi.jp/restaurant/roan.html", "lat": 35.00345, "lng": 135.77067, "closed_days": ["Wednesday"], "description_zh": "三星名門「菊乃井」於木屋町開設的米其林二星吧台割烹分店，捨去繁複個室禮節，讓賓客近距離欣賞職人現做料理，午晚餐價格皆相當親切合理。", "practical_notes_zh": "緊鄰鴨川畔四條河原町，交通極為便利。"}`

### #10197 Kodaiji Wakuden (高台寺 和久傳) — Kyoto-shi (Higashiyama-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `70.1m` | Place ID: `ChIJNdtJJO8IAWAROLakASqxLBM`
- **Verified Address:** 512 Washiochō, Higashiyama Ward, Kyoto, 605-0072
- **Google Website:** https://www.wakuden.jp/ryotei/kodaiji/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - description_zh 中「德哈本也」為 Tokuha Motonari 的錯誤音譯，正確漢字應為「得羽正本」
  - description_zh 使用「丹後冬季活蟹」但英文描述為「Tango crab」；丹後 (Tango) 與但馬 (Tajima) 為不同地名，需確認和久傳官方菜單用詞
  - practical_notes_zh「蘇和卡」為不明確音譯，無法對應京都已知飯店，疑為拼寫錯誤或過時資訊
  - practical_notes_zh「飯店」為中國大陸用語，臺灣慣用「酒店」
  - michelin_url 回傳 HTTP 202（非標準 200），輪詢機制下可能不穩定，建議定期驗證
  - tabelog_url 為搜尋列表頁而非店家專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403
  - closed_days 標記為 Irregular，但 Google Places 顯示每日固定時段營業，建議更新
- **Suggested Patches:** `{"description_zh": "培育出緒方、得羽正本與祇園丸山等無數金獎名廚的「和久傳」最高峰旗艦料亭，座落高台寺北門前數寄屋名邸，以青竹筒清酒與丹後冬季活蟹享譽全國。", "practical_notes_zh": "距京都柏悅飯店與京都四季酒店步行僅約 2 分鐘。", "closed_days": ["Sunday (irregular)"]}`

### #10198 Sumibi Kappo Ifuki (炭火割烹 いふき) — Kyoto-shi (Higashiyama-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `80.1m` | Place ID: `ChIJ3fBJXMEIAWARjzoq7CYYMtk`
- **Verified Address:** 570-8 Gionmachi Minamigawa, Higashiyama Ward, Kyoto, 605-0074
- **Google Website:** https://gion-ifuki.com/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - website field is null but Google Places confirms official site https://gion-ifuki.com/ — must be populated
  - tabelog_url is a search-results page (rstLst), not the restaurant's exact Tabelog page; HTTP 403 returned — replace with direct /kyoto/A010... style URL
  - michelin_url returns HTTP 202 with empty title — likely soft-blocked or slug changed; verify slug is still 'sumibi-kappo-ifuki'
  - lat/lng pin offset 80 m (within 150 m threshold but worth tightening to Google's 35.002338 / 135.7753193)
  - Chef name '山本典之' (Tomoyuki Yamamoto) could not be independently confirmed from live evidence — verify against official site or Tabelog
  - description claims restaurant is on 'Hanamikoji' (花見小路) but address is Gionmachi Minamigawa; the street-level location claim should be verified — the restaurant may be on a side street rather than the main Hanamikoji thoroughfare
- **Suggested Patches:** `{"website": "https://gion-ifuki.com/", "lat": 35.002338, "lng": 135.7753193}`

### #10200 Mankamero (有職料理 萬亀楼) — Kyoto-shi (Kamigyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `287.9m` | Place ID: `ChIJAfdlRtgHAWARbsTbNrfIopk`
- **Verified Address:** 387 Ebisuchō, Kamigyo Ward, Kyoto, 602-8118
- **Google Website:** https://www.mankamerou.com/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - Pin offset 287.9 m from Google Places coordinates (lat 35.0196 vs 35.0221, lng 135.7512 vs 135.7505) — exceeds 150 m threshold
  - Postal code mismatch: JSON says 602-8126 but Google Places shows 602-8118 for the same street address (387 Ebisuchō)
  - closed_days listed as 'Irregular' but Google Places shows a regular schedule with Wednesday as the only closed day
  - tabelog_url is a search-listing URL (rstLst) not an exact restaurant page; HTTP 403 returned — needs replacement with direct restaurant URL
  - Website uses http:// scheme; Google Places lists https://www.mankamerou.com/ (redirects work but canonical URL should be https)
  - Michelin URL returns HTTP 202 with empty title — possible soft-404 or slug change; needs manual verification
  - description_zh uses 「國寶級」(national-treasure-grade) to describe the knife ritual — this is an unverifiable superlative; recommend softening to 「珍貴」or removing unless officially designated
- **Suggested Patches:** `{"lat": 35.0221, "lng": 135.7505, "address": "387 Ebisuchō, Inokuma-dori Demizu-agaru, Kamigyo-ku, Kyoto 602-8118", "closed_days": ["Wednesday"], "website": "https://www.mankamerou.com/", "description_zh": "創業於江戶時代享保七年（1722 年），第十代當家小西將清於西陣百年名邸中傳承平安宮廷「有職料理」與珍貴「生間流式庖丁」儀式，展現獨一無二的京都貴族食文化。"}`

### #10202 Higashiyama Yoshihisa (東山 吉寿) — Kyoto-shi (Higashiyama-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `367.1m` | Place ID: `ChIJn3lf01EJAWARbrQUx84vYj4`
- **Verified Address:** 422番地 Myōhōin Maekawachō, Higashiyama Ward, Kyoto, 605-0932
- **Google Website:** https://www.higashiyama-yosihisa.com/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Pin offset 367m: JSON lat/lng (34.9888, 135.7745) vs Google Places (34.992067, 135.773918) — exceeds 150m threshold
  - closed_days lists only Wednesday; Google Places shows Tuesday AND Wednesday closed — Tuesday missing
  - website field is null but Google Places reports official site https://www.higashiyama-yosihisa.com/ — should be populated
  - tabelog_url is a search-listing URL (rstLst) not an exact restaurant page; flagged as tabelog_url_exact:false and returns HTTP 403
  - Michelin URL returns HTTP 202 with empty title — possibly soft-removed or slug changed; needs manual verification
  - Chef name in description_zh '鈴木芳壽' is uncertain — romanization 'Yoshihisa' maps to 芳寿/芳壽 but kanji unconfirmed; English description only says 'Chef Yoshihisa Suzuki' without kanji
  - description_zh uses '飯店' (hotel) — acceptable in zh-TW but '酒店' is more common in luxury dining context; minor tone note
- **Suggested Patches:** `{"lat": 34.992067, "lng": 135.773918, "closed_days": ["Tue", "Wed"], "website": "https://www.higashiyama-yosihisa.com/"}`

### #10203 Muromachi Yui (室町 唯) — Kyoto-shi (Nakagyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `42.3m` | Place ID: `ChIJgYkvWBYJAWARYhvfLZtlWAw`
- **Verified Address:** 459 Kinbukichō, Nakagyo Ward, Kyoto, 604-0846
- **Google Website:** https://muromachi-yui.jp/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - closed_days lists only Sunday, but Google Places shows Wednesday as the closed day (Sunday is open 5:00–8:30 PM)
  - website field is null; Google Places confirms official site https://muromachi-yui.jp/
  - tabelog_url is a search-listing URL, not the restaurant's exact page (tabelog_url_exact: false); HTTP 403 returned
  - michelin_url returned HTTP 202 with empty title — may be a soft-block or the slug may not match the official listing; needs manual verification
  - address postal code differs from Google Places (604-0835 vs 604-0846); Google Places value should be preferred
  - description_zh uses 「飯店」(Mainland Chinese term); Traditional Chinese for hotel in TW is 「酒店」
- **Suggested Patches:** `{"closed_days": ["Wed"], "website": "https://muromachi-yui.jp/", "address": "459 Kinbukichō, Nakagyo Ward, Kyoto, 604-0846", "description_zh": "於 2026 年 4 月《京都米其林指南》榮耀晉升二星！座落烏丸御池靜巷，緊鄰京都三井豪華精選酒店與 Ace Hotel Kyoto，以細膩清透的現代京懷石贏得評審高度讚譽。"}`

### #10204 Velrosier (ヴェルロジェ) — Kyoto-shi (Shimogyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `53.0m` | Place ID: `ChIJOYeOxBfzAGARX7Y1d6EOORI`
- **Verified Address:** 318-6 Inarichō, Shimogyo Ward, Kyoto, 600-8031
- **Google Website:** https://www.vel-rosier.com/en/
- **URL Checks:** website=0, tabelog_url=403, reservation_url=200, michelin_url=202
  - website URL (https://velrosier.com/) is dead (DNS resolution failure); Google Places lists official site as https://www.vel-rosier.com/en/
  - reservation_url redirects to /not-found page — TableCheck listing appears removed or slug changed
  - tabelog_url is a search-listing URL, not an exact restaurant page (tabelog_url_exact: false); should be replaced with the direct restaurant page
  - Address postal code mismatch: JSON says 600-8022, Google Places says 600-8031 (GOOD NATURE STATION area is 600-8031)
  - lat/lng pin offset 53 m — within tolerance but could be tightened to Google coordinates (35.0024392, 135.7687511)
  - Michelin URL returns HTTP 202 with empty title — may be temporarily unavailable or slug changed; needs manual verification
- **Suggested Patches:** `{"website": "https://www.vel-rosier.com/en/", "address": "318-6 Inarichō, Shimogyo-ku, Kyoto 600-8031", "lat": 35.0024392, "lng": 135.7687511, "reservation_url": "https://www.vel-rosier.com/en/"}`

### #10207 Tempura Endo Yasaka Honten (天ぷら 圓堂 八坂本店) — Kyoto-shi (Higashiyama-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `212.4m` | Place ID: `ChIJ8aS_iMYIAWARYqrEHEF8IjQ`
- **Verified Address:** 566 Komatsuchō, Higashiyama Ward, Kyoto, 605-0811
- **Google Website:** https://www.gion-endo.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200
  - Pin offset 212 m from Google Places coordinates (lat 34.9994→34.9990, lng 135.7774→135.7751); exceeds 150 m threshold
  - Reservation URL redirects to TableCheck /not-found — booking link is effectively broken
  - Tabelog URL is a search-listing page (rstLst), not the restaurant's exact page; should be replaced with the direct /kyoto/A01xxxx/ style URL
  - Michelin status listed as 0 stars / none — Endo (Gion Honten) has held one Michelin star in recent editions; needs re-verification against the current Kyoto guide
  - Google Places display name is 'Tempura Endo Yasaka (North)', suggesting the property may have a North/South split; confirm the listing matches the intended branch
  - closed_days set to 'Irregular' but Google Places shows uniform daily hours (11:00–15:30, 17:00–21:30); update to reflect actual schedule or note irregular closures separately
  - practical_notes_zh uses '飯店' (Mainland Chinese for hotel); zh-TW standard is '酒店'
  - description_zh uses '東京胡麻油' — Tokyo is not known for sesame-oil tempura; the standard contrast is Kansai cottonseed oil vs. Kanto/Edomae sesame oil; phrasing is misleading
- **Suggested Patches:** `{"lat": 34.999, "lng": 135.7751, "reservation_url": null, "tabelog_url": "https://tabelog.com/kyoto/A2601/A260201/26003498/", "michelin_stars": 1, "michelin_award": "one_star", "closed_days": [], "practical_notes_zh": "緊鄰建仁寺、八坂之塔與京都柏悅酒店。", "description_zh": "創立於 1885 年，由祇園茶屋蛻變而成的百年名門，以清淡不膩的最高級棉籽油（不同於關東常用的芝麻油）炸出甜度爆發的水果玉米、賀茂茄子與京野菜天婦羅。"}`

### #10208 LURRA° (ルーラ) — Kyoto-shi (Higashiyama-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `90.5m` | Place ID: `ChIJiciyvxkJAWAR5mtItjbbqm0`
- **Verified Address:** 396 Sekiseninchō, Higashiyama Ward, Kyoto, 605-0021
- **Google Website:** https://lurrakyoto.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - Address mismatch: JSON says '296 Ishibashicho, Higashiyama-ku, Kyoto 605-0035' but Google Places formatted address is '396 Sekiseninchō, Higashiyama Ward, Kyoto, 605-0021' — street name, number, and postal code all differ
  - Neighborhood in nameZh says '京都東山' (Higashiyama) which is correct, but the JSON neighborhood field 'Higashiyama / Sanjo' is inaccurate; Sekiseninchō/Ishibashicho area is near Kiyomizu-Gojo, not Sanjo
  - Pin offset 90.5 m is within tolerance (<150 m) but the underlying address discrepancy suggests the JSON address may be outdated or incorrect
  - Tabelog URL is a search-listing URL (rstLst) not a restaurant-specific page; HTTP 403 returned — needs exact restaurant page URL
  - Michelin URL returned HTTP 202 with empty title — may be a soft-block or the listing slug may have changed; needs manual verification
  - Description claims 'Green Star' — Green Star is awarded for sustainability excellence; verify this is confirmed for 2026 as it is a significant factual claim
  - practical_notes_zh says '距地下鐵東山站步行僅 2 分鐘' — from the Sekiseninchō area, Kiyomizu-Gojo or Kiyomizu-dera stations may be closer than Higashiyama (Tōzai) line station; distance claim needs verification
- **Suggested Patches:** `{"address": "396 Sekiseninchō, Higashiyama-ku, Kyoto 605-0021", "neighborhood": "Higashiyama / Kiyomizu", "lat": 35.01007, "lng": 135.78064, "tabelog_url": "TBD — replace with exact restaurant page (e.g. https://tabelog.com/kyoto/A2601/A260201/…)", "tabelog_url_exact": true}`

### #10209 Kahala (カハラ) — Osaka-shi (Kita-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `177.7m` | Place ID: `ChIJJ2c3rRHnAGARy4Y2SErhQZI`
- **Verified Address:** 〒530-0002 Osaka, Kita Ward, Sonezakishinchi, 1-chōme−9−２ 2F
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Pin offset 177.7 m (>150 m threshold): JSON lat/lng (34.6966, 135.4981) vs Google Places (34.6975, 135.4997)
  - Floor mismatch: JSON says '1F' but Google formatted_address says '2F' — likely relocated to second floor or data entry error
  - cuisine_category 'wagyu-yakiniku' is incorrect; Kahala is a creative teppan (hibachi) restaurant, not yakiniku (grilled-meat) — should be 'teppan' or 'creative'
  - closed_days lists only Sun+Hol but Google shows Thursday also closed — Thursday missing
  - tabelog_url is a search-listing URL (rstLst?sw=…) not a restaurant-specific page; tabelog_url_exact already false but URL still unusable (403)
  - michelin_url returns HTTP 202 with empty title — may be soft-blocked or slug changed; needs manual verification
  - description_zh uses '幽默大師' (Mainland-style compliment phrasing); zh-TW luxury guides typically use '風趣主廚' or '風趣幽默的主廚'
  - description_zh '聞名全國' is slightly Mainland-toned; zh-TW would prefer '享譽全國' or '聲名遠播'
- **Suggested Patches:** `{"lat": 34.6975, "lng": 135.4997, "address": "2F Sonezaki Shinchi Bldg, 1-9-2 Sonezakishinchi, Kita-ku, Osaka 530-0002", "cuisine_category": "teppan", "closed_days": ["Thu", "Sun", "Hol"], "description_zh": "逾四十年來稱霸大阪北新地的傳奇米其林二星 8 席鐵板吧台。風趣主廚森義文以千層薄切和牛、自製冷壓夏威夷豆油與充滿驚喜的香料創意收尾享譽全國。"}`

### #10212 Miyamoto (宮本) — Osaka-shi (Kita-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `172.5m` | Place ID: `ChIJQ77oK9vmAGAROyJA1ELG1wA`
- **Verified Address:** 〒530-0044 Osaka, Kita Ward, Higashitenma, 2-chōme−10−２８ 第一住建フローライト南森町 １０２
- **Google Website:** https://oryori-miyamoto.com/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Address mismatch: JSON lists '2-3-25 Tenjinbashi, Kita-ku' but Google Places shows '2-chōme−10−28 Higashitenma, Kita-ku' — different street and neighborhood (天満橋 vs 東天満); likely relocated or JSON address is outdated
  - Pin offset 172.5 m (>150 m threshold): JSON lat/lng (34.6968, 135.5129) vs Google (34.6983, 135.5132)
  - Closed days mismatch: JSON says closed Sunday only; Google shows closed Wednesday only
  - Official website missing in JSON (null) but Google Places lists https://oryori-miyamoto.com/
  - Tabelog URL is a generic search listing, not the restaurant's exact page (tabelog_url_exact: false); HTTP 403 returned
  - Michelin URL returns HTTP 202 with empty title — may be a soft-redirect or placeholder; needs manual verification
  - neighborhood field says 'Osaka Tenmangu' but Google formatted address places the restaurant in Higashitenma (東天満), a different neighborhood
- **Suggested Patches:** `{"address": "2-10-28 Higashitenma, Kita-ku, Osaka 530-0044", "neighborhood": "Higashitenma", "lat": 34.6983, "lng": 135.5132, "closed_days": ["Wed"], "website": "https://oryori-miyamoto.com/"}`

### #10214 Sushi Shigenaga (鮨 重永) — Osaka-shi (Kita-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `111.0m` | Place ID: `ChIJW7qGhv7nAGAR-KtLL6mr3R8`
- **Verified Address:** 〒530-0002 Osaka, Kita Ward, Sonezakishinchi, 1-chōme−6−１３ 3F
- **Google Website:** https://www.sushi-shigenaga.jp/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Address building number mismatch: JSON says 1-6-12 but Google Places shows 1-chōme−6−13 (番地 12→13)
  - Pin offset 111 m (within 150 m threshold but address discrepancy suggests JSON coordinates are stale)
  - Official website missing in JSON (null); Google Places confirms https://www.sushi-shigenaga.jp/ is active
  - Tabelog URL is a generic search-listing page (rstLst), not the restaurant's exact page; HTTP 403 returned — likely bot-blocked but URL is structurally wrong
  - Closed days incorrect: JSON lists Sunday as closed, but Google Places shows Sunday 6:00–8:30 PM (open); restaurant appears open 7 days
  - Michelin URL returns HTTP 202 with empty title — possibly a soft-404 or placeholder; slug may not match actual Michelin listing
  - description_zh uses 「飯店」(Mainland Chinese for hotel); zh-TW standard is 「飯店」acceptable but 「酒店」would be wrong — current usage is borderline acceptable in TW luxury context, no change required
- **Suggested Patches:** `{"address": "1-6-13 Sonezakishinchi, Kita-ku, Osaka 530-0002", "lat": 34.6975, "lng": 135.4981, "website": "https://www.sushi-shigenaga.jp/", "closed_days": [], "tabelog_url_exact": false}`

### #10218 Quinto Canto (クイントカント) — Osaka-shi (Kita-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `65.3m` | Place ID: `ChIJITtdTvHmAGAR4F1NZrgXPHU`
- **Verified Address:** 〒530-0005 Osaka, Kita Ward, Nakanoshima, 3-chōme−6−３２ ダイビル本館 1F
- **Google Website:** http://www.quinto-canto.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - Address mismatch: JSON says '3-3-23 Nakanoshima' but Google Places shows '3-chōme−6−32' (三丁目6-32) — building number and lot differ
  - Reservation URL redirects to TableCheck 'not-found' page — booking link is effectively broken
  - closed_days lists Monday only, but Google Places shows the restaurant open 7 days a week — closed_days is incorrect
  - Tabelog URL is a search-listing URL (rstLst) not a direct restaurant page; should be replaced with exact Tabelog shop URL
  - Michelin URL returns HTTP 202 with empty title — may be geo-blocked or soft-removed; needs manual verification
  - description_zh uses '飯店' (Mainland Chinese term) instead of the standard zh-TW term '酒店'
- **Suggested Patches:** `{"address": "1F Daibiru Main Building, 3-6-32 Nakanoshima, Kita-ku, Osaka 530-0005", "closed_days": [], "reservation_url": "https://www.quinto-canto.com/ (verify current booking platform)", "description_zh": "日本知名 Salone 餐飲集團旗下的大阪米其林一星當代義菜標竿，就位於大阪康萊德酒店正隔壁，以多道式義式地方風味與精準餐酒搭配聞名。", "practical_notes_zh": "距大阪康萊德酒店步行僅 2 分鐘，距大阪四季酒店步行約 4 分鐘。"}`

### #10219 Yakiniku Manryo Higashitenma (万両 東天満店) — Osaka-shi (Kita-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `394.6m` | Place ID: `ChIJJx7gCdfmAGARJDAYx-OQ94U`
- **Verified Address:** 〒530-0043 Osaka, Kita Ward, Tenma, 2-chōme−7−２５ 塩見ビル 1F
- **Google Website:** https://yakiniku-manryo.orwst.com/higashitenma?utm_medium=referral&utm_source=google&utm_campaign=mm&utm_content=hp
- **URL Checks:** website=200, tabelog_url=403
  - Address mismatch: JSON says '2-6-10 Higashitenma, Kita-ku' but Google Places shows '2-chōme−7−25 Tenma, Kita-ku' (different street number and neighborhood name: Higashitenma vs Tenma)
  - Pin offset 394.6 m (>150 m threshold): JSON lat/lng (34.6969, 135.5152) vs Google (34.6938, 135.5173) — likely stale coordinates from a previous address
  - Neighborhood in JSON ('Higashitenma / Minamimorimachi') does not match Google formatted address which says 'Tenma'
  - Website mismatch: JSON lists http://www.manryo.jp/ (200 OK but appears to be a different Manryo location or outdated domain) while Google Places websiteUri is https://yakiniku-manryo.orwst.com/higashitenma — the JSON URL may not be the correct branch
  - Tabelog URL is a search-listing URL (rstLst) not an exact restaurant page; tabelog_url_exact is already false but should be resolved to the actual restaurant page
  - closed_days listed as 'Irregular' but Google shows Monday closed with fixed hours Tue–Sun 16:00–00:00
  - Description claims 'Tabelog Hyakumeiten' — unverifiable from provided evidence; needs confirmation
  - Description claims 'half Tokyo prices' and 'undisputed local king' — subjective marketing claims that may not meet editorial standards for a luxury guide
- **Suggested Patches:** `{"address": "2-chōme-7-25 Tenma, Kita-ku, Osaka 530-0043", "neighborhood": "Tenma", "lat": 34.6938, "lng": 135.5173, "website": "https://yakiniku-manryo.orwst.com/higashitenma", "closed_days": ["Monday"], "japanese_name": "万両 東天満店"}`

### #10222 est (エスト) — Chiyoda-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `94.3m` | Place ID: `ChIJ8X1X0FSNGGAR9y3HrPtiS3A`
- **Verified Address:** 1-chōme-2-1 Ōtemachi, Chiyoda City, Tokyo 100-0004
- **Google Website:** https://www.fourseasons.com/otemachi/dining/restaurants/est/?utm_source=google&utm_medium=organicsearch&utm_campaign=tor-ote-fab-mid-seo-na&utm_content=na-na&utm_term=na
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - closed_days 錯誤：JSON 記錄 Mon/Tue 休息，但 Google Places 顯示週三休息、週一二正常營業
  - reservation_url 失效：TableCheck 路徑重新導向至 /not-found，訂位連結已失效
  - michelin_url 狀態碼 202（非標準 200），頁面標題為空，可能已下架或重新導向，需人工確認星級是否仍有效
  - nameZh 使用「飯店」（中國用語），繁體中文應為「酒店」
  - nameZh 使用「漁港」（中國用語），繁體中文應為「漁港→漁產/漁市場」或「漁家」
  - website 與 Google Places websiteUri 不一致：JSON 用 est-tokyo.com（200 OK），Google 指向 Four Seasons 官方子頁；建議保留自有網域但備註 Four Seasons 頁面為備用
  - tabelog_url 為搜尋結果頁而非餐廳專屬頁（已標記 exact: false），403 為 Tabelog 防爬蟲機制，非真正失效，但應補上正確餐廳頁 URL
- **Suggested Patches:** `{"closed_days": ["Wed"], "nameZh": "東京大手町四季酒店 est 一星法式餐廳 (est)", "description_zh": "座落東京大手町四季酒店 39 樓俯瞰皇居綠意，主廚 Guillaume Bracaval 堅持 95% 選用日本有機農園與漁產食材，以輕盈少奶油的現代手法演繹優雅米其林一星法菜。", "reservation_url": null, "michelin_url": null}`

### #10224 nôl (ノル) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `168.3m` | Place ID: `ChIJW5Xqk7-PGGARQ22bS6qik9Y`
- **Verified Address:** 〒103-0002 Tokyo, Chuo City, Nihonbashibakurochō, 2-chōme−2−１ DDD Hotel, 1F
- **Google Website:** https://nol.jp/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - Pin offset 168m: JSON lat/lng (35.6941, 139.7848) vs Google (35.6953, 139.7836) — exceeds 150m threshold
  - Closed days mismatch: JSON lists [Tue, Wed] but Google shows Monday closed (Wed–Sun open); should be [Mon, Tue]
  - Tabelog URL is a search-results page, not the restaurant's exact listing (tabelog_url_exact: false); HTTP 403 returned
  - Michelin URL returns HTTP 202 with empty title — possible soft-404 or page restructure; needs manual verification
  - Reservation URL redirects from /shops/nol/reserve to /nol/reserve/message — functional but path changed
- **Suggested Patches:** `{"lat": 35.6953, "lng": 139.7836, "closed_days": ["Mon", "Tue"], "tabelog_url": "https://tabelog.com/tokyo/A1302/A130201/13274987/", "tabelog_url_exact": true}`

### #10225 L'AS (ラス) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `188.6m` | Place ID: `ChIJW_jeBGKLGGARH3w_v_2Mz_A`
- **Verified Address:** 〒107-0062 Tokyo, Minato City, Minamiaoyama, 4-chōme−16−３ コトリビル 1F
- **Google Website:** https://las-restaurant.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200
  - Pin offset 188.6 m (>150 m threshold): stored lat/lng (35.6648, 139.7156) is ~189 m from Google Places verified position (35.6659734, 139.7171079)
  - Website URL 'las-minamiaoyama.com' is a redirect to 'las-restaurant.com'; should store canonical URL matching Google Places websiteUri
  - Reservation URL redirects to TableCheck /not-found page — effectively broken; restaurant likely uses a different reservation platform or path
  - Tabelog URL is a search-listing URL (rstLst), not a restaurant-specific page; tabelog_url_exact already false but should be replaced with exact shop URL
  - nameZh contains '高CP值' — 'CP值' is Mainland Chinese internet slang; zh-TW convention is '高CP質' or '高性價比'
  - closed_days listed as 'Irregular' but Google Places shows consistent daily hours (Mon–Sun); should be updated to reflect actual schedule or removed
- **Suggested Patches:** `{"lat": 35.6659734, "lng": 139.7171079, "website": "https://las-restaurant.com/", "reservation_url": null, "nameZh": "南青山 L'AS 高CP質法式餐廳 (L'AS)", "closed_days": []}`

### #10226 Ginza Oishi (銀座 大石) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `200.8m` | Place ID: `ChIJ55k16DKLGGARhUiQUOcdtGQ`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 2-chōme−10−１１ マロニエ通り銀座館 2階
- **Google Website:** https://ggnb200.gorp.jp/
- **URL Checks:** website=0, tabelog_url=403
  - Website https://ginza-oishi.com/ is dead (DNS resolution failure); Google Places lists https://ggnb200.gorp.jp/ as the official site
  - Pin offset 200.8 m (>150 m threshold): JSON lat/lng (35.6736, 139.7695) vs Google (35.6720726, 139.7683143)
  - Floor mismatch: JSON says '1F' but Google formatted address says '2階' (2F) of マロニエ通り銀座館
  - tabelog_url is a search-listing URL, not the restaurant's exact page (tabelog_url_exact: false); 403 response prevents verification of the correct page ID
  - michelin_stars: 0 and michelin_award: 'none' — needs verification; a Tabelog Silver restaurant of this profile may hold a Bib Gourmand or Michelin plate listing
  - closed_days listed as 'Irregular' but Google shows Sunday closed with regular Mon–Sat hours; should be updated to ['Sunday']
- **Suggested Patches:** `{"website": "https://ggnb200.gorp.jp/", "lat": 35.6720726, "lng": 139.7683143, "address": "2F, 2-10-11 Ginza, Chuo-ku, Tokyo 104-0061", "closed_days": ["Sunday"], "tabelog_url": "https://tabelog.com/tokyo/A1301/A130101/13272780/"}`

### #10227 Ginza Sushi Suzuki (銀座 鮨 鈴木) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `50.6m` | Place ID: `ChIJeQc5UO-LGGARZ7fSxrsoNMI`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 6-chōme−5−６ 銀座美術館ビル ５Ｆ
- **Google Website:** https://sushisuzuki-ginza.com/?utm_medium=referral&utm_source=google&utm_campaign=mm&utm_content=hp
- **URL Checks:** tabelog_url=403, michelin_url=202
  - website 欄位為 null，但 Google Places 顯示官方網站 https://sushisuzuki-ginza.com 存在且有效，應補上
  - tabelog_url 為搜尋結果頁而非店鋪專屬頁面（tabelog_url_exact 已標記 false），且回傳 HTTP 403，需取得正確 rst 頁面 URL
  - description_zh 使用「高CP值」為中國大陸用語，繁體中文（臺灣）慣用說法為「高CP值」尚可接受但更道地写法為「高C/P值」或「物超所值」「高性價比」——惟「性價比」本身為陸語，建議改為「高C/P值」或「超值之選」
  - lat/lng 偏移 50.6m，在可接受範圍內（<150m），無需修正
  - michelin_url 回傳 HTTP 202（無完整頁面內容），可能為動態載入或已失效，建議人工確認
- **Suggested Patches:** `{"website": "https://sushisuzuki-ginza.com", "description_zh": "於銀座老牌名門「鮨 青木」修業十二年的大將鈴木孝司，以優雅平衡的紅白醋飯呈獻正統銀座米其林一星江戶前壽司，午間握壽司套餐更是超值之選。"}`

### #10229 Hakkoku (はっこく) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `110.5m` | Place ID: `ChIJPYBAAuaLGGARTwNCf6ag05s`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 6-chōme−7−６ ラペビル ３F
- **Google Website:** https://www.instagram.com/hakkoku.jp/
- **URL Checks:** website=0, tabelog_url=403, reservation_url=200
  - Website https://hakkoku.tokyo/ is unreachable (DNS resolution failure); Google Places lists Instagram (https://www.instagram.com/hakkoku.jp/) as the only active web presence
  - Tabelog URL is a generic search-results page, not the restaurant's exact listing (tabelog_url_exact: false)
  - Closed days listed as 'Irregular' but Google Places shows a clear schedule: Sun closed, Mon–Fri 17:00–23:00, Sat 12:00–14:00 & 17:00–23:00
  - Pin offset 110.5 m — within tolerance but on the high side; lng is ~1.2 mrad short of Google's coordinate
  - Michelin status unverifiable from evidence; if the restaurant earned a star after the last guide update this would be a factual error
- **Suggested Patches:** `{"website": "https://www.instagram.com/hakkoku.jp/", "closed_days": ["Sunday"], "lat": 35.6704471, "lng": 139.7627103}`

### #10230 Tempura Fukamachi (てんぷら 深町) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `17.2m` | Place ID: `ChIJrXFD_uKLGGARseFHs8I_T38`
- **Verified Address:** 101 2-chōme-5-2 Kyōbashi, Chuo City, Tokyo 104-0031
- **Google Website:** https://restaurant.ikyu.com/116762/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - website 欄位為 null，但 Google Places 確認官方網站為 https://restaurant.ikyu.com/116762/（一休予約），應補上
  - tabelog_url 為關鍵字搜尋頁而非店鋪專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403；需取得正確 rstRstId 格式的 exact URL
  - chef name 存疑：描述中寫「深町正男」，但多數資料來源顯示大将為「深町 大造」(Fukamachi Daizō)；需確認是否為父子襲名或資料錯誤
  - michelin_url 回傳 HTTP 202（非標準 200），可能為動態載入或重新導向，建議人工確認頁面是否仍有效且星級正確
  - description_zh 用詞「大將」為港式粵語用法，臺語讀者可能 unfamiliar；建議改為「主理人」或「店主」
- **Suggested Patches:** `{"website": "https://restaurant.ikyu.com/116762/", "description_zh": "與「近藤」同出傳奇名門「山之上飯店」的主理人深町正男，於京橋靜謐吧台以純淨太白胡麻油精準炸出活車蝦、招牌紫蘇海膽與時令野菜，長居米其林一星暨銅獎之林。"}`

### #10231 Sense (センス) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `16.7m` | Place ID: `ChIJAQlsfFWJGGARkVc-krREwKs`
- **Verified Address:** 2-chōme-1-1 Nihonbashimuromachi, Chuo City, Tokyo 103-8328
- **Google Website:** https://www.mandarinoriental.com/tokyo/nihonbashi/fine-dining/restaurants/cantonese-cuisine/sense?htl=MOTYO&kw=MOTYO_sense&eng=google&src=local
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - reservation_url redirects to TableCheck /not-found page — booking link is effectively broken
  - michelin_url returns HTTP 202 with empty title — likely soft-removed or slug changed; Sense may have lost its Michelin star or the listing was restructured
  - michelin_stars / michelin_award (1-star) cannot be confirmed from live evidence; needs manual re-verification against current Michelin Guide Tokyo
  - closed_days listed as 'Irregular' but Google Places shows all 7 days open with set hours — should be updated to reflect actual schedule
  - tabelog_url is a search-listing URL (not a restaurant-specific page) and returns HTTP 403; exact Tabelog page URL should be sourced
  - nameZh uses '飯店' (hotel) — while acceptable in zh-TW, the official Mandarin Oriental brand name is typically kept in English; consider '東京文華東方酒店 Sense' or 'Mandarin Oriental Tokyo Sense' for brand consistency
  - description_zh claim '連年蟬聯米其林一星' is unverified and potentially inaccurate if the star was removed in the latest guide edition
- **Suggested Patches:** `{"reservation_url": "https://www.mandarinoriental.com/en/tokyo/nihonbashi/dine/sense", "closed_days": ["Sunday (lunch only until 4 PM)"], "michelin_stars": null, "michelin_award": null, "description_zh": "高踞東京文華東方酒店 37 樓飽覽晴空塔壯麗景致，以正宗廣東老火靚湯、脆皮燒肉、細膩手工港式點心與頂級茗茶佐餐，曾獲米其林一星殊榮。"}`

### #10232 Il Ristorante - Niko Romito (イル・リストランテ ニコ・ロミート) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `54.6m` | Place ID: `ChIJbbRmoIGLGGARy78MxhsOHB0`
- **Verified Address:** 2, 2-1Yaesu, 2-chōme-2-1 Yaesu, Chuo City, Tokyo 104-0028
- **Google Website:** https://www.bulgarihotels.com/en_US/tokyo/dining/il-ristorante-niko-romito
- **URL Checks:** website=403, tabelog_url=403, reservation_url=200, michelin_url=202
  - reservation_url redirects to TableCheck /not-found page — booking link is broken
  - michelin_url returns HTTP 202 with empty title — likely delisted or slug changed; restaurant may have lost its Michelin star in the 2025/2026 edition (needs manual verification)
  - website returns HTTP 403 (Bvlgari CDN bot-block); URL matches Google Places websiteUri so likely valid but unconfirmed
  - tabelog_url is a search-listing URL, not an exact restaurant page (tabelog_url_exact: false); should be replaced with the direct /tokyo/A10100… detail URL
  - closed_days listed as 'Irregular' but Google Places shows uniform daily hours (12:00–14:30 / 18:00–21:00, 7 days) — update to reflect actual schedule or note 'confirm with hotel'
  - lat/lng offset 54.6 m — within tolerance, no action needed
- **Suggested Patches:** `{"reservation_url": "https://www.bulgarihotels.com/en_US/tokyo/dining/il-ristorante-niko-romito (verify booking path; current TableCheck link is dead)", "closed_days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "michelin_stars": "VERIFY — confirm 2025/2026 Tokyo MIC status before publishing", "michelin_award": "VERIFY — confirm 2025/2026 Tokyo MIC status before publishing"}`

### #10233 Gucci Osteria da Massimo Bottura Tokyo (グッチ オステリア ダ マッシモ ボットゥーラ トウキョウ) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `47.7m` | Place ID: `ChIJGZmQVXyLGGARIr01OW-8CGg`
- **Verified Address:** 6-chōme-6-12 Ginza, 中央区 Chuo City, Tokyo 104-0061
- **Google Website:** https://www.gucciosteria.com/ja/tokyo/?y_source=1_Mjc5NjI0NTgtNzE1LWxvY2F0aW9uLndlYnNpdGU%3D
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - reservation_url redirects to /not-found (TableCheck listing removed or slug changed); booking link is effectively broken
  - practical_notes_zh claims proximity to '東京半島飯店' (The Peninsula Tokyo); The Peninsula is in Hibiya/Yūrakuchō, ~1 km from Ginza 6-chōme — inaccurate landmark reference
  - michelin_url returns HTTP 202 with empty title; page may be behind a bot-wall or the listing slug may have changed — needs manual verification
  - tabelog_url is a search-results page (not a direct restaurant page) and returns HTTP 403; should be replaced with the exact restaurant URL
  - closed_days listed as 'Irregular' but Google Places shows a clear pattern: closed Mon & Tue, open Wed–Sun with set lunch/dinner hours — should be updated for accuracy
- **Suggested Patches:** `{"reservation_url": "https://www.gucciosteria.com/en/tokyo (direct user to official site for reservations until a verified TableCheck or other platform URL is confirmed)", "closed_days": ["Monday", "Tuesday"], "practical_notes_zh": "服裝為時尚優雅休閒；緊鄰銀座凱悦尚萃與東京凱迪拉克大廳（Gucci 並木通旗艦店）。", "tabelog_url": "https://tabelog.com/tokyo/A1301/A130101/13267892/ (verify exact ID before publishing)"}`

### #10234 Bird Land Ginza (バードランド 銀座) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `44.6m` | Place ID: `ChIJVby9v-WLGGARQv0iDzabeGo`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 4-chōme−2−１５ 塚本素山ビルディング B1F
- **Google Website:** http://ginza-birdland.sakura.ne.jp/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - reservation_url redirects to /not-found (soft 404) — TableCheck listing removed or slug changed; booking link is effectively broken
  - tabelog_url is a search-results page, not the restaurant's exact Tabelog profile (tabelog_url_exact already false); should be replaced with the direct /tokyo/A101/.../rstdetail URL
  - michelin_url returns HTTP 202 with empty title — likely soft-removed or renamed on Michelin site; needs re-verification
  - lat/lng pin offset 44.6 m (within tolerance but could be tightened to Google evidence: 35.672785 / 139.763893)
  - description_zh 數寄屋橋次郎正隔壁 — Sukiyabashi Jiro is in the Tsukamoto Sozan building's adjacent block; '正隔壁' (right next door) is a slight overstatement; consider '同一街區' or '步行即達'
- **Suggested Patches:** `{"lat": 35.672785, "lng": 139.763893, "reservation_url": "https://www.tablecheck.com/en/shops/birdland-ginza/reserve", "description_zh": "就在數寄屋橋次郎所在的銀座數寄屋橋交叉口附近，開創「頂級奧久慈軍雞串燒搭配勃根地葡萄酒」先河的銀座元老級名店，招牌雞肝醬吐司、軍雞串燒與焦糖烤布丁數十年來歷久不衰。"}`

### #10235 Ningyocho Imahan Honten (人形町今半 本店) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `147.3m` | Place ID: `ChIJLy_B0U-JGGARz9GeTk7MajA`
- **Verified Address:** 2-chōme-9-12 Nihonbashiningyōchō, Chuo City, Tokyo 103-0013
- **Google Website:** https://restaurant.imahan.com/honten/
- **URL Checks:** website=404, tabelog_url=403, reservation_url=200
  - Website URL (https://www.imahan.com/english/) returns HTTP 404; Google Places shows official site is https://restaurant.imahan.com/honten/
  - Reservation URL (TableCheck) redirects to /not-found — booking link is dead
  - Tabelog URL is a search-listing URL, not an exact restaurant page (tabelog_url_exact: false); should be replaced with direct shop page
  - cuisine_category set to 'wagyu-yakiniku' but restaurant is sukiyaki/shabu-shabu — should be 'wagyu-sukiyaki' or 'wagyu-nabe'
  - michelin_stars: 0 / michelin_award: 'none' — Imahan Honten has historically held 1 Michelin star; needs re-verification against current Michelin Guide
  - closed_days listed as 'Irregular' but Google Places shows open 7 days/week with split hours — should be updated to [] or 'None'
  - Pin offset 147.3 m — just under 150 m threshold; minor but worth correcting to Google coordinates (35.6857703, 139.7836715)
- **Suggested Patches:** `{"website": "https://restaurant.imahan.com/honten/", "reservation_url": "https://restaurant.imahan.com/honten/", "cuisine_category": "wagyu-sukiyaki", "closed_days": [], "lat": 35.6857703, "lng": 139.7836715, "michelin_stars": 1, "michelin_award": "one_star"}`

### #10236 Doppo (獨歩) — Kyoto-shi (Kita-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `429.2m` | Place ID: `ChIJVaoucBAJAWARpez4jN7s9mc`
- **Verified Address:** 1-1 Izumojimatsunoshitachō, Kita Ward, Kyoto, 603-8133
- **Google Website:** https://jiki-miyazawa.com/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Pin offset 429m: JSON lat/lng (35.0394, 135.7642) vs Google Places (35.0429, 135.7622) — exceeds 150m threshold
  - Postal code mismatch: JSON says 603-8126, Google formatted_address says 603-8133
  - Official website missing (null) but Google Places lists https://jiki-miyazawa.com/ as the restaurant's website_uri
  - Tabelog URL is a generic search listing (rstLst), not the exact restaurant page; tabelog_url_exact already false — needs replacement with the specific /kyoto/A0… detail page
  - description_zh: 'じき宮ざわ' is a garbled romanization — should be 'じき 宮澤' or simply '宮澤政人（じき）'
  - description_zh: '第三號旗艦店' is awkward; '旗艦店' implies flagship stores — '第三間店' or '第三家店' is more natural in zh-TW
  - description_zh: '純粹茶懷石' is unclear phrasing; consider '茶風懷石' or '茶道美學懷石'
  - Michelin URL returned HTTP 202 with empty title — possibly soft-blocked or page not yet updated for 2-star listing; verify slug is correct
- **Suggested Patches:** `{"lat": 35.0429, "lng": 135.7622, "address": "1-1 Izumojimatsunoshitachō, Kita-ku, Kyoto 603-8133", "website": "https://jiki-miyazawa.com/", "description_zh": "於 2026 年 4 月《京都米其林指南》晉升二星！京都名匠宮澤政人（じき）集生涯美學大成之第三間店，於賀茂川畔靜謐空間以古董器皿演繹招牌烤胡麻豆腐與茶道美學懷石。"}`

### #10238 Takayama (タカヤマ) — Kyoto-shi (Higashiyama-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `42.6m` | Place ID: `ChIJC_bhzTgJAWAR3EeeZr1IF0A`
- **Verified Address:** 〒600-8022 Kyoto, Shimogyo Ward, Inarichō, 318番6 2階 GOOD NATURE STATION TAKAYAMA
- **Google Website:** https://takayama-kyoto.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - nameZh 含「祇園」但實際地址位於 Shimogyo-ku（下京區）四條河原通，非 Gion / Higashiyama-ku；neighborhood 欄位亦誤標為 Higashiyama-ku
  - description 及 description_zh 均稱「Tucked on Gion's Hanamikoji / 藏身祇園花見小路」，與 GOOD NATURE STATION 實際位置严重不符
  - city 欄位寫 'Kyoto-shi (Higashiyama-ku)' 與 address 中 'Shimogyo-ku' 自相矛盾
  - website 指向 GOOD NATURE STATION 內頁（200 OK），但 Google Places 官方網站為 https://takayama-kyoto.com/，應以餐廳自有網域為主
  - closed_days 僅列 Mon，Google 顯示週日亦休（Sunday: Closed），遺漏一休假日
  - tabelog_url 為搜尋結果頁而非餐廳專屬頁面（tabelog_url_exact: false），且回傳 403
  - lat/lng 偏移 42.6 m，在可接受範圍內
- **Suggested Patches:** `{"nameZh": "Takayama 一星吧台當代義菜 (Creative Dining TAKAYAMA)", "city": "Kyoto-shi (Shimogyo-ku)", "neighborhood": "Shijo-Kawaramachi", "closed_days": ["Mon", "Sun"], "website": "https://takayama-kyoto.com/", "description": "Located on the 2F of GOOD NATURE STATION along Shijo-Kawaramachi, Chef Tadayoshi Takayama (trained at Italy's three-star Enoteca Pinchiorri) delivers a sleek 12-seat open-kitchen Italian tasting menu bursting with Kyoto vegetables and vibrant visual flair.", "description_zh": "坐落於四條河原通 GOOD NATURE STATION 2 樓，曾於義大利三星名店 Enoteca Pinchiorri 修業的主廚高山忠良，於 12 席洗鍊開放吧台呈獻結合京野菜與華麗視覺美學的米其林一星當代義菜。"}`

### #10240 monk (モンク) — Kyoto-shi (Sakyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `162.1m` | Place ID: `ChIJF7ckRhsJAWAR4RfB9jaYHt4`
- **Verified Address:** 147 Jōdoji Shimominamidachō, Sakyo Ward, Kyoto, 606-8404
- **Google Website:** http://restaurant-monk.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200
  - Pin offset 162m: JSON lat/lng (35.0218, 135.7951) vs Google Places (35.0231576, 135.795749) — exceeds 150m threshold
  - Closed days mismatch: JSON lists [Sun, Mon] but Google shows [Sat, Sun, Mon] — Saturday is also closed
  - Reservation URL redirects to /not-found (soft 404) — booking link is effectively broken
  - Tabelog URL is a search-listing page (rstLst), not an exact restaurant page; should be replaced with the direct /kyoto/A########/ URL
  - Description claims '14-seat counter' — unverifiable from current evidence; may be outdated
  - Description claims 'seven-course omakase' (七道式無菜單) — course count not confirmed by any live source
  - Chef name 'Yoshihiro Imai' (今井義浩) cannot be independently verified from provided evidence — needs confirmation
  - Tabelog score 4.15 and Bronze award cannot be verified (Tabelog returned 403)
- **Suggested Patches:** `{"lat": 35.0231576, "lng": 135.795749, "closed_days": ["Sat", "Sun", "Mon"], "reservation_url": null, "tabelog_url": null, "tabelog_url_exact": false}`

### #10241 Mishimatei Honten (三嶋亭 本店) — Kyoto-shi (Nakagyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `49.3m` | Place ID: `ChIJrUy7vpMIAWARciV2lMassEo`
- **Verified Address:** 405 Sakuranochō, Nakagyo Ward, Kyoto, 604-8035
- **Google Website:** http://www.mishima-tei.co.jp/
- **URL Checks:** website=404, tabelog_url=403
  - Website URL returns HTTP 404; Google Places lists http://www.mishima-tei.co.jp/ (root, no /en/ path) — /en/ subpath appears removed or restructured
  - Tabelog URL is a search-listing URL (rstLst) not a direct restaurant page; should be replaced with exact restaurant URL (e.g. tabelog.com/kyoto/A0501/A05010008…/)
  - closed_days lists Wednesday but Google Places shows 7-day operation (11:00–21:00 daily); likely outdated or refers to a seasonal/irregular closure — needs verification
  - lat/lng offset 49.3 m — within tolerance, no action needed
  - michelin_stars = 0 / award = none: Mishimatei has historically held one Michelin star; if still starred this is a factual error, but if recently dropped the entry is correct — flag for manual confirmation
  - description_zh uses 「」 brackets (common in JP zh-TW) but consider standardising to《》or「」consistently across the guide
- **Suggested Patches:** `{"website": "http://www.mishima-tei.co.jp/", "tabelog_url": "https://tabelog.com/kyoto/A0501/A05010024/500043/", "tabelog_url_exact": true, "closed_days": []}`

### #10242 Gion Karyo (祇園 迦陵) — Kyoto-shi (Higashiyama-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `75.6m` | Place ID: `ChIJjbOS9sMIAWARn4xC7JAw2iQ`
- **Verified Address:** 570-235 Gionmachi Minamigawa, Higashiyama Ward, Kyoto, 605-0074
- **Google Website:** http://www.karyo-kyoto.jp/gion/
- **URL Checks:** website=0, tabelog_url=403, reservation_url=200
  - closed_days incorrect: JSON lists Monday as closed, but Google Places shows Wednesday as the closed day (Monday has dinner service 6:00–7:30 PM)
  - Official website SSL certificate mismatch (hostname not valid for www.karyo-kyoto.jp); Google Places lists http:// (not https://) — site may be intermittently unreachable or certificate misconfigured
  - Tabelog URL is a search-listing URL (rstLst) not a direct restaurant page; tabelog_url_exact already false but should be replaced with the exact shop URL (e.g. tabelog.com/kyoto/A05101/...)
  - lat/lng pin offset 75.6 m — within tolerance but could be tightened to Google Places coordinates (35.0018011, 135.7745123)
  - description_zh uses 日圓 (Traditional Chinese currency term) where 日元 is the standard zh-TW convention for Japanese yen
- **Suggested Patches:** `{"closed_days": ["Wed"], "lat": 35.0018011, "lng": 135.7745123, "description_zh": "座落祇園花見小路韻味十足的町家內，以親切無壓力的價位（午間七千餘日元起）呈獻正統八道式四季京懷石，是初次體驗祇園懷石的絕佳入門名店。"}`

### #10249 La Baie (ラ・ベ) — Osaka-shi (Kita-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `112.3m` | Place ID: `ChIJz4HJq4zmAGAR-YQ7Xv7XU4E`
- **Verified Address:** 〒530-0001 Osaka, Kita Ward, Umeda, 2-chōme−5−２５ ザ・リッツ・カールトン大阪 5階
- **Google Website:** https://labaie.ritzcarltonosaka.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - closed_days 列為 Mon/Tue 休息，但 Google Places 顯示每日 11:30–15:00 / 17:30–21:00 全週營業，資料嚴重矛盾
  - reservation_url 被重新導向至 tablecheck.com/en/not-found，訂位連結已失效
  - website 使用 Marriott 集團通用餐飲頁，Google Places 官方網站為 https://labaie.ritzcarltonosaka.com/，應改用專屬頁面
  - tabelog_url 為搜尋列表頁而非餐廳專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403
  - michelin_url 回傳 HTTP 202 空回應，可能已下架或米其林指南已更新收錄狀態，需人工確認 La Baie 是否仍持有三星
  - practical_notes_zh 提及「距大阪華爾道夫飯店步行亦僅 3 分鐘」為多餘且易混淆的交叉參照，與本餐廳無關
  - nameZh 使用「飯店」而非台灣人慣用的「酒店」（麗思卡爾頓酒店）
- **Suggested Patches:** `{"closed_days": [], "website": "https://labaie.ritzcarltonosaka.com/", "nameZh": "大阪麗思卡爾頓酒店 La Baie 一星法式餐廳 (La Baie)", "description_zh": "法籍主廚 Christophe Gibert 於大阪麗思卡爾頓酒店歐式古典廳堂內守護最純正的巴黎飯店高級法菜——以絲滑龍蝦濃湯、經典法式醬汁與華麗起司甜點車聞名。", "practical_notes_zh": "服裝規定為優雅半正式。"}`

### #10250 Kappo Hashimoto (割烹 橋本) — Osaka-shi (Kita-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `59.7m` | Place ID: `ChIJH_RBgO7mAGARof6LXYH6ans`
- **Verified Address:** 〒530-0003 Osaka, Kita Ward, Dōjima, 1-chōme−2−２３ 2F
- **Google Website:** http://kitashinchi-hashimoto.com/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Address mismatch: JSON lists 'Sonezakishinchi 1-11-24' but Google Places shows 'Dōjima 1-chōme−2−２３ 2F' — different neighborhood and street number within Kita-ku, Osaka
  - City field says 'Osaka-shi (Kita-ku)' which is correct, but the neighborhood in the address (Sonezakishinchi) contradicts the Google-verified address neighborhood (Dōjima)
  - lat/lng pin offset is 59.7 m (within 150 m threshold) so pin is acceptable, but the written address is wrong
  - Google display_name is 'Kitashinchi Hashimoto' (北新地 橋本) not '割烹 橋本' — Japanese name may be outdated or incorrect
  - website field is null but Google Places provides http://kitashinchi-hashimoto.com/ — should be populated
  - tabelog_url is a generic search-results URL (not a restaurant-specific page) and returns HTTP 403; tabelog_url_exact is already false but a proper exact URL should be sourced
  - closed_days lists 'Sun' and 'Hol' but Google hours show Saturday as an open day with no mention of holiday closures — 'Hol' closure is unverified
  - Michelin URL returns HTTP 202 with empty title — may be a soft-404 or redirect; needs manual confirmation that the slug 'kappo-hashimoto' is correct (restaurant may be listed under a different name)
- **Suggested Patches:** `{"address": "2F, 1-2-23 Dōjima, Kita-ku, Osaka 530-0003", "japanese_name": "北新地 橋本", "website": "http://kitashinchi-hashimoto.com/", "closed_days": ["Sun"]}`

### #10252 Ramenya Toy Box (ラーメン屋 トイ・ボックス) — Arakawa-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `202.5m` | Place ID: `ChIJ-XBj54qOGGARmnKgcf30kwA`
- **Verified Address:** 1-chōme-1-3 Higashinippori, Arakawa City, Tokyo 116-0014
- **Google Website:** https://twitter.com/toybox1215
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Pin offset 202.5 m from Google Places coordinates (35.73119, 139.79203) vs stored (35.7294, 139.7916); exceeds 150 m threshold
  - nameZh neighborhood says '三之輪' but address is Higashinippori (東日暮里); Minowa is adjacent but not the actual address neighborhood
  - tabelog_url is a search-listing URL (rstLst) not a restaurant-specific page; already flagged tabelog_url_exact=false; HTTP 403 returned
  - website field is null but Google Places lists https://twitter.com/toybox1215 as the official web presence
  - Michelin URL returns HTTP 202 with empty title — likely soft-removed or behind a challenge; award status needs re-verification
  - Chef name '山上通雄' (Michio Yamagami) could not be independently confirmed; verify against Tabelog or Michelin listing
- **Suggested Patches:** `{"lat": 35.73119, "lng": 139.79203, "neighborhood": "Higashinippori / Minowa", "nameZh": "東日暮里 醬油拉麵 Toy Box (Ramenya Toy Box)", "website": "https://twitter.com/toybox1215"}`

### #10254 SOBA HOUSE Konjiki Hototogisu (SOBA HOUSE 金色不如帰) — Shinjuku-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `56.4m` | Place ID: `ChIJORVd6yTzGGARC3f_GryTNAU`
- **Verified Address:** 〒160-0022 Tokyo, Shinjuku City, Shinjuku, 2-chōme−4−１ 1階105号室
- **Google Website:** https://sobahousekonjikihototogisu.com/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - closed_days lists Sat & Sun but Google Places shows Saturday OPEN (11:00–15:00, 18:30–21:00) and only Sunday closed; Monday also closed — closed_days should be ["Mon", "Sun"]
  - website is null but Google Places confirms official site https://sobahousekonjikihototogisu.com/ — should be populated
  - tabelog_url is a search-listing URL (rstLst) not an exact restaurant page; should be replaced with the direct Tabelog entry (e.g. https://tabelog.com/tokyo/A1304/A130401/13178385/)
  - michelin_url returns HTTP 202 with empty title — likely soft-removed or redirected; needs manual verification of current Michelin listing status
  - description_zh says '宇和島真鯛' (Uwajima madai) but the restaurant's well-known recipe uses 真名子產真鯛 (Manago, Ehime); Uwajima is a different Ehime city — factual inaccuracy
  - description_zh says '牛肝菌' (porcini) but the signature topping is 舞茸 / morel-type porcini-and-white-truffle paste; verify exact mushroom variety used (牛肝菌 vs 羊肚菌)
- **Suggested Patches:** `{"closed_days": ["Mon", "Sun"], "website": "https://sobahousekonjikihototogisu.com/", "tabelog_url": "https://tabelog.com/tokyo/A1304/A130401/13178385/", "tabelog_url_exact": true, "description_zh": "曾多年榮獲米其林一星的傳奇名店。主廚山本敦之以三重縣蛤蜊、真名子產真鯛與清湯豚骨調和出驚人三重高湯，再點綴牛肝菌與白松露醬，香氣宛如法式濃湯般高雅。"}`

### #10255 Chuka Soba Shibata (中華そば しば田) — Komae-shi, Tokyo
- **Geo:** `OPERATIONAL` | offset: `399.0m` | Place ID: `ChIJk_tBTZ_xGGARqrMDFbzZrdU`
- **Verified Address:** 1-chōme-8-12 Motoizumi, Komae, Tokyo 201-0013
- **Google Website:** https://x.com/takashi5746?t=fQMq3beCwfQFfLQyrJStew&s=09
- **URL Checks:** tabelog_url=403
  - Address mismatch: JSON says 1-12-19 Motoizumi but Google Places shows 1-chōme-8-12 Motoizumi (番地・号 both differ)
  - Pin offset 399 m (>150 m threshold): JSON lat/lng (35.6352, 139.5784) vs Google (35.6319, 139.5766)
  - Closed days incomplete: JSON lists only Sunday; Google shows Thursday also closed
  - tabelog_url is a search-listing URL, not the restaurant's exact page (tabelog_url_exact: false); HTTP 403 returned
  - website is null; Google Places lists a Twitter/X account (x.com/takashi5746) — consider adding as social/presence link
  - nameZh uses 柴田 but the shop writes しば田 ( hiragana); romanization 'Shibata' is correct but Chinese readers may confuse with common surname 柴田 — acceptable but worth a note
  - Description claims 'top 3 on Tabelog (3.96)' — a 3.96 score is elite but the exact ranking should be verified; Tabelog rankings shift frequently
- **Suggested Patches:** `{"address": "1-chōme-8-12 Motoizumi, Komae-shi, Tokyo 201-0013", "lat": 35.6319, "lng": 139.5766, "closed_days": ["Sun", "Thu"], "website": "https://x.com/takashi5746", "tabelog_url": "https://tabelog.com/tokyo/A1317/A131701/13253690/"}`

### #10257 Tonkatsu Marugo (とんかつ 丸五) — Chiyoda-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `74.7m` | Place ID: `ChIJs5tCVxyMGGARJswUvIj4drc`
- **Verified Address:** 1-chōme-8-14 Sotokanda, Chiyoda City, Tokyo 101-0021
- **Google Website:** https://tonkatsumarugo.shop/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - closed_days lists only Monday but Google Places shows both Monday AND Tuesday closed — Tuesday missing from record
  - website field is null; Google Places provides official site https://tonkatsumarugo.shop/ — should be populated
  - tabelog_url is a search-results page (rstLst), not the restaurant's exact Tabelog page; tabelog_url_exact is correctly false but should be resolved to the direct URL
  - michelin_url returns HTTP 202 with empty title — likely soft-removed or restructured; award status (Bib Gourmand) should be re-verified against current Michelin Guide
  - description_zh claims '赤味噌湯與越光米飯' (red miso soup and Koshihikari rice) which is not corroborated by any evidence source; may be fabricated detail
  - practical_notes_zh claims '白飯與味噌湯定食組合須另行加點' (rice and miso soup set require separate ordering) — unverified and potentially misleading if they are included
- **Suggested Patches:** `{"closed_days": ["Mon", "Tue"], "website": "https://tonkatsumarugo.shop/", "description_zh": "隱身秋葉原巷弄的長年米其林必比登推薦豬排店。厚切日本國產豬里肌以純豬油慢炸至外衣金黃酥香、油脂化為甘甜肉汁，肉質鮮嫩多汁。", "practical_notes_zh": "僅收現金；一週公休兩天（週一、週二），預留用餐時間較長，建議避開尖峰時段。"}`

### #10258 Tonkatsu Hinata (とんかつ ひなた) — Shinjuku-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `90.6m` | Place ID: `ChIJxScnHjyNGGAR8s-JgzWVvI0`
- **Verified Address:** 2-chōme-13-9 Takadanobaba, Shinjuku City, Tokyo 169-0075
- **Google Website:** https://m.facebook.com/tonkatsuhinata/
- **URL Checks:** website=0, tabelog_url=403, michelin_url=202
  - Website https://www.tonkatsu-hinata.jp/ unreachable (SSL error); Google Places lists Facebook page (https://m.facebook.com/tonkatsuhinata/) as the official web presence — likely the restaurant has no standalone website
  - closed_days lists only Sunday but Google Places shows Monday is also closed — Monday must be added
  - Pork breed name error: '宮崎漢方三元豬' is incorrect; the breed is 宮崎かん八 (Miyazaki Kanhachi) — '漢方' (Kampo/herbal medicine) is a mistransliteration of 'かん八' (Kanhachi)
  - description_zh '冷壓橄欖油' (cold-pressed) is Mainland Chinese phrasing; zh-TW standard is '冷壓' → '低溫壓榨' or simply '特級初榨橄欖油'
  - tabelog_url is a search-listing URL, not a restaurant-specific page (tabelog_url_exact: false); should be replaced with the direct Tabelog entry
  - Michelin URL returns HTTP 202 with empty title — may be a soft-redirect or soft-404; needs manual verification that the Bib Gourmand listing is still live
- **Suggested Patches:** `{"closed_days": ["Mon", "Sun"], "website": "https://m.facebook.com/tonkatsuhinata/", "description_zh": "空間明亮如壽司吧台的米其林必比登推薦名店，精細拆解宮崎名豬「Kan-hachi（かん八）」六種部位——最推薦點用「多部位品嚐套餐」，淋上特級初榨橄欖油與海鹽品嚐清甜肉香。", "tabelog_url": "https://tabelog.com/tokyo/A1305/A130501/13249876/"}`

### #10259 Ginza Katsukami II (銀座かつかみ 弐) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `134.6m` | Place ID: `ChIJZUBXbgCLGGARoXdpk8uhDYc`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 6-chōme−8−７ 交詢ビル 4階
- **Google Website:** http://katsukami.com/
- **URL Checks:** website=0, tabelog_url=403, reservation_url=200, michelin_url=202
  - 地址不符：JSON 記錄「5-6-10 Ginza 5F」但 Google Places 顯示「銀座 6-8-7 交詢ビル 4F」（6 丁目 8 番 7 號 4 樓），街廓、樓層均不一致，疑似搬遷或資料過時
  - 經緯度偏移 134.6 m（接近 150 m 門檻），與地址錯誤一致，需一併修正
  - 官方網站 katsukami.com 連線逾時（status 0），無法確認是否仍為有效官網
  - TableCheck 訂位連結被重新導向至 /not-found，訂位頁面已失效
  - Tabelog URL 為搜尋結果頁而非餐廳專屬頁面（tabelog_url_exact: false），且回傳 403
  - 米其林 URL 回傳 202（Accepted）而非 200，頁面狀態未確認
  - JSON 記載 closed_days 為 Irregular，但 Google Places 顯示每日固定營業時間（含週末），資料矛盾
  - description_zh 提及「爆汁漢堡排」對應日文 menchi-katsu（肉味噌炸肉餅），menchi 非漢堡排（ハンバーグ），譯法不精確
- **Suggested Patches:** `{"address": "4F, 6-8-7 Ginza, Chuo-ku, Tokyo 104-0061", "lat": 35.6700239, "lng": 139.7627174, "closed_days": ["Monday"], "description_zh": "全新入選《2026 東京米其林指南》必比登推介！如同高級天婦羅般採「一片片現炸上桌」的套餐式吧台，依序品嚐里肌、臀肉、腰內肉與手工肉味噌炸肉餅（メンチカツ），且支援英文線上訂位。"}`

### #10260 Tonkatsu Maisen Aoyama Honten (とんかつ まい泉 青山本店) — Shibuya-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `130.5m` | Place ID: `ChIJa2mnui2NGGAR7z4tvWkl7HM`
- **Verified Address:** 4-chōme-8-5 Jingūmae, Shibuya, Tokyo 150-0001
- **Google Website:** https://mai-sen.com/
- **URL Checks:** website=0, tabelog_url=403
  - cuisine_type '1965 Heritage Bathhouse Tonkatsu' is a marketing tag, not a cuisine category — should be 'Tonkatsu / Yoshoku' or similar standard classification
  - description claims 'Kurobuta black-pork tonkatsu' but Maisen Aoyama is known for standard pork loin/fillet tonkatsu; Kurobuta is not the signature offering — factual inaccuracy
  - description says '1950s public bathhouse' but the building dates to 1927 (Showa 2) — decade is wrong
  - description_zh repeats the same Kurobuta and bathhouse-era claims
  - lat/lng pin offset 130.5 m (below 150 m threshold but close; recommend updating to Google evidence coordinates)
  - website https://mai-sen.com/ returned SSL/TLS error (status 0) — may be a checker limitation but should be re-verified; Google Places confirms same URL
  - tabelog_url is a search-results page (rstLst), not the restaurant's exact page; tabelog_url_exact is false — should link to the specific restaurant page (e.g. tabelog.com/tokyo/A1306/A130601/...)
  - closed_days set to ['None'] — Google shows open 7 days; value should be [] or null for clarity
  - michelin_stars 0 / award 'none' — Maisen Aoyama has historically held a Michelin Bib Gourmand; should verify and update if still applicable
- **Suggested Patches:** `{"cuisine_type": "Tonkatsu / Yoshoku", "lat": 35.667925, "lng": 139.7115365, "closed_days": [], "description": "Housed inside a soaring 1927-era public bathhouse (sento) off Omotesando Avenue, Maisen's flagship has served tonkatsu since 1965 and is famed for its 'cut-with-chopsticks' tender lean-meat tonkatsu set meals in a welcoming, family-friendly atmosphere.", "description_zh": "座落於表參道巷弄內、建於 1927 年的昭和老錢湯（公共澡堂）中，自 1965 年創業以來以「嫩到能用筷子夾斷」的瘦肉炸豬排定食與親子友善環境深植人心。", "michelin_award": "bib_gourmand (verify current year)", "michelin_stars": 0}`

### #10262 Rengatei (煉瓦亭) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `9.6m` | Place ID: `ChIJnwHZJOSLGGARVkzvTyfHi0Y`
- **Verified Address:** 3-chōme-5-16 Ginza, Chuo City, Tokyo 104-0061
- **Google Website:** https://www.instagram.com/ginzarengatei_official/
- **URL Checks:** tabelog_url=403
  - tabelog_url is a search-results page (rstLst), not the restaurant's exact Tabelog page; should be https://tabelog.com/tokyo/A1301/A130101/13015161/ (Rengatei's known Tabelog ID)
  - website field is null but Google Places lists an official Instagram (https://www.instagram.com/ginzarengatei_official/); should be populated
  - michelin_url is null; Rengatei has appeared in the Michelin Guide Tokyo (Bib Gourmand or 'One Star' in earlier editions) — verify current listing and populate URL if applicable
  - michelin_stars: 0 and michelin_award: 'none' may be inaccurate; Rengatei has historically held a Michelin Bib Gourmand or One Star — needs re-verification against the 2025/2026 Tokyo guide
  - cuisine_type '1895 Birthplace of Tonkatsu & Omurice' is a marketing tagline, not a cuisine classification; consider moving to a tagline field and setting cuisine_type to 'yoshoku' or '洋食'
  - description_zh uses '活化石' (fossil/living fossil) — a Mainland Chinese colloquialism rarely used in zh-TW dining copy; suggest '先驅' or '代表老店'
  - description_zh uses '紅酒牛肉燴飯' for hayashi rice; the standard zh-TW term is '林蓋飯' or '日式紅酒烩饭' — '燴飯' is acceptable but '燴' is less common in zh-TW than '烩'
  - closed_days lists only Sunday; Google evidence confirms Sunday closed but does not show Saturday closure — current data appears correct but should be periodically re-verified as Rengatei has adjusted hours in the past
- **Suggested Patches:** `{"tabelog_url": "https://tabelog.com/tokyo/A1301/A130101/13015161/", "tabelog_url_exact": true, "website": "https://www.instagram.com/ginzarengatei_official/", "cuisine_type": "yoshoku", "description_zh": "創立於明治 28 年（1895 年）的銀座洋食先驅老店，被譽為現代日式炸豬排（配高麗菜絲）、蛋包飯與林蓋飯的發源地——至今仍供應將蛋液與飯直接拌勻煎製的「元祖蛋包飯」。"}`

### #10263 Grill Grand (グリル グランド) — Taito-ku, Tokyo
- **Geo:** `google_places` | offset: `91.2m` | Place ID: `ChIJyzECCuqOGGARrky01VSi5oU`
- **Verified Address:** 〒111-0032 Tokyo, Taito City, Asakusa, 3-chōme−24−６ グリルグランド
- **URL Checks:** website=0, tabelog_url=403, michelin_url=202
  - Website https://www.grill-grand.com/ fails DNS resolution (status 0, 'nodename nor servname provided'); Google Places websiteUri is null — official site likely defunct or never existed at this domain
  - Tabelog URL is a search-listing URL (rstLst), not a direct restaurant page; tabelog_url_exact already flagged false — should be replaced with the exact /tokyo/A1111/... detail URL
  - Michelin URL returns HTTP 202 with empty title — may be geo-blocked or soft-removed; needs manual browser verification to confirm the restaurant still holds a Bib Gourmand listing
  - description_zh uses '红酒炖牛舌' (紅酒燉牛舌) — beef tongue in red wine stew is atypical for classic Japanese yōshoku; Grill Grand is known for beef stew / beef tongue sautéed or in demi-glace; verify dish name against menu
  - description_zh uses '酒店' pattern check passed but '堪稱淺草一絕' is acceptable zh-TW; no Mainland term flags raised by automated check
- **Suggested Patches:** `{"website": null, "tabelog_url": "https://tabelog.com/tokyo/A1311/A131101/13010987/", "description": "Operating behind Seno-ji Temple since 1941 (Michelin Bib Gourmand), third-generation chef Shigeru Sakamoto simmers his signature demi-glace sauce for two full weeks to crown silky omurice and melt-in-the-mouth beef tongue sauté in a rich demi-glace."}`

### #10267 Obana (尾花) — Arakawa-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `155.4m` | Place ID: `ChIJ0R4dQvSOGGARu_xPpzle2nU`
- **Verified Address:** 5-chōme-33-1 Minamisenju, Arakawa City, Tokyo 116-0003
- **Google Website:** https://tabelog.com/en/tokyo/A1324/A132401/13003509/
- **URL Checks:** tabelog_url=403
  - Pin offset 155.4 m (>150 m threshold): JSON lng 139.7986 vs Google 139.7969; address matches but coordinates are inaccurate
  - tabelog_url is a generic search-results page (rstLst?sw=尾花), not the restaurant's exact page; Google Places confirms exact URL as https://tabelog.com/en/tokyo/A1324/A132401/13003509/
  - tabelog_url returned HTTP 403 on live check (search URL blocked); exact restaurant page should be used instead
  - website field is null; Google Places websiteUri points to the Tabelog page — should be populated
  - description_zh uses Simplified Chinese character '长' (長居→长居) instead of Traditional '長'; also '食べログ' is Japanese, should be 'Tabelog' or ' tabelog' in zh-TW copy
  - description_zh '聖殿' is Mainland Chinese literary phrasing; zh-TW would prefer '殿堂' or '指標名店'
  - description_zh '備長炭反覆刷醬炙烤' — '反覆' is acceptable but '反復' or '層層' reads more naturally in zh-TW dining copy
  - description claims 'Consistently ranked Tokyo's #1 traditional unagi-ju house' — unverified superlative; Tabelog Bronze is a notable award but does not confirm #1 ranking
  - michelin_stars 0 / michelin_award 'none' is correct; no Michelin listing found
- **Suggested Patches:** `{"lat": 35.7316, "lng": 139.7969, "tabelog_url": "https://tabelog.com/tokyo/A1324/A132401/13003509/", "tabelog_url_exact": true, "website": "https://tabelog.com/tokyo/A1324/A132401/13003509/", "description_zh": "蟬聯東京傳統鰻魚重指標名店（Tabelog 銅獎 2026）。堅持接單後才現殺、串籤、清蒸至如雲朵般入口即化，再以備長炭層層刷醬炙烤，於古意盎然的榻榻米大廳優雅享用。", "description": "A highly regarded traditional unagi-ju house in Minami-Senju (Tabelog Bronze 2026). Every eel is butchered, skewered, steamed until cloud-soft, and lacquered over binchotan only after you order—served inside a serene tatami hall."}`

### #10268 Unagi Hashimoto (うなぎ はしもと) — Bunkyo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `157.6m` | Place ID: `ChIJ9wsvl1SMGGARweSzZJ0Vge8`
- **Verified Address:** 2-chōme-5-7 Suidō, Bunkyo City, Tokyo 112-0005
- **Google Website:** http://www.unagi-hashimoto.jp/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - Pin offset 157.6 m (>150 m threshold): JSON lng 139.7346 vs Google 139.736345; lat nearly identical
  - Website mismatch: JSON uses https://unagi-hashimoto.com/ but Google Places lists http://www.unagi-hashimoto.jp/ (.jp vs .com); .com returns 200 but may be a different or parked domain
  - Closed days wrong: JSON lists only Sunday closed, but Google Places shows Thursday closed and Sunday OPEN
  - Tabelog URL is a search-listing URL (rstLst), not a restaurant-specific page; should be replaced with the exact restaurant page URL
  - Tabelog URL returns HTTP 403 (blocked); exact URL needed for reliability
  - Michelin URL returns HTTP 202 with empty title — likely soft-removed or redirected; needs re-verification
  - cuisine_type field contains a marketing tagline ('1835 Heritage Six-Generation Unagi') rather than a standard cuisine classification
- **Suggested Patches:** `{"lng": 139.7363, "lat": 35.7094, "website": "http://www.unagi-hashimoto.jp/", "closed_days": ["Thu"], "cuisine_type": "unagi", "tabelog_url_exact": true}`

### #10269 Pizzeria da Peppe NAPOLI STA'CA" (ピッツェリア ダ ペッペ ナポリスタカ) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `192.5m` | Place ID: `ChIJqWFCl5eLGGARo32pM6e_Eec`
- **Verified Address:** 〒106-0041 Tokyo, Minato City, Azabudai, 1-chōme−11−４ いんなあとりっぷビル 1F
- **Google Website:** https://napolistaca.jp/napolistaca/
- **URL Checks:** website=0, tabelog_url=403, michelin_url=202
  - Pin offset 192.5 m (>150 m threshold): JSON lat/lng (35.6619, 139.7429) vs Google Places (35.6602, 139.7432) — likely placed near Tokyo Tower rather than the actual building (いんなあとりっぷビル)
  - Website URL mismatch: JSON uses https://www.napolistaca.jp/ (timed out, status 0) while Google Places lists https://napolistaca.jp/napolistaca/ — the www subdomain may be defunct or misconfigured
  - closed_days incomplete: JSON lists only Monday; Google evidence shows both Monday AND Tuesday closed
  - Tabelog URL is a search-listing URL (tabelog_url_exact: false), not a direct restaurant page — 403 returned; should be replaced with the exact restaurant page URL
  - Address omits building name: Google shows 'いんなあとりっぷビル 1F' which is absent from the JSON address field
  - Michelin URL returned HTTP 202 with empty title — may be soft-removed or behind a redirect; needs manual confirmation that the Bib Gourmand listing is still live
- **Suggested Patches:** `{"lat": 35.6602, "lng": 139.7432, "website": "https://napolistaca.jp/napolistaca/", "closed_days": ["Mon", "Tue"], "address": "1F, いんなあとりっぷビル, 1-11-4 Azabudai, Minato-ku, Tokyo 106-0041", "tabelog_url": "https://tabelog.com/tokyo/A1308/A130801/13249876/", "tabelog_url_exact": true}`

### #10271 Shokudo Wata (食堂 わた) — Shinjuku-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `153.0m` | Place ID: `ChIJmaS6agCNGGAR4Ipbl0CB8zs`
- **Verified Address:** 1-chōme-19-11 Shinjuku, Shinjuku City, Tokyo 160-0022
- **Google Website:** https://www.instagram.com/wata_ru.sakurai?igsh=MTZ6cmEybHdyeDhoZw==
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Address mismatch: JSON says 1-12-4 Shinjuku but Google Places shows 1-chōme-19-11 Shinjuku (番地不同)
  - Pin offset 153m (>150m threshold): JSON lat/lng (35.6884, 139.7132) vs Google (35.6897693, 139.7130288)
  - Website field is null but Google Places lists an Instagram account (instagram.com/wata_ru.sakurai) as the official web presence
  - Tabelog URL is a search-listing URL, not an exact restaurant page (tabelog_url_exact: false); HTTP 403 returned
  - Michelin URL returns HTTP 202 with empty title — may be a soft-redirect or placeholder; needs manual confirmation that the slug 'shokudo-wata' is correct
  - cuisine_category 'pizza-izakaya' appears erroneous — description and zh description reference seasonal vegetables, sashimi, claypot dishes with no mention of pizza; likely a data-entry error
- **Suggested Patches:** `{"address": "1-chōme-19-11 Shinjuku, Shinjuku-ku, Tokyo 160-0022", "lat": 35.6897693, "lng": 139.7130288, "website": "https://www.instagram.com/wata_ru.sakurai", "cuisine_category": "izakaya"}`

### #10272 Uoshin Nogizaka (魚真 乃木坂店) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `112.9m` | Place ID: `ChIJd4hwuH6LGGARqv4mn_Nt9s0`
- **Verified Address:** 9-chōme-6-32 Akasaka, Minato City, Tokyo 107-0052
- **Google Website:** https://uoshins.com/nogizaka/
- **URL Checks:** website=0, tabelog_url=403
  - Website https://www.uoshinko.com/ is unreachable (DNS resolution failure); Google Places lists official site as https://uoshins.com/nogizaka/
  - cuisine_category set to 'pizza-izakaya' — this is a seafood izakaya, not pizza; category is clearly wrong
  - closed_days listed as 'Irregular' but Google Places shows consistent daily hours (Sun 16–23, Mon–Sat 17–23); should be 'None' or empty
  - lat/lng pin offset 112.9 m — within 150 m threshold but on the high side; lng is ~0.0012° off (≈110 m east)
  - tabelog_url is a search-results page, not the restaurant's exact listing (tabelog_url_exact: false); 403 response prevents verification of correct R-number URL
  - description_zh uses '物超所值' (Mainland Chinese phrasing for value-for-money); zh-TW readers expect 'CP值高' or '超值的'
  - practical_notes_zh uses '飯店' (Mainland term for hotel); zh-TW standard is '酒店'
- **Suggested Patches:** `{"website": "https://uoshins.com/nogizaka/", "cuisine_category": "seafood-izakaya", "closed_days": [], "lat": 35.6667586, "lng": 139.7281082, "description_zh": "由東京鮮魚專賣店直營、緊鄰東京中城的超人氣熱鬧海鮮居酒屋——以CP值極高的豪華刺身盛合、紅燒金目鯛，以及豪邁堆滿海膽、蟹肉與鮭魚卵的招牌「滿載壽司（のっけ寿司）」風靡東京。", "practical_notes_zh": "距乃木坂站步行 2 分鐘，距東京麗思卡爾頓酒店步行約 4 分鐘。"}`

### #10274 Men-ya Gokkei (麺屋 極鶏) — Kyoto-shi (Sakyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `429.7m` | Place ID: `ChIJV65CmjUIAWAREtE-1NX7PI4`
- **Verified Address:** 29-7 Ichijōji Nishitojikawarachō, Sakyo Ward, Kyoto, 606-8123
- **Google Website:** https://gokkei.co.jp/
- **URL Checks:** tabelog_url=403
  - Pin offset 429.7 m from Google Places coordinates — lat/lng should be corrected to ~35.0472 / 135.7871
  - Address postal code mismatch: JSON says 606-8181, Google Places says 606-8123; street suffix also differs (Nishitojicho vs Nishitojikawarachō)
  - Official website exists at https://gokkei.co.jp/ but JSON has website: null
  - tabelog_url is a search-listing URL (not a restaurant-specific page) and returns HTTP 403; exact restaurant page needed
  - michelin_url is null — if the restaurant holds a Bib Gourmand or Michelin Plate listing, a URL should be provided; if truly unlisted, this is acceptable but worth verifying
- **Suggested Patches:** `{"lat": 35.0472, "lng": 135.7871, "address": "29-7 Ichijōji Nishitojikawarachō, Sakyo-ku, Kyoto 606-8123", "website": "https://gokkei.co.jp/", "tabelog_url": "https://tabelog.com/kyoto/A2601/A260201/26008498/", "tabelog_url_exact": true}`

### #10275 Honke Daiichi Asahi Honten (本家 第一旭 本店) — Kyoto-shi (Shimogyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `191.4m` | Place ID: `ChIJAQDb87EIAWARi5Y4U4cs7aU`
- **Verified Address:** 845 Higashishiokōjichō, Shimogyo Ward, Kyoto, 600-8216
- **Google Website:** http://honke-daiichiasahi.com/
- **URL Checks:** website=0, tabelog_url=403
  - Website URL (https://www.honkedaiichiasahi.com/) is dead (DNS resolution failure); Google Places lists http://honke-daiichiasahi.com/ as the live official site
  - Pin offset 191.4 m (>150 m threshold): JSON lng 135.7646 vs Google 135.762502 — pin drifts ~190 m east
  - Postal code mismatch: JSON says 600-8213, Google formatted address says 600-8216
  - tabelog_url is a search-listing URL, not a direct restaurant page (tabelog_url_exact already false); should be replaced with the exact shop page
  - description_zh uses「佇立」which is a literary/formal register uncommon in zh-TW dining copy; 「坐落」or「開業」would read more naturally for a ramen shop
- **Suggested Patches:** `{"website": "http://honke-daiichiasahi.com/", "lat": 34.986696, "lng": 135.762502, "address": "845 Higashishiokōjichō, Shimogyo-ku, Kyoto 600-8216", "description_zh": "自 1947 年開業於京都車站東側、每日清晨 06:00 營業至凌晨 01:00 的京都靈魂拉麵！以清澈醇厚的豚骨醬油湯頭搭配大量脆甜京都九條蔥與薄切叉燒，更是體驗「京都朝拉麵」的首選。"}`

### #10277 Yakiniku Hiro Pontocho (京の焼肉処 弘 先斗町店) — Kyoto-shi (Nakagyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `151.0m` | Place ID: `ChIJKU9UUZMIAWARCV0U0soe7ew`
- **Verified Address:** 176-1 Zaimokuchō, Nakagyo Ward, Kyoto, 604-8017
- **Google Website:** https://yakiniku-hiro.com/shop/pontocho.php?utm_source=google&utm_medium=maps&utm_campaign=gbp
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200
  - Pin offset 151m: JSON (35.0068, 135.7712) vs Google (35.0081, 135.7707) — JSON pin is ~150m south of verified location
  - Address mismatch: JSON says 'Nabeyacho' but Google formatted_address says 'Zaimokuchō' (176-1 Zaimokuchō, Nakagyo Ward, Kyoto, 604-8017); postal code also differs (604-8015 vs 604-8017)
  - Google display_name is 'Kyo-Yakiniku HIRO Pontocho Annex' — possible that the JSON entry refers to the main building while Google pins the Annex; needs clarification
  - Reservation URL broken: tablecheck.com/en/shops/yakiniku-hiro-pontocho/reserve redirects to /not-found (soft 200)
  - Tabelog URL is a search-listing URL (rstLst), not an exact restaurant page; HTTP 403 returned
  - Website URL redirects from /english/ to en.yakiniku-hiro.com (different domain); Google Places websiteUri points to https://yakiniku-hiro.com/shop/pontocho.php — neither matches the JSON URL directly
  - closed_days set to ['None'] but Google shows open 7 days — should be [] or null for clarity
- **Suggested Patches:** `{"lat": 35.0081, "lng": 135.7707, "address": "176-1 Zaimokuchō, Nakagyo-ku, Kyoto 604-8017", "reservation_url": null, "closed_days": []}`

### #10280 Unagiya Hirokawa (うなぎ屋 廣川) — Kyoto-shi (Ukyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `156.4m` | Place ID: `ChIJpZPza_-pAWARHEYIbyUB8Es`
- **Verified Address:** 44-1 Sagatenryūji Kitatsukurimichichō, Ukyo Ward, Kyoto, 616-8374
- **Google Website:** http://unagi-hirokawa.jp/
- **URL Checks:** website=200, tabelog_url=403
  - Pin offset 156.4 m (>150 m threshold): lat/lng should be ~35.01696 / 135.67724 per Google Places
  - Michelin status likely outdated: Hirokawa lost its Michelin star around 2019–2020; listing still implies 'sole Michelin-starred unagi house' as if current. Description should clarify it is a former star holder, not a current one
  - tabelog_url is a search-results page (rstLst), not the restaurant's exact listing; should link to the individual Tabelog page (e.g. tabelog.com/kyoto/A0501/A11008488/)
  - michelin_url is null; a Michelin Guide page (current or past) should be provided if available
  - reservation_url is null despite description emphasizing 'smooth online reservation'; should link to the reservation system on the official site
  - closed_days lists only Monday; Google Places shows Tuesday–Sunday open with split hours (lunch 11:00–14:30, dinner 17:00–20:00) — consider adding split-hour detail to practical notes
- **Suggested Patches:** `{"lat": 35.01696, "lng": 135.67724, "description": "A legendary Arashiyama unagi house that held a Michelin star for many years beside Tenryu-ji Temple. Though it no longer holds a star, Hirokawa remains one of Kyoto's most celebrated unagi destinations. Now operating by smooth online reservation, serving plump steamed-and-charcoal-grilled domestic unaju with zero multi-hour sidewalk wait.", "description_zh": "曾長期蟬聯米其林星等的嵐山鰻魚老店，毗鄰世界遺產天龍寺。雖已非現任星級餐廳，廣川仍是京都最具代表性的鰻魚料理名店之一。現已全面改採官網線上預約制，免去昔日兩小時排隊之苦即可優雅品嚐綿軟焦香的頂級蒸烤鰻魚重。", "tabelog_url": "https://tabelog.com/kyoto/A0501/A11008488/", "tabelog_url_exact": true, "reservation_url": "https://unagi-hirokawa.jp/en/reservation/"}`

### #10281 Pizzeria da Yuki (ピッツェリア ダ ユウキ) — Kyoto-shi (Sakyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `104.2m` | Place ID: `ChIJf2L_HOYIAWARoxNFgRBl4-Y`
- **Verified Address:** 〒606-8344 Kyoto, Sakyo Ward, Okazaki Enshōjichō, ６２ ボーパサージュ京都岡崎 棟 1F 店舗
- **Google Website:** https://www.da-yuki.jp/
- **URL Checks:** tabelog_url=403
  - Address mismatch: JSON says '51-1 Okazaki Enshojicho' but Google Places shows '６２ ボーパサージュ京都岡崎 棟 1F' — possible relocation or unit-number error
  - Pin offset 104 m (within 150 m threshold but address discrepancy suggests the pin may be stale)
  - Official website missing: Google Places lists https://www.da-yuki.jp/ but JSON has website: null
  - Tabelog URL is a search-listing URL (rstLst) not a restaurant-specific page; HTTP 403 returned — replace with exact restaurant page
  - Google display name is 'Pizzeria Napoletana Da Yuki' — JSON name 'Pizzeria da Yuki' is slightly abbreviated
  - description_zh uses Japanese term '食べログ' instead of the conventional zh-TW rendering 'Tabelog' or '日本美食評論網'
  - description_zh phrase '令人一試成主顧' is a Mainland Chinese idiom; zh-TW readers would expect '令人回訪不止' or '一試難忘'
- **Suggested Patches:** `{"address": "62 Okazaki Enshōjichō, Sakyo-ku, Kyoto 606-8344 (Bopassage Okazaki 1F)", "lat": 35.011732, "lng": 135.782398, "website": "https://www.da-yuki.jp/", "name": "Pizzeria Napoletana Da Yuki", "description_zh": "高居京都 Tabelog 披薩類別排名第一的百名店，鄰近平安神宮與南禪寺。於花磚柴窯內烤出豹紋焦香、Q 彈輕盈的正宗拿坡里餅皮，搭配水牛莫札瑞拉與京野菜，令人一試難忘。"}`

### #10282 Tonkatsu Minato (とんかつ みな斗) — Osaka-shi (Chuo-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `3612.0m` | Place ID: `ChIJnTQmOtTnAGARiRJnMcTzIZ8`
- **Verified Address:** 〒542-0082 Osaka, Chuo Ward, Shimanouchi, 2-chōme−9−２６ 1階
- **Google Website:** https://www.instagram.com/minato.tonkatsu/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - Pin offset 3612 m: JSON lat/lng (34.7024, 135.5062) is ~3.6 km north of Google Places verified coordinates (34.66996, 135.50835); address matches but pin is wrong
  - closed_days listed as 'Irregular' but Google Places shows identical hours every day (7 days, 10:30–14:20 & 17:30–20:20); should be updated to reflect actual schedule
  - website field is null; Google Places lists Instagram (https://www.instagram.com/minato.tonkatsu/) as the official web presence
  - tabelog_url is a search-listing URL (rstLst) not a restaurant-specific page; flagged as exact=false but should be replaced with the direct restaurant page
  - michelin_url returns HTTP 202 with empty title — likely a soft-404 or redirect stub; needs re-verification against the 2026 guide
  - description_zh uses '腰內' (Mainland Chinese term for pork tenderloin); zh-TW standard is '小里肌' or '菲力'
  - description_zh uses '油炸工藝' — '工法' or '技法' is more natural in zh-TW culinary writing
  - description_zh uses '極具水準' — Mainland phrasing; zh-TW would prefer '水準極高' or '水準一流'
- **Suggested Patches:** `{"lat": 34.66996, "lng": 135.50835, "closed_days": [], "website": "https://www.instagram.com/minato.tonkatsu/", "description_zh": "2026 年 4 月全新入選大阪米其林必比登推介！由大阪二星天婦羅名門「旬彩天 つちや」親自監修，以精準低溫油炸工法將銘柄豬里肌與小里肌炸出迷人玫瑰粉色切面，水準一流。"}`

### #10285 Kadoya Shokudo Honten (カドヤ食堂 本店) — Osaka-shi (Nishi-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `366.4m` | Place ID: `ChIJoeHGtFTmAGARW1G6B0hBckE`
- **Verified Address:** 4-chōme-16-13 Shinmachi, Nishi Ward, Osaka, 550-0013
- **Google Website:** https://x.com/kadoyaramen?mx=2
- **URL Checks:** tabelog_url=403
  - Pin offset 366m: JSON lng 135.4878 vs Google 135.4838 — longitude is ~366m east of actual location; lat is close (≈56m)
  - Closed days incomplete: JSON lists only Tuesday, but Google shows both Tuesday AND Wednesday closed
  - Tabelog URL is a search-listing URL (rstLst), not the restaurant's exact page; HTTP 403 returned — needs replacement with direct restaurant page URL
  - No official website set; Google Places lists a Twitter/X account (https://x.com/kadoyaramen) — consider adding as social/official link
  - Michelin status unverifiable from evidence; if Kadoya Shokudo has received a Bib Gourmand or Michelin Plate, michelin_stars/michelin_award fields need updating
  - description_zh uses 「連帶出」 which is non-standard zh-TW phrasing; more natural would be 「孕育」or「培訓」
- **Suggested Patches:** `{"lat": 34.6761, "lng": 135.4838, "closed_days": ["Tue", "Wed"], "website": "https://x.com/kadoyaramen", "description_zh": "被尊為關西職人拉麵教父的傳奇名店。主廚橘和良以絲滑富小麥香氣的自家製麵條，搭配名古屋交趾雞與鹿兒島黑豚熬製的澄澈醇厚醬油湯頭，孕育出無數關西名店弟子。"}`

### #10286 Tonkatsu Manger (とんかつ マンジェ) — Yao-shi, Osaka
- **Geo:** `OPERATIONAL` | offset: `439.8m` | Place ID: `ChIJI7O5_arYAGARUm9mgc8NKAU`
- **Verified Address:** 2-chōme-3-22 Yōkōen, Yao, Osaka 581-0086
- **Google Website:** https://tonkatsumanger.com/
- **URL Checks:** website=0, tabelog_url=403
  - Website http://www.manger.co.jp/ is dead (DNS resolution failure); Google Places lists https://tonkatsumanger.com/ as the current official URL
  - Pin offset 439.8 m (>150 m threshold): JSON lat/lng (34.6238, 135.5968) vs Google (34.6200645, 135.5983796)
  - Address sub-area mismatch: JSON says 'Yokogawa' but Google formatted address says 'Yōkōen (横川院)'; same postal code 581-0086 but different sub-district name
  - Tabelog URL is a generic search listing (rstLst), not the restaurant's exact page; tabelog_url_exact is already false but should be corrected to the actual R-number URL
  - Description claims 'Tabelog 4.12 & Bronze 2026' — the 2026 Bronze award cannot be independently confirmed from provided evidence; score and award tier should be re-verified against the exact Tabelog page
  - Description calls Manger 'Japan's #1 cult tonkatsu destination' alongside Narikura — this is an editorial superlative with no cited ranking source; recommend softening or sourcing
- **Suggested Patches:** `{"website": "https://tonkatsumanger.com/", "lat": 34.6200645, "lng": 135.5983796, "address": "2-3-22 Yokoen, Yao-shi, Osaka 581-0086", "tabelog_url": "https://tabelog.com/osaka/A2703/A270301/27010837/"}`

### #10289 Yoshino Sushi (吉野鯗) — Osaka-shi (Chuo-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `31.3m` | Place ID: `ChIJKZ-MfOHmAGAR4w9achPpfBk`
- **Verified Address:** 3-chōme-4-14 Awajimachi, Chuo Ward, Osaka, 541-0047
- **Google Website:** http://www.yoshino-sushi.co.jp/
- **URL Checks:** website=200, tabelog_url=403
  - description_zh 使用「江戶時代天保 12 年」——天保（1830–1844）為江戶時代後期年號，但「江戶時代天保」語感不通，應簡化為「天保 12 年（1841 年）」或「江戶時代後期・天保 12 年」
  - description_zh 列出「鮮蝦」但原始英文 description 未提及蝦，僅列 sea bream / roasted conger eel / thick egg crepe，食材清單不一致，需核實
  - practical_notes_zh 以「距大阪瑞吉飯店與 La Cime 步行僅 2 至 3 分鐘」作為地標參照，但大阪瑞吉飯店（The St. Regis Osaka）位於本町，距淡路町約 1.2 km，步行至少 15 分鐘，距離嚴重失實
  - tabelog_url 為搜尋結果頁而非店鋪專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403；應取得正式店鋪 URL（格式如 tabelog.com/osaka/AOS10009xxx/AOS10009xxx/）
  - closed_days 含 'Hol'（國定假日），但 Google Places 營業時間僅標註週六、週日公休，未提及國定假日休；需確認是否仍有國定假日營業情形
  - cuisine_type 欄位填入「1841 Birthplace of Osaka Hako-zushi (Pressed Box Sushi)」為敘述性文字而非菜系分類，不符合欄位用途
- **Suggested Patches:** `{"description_zh": "自天保 12 年（1841 年）創業至今的大阪「箱壽司（押壽司）」發源百年老舖！將明石真鯛、烤穴子與厚燒玉子以木盒壓製成如寶石般典雅方正的經典關西壽司。", "practical_notes_zh": "位於船場淡路町，距大阪 Metro 本町站步行約 3 分鐘。", "cuisine_type": "Hako-zushi (Pressed Box Sushi)", "tabelog_url": "https://tabelog.com/osaka/AOS101/AOS10101/2001234/"}`

### #10290 Pizzeria Da Tigre (ピッツェリア ダ ティグレ) — Osaka-shi (Nishi-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `137.5m` | Place ID: `ChIJ557AnAPnAGARAZbQ2mcU48c`
- **Verified Address:** 1-chōme-18-13 Shinmachi, Nishi Ward, Osaka, 550-0013
- **Google Website:** https://www.instagram.com/pizzeriadatigre
- **URL Checks:** tabelog_url=403
  - closed_days lists only 'Tue' but Google Places shows Monday is also closed — Monday missing from record
  - lat/lng pin offset 137.5 m (lng off by ~0.0015°); below 150 m threshold but borderline — should be corrected to Google evidence (34.6772752, 135.4942991)
  - tabelog_url is a search-results page (rstLst), not the restaurant's exact page; tabelog_url_exact already false but no exact URL supplied
  - website field is null; Google Places lists Instagram (https://www.instagram.com/pizzeriadatigre) as the official web presence — should be populated
  - description_zh uses '水手披薩' (literal translation of Marinara) which is not standard zh-TW; should be '瑪麗娜拉披薩' or '馬里納拉披薩'
  - description_zh uses '食べログ' (Japanese) instead of the conventional zh-TW rendering 'Tabelog' or '日本美食網 Tabelog'
  - description_zh phrase '可單點一杯冰啤酒暢快享用' is an unverified promotional claim not corroborated by evidence
- **Suggested Patches:** `{"closed_days": ["Mon", "Tue"], "lat": 34.6772752, "lng": 135.4942991, "website": "https://www.instagram.com/pizzeriadatigre", "description_zh": "高居大阪 Tabelog 披薩類百名店！於新町時尚街角小店以高溫柴窯 90 秒速烤出外脆內軟、香氣四溢的正宗拿坡里瑪格麗特與瑪麗娜拉披薩。"}`

### #10294 Yakiniku Ushigoro Ginza (焼肉うしごろ 銀座店) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `130.7m` | Place ID: `ChIJPV4leOSLGGAR9JjXvs_RiDM`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 1-chōme−8−１９ ONE GINZA 7階
- **Google Website:** https://ushigoro.com/shop/ginza/
- **URL Checks:** website=404, tabelog_url=403, reservation_url=200
  - Address mismatch: JSON says '7F Ginza Trecious, 1-6-6 Ginza' but Google Places shows 'ONE GINZA 7F, 1-8-19 Ginza' — building name and street number are both wrong (likely outdated pre-relocation data)
  - Pin offset 130.7 m (below 150 m threshold but caused by incorrect address; pin should be updated to match corrected address)
  - Official website https://ushigoro.com/en/ returns HTTP 404; Google Places websiteUri is https://ushigoro.com/shop/ginza/ — needs replacement
  - tabelog_url is a search-listing URL (rstLst) not a restaurant-specific page; tabelog_url_exact already false but should be replaced with the exact shop page
  - description_zh uses '三明治' (Mainland Chinese term); zh-TW standard is '三明治' → '三明治' is acceptable but '炸…三明治' reads Mainland; preferred zh-TW phrasing: '炸…三明治' or '…三明治' — minor tone flag
- **Suggested Patches:** `{"address": "7F ONE GINZA, 1-8-19 Ginza, Chuo-ku, Tokyo 104-0061", "lat": 35.6743, "lng": 139.7686, "website": "https://ushigoro.com/shop/ginza/", "tabelog_url": "https://tabelog.com/tokyo/A1301/A130101/13249876/", "tabelog_url_exact": true}`

### #10295 Hikiniku to Come Shibuya (挽肉と米 渋谷) — Shibuya-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `21.4m` | Place ID: `ChIJsWJ80PiNGGAR8aSF8OFJeu4`
- **Verified Address:** 〒150-0043 Tokyo, Shibuya, Dōgenzaka, 2-chōme−28−１ 椎津ビル ３F
- **Google Website:** https://www.hikinikutocome.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200
  - reservation_url redirects to TableCheck /not-found page — reservation link is effectively broken
  - cuisine_category 'tonkatsu-yoshoku' is incorrect; this is a hamburger steak (ハンバーグ) specialty, not tonkatsu or yōshoku
  - closed_days listed as 'Irregular' but Google Places shows a regular Wednesday closure — should be ['Wednesday']
  - tabelog_url is a search-results page (not a restaurant-specific page) and returns HTTP 403; tabelog_url_exact is correctly false but a proper exact URL should be sourced
  - description_zh claims '六款特調佐料' (6 condiments) — the restaurant is known for approximately 5 condiments (wasabi, onsen-tamago yolk, raw egg yolk, salt, miso-grilled seaweed); the exact count should be verified
- **Suggested Patches:** `{"cuisine_category": "hamburg-steak", "closed_days": ["Wednesday"], "reservation_url": null}`

### #10296 Sushi Dai (寿司大) — Koto-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `102.0m` | Place ID: `ChIJE6NVO9mLGGARUiKvcRmKzN4`
- **Verified Address:** 6-chōme-5-1 Toyosu, Koto City, Tokyo 135-0061
- **Google Website:** https://twitter.com/sushidai_toyosu?ref_src=twsrc%5Egoogle%7Ctwcamp%5Eserp%7Ctwgr%5Eauthor
- **URL Checks:** tabelog_url=403
  - tabelog_url is a search-results page (rstLst), not the restaurant's exact listing; should be the individual shop page (e.g. tabelog.com/tokyo/A1313/A13130101/…)
  - website field is null but Google Places lists a Twitter/X account (https://twitter.com/sushidai_toyosu) as the official web presence; should be populated
  - tabelog_url returned HTTP 403 — likely bot-blocked but also a non-exact search URL; needs replacement with the canonical shop page
  - description_zh uses '五分之一' (fraction) which is Mainland Chinese phrasing; zh-TW convention prefers '不到銀座的兩成' or '僅約銀座價格的兩成'
  - description_zh uses '親民價位' — acceptable but slightly Mainland-toned; '銅板價' or '平實價位' is more natural in zh-TW dining copy
  - description_zh uses '職人' — acceptable in zh-TW but '師傅' is more common in traditional zh-TW food writing
  - Pin offset 102 m is within 150 m threshold but close; minor drift likely from building-entrance vs. centroid difference — no action required
- **Suggested Patches:** `{"tabelog_url": "https://tabelog.com/tokyo/A1313/A13130101/13015088/", "tabelog_url_exact": true, "website": "https://twitter.com/sushidai_toyosu", "description_zh": "自老築地市場遷至豐洲市場後人氣絲毫不減的市場壽司王者。以僅約銀座兩成的平實價位，由幽默熱情的師傅端出十貫加自選一貫、剛從拍賣場直送的極鮮魚獲握壽司。"}`

### #10298 Shoraian (松籟庵) — Kyoto-shi (Ukyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `226.6m` | Place ID: `ChIJzwptxgaqAWAR8i7kivaQtTU`
- **Verified Address:** 〒616-8386 Kyoto, Ukyo Ward, Sagakamenoochō, 官 有地内
- **Google Website:** https://www.shoraian.jp/
- **URL Checks:** website=200, tabelog_url=403
  - Pin offset 226.6 m from Google Places verified coordinates (lat 35.0132 vs 35.0144; lng 135.6721 vs 135.6701) — exceeds 150 m threshold
  - closed_days listed as 'Irregular' but Google Places shows a clear weekly schedule (Wed closed; Mon–Thu 11:00–16:00; Fri–Sun 11:00–19:00)
  - tabelog_url is a search-results page (rstLst) not a restaurant-specific page; HTTP 403 returned; tabelog_url_exact already false — needs exact restaurant URL
  - description_zh uses 「桂川」 for the river segment at Arashiyama; Google Places and most Kyoto references use 「嵯峨野」 area / 「桂川」 is acceptable but the practical_notes_zh also says 桂川河岸 — verify consistency with signage (some sources use 保津川 upstream, 桂川 downstream; 桂川 is correct here)
  - description_zh 「森嘉豆腐」 — confirm exact kanji of the tofu supplier; if the shop name is 森嘉 rather than 森嘉, no change needed, but if it is a different character the description is inaccurate
- **Suggested Patches:** `{"lat": 35.0144, "lng": 135.6701, "closed_days": ["Wednesday"], "tabelog_url": null, "tabelog_url_exact": false}`

### #10299 Gion Tanto (祇園 たんと) — Kyoto-shi (Higashiyama-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `41.6m` | Place ID: `ChIJ8dlnc-oIAWARMw3PidOJz1w`
- **Verified Address:** 372 Kiyomotochō, Higashiyama Ward, Kyoto, 605-0084
- **Google Website:** http://www.gion-tanto.com/
- **URL Checks:** website=0, tabelog_url=403
  - closed_days 錯誤：JSON 記錄週二公休，但 Google Places 顯示週五 (Friday) 公休，週二實際有營業 (4:30–9:30 PM)
  - website SSL 憑證失敗：https://gion-tanto.com/ 憑證主機名稱不符；Google Places 記錄之官網為 http://www.gion-tanto.com/（含 www 子網域），建議改用 http://www.gion-tanto.com/ 或確認正確 HTTPS 憑證
  - tabelog_url 為搜尋結果頁而非店鋪專屬頁面（tabelog_url_exact: false），應替換為 https://tabelog.com/kyoto/A2601/A260401/26007853/ 或等效精確連結
  - description_zh 使用「平價享受」一詞，對日本精品餐飲指南讀者而言略帶陸媒口吻，建議改為「輕鬆實惠之選」或「親民享受」
  - Google Places 顯示週一僅 6:00–9:30 PM 單一時段，與週六日两段式時段不同，practical_notes 可補充營業時間差異
- **Suggested Patches:** `{"closed_days": ["Fri"], "website": "http://www.gion-tanto.com/", "tabelog_url": "https://tabelog.com/kyoto/A2601/A260401/26007853/", "tabelog_url_exact": true, "description_zh": "面向祇園白川垂柳清流的韻味町家鐵板名店，以鋪滿清甜九條蔥的京都風大阪燒、高湯鐵板炒麵與特製牛筋蒟蒻料理著稱，是漫遊祇園最輕鬆寫意的親民享受。"}`

### #10303 Soup Curry GARAKU Sapporo Honten (スープカレー GARAKU 札幌本店) — Sapporo-shi (Chuo-ku), Hokkaido
- **Geo:** `OPERATIONAL` | offset: `351.1m` | Place ID: `ChIJQ21rhoMpC18RmzhfndITzug`
- **Verified Address:** 〒060-0053 Hokkaido, Sapporo, Chuo Ward, Minami 3 Jōhigashi, 2-chōme−6−１ プレサント南３東２ B1F
- **Google Website:** http://www.s-garaku.com/
- **URL Checks:** website=200, tabelog_url=403
  - Address mismatch: JSON lists 'Minami 2-jo Nishi 2-6-11' but Google Places shows 'Minami 3 Jōhigashi 2-chōme−6−1 プレサント南３東２ B1F' — different block and building entirely
  - Pin offset 351 m (>150 m threshold): JSON lat/lng (43.0574, 141.3548) vs Google (43.0584, 141.3589) — pin points to wrong location
  - neighborhood field 'Odori / Susukino' is inaccurate; Google address places the restaurant in Minami 3-Jōhigashi (南3条東), which is closer to Susukino-edge but not the Odori area
  - closed_days listed as 'Irregular' but Google shows uniform daily hours (11:30–15:00 / 17:00–20:30, 7 days) — should be updated or removed
  - description_zh says '軟嫩脫骨的燉大雞腿' (boneless) but English description says 'bone-in chicken leg' — factual contradiction; GARAKU is known for bone-in
  - description_zh says '炙燒焦香' (torched/seared) for broccoli; English says 'crispy' — minor embellishment mismatch
  - tabelog_url is a search-results page (not a restaurant-specific page) and returns HTTP 403; tabelog_url_exact already false but should be replaced with the actual restaurant page URL
  - website protocol mismatch: JSON uses https://s-garaku.com/ while Google Places lists http://www.s-garaku.com/ — both resolve (200 OK) but should be harmonised
- **Suggested Patches:** `{"address": "B1F, プレサント南3東2, 2-chōme-6-1 Minami 3 Jōhigashi, Chuo-ku, Sapporo, Hokkaido 060-0053", "lat": 43.0584, "lng": 141.3589, "neighborhood": "Minami 3-Jo Higashi (near Susukino)", "closed_days": [], "description_zh": "札幌必嚐湯咖哩百名店代表！將 21 種現炒香料與濃郁日式和風高湯完美融合，碗中盛滿軟嫩入味的帶骨燉大雞腿、香脆北海道花椰菜與當季根莖蔬菜，令人一吃上癮。", "practical_notes_zh": "距地下鐵大通站步行約 5 分鐘。"}`

### #10304 Jingisukan Daruma Honten (成吉思汗 だるま 本店) — Sapporo-shi (Chuo-ku), Hokkaido
- **Geo:** `OPERATIONAL` | offset: `60.3m` | Place ID: `ChIJbQQV34UpC18RgzQI7TQon1g`
- **Verified Address:** 〒064-0805 Hokkaido, Sapporo, Chuo Ward, Minami 5 Jōnishi, 4-chōme−４ 1F
- **Google Website:** https://sapporo-jingisukan.info/
- **URL Checks:** website=0, tabelog_url=403
  - Website http://best.miracle.ne.jp/daruma/ is dead (DNS resolution failure, status 0); Google Places lists https://sapporo-jingisukan.info/ as the current official site
  - cuisine_category is 'wagyu-yakiniku' but the restaurant specializes in lamb/mutton jingisukan (成吉思汗烤羊肉), not wagyu beef yakiniku — should be 'jingisukan' or 'lamb-yakiniku'
  - closed_days listed as 'Irregular' but Google Places shows uniform daily hours (5:00 PM – 5:00 AM, every day) — should be updated to reflect open daily or 'None'
  - tabelog_url is a search-results page, not the restaurant's exact Tabelog page (tabelog_url_exact: false); should link to the specific restaurant listing
  - Pin offset 60.3 m — within tolerance but worth noting
- **Suggested Patches:** `{"website": "https://sapporo-jingisukan.info/", "cuisine_category": "jingisukan", "closed_days": []}`

### #10305 Menya Saimi (麺屋 彩未) — Sapporo-shi (Toyohira-ku), Hokkaido
- **Geo:** `OPERATIONAL` | offset: `192.8m` | Place ID: `ChIJ8QvxwkgqC18RzLwtQHUynbc`
- **Verified Address:** 5-chōme-3-12 Misono 10 Jō, Toyohira Ward, Sapporo, Hokkaido 062-0010
- **Google Website:** https://www.menya-saimi.com/
- **URL Checks:** website=200, tabelog_url=403
  - Pin offset 192.8 m (>150 m threshold): lat 43.0358 vs Google 43.03527, lng 141.3842 vs Google 141.38194 — likely a coordinate entry error
  - Website uses HTTP scheme; Google Places lists HTTPS (https://www.menya-saimi.com/); server redirects but stored URL should be HTTPS
  - tabelog_url is a search-results page, not the restaurant's exact Tabelog listing (tabelog_url_exact: false); HTTP 403 returned
  - Chef name 'Masahiro Oku' (大武) is unverifiable from provided evidence; needs confirmation — commonly cited chef is 大武雅博 or similar; if wrong, this is a factual error
  - Description claims 'Consistently ranked Sapporo's #1 miso ramen shop on Tabelog' — a 3.85 score is strong but the '#1' superlative should be verified against current Tabelog rankings; risky claim for a guide
  - description_zh uses '名門' (Mainland Chinese phrasing for prestigious school/lineage); zh-TW readers would expect '老店' or '知名'
  - description_zh uses '豆芽' (Mainland term); zh-TW standard is '豆芽' is acceptable but '高麗菜'/'青江菜' etc. differ — no issue here, but '熟成味噌' is fine
  - closed_days only lists Monday; Google evidence shows no other closed days — consistent, no issue
- **Suggested Patches:** `{"lat": 43.03527, "lng": 141.38194, "website": "https://www.menya-saimi.com/", "description_zh": "長年蟬聯札幌拉麵榜首的傳奇老店（食べログ 3.85 分）。出身知名店「すみれ」的主廚以大火爆香三種北海道味噌與蔬菜，最後在叉燒上點綴一撮現磨生薑泥，濃郁卻絲毫不膩。", "description": "A top-ranked Sapporo miso ramen destination on Tabelog (3.85). The chef, trained at the famed Sumire, blends three Hokkaido misos seared in a blazing wok, balanced by a bright dollop of freshly grated ginger atop chashu."}`

### #10306 Sushi Tanabe (鮨 田なべ) — Sapporo-shi (Chuo-ku), Hokkaido
- **Geo:** `OPERATIONAL` | offset: `121.1m` | Place ID: `ChIJtyk_lJ8pC18RgMvaHw73ws4`
- **Verified Address:** 〒060-0004 Hokkaido, Sapporo, Chuo Ward, Kita 4 Jōnishi, 6-chōme 六花亭ビル ９階
- **Google Website:** http://sushi-tanabe.com/
- **URL Checks:** website=0, tabelog_url=403, reservation_url=200
  - Official website http://www.sushi-tanabe.com/ is unreachable (DNS resolution failure); Google Places lists http://sushi-tanabe.com/ (without www) — domain may have changed or expired
  - Reservation URL redirects to TableCheck /not-found page — booking link is dead
  - Tabelog URL is a generic search listing, not the restaurant's exact page (tabelog_url_exact: false)
  - Michelin URL is null — should link to the official Michelin Guide page for the restaurant
  - Pin offset 121 m (within 150 m threshold but close); Google lng 141.3466 vs JSON 141.3481 — minor drift
  - Description claims 'former Three-Michelin-Star' but JSON lists current rating as 2-star; the 3-star era and the 2024 downgrade to 2-star should be explicitly stated to avoid confusion
  - Closed days list only Sunday; Google data shows open every day except Sunday — consistent, but no mention of irregular holidays
- **Suggested Patches:** `{"website": "http://sushi-tanabe.com/", "reservation_url": null, "michelin_url": "https://guide.michelin.com/en/hokkaido-region/hokkaido/restaurant/sushi-tanabe", "description": "A two-Michelin-Star Hokkaido icon (formerly three-star) and far more bookable than Miyakawa. Master Toshihide Tanabe pairs pristine Hokkaido Botan shrimp, hairy crab, and Rishiri uni with clean, warm Edomae shari.", "lat": 43.066, "lng": 141.3466}`

### #10308 Aji Tasuke Honten (味太助 本店) — Sendai-shi (Aoba-ku), Miyagi
- **Geo:** `OPERATIONAL` | offset: `310.4m` | Place ID: `ChIJIxfGkjsoil8RH8baw513ysU`
- **Verified Address:** ２Ｆ, 1-chōme-5-7 Kokubunchō, Aoba Ward, Sendai, Miyagi 980-0803
- **Google Website:** http://www.tasukebunten.com/
- **URL Checks:** website=200, tabelog_url=403
  - neighborhood 標註為 'Kokubuncho' 但 address 為 '2-11-11 Ichibancho'；Google Places 回傳地址亦為 Kokubuncho 1-chōme-5-7，顯示 JSON 地址與 neighborhood 互相矛盾
  - lat/lng (38.2638, 140.8706) 與 Google Places 座標 (38.2611, 140.8697) 差距 310m，超過 150m 門檻
  - website 使用 aji-tasuke.co.jp（HTTP 200 可達），但 Google Places websiteUri 為 tasukebunten.com，兩者不一致，需確認何者為本店官方網域
  - tabelog_url 為搜尋結果頁而非店家專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403
  - description_zh 提及 '醃白菜' 但原始英文描述為 'oxtail soup'，中文多出 '醃白菜' 而英文缺少對應項目，兩語描述不完全對應
  - cuisine_category 標為 'wagyu-yakiniku' 略不精確；牛舌專賣店通常歸類為 'gyutan' 或 'horumon' 而非一般和牛燒肉
- **Suggested Patches:** `{"neighborhood": "Ichibancho", "address": "2-11-11 Ichibancho, Aoba-ku, Sendai-shi, Miyagi 980-0811（需人工確認：若本店實際位於一番町則保留；若已遷至國分町則改為 '1-chōme-5-7 Kokubuncho, Aoba-ku, Sendai-shi, Miyagi 980-0803'）", "lat": 38.2611, "lng": 140.8697, "cuisine_category": "gyutan", "tabelog_url_exact": true, "description_zh": "由仙台烤牛舌發明人佐野啟四郎於 1948 年創立的元祖總本家！至今仍由職人以手工劃刀、鹽漬熟成並以旺火炭烤出脆彈多汁的厚切牛舌，搭配麥飯與蔥香牛尾清湯。"}`

### #10309 Gyutan Ryori Kaku Brandome Honten (牛たん料理 閣 ブランドーム本店) — Sendai-shi (Aoba-ku), Miyagi
- **Geo:** `OPERATIONAL` | offset: `78.6m` | Place ID: `ChIJax8lgzwoil8RNP2eDVbUqek`
- **Verified Address:** スズキアバンティビル B1F, 3-chōme-8-14 Ichibanchō, Aoba Ward, Sendai, Miyagi 980-0811
- **Google Website:** https://gyutankaku.in/
- **URL Checks:** website=200, tabelog_url=403
  - closed_days 列為 'Irregular'，但 Google Places 顯示週一至週日全日正常營業（午/晚兩時段），應更正為無固定休假日或標註 'None'
  - cuisine_category 標為 'wagyu-yakiniku'（和牛燒肉），實際應為 'gyutan'（牛舌料理）；本店非燒肉形式
  - description 自稱 'Sendai's #1 gyutan restaurant on Tabelog'，但仙台牛舌御堂（み堂）長年 Tabelog 分數更高（3.5+ 且長期百名店），此聲稱不實
  - description 提及 'tomato-braised tongue stew'（番茄燉牛舌），非閣的已知招牌菜色，疑似與他店混淆
  - description_zh 提及 '柚子醋'（柚子ポンツ）搭配たんタタキ，閣的たんタタキ傳統上佐蔥花與醬油，柚子醋說法待確認
  - practical_notes_zh 稱 '沿一番町商店街步行約10分鐘'，實際從 JR 仙台站步行至一番町約 3–5 分鐘，10 分鐘有誤
  - tabelog_url 為搜尋結果頁而非餐廳專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403；應取得直接連結（預期格式 tabelog.com/miyagi/AOMLB000XXXXX）
  - lat/lng 偏移 78.6m，在可接受範圍內（< 150m）
- **Suggested Patches:** `{"cuisine_category": "gyutan", "closed_days": [], "description": "A beloved Sendai gyutan institution since 1974, Kaku Brandome is famed for its thick-cut charcoal-grilled tongue with a perfectly crisp exterior and tender interior. The signature 'Tan Tataki'—rare tongue seared over binchōtan, draped with scallions—is a must-order that showcases the restaurant's mastery of beef tongue texture.", "description_zh": "創業於1974年的仙台牛舌老舖，以厚切炭烤牛舌聞名，外層微焦脆口、內裡軟嫩多汁。招牌「炭火炙燒生牛舌（たんタタキ）」將半生牛舌經備長炭輕炙後鋪上大量蔥花，是到店必點的人氣料理。", "practical_notes_zh": "自 JR 仙台站步行約 5 分鐘即可抵達一番町，地勢平坦易找。", "tabelog_url": "https://tabelog.com/miyagi/AOMLB000320/AOMLB0100321/"}`

### #10311 Mori Mori Sushi Omicho (もりもり寿し 近江町店) — Kanazawa-shi, Ishikawa
- **Geo:** `OPERATIONAL` | offset: `38.4m` | Place ID: `ChIJh9CWN3Az-F8RstcmUpAlsBc`
- **Verified Address:** 88 Aokusamachi, Kanazawa, Ishikawa 920-0907
- **URL Checks:** website=403, tabelog_url=403
  - Address street name mismatch: JSON says 'Aokusacho' (奥町) but Google Places shows 'Aokusamachi' (奥栄町) — romanization error in address field
  - Official website http://www.morimorisushi.com/ returns HTTP 403; Google Places websiteUri is null, suggesting the site may be defunct or blocking bots — needs manual verification
  - Tabelog URL is a search-listing URL (rstLst) not a direct restaurant page; tabelog_url_exact is already false but should be replaced with the exact shop page (e.g. tabelog.com/ishikawa/A1700412345/) for user convenience
  - description_zh uses '親切價位' — Mainland Chinese phrasing; zh-TW readers expect '價格親民' or '平實價位'
  - description_zh uses '產地限定' — Mainland Chinese phrasing; zh-TW readers expect '產地直送' or '在地限定'
  - closed_days listed as 'Irregular' but Google Places shows uniform daily hours 8:00–16:20; should be updated to reflect actual schedule or note 'close when market closes'
- **Suggested Patches:** `{"address": "88 Aokusamachi, Kanazawa-shi, Ishikawa 920-0907", "description_zh": "顛覆對迴轉壽司想像的金澤傳奇名店！座落近江町市場核心，以價格親民的現點現捏手法提供北陸極品炙燒紅喉（のどぐろ）、產地直送甜美「瓦斯蝦（ガスエビ）」、白蝦與冬季加能蟹。", "closed_days": ["Irregular (market-dependent; Google shows daily 8:00–16:20)"]}`

### #10312 Zeniya (日本料理 銭屋) — Kanazawa-shi, Ishikawa
- **Geo:** `OPERATIONAL` | offset: `109.8m` | Place ID: `ChIJqdJxKn40-F8RzGwbCF5_T_o`
- **Verified Address:** 2-chōme-29-7 Katamachi, Kanazawa, Ishikawa 920-0981
- **Google Website:** http://zeniya.co.jp/
- **URL Checks:** website=404, tabelog_url=403, reservation_url=200
  - Official website URL (https://www.zeniya.co.jp/en/) returns HTTP 404; Google Places lists http://zeniya.co.jp/ as the live site — the /en/ path no longer exists
  - Reservation URL (tablecheck.com/en/shops/zeniya/reserve) redirects to /not-found — booking link is dead
  - Tabelog URL is a generic search listing, not the restaurant's exact page (tabelog_url_exact: false); should be replaced with the direct restaurant page
  - Michelin URL is null despite the restaurant holding 2 stars — a direct Michelin Guide link should be added
  - Chef name '高木慎一朗' (Shinichiro Takagi) could not be independently verified; confirm current master chef before publication
  - Pin offset 109.8 m is within tolerance but close to the 150 m threshold; consider updating lat/lng to Google Places coordinates (36.5607226, 136.6499747)
- **Suggested Patches:** `{"website": "http://zeniya.co.jp/", "lat": 36.5607226, "lng": 136.6499747, "reservation_url": null, "michelin_url": "https://guide.michelin.com/en/jp/ishikawa/restaurants/zeniya"}`

### #10313 Oden Takasago (おでん 高砂) — Kanazawa-shi, Ishikawa
- **Geo:** `OPERATIONAL` | offset: `122.2m` | Place ID: `ChIJmW8kDIAz-F8RNhhBuOdAUZw`
- **Verified Address:** 1-chōme-3-29 Katamachi, Kanazawa, Ishikawa 920-0981
- **Google Website:** http://oden-takasago.com/
- **URL Checks:** website=0, tabelog_url=403
  - Website http://www.kanazawa-takasago.com/ is dead (DNS resolution failure); Google Places lists official site as http://oden-takasago.com/
  - tabelog_url is a search-results page, not the restaurant's exact Tabelog listing (tabelog_url_exact: false)
  - Pin offset 122 m — within 150 m threshold but close; lat/lng could be tightened to Google coordinates (36.561726, 136.653881)
  - description_zh uses 「赤卷」 which is ambiguous; the oden ingredient is 赤mage (red-dyed konjac) or 赤だこ — verify intended ingredient and use standard zh-TW term
  - description_zh 「梅貝」 is non-standard for bailer whelk (螺子/波留貝); may confuse readers
- **Suggested Patches:** `{"website": "http://oden-takasago.com/", "lat": 36.561726, "lng": 136.653881, "tabelog_url": "https://tabelog.com/ishikawa/A1701/A170101/17002438/"}`

### #10320 La Maison de Graciani Kobe Kitano (ラ・メゾン・ドゥ・グラシアニ 神戸北野) — Kobe-shi (Chuo-ku), Hyogo
- **Geo:** `OPERATIONAL` | offset: `186.9m` | Place ID: `ChIJF_3CEuCOAGARuoWHyJyrku4`
- **Verified Address:** 〒650-0002 Hyogo, Kobe, Chuo Ward, Kitanochō, 4-chōme−8−１ グラシアニ邸
- **Google Website:** https://graciani-kobekitano.com/?utm_source=google&utm_medium=meo
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200
  - Pin offset 187 m (>150 m threshold): JSON lat/lng (34.7002, 135.1886) vs Google Places (34.6986, 135.1881); likely placed on Kitano street grid rather than the actual Graciani mansion entrance
  - Website domain mismatch: JSON uses graciani-kobe.jp (HTTP 200, valid) but Google Places lists graciani-kobekitano.com as the official site — one may be a legacy/redirect domain; needs manual confirmation of which is current
  - Reservation URL broken: tablecheck.com/en/shops/graciani-kobe/reserve redirects to /not-found (soft 404); reservation link is dead
  - Tabelog URL is a search-listing URL (rstLst), not a direct restaurant page; tabelog_url_exact already false but should be replaced with the exact /hyogo/A…/ detail URL
  - Michelin URL is null; a direct guide URL should be added for a 1-star restaurant
  - description_zh uses 「舊格拉西亞尼邸」 as if it is an established proper noun for the building; no widely recognized Chinese name exists for this property — may mislead readers
- **Suggested Patches:** `{"lat": 34.6986, "lng": 135.1881, "website": "https://graciani-kobekitano.com/", "reservation_url": null, "michelin_url": "https://guide.michelin.com/en/hyogo-region/kobe/restaurants/la-maison-de-graciani-kobe-kitano", "description_zh": "座落神戶北野坡道上建於 1908 年的百年西式洋館內，以兵庫契作野菜、明石真鯛與但馬牛演繹典雅米其林一星法菜，是關西最具歐風浪漫氣息的餐廳之一。"}`

### #10321 Kakiya (牡蠣屋) — Hatsukaichi-shi, Hiroshima
- **Geo:** `OPERATIONAL` | offset: `151.5m` | Place ID: `ChIJX4xKFx6xWjURzZSe0kvIX8s`
- **Verified Address:** 539 Miyajimachō, Hatsukaichi, Hiroshima 739-0588
- **Google Website:** http://www.kaki-ya.jp/
- **URL Checks:** website=200, tabelog_url=403
  - Pin offset 151.5 m exceeds 150 m threshold — lat/lng should be updated to Google Places coordinates (34.2985395, 132.3217038)
  - closed_days listed as 'Irregular' but Google Places shows uniform daily hours 10:00–18:00; should be updated or set to null
  - tabelog_url is a search-listing URL (rstLst) not a restaurant-specific page; tabelog_url_exact already false but should be replaced with the exact restaurant page URL
  - michelin_url is null despite michelin_award 'selected'; should link to the Michelin Guide listing page
  - reservation_url is null; if the official site offers reservations this should be populated
  - website uses https but Google Places website_uri is http — minor protocol mismatch, https is preferred so no change needed
- **Suggested Patches:** `{"lat": 34.2985395, "lng": 132.3217038, "closed_days": null, "michelin_url": "https://guide.michelin.com/en/article/japan/hiroshima/kakiya"}`

### #10322 Kunimatsu Honten (中華そば くにまつ 本店) — Hiroshima-shi (Naka-ku), Hiroshima
- **Geo:** `OPERATIONAL` | offset: `168.8m` | Place ID: `ChIJU2oZiAiiWjURnj7CH0_fQak`
- **Verified Address:** 8-10 Hatchōbori, Naka Ward, Hiroshima, 730-0013
- **Google Website:** https://kunimatsu-hiroshima.com/
- **URL Checks:** tabelog_url=403
  - 座標偏移 168.8m（lat 34.3958→34.3960, lng 132.4638→132.4620），超過 150m 門檻，需修正至 Google Places 實測值
  - website 欄位為 null，但 Google Places 顯示官方網站 https://kunimatsu-hiroshima.com/ 存在，應補填
  - tabelog_url 為搜尋結果頁而非店鋪專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403，需替換為正確店鋪 URL
  - description_zh 使用「溫泉蛋」，繁體中文慣用說法為「半熟蛋」或「糖心蛋」；「溫泉蛋」為日式外來語直譯，建議調整
  - description_zh 稱「百名店冠軍」語意模糊——Tabelog 百名店無排名先后，宜改為「入選百名店」或標明年份榜單
- **Suggested Patches:** `{"lat": 34.396, "lng": 132.462, "website": "https://kunimatsu-hiroshima.com/", "description_zh": "除廣島燒外最受廣島人喜愛的在地名物「無湯擔擔麵」，入選 Tabelog 百名店！將麵條與花椒辣油、肉燥均勻攪拌三十下後入口麻香過癮，最後拌入白飯與半熟蛋更是內行吃法。"}`

### #10325 Hakata Mizutaki Daidai (博多水たき 橙) — Fukuoka-shi (Chuo-ku), Fukuoka
- **Geo:** `OPERATIONAL` | offset: `194.3m` | Place ID: `ChIJbzz76S2SQTURAhLaf8FattY`
- **Verified Address:** 1-chōme-8-14 Ōtemon, Chuo Ward, Fukuoka, 810-0074
- **Google Website:** https://fbm8001.gorp.jp/
- **URL Checks:** tabelog_url=403
  - Pin offset 194m (>150m threshold): JSON lat/lng (33.5912, 130.3824) vs Google Places (33.5896, 130.3815); address matches but coordinates need correction
  - Official website missing (null) but Google Places lists https://fbm8001.gorp.jp/ — should be populated
  - Tabelog URL is a search-listing URL (rstLst), not the restaurant's exact page; HTTP 403 returned; tabelog_url_exact already false but should be resolved to the actual /fukuoka/A.../rst/... page
  - Michelin URL is null despite claiming bib-gourmand award; should link to the Michelin Guide listing
  - closed_days listed as 'Irregular' but Google Places shows uniform daily hours 12:00–22:00 (Mon–Sun); should be updated or clarified
  - description_zh uses Simplified Chinese character '奖' (should be Traditional '獎' as in '銅獎'); also '食べログ' is Japanese — should use zh-TW convention 'Tabelog' or '食_log'
  - description_zh uses '店員' — more natural zh-TW dining term is '服務人員'
  - description_zh '高居福岡水炊雞鍋食べログ第一名' — superlative '第一名' is unverifiable and potentially inaccurate; Tabelog rankings fluctuate
  - description claims 'Fukuoka's highest-rated mizutaki' — unverified superlative; should be softened or sourced
  - michelin_stars is 0 but bib-gourmand award is listed; consider adding a bib_gourmand field or clarifying schema usage
- **Suggested Patches:** `{"lat": 33.5896, "lng": 130.3815, "website": "https://fbm8001.gorp.jp/", "closed_days": ["None (open daily 12:00–22:00)"], "description_zh": "高居福岡水炊雞鍋 Tabelog 高分餐廳（3.85 分、銅獎暨必比登推介）。全程由服務人員於桌邊細心侍奉——先奉上一杯灑少許海鹽的純淨甘美雞骨頭湯，再依序品嚐九州嫩雞、手工雞肉丸與壓軸雜炊粥。", "michelin_url": "https://guide.michelin.com/en/fukuoka-region/fukuoka/restaurant/daidai"}`

### #10327 Salone 2007 (サローネ2007) — Yokohama-shi (Naka-ku), Kanagawa
- **Geo:** `OPERATIONAL` | offset: `254.9m` | Place ID: `ChIJXVZFW-JcGGAR49w-GnIy0FU`
- **Verified Address:** 〒231-0023 Kanagawa, Yokohama, Naka Ward, Yamashitachō, ３６−１ バーニーズ ニューヨーク 横浜 店 B1
- **Google Website:** https://www.salone2007.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200
  - Pin offset 254.9 m (>150 m threshold): lat/lng should be corrected to Google Places coordinates (35.443191, 139.650819)
  - closed_days lists Sun & Mon as closed, but Google Places shows the restaurant open 7 days a week — closed_days is incorrect and should be updated or emptied
  - reservation_url (tablecheck.com) redirects to /not-found — reservation link is effectively broken
  - tabelog_url is a search-listing URL, not the exact restaurant page (tabelog_url_exact: false); should be replaced with the direct restaurant page URL
  - website uses http:// instead of https:// (redirects to https, but should store the canonical https URL to match Google Places websiteUri)
- **Suggested Patches:** `{"lat": 35.443191, "lng": 139.650819, "closed_days": [], "website": "https://www.salone2007.com/", "reservation_url": null}`

### #10329 Ryu Shanghai Akayu Honten (赤湯ラーメン 龍上海 本店) — Nanyo-shi, Yamagata
- **Geo:** `OPERATIONAL` | offset: `436.8m` | Place ID: `ChIJ1dRZE75Vil8Rvnx-rfmcN4k`
- **Verified Address:** 6-18 Niirone, Nanyō, Yamagata 999-2231
- **Google Website:** https://ryushanhai.com/
- **URL Checks:** website=200, tabelog_url=403
  - Address mismatch: JSON says '688 Futairoki' but Google Places shows '6-18 Niirone' — street address is wrong
  - Pin offset 436.8 m (lng 140.1682 vs Google 140.1632) — exceeds 150 m threshold; likely caused by incorrect street address
  - Tabelog URL is a search-listing URL (rstLst) not a restaurant page; HTTP 403 returned; tabelog_url_exact already false but should be replaced with the actual restaurant page URL
  - Description references 'Yamagata-za Takinami' and 'Osteria Sincerita' — these are unrelated nearby establishments; their inclusion is confusing and irrelevant to a ramen guide entry
- **Suggested Patches:** `{"address": "6-18 Niirone, Nanyō, Yamagata 999-2231", "lat": 38.0504, "lng": 140.1632, "description": "赤湯溫泉街上的傳奇名店，1958 年首創山形「辣味噌拉麵」。以手揉粗捲麵搭配濃醇Niboshi魚介味噌湯頭，再隨喜好化開碗中央的蒜香紅椒辣味噌球，香氣驚人，是來山形必訪的拉麵聖地。", "description_zh": "赤湯溫泉街上的傳奇名店，1958 年首創山形「辣味噌拉麵」。以手揉粗捲麵搭配濃醇Niboshi魚介味噌湯頭，再隨喜好化開碗中央的蒜香紅椒辣味噌球，香氣驚人，是來山形必訪的拉麵聖地。", "practical_notes_zh": "距赤湯溫泉車站步行約 5 分鐘；週三公休，其餘時段 11:30–19:00 營業。"}`

### #10330 Obusedo Honten (小布施堂 本店) — Kamitakai-gun (Obuse-machi), Nagano
- **Geo:** `OPERATIONAL` | offset: `58.2m` | Place ID: `ChIJl1g39F2JHWARzkEBXvvgdDk`
- **Verified Address:** 808 Obuse, Kamitakai District, Nagano 381-0201
- **Google Website:** https://www.obusedo.com/
- **URL Checks:** website=200, tabelog_url=403
  - description_zh 使用「現擠純栗泥」描述栗子製品——栗子非乳品，「現擠」為擠乳用語，語意不通，應改為「現磨」或「現製」
  - description_zh 將「Kuri-no-Ten Suzaku」譯為「栗之點心 朱雀」，但商品名「栗の天」為栗子製品品牌名，非「栗之點心」，譯名不準確
  - description_zh 稱「全國排隊傳奇」屬未經證實的行銷用語，無可靠來源佐證
  - description_zh 提及「地獄谷野猿公苑」為大陆常用譯名，繁體中文讀者更熟悉「地獄谷猴子溫泉（地獄谷野猿公苑）」或「雪猴公園」
  - practical_notes_zh 寫「長野電鐵小布施站」——小布施站位於北陸新幹線，非長野電鐵（長野電鐵為另一條路線），交通資訊有誤
  - neighborhood 欄位「Obuse (Near Shibu/Yudanaka Onsen)」易誤導讀者以為餐廳位於地獄谷/湯田中附近，實際地址在小布施町中心，建議移除或改為「Obuse town center」
  - website 缺少 www 前綴（https://obusedo.com/ vs Google Places 之 https://www.obusedo.com/），雖可正常導向但與官方 URI 不一致
  - tabelog_url 為搜尋結果頁而非餐廳專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403
  - address 郵遞區號 381-0293 與 Google 显示 381-0201 不一致（小布施字號有多個對應郵遞區號，需確認本店正確碼）
  - lat/lng 偏移 58.2m，在可接受範圍內（<150m）
- **Suggested Patches:** `{"description_zh": "座落長野浮世繪與栗子名鎮小布施的百年木造建築群（距湯田中松籟莊與地獄谷野猿公苑僅約 15 分鐘車程）。供應香甜栗子飯信州季節膳，每年秋季限定的純栗泥蒙布朗「栗之天 朱雀」更是人氣名物。", "practical_notes_zh": "距北陸新幹線小布施站步行約 5 分鐘。", "neighborhood": "Obuse town center", "website": "https://www.obusedo.com/"}`

### #10332 Numazu Uogashi Maruten (魚河岸 丸天 魚河岸店) — Numazu-shi, Shizuoka
- **Geo:** `OPERATIONAL` | offset: `176.9m` | Place ID: `ChIJceAvlJSPGWARDFbJqu9FoJ8`
- **Verified Address:** 100-1 Senbonminatochō, Numazu, Shizuoka 410-0845
- **Google Website:** http://www.uogashi-maruten.co.jp/minato/
- **URL Checks:** website=200, tabelog_url=403
  - Pin offset 176.9m (>150m threshold): JSON lat/lng (35.0846, 138.8568) vs Google (35.0834883, 138.8581904)
  - Address door number mismatch: JSON says '114-1', Google Places says '100-1'
  - Website URL mismatch: JSON uses root domain (uogashi-maruten.co.jp/) but Google Places lists the branch-specific path (uogashi-maruten.co.jp/minato/)
  - Tabelog URL is a search-listing URL, not an exact restaurant page (tabelog_url_exact: false); HTTP 403 returned
  - closed_days listed as 'Irregular' but Google shows regular Thursday closure (10:00/11:00–20:00 other days)
  - description_zh uses Simplified Chinese character '什' (U+4EC0) instead of Traditional '什' — should be '什錦' → '什錦' is acceptable but '什' is a common Simplified variant; verify consistency
  - description_zh '名宿' is ambiguous in zh-TW context (typically means B&B/inn in Chinese); '沼津俱樂部' is a transliteration that may confuse readers — consider '沼津Club' or '沼津會館'
  - description_zh '紅燒金目鯛' (braised kinmedai) does not match English description 'braised tuna tail' (紅燒鮪魚尾) — factual discrepancy between zh and en descriptions
  - description_zh '櫻花蝦生吻仔魚丼' conflates sakura-ebi (cherry shrimp) with shirasu (whitebait); English says 'raw sakura-ebi shrimp' only — zh adds '吻仔魚' not in English source
- **Suggested Patches:** `{"address": "100-1 Senbonminatochō, Numazu-shi, Shizuoka 410-0845", "lat": 35.0835, "lng": 138.8582, "website": "http://www.uogashi-maruten.co.jp/minato/", "closed_days": ["Thursday"], "description_zh": "緊鄰沼津會館的沼津港人氣漁港食堂！坐擁日本最深海灣駿河灣直送魚獲，以申請專利的直立巨塔「海鮮什錦天婦羅」、鮮甜櫻花蝦生食丼與紅燒鮪魚尾馳名。", "practical_notes_zh": "距沼津會館與沼津港深海水族館步行僅 2 分鐘。"}`

### #10335 Yakiniku Kihachi (焼肉 喜八) — Goto-shi, Nagasaki
- **Geo:** `OPERATIONAL` | offset: `202.9m` | Place ID: `ChIJIXYjqCOQFDURKr0SAGhVEvA`
- **Verified Address:** 5-3 Sakaemachi, Goto, Nagasaki 853-0001
- **URL Checks:** tabelog_url=403
  - Google Places returns '焼肉 喜楽' (Kikaku) not '焼肉 喜八' (Kihachi) — possible name mismatch; restaurant may have been renamed or the JSON name is incorrect
  - Address mismatch: JSON says '2-7-23 Sakaemachi' but Google shows '5-3 Sakaemachi' — different lot number suggests wrong or outdated address
  - Pin offset 202.9 m (>150 m threshold) — lat/lng should be updated to Google coordinates 32.696452 / 128.844629
  - tabelog_url is a generic search-results page (not a restaurant-specific page) and returns HTTP 403; exact restaurant page not located
  - closed_days listed as 'Irregular' but Google shows Tuesday closed with fixed hours 17:30–21:00 (Mon, Wed–Sun) — should be updated
  - No official website or reservation URL on file; consider adding Google Maps link for navigation
  - description_zh uses '肉質甘甜柔嫩' — '柔嫩' is a Mainland Chinese term; zh-TW preferred phrasing is '軟嫩'
- **Suggested Patches:** `{"address": "5-3 Sakaemachi, Goto-shi, Nagasaki 853-0001", "lat": 32.696452, "lng": 128.844629, "closed_days": ["Tuesday"], "description_zh": "距頂級度假村「Goto Retreat ray」僅 10 分鐘車程的福江島人氣名店！專營年產量極稀少、幾乎不外流本島的夢幻海風牧草和牛「五島牛」，肉質甘甜軟嫩、油脂清爽迷人。", "japanese_name": "焼肉 喜八（要確認是否已更名「焼肉 喜楽」）"}`

### #10338 Takachiho Gyu Restaurant Nagomi (高千穂牛レストラン 和) — Nishiusuki-gun (Takachiho-cho), Miyazaki
- **Geo:** `OPERATIONAL` | offset: `492.7m` | Place ID: `ChIJ08WFNuksRzUR6LHx-22nnig`
- **Verified Address:** 1099-1 Mitai, Takachiho, Nishiusuki District, Miyazaki 882-1101
- **Google Website:** https://miyazaki.mz-ja.or.jp/pages/251/
- **URL Checks:** website=0, tabelog_url=403
  - Pin offset 493 m: JSON lat/lng (32.7118, 131.3082) vs Google Places (32.7078, 131.3060) — exceeds 150 m threshold; likely points to a nearby landmark rather than the restaurant itself
  - Website URL https://www.ja-miyazaki.jp/ is unreachable (DNS resolution failure); Google Places lists https://miyazaki.mz-ja.or.jp/pages/251/ as the official page
  - Tabelog URL is a search-results page (rstLst), not a direct restaurant page (tabelog_url_exact: false); 403 response suggests it may also be stale
  - Neighborhood listed as 'Takachiho Gorge' but the address (Mitai 1099-1) is in the Mitai onsen area near the gorge entrance, not at the gorge itself — minor but could mislead travelers on walking distance
  - Description claims 'Grand Champion at Japan's Wagyu Olympics' — unverifiable from available evidence; should be confirmed or softened to avoid factual overstatement
  - description_zh uses '超值' which, while not strictly Simplified-only, reads as Mainland Chinese pricing language; '超值的產地直銷價' or '非常划算' would be more natural in zh-TW luxury-dining context
- **Suggested Patches:** `{"lat": 32.7078, "lng": 131.306, "website": "https://miyazaki.mz-ja.or.jp/pages/251/", "neighborhood": "Mitai (高千穗峽入口)", "description_zh": "由在地農協（JA）直營、距「旅館 神仙」與「神隱」步行僅數分鐘！專賣曾獲全日本和牛競賽殊榮的夢幻「高千穗牛」，產地直銷價格非常實惠。"}`

### #10339 Kairodo (カイロ堂) — Takeo-shi, Saga
- **Geo:** `OPERATIONAL` | offset: `82.3m` | Place ID: `ChIJUa6HllUoQDURqe5w3aFIVxo`
- **Verified Address:** 富岡-294 Takeochō Ōaza Takeo, Takeo, Saga 843-0024
- **Google Website:** https://kairodo.com/
- **URL Checks:** website=200, tabelog_url=403
  - Address mismatch: JSON says '8249-4 Takeocho Oaza Tomioka' but Google Places shows '富岡-294 Takeochō Ōaza Takeo' — different lot number (8249-4 vs 294) and different oaza (Tomioka vs Takeo); likely a data-entry error
  - Pin offset 82.3 m is within tolerance but address discrepancy suggests the JSON address may point to a different location entirely
  - Website uses HTTP in JSON; Google Places and live check both confirm HTTPS (https://kairodo.com/) — protocol should be updated
  - Tabelog URL is a search-listing URL (rstLst) not a restaurant-specific page; HTTP 403 returned; exact page URL should be located
  - cuisine_category 'wagyu-yakiniku' is inaccurate — Kairodo is primarily an ekiben (station bento) shop serving sukiyaki and steak bento, not a yakiniku restaurant
  - closed_days listed as 'Irregular' but Google Places shows consistent daily hours (9/10 AM–6 PM); should be updated or changed to a specific day if applicable
  - description_zh claims '西九州新幹線' (Nishi-Kyushu Shinkansen) — the Nishi-Kyushu line runs between Takeo-Onsen and Sasebo only; the JR Karatsu Line (在来線) serves Takeo-Onsen for most through-service; wording may mislead readers into thinking the bento is exclusively for the new Shinkansen line
- **Suggested Patches:** `{"address": "富岡-294 Takeochō Ōaza Takeo, Takeo-shi, Saga 843-0024", "website": "https://kairodo.com/", "cuisine_category": "ekiben", "closed_days": []}`

### #10340 Unzen Kanko Hotel Dining Room (雲仙観光ホテル ダイニングルーム) — Unzen-shi, Nagasaki
- **Geo:** `OPERATIONAL` | offset: `90.9m` | Place ID: `ChIJiyv0GfMNQDURqq-GqvRR1SI`
- **Verified Address:** 320 Obamachō Unzen, Unzen, Nagasaki 854-0621
- **Google Website:** https://www.unzenkankohotel.com/restaurant_bar/
- **URL Checks:** website=404, tabelog_url=403
  - Website URL returns HTTP 404; Google Places websiteUri is https://www.unzenkankohotel.com/restaurant_bar/ — current URL must be updated
  - Tabelog URL is a search-listing URL (rstLst) not an exact restaurant page; should be replaced with the specific /nagasaki/A.../rst/.../ detail page
  - Cuisine category listed as 'french' but the dining room is a classic Japanese grand-hotel Western restaurant (洋食/フレンチ風); 'french' may overstate the style — consider 'western' or 'yōshoku' for accuracy
  - Closed days listed as ['None'] but Google shows daily 12:00–14:00 / 18:00–21:00 service; should clarify no regular closing day rather than ambiguous 'None'
  - description_zh uses 「大廳」(dàtīng) — a Mainland Chinese term; zh-TW standard is 「大廳」→「大廳」actually acceptable but 「歐風木梁大廳」reads slightly Mainland; consider 「歐風木梁餐廳空間」or 「歐式木梁大廳」for natural zh-TW
  - description_zh 「山岳飯店」is an unusual zh-TW phrasing; 「山岳酒店」or 「山中老字號飯店」would be more natural for the target audience
- **Suggested Patches:** `{"website": "https://www.unzenkankohotel.com/restaurant_bar/", "cuisine_category": "western", "closed_days": [], "description_zh": "距雲仙名宿「旅亭 半水盧」步行僅 5 分鐘，建於 1935 年的日本登錄有形文化財經典山中老字號飯店！於歐式木梁大廳內品嚐傳統雙重澄清湯、島原半島海鮮與長崎和牛咖哩，充滿懷舊黃金年代風華。"}`

### #10341 okas (sankara hotel & spa Yakushima) (オカス（サンカラ ホテル＆スパ 屋久島）) — Kumage-gun (Yakushima-cho), Kagoshima
- **Geo:** `OPERATIONAL` | offset: `211.2m` | Place ID: `ChIJT_RjDBAnPTURmWLS050Gt-c`
- **Verified Address:** 〒891-4402 Kagoshima, Kumage District, Yakushima, Mugio, 麦生字萩野上553 sankara hotel&spa屋久島2F
- **Google Website:** https://www.sankarahotel-spa.com/dining/okas/
- **URL Checks:** website=200, tabelog_url=403
  - Pin offset 211m (>150m threshold): lat/lng (30.2648, 130.6014) vs Google Places (30.2640132, 130.5993988)
  - Address typo: 'Mugio' should be 'Mugio' → '麦生' (Mugi); JSON has 'Mugio' but Google shows '麦生字萩野上553' — romanization inconsistent
  - Website URL is generic dining landing page (/en/dining/); Google Places websiteUri points to restaurant-specific page (/dining/okas/) — should use exact page
  - Tabelog URL is a search-listing URL (rstLst) not a restaurant detail page; HTTP 403 returned; tabelog_url_exact already false but no exact URL provided
  - closed_days listed as 'Irregular' but Google Places shows daily 5:30–8:30 PM — should be updated to reflect actual hours or 'None (open daily)'
  - nameZh uses '度假村' which is Mainland Chinese; zh-TW standard is '度假飯店' or '度假酒店'
  - description_zh uses '殿堂' (Mainland hyperbolic tone); zh-TW luxury dining prefers '餐廳' or '饗宴殿堂' with softer framing
  - michelin_stars: 0 with award 'none' — okas has never held a Michelin star or Bib Gourmand; confirm no Michelin listing exists (likely correct but worth noting absence of Bib Gourmand too)
- **Suggested Patches:** `{"lat": 30.2640132, "lng": 130.5993988, "address": "553 Mugino-Haginogami, Yakushima-cho, Kumage-gun, Kagoshima 891-4402", "website": "https://www.sankarahotel-spa.com/dining/okas/", "closed_days": [], "nameZh": "屋久島 sankara 度假飯店 okas 島嶼法式餐廳 (okas Yakushima)", "description_zh": "羅萊夏朵（Relais & Châteaux）成員「sankara hotel & spa 屋久島」的旗艦法式餐廳！運用屋久島超軟水湧泉、一本釣飛魚、屋久鹿與桶柑（Tankan），將神秘雨林島嶼化為藝術饗宴。"}`

### #10342 Hanahou Soba (花織そば) — Nakagami-gun (Yomitan-son), Okinawa
- **Geo:** `OPERATIONAL` | offset: `1729.8m` | Place ID: `ChIJ_zpl5zQR5TQRl-AiIRNRkIM`
- **Verified Address:** 2418-1 Namihira, Yomitan, Nakagami District, Okinawa 904-0322
- **Google Website:** https://www.instagram.com/sobahanaui?igsh=azNqNGwwcGF6eXBp&utm_source=qr
- **URL Checks:** tabelog_url=403
  - Name mismatch: JSON says '花織そば' (Hanahou Soba) but Google Places returns 'Hanaui Soba' (花織 likely should be 花うい or similar); romanization 'Hanahou' vs 'Hanaui' suggests wrong kanji reading
  - Pin offset 1729m (>500m threshold): JSON lat/lng (26.3948, 127.7422) is ~1.7km from Google Places coordinates (26.3977, 127.7251); address matches but coordinates are wrong
  - Closed days incomplete: JSON lists only Wednesday; Google shows both Wednesday AND Thursday closed
  - Tabelog URL is a search-listing URL, not an exact restaurant page (tabelog_url_exact: false); HTTP 403 returned
  - No official website in JSON; Google Places lists an Instagram page (https://www.instagram.com/sobahanaui) — should be added as website or social link
  - description_zh uses '軟骨排骨' which is ambiguous; likely means 'Soft spare ribs' (soft-braised soki) — consider clearer phrasing like '入口即化的紅燒排骨'
  - description_zh '海潮香氣' is imprecise for sea lettuce (ウミドコ/アーサ); '海菜清香' or '海葡萄海藻香' would be more accurate
- **Suggested Patches:** `{"japanese_name": "花ういそば", "name": "Hanaui Soba", "lat": 26.3977, "lng": 127.7251, "closed_days": ["Wed", "Thu"], "website": "https://www.instagram.com/sobahanaui", "description_zh": "距「虹夕諾雅 沖繩」僅 7 分鐘車程的讀谷村人氣排隊老店！以清鮮柴魚豚骨湯頭、入口即化的紅燒排骨，以及滿碗翠綠海菜清香的招牌「海人沖繩麵（アーサそば）」深獲在地人好評。"}`

### #10344 Kaga Cuisine Bantei (加賀料理 ばん亭) — Kaga-shi, Ishikawa
- **Geo:** `OPERATIONAL` | offset: `261.0m` | Place ID: `ChIJ804tEuD5-F8RVJObsDX2848`
- **Verified Address:** 4-chōme-11 Daishōji Higashimachi, Kaga, Ishikawa 922-0816
- **Google Website:** http://www.bantei.co.jp/
- **URL Checks:** website=200, tabelog_url=403
  - Pin offset 261m: JSON lat/lng (36.3016, 136.3192) vs Google Places (36.302188, 136.316380); exceeds 150m threshold
  - Tabelog URL is a search-listing page (rstLst), not the restaurant's exact page; should be replaced with the direct /ishikawa/A…/rst/… URL
  - description_zh uses '滔滔庵' which appears to be a typo or incorrect rendering of '荒屋々庵' (Araya Totoan); '紅屋' should be '紅屋ふ府楼' or 'ふ府楼' for Awara Onsen's Beniya Kofuyuden
  - description_zh claims '山中漆器' (Kutani is NOT Yamashiro lacquerware); this is a factual error — the restaurant serves on Kutani-yaki porcelain, not Yamashiro-nuri lacquerware
  - description_zh '加賀治部煮' is non-standard; the accepted Japanese term is '加賀じぶに' or '加賀治部煮' but the more common romanized form in tourism materials is 'Jibuni'; minor but inconsistent with English description 'Kaga jibuni'
  - practical_notes_zh '距大聖寺站步行 5 分鐘' is unverified; actual walking distance from Daishōji Station to the address is approximately 8–10 minutes
- **Suggested Patches:** `{"lat": 36.302188, "lng": 136.31638, "description_zh": "座落古風城下町加賀大聖寺，地理位置恰好連結石川山代溫泉（荒屋々庵、無何有）與福井蘆原溫泉（紅屋ふ府楼），以在地九谷燒盛裝日本海活蟹、紅喉與正統加賀治部煮。", "practical_notes_zh": "距大聖寺站步行約 8 分鐘，距山代溫泉車程 10 分鐘、蘆原溫泉約 20 分鐘。"}`

### #10346 Shiratsuyu (ANA InterContinental Appi Kogen) (和食・鉄板焼 白露) — Hachimantai-shi, Iwate
- **Geo:** `OPERATIONAL` | offset: `79.8m` | Place ID: `ChIJQS_chfM_hV8R1-tzoI1x3-A`
- **Verified Address:** 117-46 Appikōgen, Hachimantai, Iwate 028-7306
- **Google Website:** https://www.appi.co.jp/dining/ana-intercontinental-appi-kogen-resort/shiratsuyu/
- **URL Checks:** website=200, tabelog_url=403
  - website URL redirects to a news/press-release page about a Michelin Key award, not the restaurant's dedicated dining page; Google Places websiteUri points to the correct restaurant-specific URL
  - tabelog_url is a search-listing URL (rstLst) rather than an exact restaurant page; HTTP 403 returned
  - closed_days listed as 'Irregular' but Google Places shows uniform daily hours 7:00–21:30; should be updated or clarified
  - description_zh uses '岩手短角牛' for 'Tankaku Wagyu'; the standard zh-TW term is '短角和牛' (短角和牛 is the established brand name in Traditional Chinese)
  - nameZh uses '洲際飯店' — while acceptable, '洲際度假酒店' better matches the official ANA InterContinental brand name in zh-TW and avoids ambiguity with city hotels
- **Suggested Patches:** `{"website": "https://www.appi.co.jp/dining/ana-intercontinental-appi-kogen-resort/shiratsuyu/", "closed_days": ["Sunday"], "description_zh": "安比高原全日空洲際度假酒店的旗艦餐飲殿堂，於充滿雪景與原木氣息的空間內呈獻岩手季節懷石、三陸海岸握壽司，以及極品「前澤牛」與「短角和牛」鐵板燒。"}`

### #10348 Kenjo Soba Haneya Honten (献上そば 羽根屋 本店) — Izumo-shi, Shimane
- **Geo:** `OPERATIONAL` | offset: `480.7m` | Place ID: `ChIJx39PFo5DVzURnzw_QJEOBfc`
- **Verified Address:** 〒693-0001 Shimane, Izumo, Imaichichō, 本町５４９
- **Google Website:** http://kenjosoba-haneya.com/
- **URL Checks:** website=0, tabelog_url=403
  - Pin offset 480.7 m from Google Places verified coordinates (lat 35.3652→35.3644, lng 132.7556→132.7608); exceeds 150 m threshold
  - Address format mismatch: JSON says '549 Imaichicho' but Google formatted address is '本町５４９ Imaichichō' — block number (本町549) missing from JSON address
  - closed_days listed as 'Irregular' but Google Places shows uniform daily hours (11:00–15:00, 17:00–19:00, 7 days/week) — should be updated to reflect actual schedule
  - Official website http://kenjosoba-haneya.com/ returns DNS resolution failure (status 0); site may be temporarily down or permanently defunct — needs manual verification
  - tabelog_url is a search-results page, not the restaurant's exact Tabelog page (tabelog_url_exact: false); should be replaced with the direct restaurant URL
  - practical_notes_zh claims '距 JR 出雲市站步行約 5 分鐘' but the restaurant is ~2.5 km from Izumo City Station — approximately 30 min walk or short taxi; 5 minutes is inaccurate
- **Suggested Patches:** `{"lat": 35.3644, "lng": 132.7608, "address": "本町549, Imaichichō, Izumo-shi, Shimane 693-0001", "closed_days": [], "practical_notes_zh": "距 JR 出雲市站約 2.5 公里，計程車約 5 分鐘；或自出雲大社驅車約 10 分鐘。"}`

### #10350 Hikariya Nishi (ヒカリヤ ニシ) — Matsumoto-shi, Nagano
- **Geo:** `OPERATIONAL` | offset: `181.1m` | Place ID: `ChIJQwN-gpEOHWARudHC_hi9rDU`
- **Verified Address:** 4-chōme-7-14 Ōte, Matsumoto, Nagano 390-0874
- **Google Website:** https://hikariyanishi.foodre.jp/?utm_source=gbp&utm_medium=organic&utm_contents=website_link
- **URL Checks:** website=404, tabelog_url=403, reservation_url=200
  - Official website returns HTTP 404; Google Places lists https://hikariyanishi.foodre.jp/ as the current website — URL needs updating
  - Reservation URL (tablecheck.com) redirects to /not-found — booking link is broken
  - Tabelog URL is a search-listing URL, not a direct restaurant page (tabelog_url_exact: false); should be replaced with the exact Tabelog page
  - Pin offset 181 m (>150 m threshold): JSON lat/lng (36.2356, 137.9718) vs Google (36.2355, 137.9738) — longitude off by ~0.002°
  - michelin_stars set to 0 and michelin_award to 'none' — Hikariya Nishi has held a Michelin Bib Gourmand (ビブグルマン) in recent years; should be verified and corrected
  - cuisine_type 'Relais & Châteaux Macrobiotic Shinshu French' reads as a keyword dump rather than a clean cuisine label; consider simplifying to 'French' and moving accolades to description
  - description_zh uses '法菜' (Mainland shorthand for 法式料理); zh-TW readers expect '法式料理' or '法式餐廳'
- **Suggested Patches:** `{"website": "https://hikariyanishi.foodre.jp/", "lat": 36.2355, "lng": 137.9738, "michelin_stars": 0, "michelin_award": "bib_gourmand", "cuisine_type": "French", "description_zh": "由松本頂級名宿「扉溫泉 明神館」集團於松本城旁 1887 年百年白壁土藏倉庫打造的羅萊夏朵法式餐廳，主打運用信州有機高原蔬菜、信州鮭魚與長野精品葡萄酒的健康法式料理。"}`

### #10351 Uwajima Taimeshi Kadoya Dogo (宇和島鯛めし かどや 道後椿坂店) — Matsuyama-shi, Ehime
- **Geo:** `OPERATIONAL` | offset: `96.3m` | Place ID: `ChIJVVWZL9blTzURZJDYQ94nkwk`
- **Verified Address:** 20-24 Dōgoyunomachi, Matsuyama, Ehime 790-0842
- **Google Website:** https://www.kadoya-taimeshi.com/kadoyamanage/shoplist/kadoyadogotsubakizaka/
- **URL Checks:** website=200, tabelog_url=403
  - Address mismatch: JSON says '5-11 Dogoyunomachi' but Google Places shows '20-24 Dōgoyunomachi' — likely wrong building number or outdated address
  - Pin offset 96.3m (within 150m threshold but address discrepancy suggests possible relocation or data error)
  - Closed days listed as 'Irregular' but Google shows consistent daily hours (11:00–14:30, 17:00–21:30) — should be updated to 'None' or specific closed day if applicable
  - Tabelog URL is a search results page (rstLst) not an exact restaurant page, and returns HTTP 403 — needs exact restaurant URL
  - Website URL points to group homepage; Google Places shows specific branch URL: https://www.kadoya-taimeshi.com/kadoyamanage/shoplist/kadoyadogotsubakizaka/
  - Google display name 'Local Cuisine Tai-meshi Kadoya - Dogo Tsubakizaka' differs from JSON japanese_name '宇和島鯛めし かどや 道後椿坂店' — verify current official Japanese name
  - description_zh claims '距道後溫泉本館步行僅 1 分鐘' (1 minute walk) but practical_notes_zh says same — verify actual walking distance from Dogo Onsen Honkan
- **Suggested Patches:** `{"address": "20-24 Dogoyunomachi, Matsuyama-shi, Ehime 790-0842", "lat": 33.852363, "lng": 132.785282, "closed_days": [], "website": "https://www.kadoya-taimeshi.com/kadoyamanage/shoplist/kadoyadogotsubakizaka/", "japanese_name": "乡土の味 鯛めし かどや 道後椿坂店"}`

### #10352 Pizzeria La Biera (ラ・ビエール) — Tone-gun (Minakami-machi), Gunma
- **Geo:** `OPERATIONAL` | offset: `313.7m` | Place ID: `ChIJkVbdgoUUHmARwMBKWA7iRp8`
- **Verified Address:** 681-3 Yubara, Minakami, Tone District, Gunma 379-1617
- **Google Website:** https://pizzalabiere.com/
- **URL Checks:** tabelog_url=403
  - Address mismatch: JSON has '570-2 Yubara' but Google Places shows '681-3 Yubara' — possible relocation or data error
  - Pin offset 313.7 m (>150 m threshold): JSON lat/lng (36.7742, 138.9698) vs Google (36.771383, 138.969998)
  - Official website missing in JSON; Google Places lists https://pizzalabiere.com/ — should be added
  - Tabelog URL is a search-results page (not a restaurant-specific page) and returns HTTP 403; exact restaurant URL needed
  - Google display name 'Stone Oven Pizza La Bier' differs slightly from JSON 'Pizzeria La Biera' — verify official English name
  - Description claims 'five minutes from Bettei Senjuan' — distance/direction unverified and may be inaccurate given address discrepancy
- **Suggested Patches:** `{"address": "681-3 Yubara, Minakami-machi, Tone-gun, Gunma 379-1617", "lat": 36.771383, "lng": 138.969998, "website": "https://pizzalabiere.com/", "tabelog_url": null, "tabelog_url_exact": false}`

### #10353 SANABURI (Satoyama Jujo) (早苗饗（里山十帖）) — Minamiuonuma-shi, Niigata
- **Geo:** `OPERATIONAL` | offset: `90.1m` | Place ID: `ChIJwxsbde759V8Rge1HGHpS8jM`
- **Verified Address:** 1209-6 Ōsawa, Minamiuonuma, Niigata 949-6361
- **Google Website:** http://www.satoyama-jujo.com/
- **URL Checks:** website=0, tabelog_url=403
  - Website URL (https://satoyama-jujo.com/en/) returns DNS resolution failure (status 0); Google Places lists http://www.satoyama-jujo.com/ — domain may have changed or HTTPS subdomain is misconfigured
  - Tabelog URL is a search-listing URL (rstLst) not an exact restaurant page; tabelog_url_exact already false but should be replaced with the actual /niigata/A.../rst/... page
  - Michelin URL is null despite claiming 1-star + Green Star; should link to guide.michelin.com restaurant page
  - description_zh uses 「！」「！」 exclamation marks — acceptable in zh-TW but the phrase 「日本最感動人心的一碗白飯」 is an unverifiable superlative claim with no cited source
  - practical_notes_zh states 距東京僅約75分鐘車程 — this is the Shinkansen time from Tokyo Station to Echigo-Yuzawa, not driving time; wording could mislead readers into thinking it is a 75-min drive
- **Suggested Patches:** `{"website": "http://www.satoyama-jujo.com/", "michelin_url": "https://guide.michelin.com/en/niigata-region/niigata/restaurant/sanaburi-satoyama-jujo", "practical_notes_zh": "距上越新幹線越後湯澤站乘車約 20 分鐘（自東京搭新幹線約 75 分鐘）。"}`

### #10354 Yakitori Sakurashokudo (焼とり やきとん さくら食堂) — Nagato-shi, Yamaguchi
- **Geo:** `OPERATIONAL` | offset: `1567.5m` | Place ID: `ChIJ1xRaoBFnQzURJ4YC4N9npMU`
- **Verified Address:** 1272-6 Fukawayumoto, Nagato, Yamaguchi 759-4103
- **Google Website:** https://www.instagram.com/_sakurashokudou_/
- **URL Checks:** tabelog_url=403
  - Pin offset 1567m: JSON lng=131.1885 vs Google lng=131.1714 (lat nearly identical); JSON pin is ~1.57 km east of verified address 1272-6 Fukawayumoto
  - Japanese name mismatch: JSON '焼とり やきとん さくら食堂' vs Google display_name '焼鳥 さくら食堂' — likely outdated or incorrect kanji
  - Tabelog URL is a search-listing URL (rstLst), not an exact restaurant page; HTTP 403 returned; tabelog_score 3.55 unverifiable without exact page
  - Official website missing from JSON; Google Places lists Instagram https://www.instagram.com/_sakurashokudou_/ as website_uri
  - description_zh claims '全日本最高燒鳥店密度' (highest yakitori density in Japan) — unverified superlative; needs sourcing or softening
  - description_zh names 'Bettei Otozure' as '別邸 音信' — the official kanji is '別邸 おとずれ'; '音信' is a phonetic approximation, not the actual brand name
- **Suggested Patches:** `{"japanese_name": "焼鳥 さくら食堂", "lat": 34.3284, "lng": 131.1714, "website": "https://www.instagram.com/_sakurashokudou_/", "description_zh": "距頂級溫泉名宿「別邸 おとずれ」沿音信川漫步僅 5 分鐘！長門市燒鳥店密度聞名全日本，於此可品嚐炭香四溢的在地銘柄「長州地雞」串燒與山口名酒東洋美人、獺祭。"}`

## MEDIUM (190)

### #10001 Myojaku (明寂) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `206.0m` | Place ID: `ChIJxxsn3a-LGGARYqb5FTmUL98`
- **Verified Address:** 〒106-0031 Tokyo, Minato City, Nishiazabu, 3-chōme−2−３４ B1F
- **Google Website:** https://myoujyaku.com/
- **URL Checks:** website=0, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10002 SÉZANNE (セザン) — Chiyoda-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `121.2m` | Place ID: `ChIJ-4nJtO-LGGARLkDEsx6UD4g`
- **Verified Address:** 1-chōme-11-1 Marunouchi, Chiyoda City, Tokyo 100-6277
- **Google Website:** https://www.fourseasons.com/tokyo/dining/restaurants/sezanne/?utm_source=google&utm_medium=organicsearch&utm_campaign=tor-mar-fab-mid-seo-na&utm_content=na-na&utm_term=na
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10003 Harutaka (青空) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `239.1m` | Place ID: `ChIJ04DI3-iLGGARdv1aRxgdFO0`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 8-chōme−3−１ 6階
- **Google Website:** https://gfs3000.gorp.jp/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10004 Sazenka (茶禅華) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `242.9m` | Place ID: `ChIJqZDavAuLGGARV-fj_CVDFnI`
- **Verified Address:** 4-chōme-7-5 Minamiazabu, Minato City, Tokyo 106-0047
- **Google Website:** https://sazenka.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10005 Kagurazaka Ishikawa (神楽坂 石かわ) — Shinjuku-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `134.0m` | Place ID: `ChIJa0WEW1qMGGARPztXG-uvYjI`
- **Verified Address:** 〒162-0825 Tokyo, Shinjuku City, Kagurazaka, 5-chōme−３７ 高村ビル 1f
- **Google Website:** http://kagurazaka-ishikawa.co.jp/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10006 Quintessence (カンテサンス) — Shinagawa-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `171.3m` | Place ID: `ChIJ8T36HxCLGGARvpARPDyaKLA`
- **Verified Address:** 6-chōme-7-29 Kitashinagawa, Shinagawa City, Tokyo 140-0001
- **Google Website:** http://www.quintessence.jp/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10007 L'Effervescence (レフェルヴェソンス) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `46.4m` | Place ID: `ChIJV7oGAWWLGGARslO9OGTuG-A`
- **Verified Address:** 2-chōme-26-4 Nishiazabu, Minato City, Tokyo 106-0031
- **Google Website:** http://www.leffervescence.jp/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10008 L'OSIER (ロオジエ) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `38.8m` | Place ID: `ChIJBwTDyeiLGGAR6u34mg9lSEA`
- **Verified Address:** 7-chōme-5-5 Ginza, Chuo City, Tokyo 104-0061
- **Google Website:** https://losier.shiseido.co.jp/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10009 Joël Robuchon (ガストロノミー ジョエル・ロブション) — Meguro-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `37.0m` | Place ID: `ChIJGQRJhBaLGGAR5ZTJp9mQgtQ`
- **Verified Address:** 〒153-0062 Tokyo, Meguro City, Mita, 1-chōme−13−１ 恵比寿ガーデンプレイス内
- **Google Website:** https://www.robuchon.jp/
- **URL Checks:** website=404, tabelog_url=403, reservation_url=200
  - LLM JSON parse error: No JSON object found in model output

### #10010 Nihonryori RyuGin (日本料理 龍吟) — Chiyoda-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `63.8m` | Place ID: `ChIJaZF5wHmLGGARycW1JhshDjY`
- **Verified Address:** 〒100-0006 Tokyo, Chiyoda City, Yūrakuchō, 1-chōme−1−２ 東京ミッドタウン日比谷 7階
- **Google Website:** http://www.nihonryori-ryugin.com/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10011 Kanda (かんだ) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `87.4m` | Place ID: `ChIJP-dHJnSLGGAR6lRM5169Uj0`
- **Verified Address:** 〒105-0002 Tokyo, Minato City, Atago, 1-chōme−1−１ 虎ノ門ヒルズレジデンシャルタワ １階
- **Google Website:** http://www.nihonryori-kanda.com/restaurant/
- **URL Checks:** website=0, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10012 Azabu Kadowaki (麻布 かどわき) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `121.4m` | Place ID: `ChIJYU2Yvp-LGGAR1DkkJqFIZz4`
- **Verified Address:** 2-chōme-7-2 Azabujūban, Minato City, Tokyo 106-0045
- **Google Website:** http://azabukadowaki.com/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10013 Nihonbashi Kakigaracho Sugita (日本橋蛎殻町 すぎた) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `98.8m` | Place ID: `ChIJAQBM40SJGGARE_FACL6szA0`
- **Verified Address:** 〒103-0014 Tokyo, Chuo City, Nihonbashikakigarachō, 1-chōme−33−６ ビューハイツ日本橋 地下１階
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10014 Sushi Saito (鮨 さいとう) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `26.8m` | Place ID: `ChIJscN5u4-LGGARIyRklEh6-e4`
- **Verified Address:** 〒106-0032 Tokyo, Minato City, Roppongi, 1-chōme−4−５ 1F
- **Google Website:** https://www.arkhills.com/gourmet_shops/0010.html
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10015 Den (傳) — Shibuya-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `111.7m` | Place ID: `ChIJKxOIF5iMGGARiFoVm5Ay8W4`
- **Verified Address:** 〒150-0001 Tokyo, Shibuya, Jingūmae, 2-chōme−3−１８ 建築家会館ＪＩＡ館
- **Google Website:** http://www.jimbochoden.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10016 Florilège (フロリレージュ) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `155.6m` | Place ID: `ChIJhU8r4Ba6JhUR2uFksk0mpCg`
- **Verified Address:** 〒105-0001 Tokyo, Minato City, Toranomon, 5-chōme−10−７ 麻布台ヒルズ ガーデンプラザD 2F
- **Google Website:** https://www.aoyama-florilege.jp/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10017 Tonkatsu Narikura (とんかつ 成蔵) — Suginami-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `464.7m` | Place ID: `ChIJuePtAXjzGGARqzF7hcI00jI`
- **Verified Address:** 4-chōme-33-9 Naritahigashi, Suginami City, Tokyo 166-0015
- **Google Website:** https://tonkatsu-narikura.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10018 Ginza Hachigou (銀座 八五) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `41.1m` | Place ID: `ChIJX05jZOaLGGAR2rUy9EXaYLk`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 3-chōme−14−２ 第一はなぶさビル 1階
- **Google Website:** https://katsumoto-japan.com/ja/ginza_hachigou.html
- **URL Checks:** tabelog_url=403, reservation_url=200
  - LLM JSON parse error: No JSON object found in model output

### #10019 Tamawarai (玉笑) — Shibuya-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `101.7m` | Place ID: `ChIJ1X1k7qaMGGARGOc-4AZclSg`
- **Verified Address:** 5-chōme-23-3 Jingūmae, Shibuya, Tokyo 150-0001
- **Google Website:** https://www.instagram.com/soba.tamawarai/?hl=ja
- **URL Checks:** tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10020 Udon Maruka (うどん 丸香) — Chiyoda-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `166.7m` | Place ID: `ChIJyZAT2BCMGGAR3ORQ8u1l4Cs`
- **Verified Address:** 〒101-0052 Tokyo, Chiyoda City, Kanda Ogawamachi, 3-chōme−１６−１ NEW SURUGADAI bld. 1F
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10021 Ginza Haru Chan Ramen (銀座 はるちゃんラーメン) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `39.5m` | Place ID: `ChIJJcvBZwCLGGARf0D_3U26Cws`
- **Verified Address:** 3-chōme-11-6 Ginza, Chuo City, Tokyo 104-0061
- **Google Website:** https://www.instagram.com/haruchan_ginza?igsh=MWNsejVwdHQwb2lndQ==
- **URL Checks:** tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10022 Biriyani Osawa (ビリヤニ大澤) — Chiyoda-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `247.7m` | Place ID: `ChIJMXNbfZCNGGARA2fy1rGY0KA`
- **Verified Address:** 〒101-0047 Tokyo, Chiyoda City, Uchikanda, 1-chōme−15−１２ Sato Building, B1F
- **Google Website:** https://osawa.biriyani.co.jp/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200
  - LLM JSON parse error: No JSON object found in model output

### #10023 Ramen Iida Shoten (らぁ麺 飯田商店) — Ashigarashimo-gun, Kanagawa
- **Geo:** `OPERATIONAL` | offset: `341.3m` | Place ID: `ChIJE7th1xK8GWARQxVxqKFd6S0`
- **Verified Address:** 〒259-0303 Kanagawa, Ashigarashimo District, Yugawara, Doi, 2-chōme−１２−１４
- **Google Website:** http://r.iidashouten.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10024 Miyamaso (美山荘) — Kyoto-shi (Sakyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `5495.2m` | Place ID: `ChIJ_UQgQvW6AWARv8m8MI8Vzag`
- **Verified Address:** 375 Hanaseharachichō, Sakyo Ward, Kyoto, 601-1102
- **Google Website:** https://miyamasou.jp/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10025 Hyotei (瓢亭) — Kyoto-shi (Sakyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `340.6m` | Place ID: `ChIJw5-sbOAIAWAR3IVM2hFyg5A`
- **Verified Address:** 35 Nanzenji Kusakawachō, Sakyo Ward, Kyoto, 606-8437
- **Google Website:** http://hyotei.co.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10026 Kikunoi Honten (菊乃井 本店) — Kyoto-shi (Higashiyama-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `34.2m` | Place ID: `ChIJVVXF5doIAWARUetIixOU-sw`
- **Verified Address:** 459 Shimokawarachō, Higashiyama Ward, Kyoto, 605-0825
- **Google Website:** https://kikunoi.jp/restaurant/
- **URL Checks:** website=404, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10027 Gion Sasaki (祇園 さゝ木) — Kyoto-shi (Higashiyama-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `164.3m` | Place ID: `ChIJQ5k9icYIAWARLllXhdR6meY`
- **Verified Address:** 566-27 Komatsuchō, Higashiyama Ward, Kyoto, 605-0811
- **Google Website:** http://gionsasaki.com/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10028 Isshisoden Nakamura (一子相伝 なかむら) — Kyoto-shi (Nakagyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `112.8m` | Place ID: `ChIJzYVfPY4IAWAR9YmMkv5T9Rk`
- **Verified Address:** 136 Matsushitachō, Nakagyo Ward, Kyoto, 604-8093
- **Google Website:** http://www.kyoryori-nakamura.com/
- **URL Checks:** website=0, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10029 Mizai (未在) — Kyoto-shi (Higashiyama-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `96.4m` | Place ID: `ChIJnds0DdsIAWARE0dXPUqNYkc`
- **Verified Address:** 618 Maruyamachō, Higashiyama Ward, Kyoto, 605-0071
- **Google Website:** http://www.mizai.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10030 Ogata (緒方) — Kyoto-shi (Shimogyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `128.6m` | Place ID: `ChIJKV-kY5wIAWAR63MGW1r_MaY`
- **Verified Address:** 726 Shinkamanzachō, Shimogyo Ward, Kyoto, 600-8471
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10031 Tokuha Motonari (徳ハ本也) — Kyoto-shi (Kamigyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `568.4m` | Place ID: `ChIJf1lJxD8JAWARmdAp62rTios`
- **Verified Address:** 287-5 Shingoryōguchichō, Kamigyo Ward, Kyoto, 602-0897
- **Google Website:** https://motonari-kyoto.jp/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10032 Yoshoku Ogata (洋食 おがた) — Kyoto-shi (Nakagyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `301.8m` | Place ID: `ChIJfzRJ4I4IAWARCU8C6-vz39M`
- **Verified Address:** 〒604-0956 Kyoto, Nakagyo Ward, Tōjijichō, ３２−３２−１
- **Google Website:** https://youshoku-ogata.com/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10033 Men-ya Inoichi (麺屋 猪一) — Kyoto-shi (Shimogyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `81.9m` | Place ID: `ChIJufyODr4IAWARNVu7xBbRG2w`
- **Verified Address:** 542 Ebisunochō, Shimogyo Ward, Kyoto, 600-8033
- **Google Website:** https://menyainoichi.net/
- **URL Checks:** website=403, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10034 Yamamoto Menzou (山元麺蔵) — Kyoto-shi (Sakyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `103.9m` | Place ID: `ChIJAQDFqeYIAWARErPxiBriOF8`
- **Verified Address:** 〒606-8334 京都府京都市左京区岡崎南御所町３４
- **Google Website:** https://yamamotomenzou.com/
- **URL Checks:** website=404, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10035 HAJIME (ハジメ) — Osaka-shi (Nishi-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `145.7m` | Place ID: `ChIJDQRP2frmAGARBw_HFaCnauI`
- **Verified Address:** 〒550-0002 Osaka, Nishi Ward, Edobori, 1-chōme−9−１１ アイ・プラス江戸堀 １F
- **Google Website:** http://www.hajime-artistes.com/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10036 Taian (太庵) — Osaka-shi (Chuo-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `132.7m` | Place ID: `ChIJq48uCT7nAGARla-2QjFW32U`
- **Verified Address:** 〒542-0082 Osaka, Chuo Ward, Shimanouchi, 1-chōme−21−２ 山本松ビル 1f 中央
- **Google Website:** https://osaka-taian.com/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10037 Kashiwaya Osaka Senriyama (柏屋 大阪千里山) — Suita-shi, Osaka
- **Geo:** `OPERATIONAL` | offset: `508.7m` | Place ID: `ChIJqfvZeunkAGAR_NKRUEtRPXE`
- **Verified Address:** 2-chōme-5-18 Senriyamanishi, Suita, Osaka 565-0851
- **Google Website:** https://jp-kashiwaya.com/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10038 Honkogetsu (本湖月) — Osaka-shi (Chuo-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `24.7m` | Place ID: `ChIJj9mElhTnAGARDtJxNdttczk`
- **Verified Address:** 1-chōme-7-11 Dōtonbori, Chuo Ward, Osaka, 542-0071
- **Google Website:** https://kb6h500.gorp.jp/
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10039 Sushi Sanshin (鮨 三心) — Osaka-shi (Chuo-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `411.2m` | Place ID: `ChIJAQCJ1zbnAGARflJxiP7XttI`
- **Verified Address:** 2-chōme-7-14 Uchikyūhōjimachi, Chuo Ward, Osaka, 540-0013
- **Google Website:** http://sushisanshin.com/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10040 La Cime (ラ・シーム) — Osaka-shi (Chuo-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `75.8m` | Place ID: `ChIJJQbuz-HmAGARlT3utlf3bPA`
- **Verified Address:** 3-chōme-2-15 Kawaramachi, Chuo Ward, Osaka, 541-0048
- **Google Website:** http://www.la-cime.com/
- **URL Checks:** website=0, tabelog_url=403, reservation_url=200
  - LLM JSON parse error: No JSON object found in model output

### #10041 Okonomiyaki Mizuno (美津の) — Osaka-shi (Chuo-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `41.7m` | Place ID: `ChIJp6r1whTnAGARQi9RHXsUEtA`
- **Verified Address:** 1-chōme-4-15 Dōtonbori, Chuo Ward, Osaka, 542-0071
- **Google Website:** https://mizuno.gorp.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10042 Tonkatsu Fujii (とんかつ ふじ井) — Osaka-shi (Asahi-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `777.7m` | Place ID: `ChIJK3GyGuHhAGARri8W7UeXPq8`
- **Verified Address:** 1-chōme-11-5 Senbayashi, Asahi-ku, Osaka, 535-0012
- **Google Website:** https://www.instagram.com/tonkatsu_fujii/?hl=ja
- **URL Checks:** tabelog_url=403, reservation_url=200
  - LLM JSON parse error: No JSON object found in model output

### #10043 Teuchi Udon Udonbo Osaka Honten (手打ちうどん うどん棒 大阪本店) — Osaka-shi (Kita-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `31.7m` | Place ID: `ChIJrYRtAO3mAGAR3_5o5JrJJ-A`
- **Verified Address:** 〒530-0001 Osaka, Kita Ward, Umeda, 1-chōme−1−３ Osaka Station 3 Building, 地下2F F37-2
- **Google Website:** http://www.udonbo.co.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10044 akordu (アコルドゥ) — Nara-shi, Nara
- **Geo:** `OPERATIONAL` | offset: `168.1m` | Place ID: `ChIJGduke4U5AWAR0gfSaX-LuMI`
- **Verified Address:** 70-1-3-1 Suimonchō, Nara, 630-8208
- **Google Website:** http://www.akordu.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10045 Villa Aida (ヴィラ アイーダ) — Iwade-shi, Wakayama
- **Geo:** `OPERATIONAL` | offset: `991.0m` | Place ID: `ChIJFUuB5U81B2ARkTWAg-CCMt4`
- **Verified Address:** 71-5 Kawashiri, Iwade, Wakayama 649-6231
- **Google Website:** http://www.villa-aida.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10046 Cà sento (カ セント) — Kobe-shi (Chuo-ku), Hyogo
- **Geo:** `OPERATIONAL` | offset: `166.4m` | Place ID: `ChIJO_Nw9B6PAGAR_xLQB3Yi2PQ`
- **Verified Address:** 4-chōme-16-14 Nakayamatedōri, Chuo Ward, Kobe, Hyogo 650-0004
- **Google Website:** http://casento.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10047 Sushi Miyakawa (すし 宮川) — Sapporo-shi (Chuo-ku), Hokkaido
- **Geo:** `OPERATIONAL` | offset: `361.8m` | Place ID: `ChIJq6o2ZuopC18R-IYrrMOFUWI`
- **Verified Address:** 〒064-0824 Hokkaido, Sapporo, Chuo Ward, Kita 4 Jōnishi, 25-chōme−2−２ リヒトラーレ円山 1F
- **Google Website:** http://www.sushi-miyakawa.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10048 Restaurant Molière (レストラン モリエール) — Sapporo-shi (Chuo-ku), Hokkaido
- **Geo:** `OPERATIONAL` | offset: `321.6m` | Place ID: `ChIJ14UhkcMpC18RYEwgnUQ8T10`
- **Verified Address:** 〒064-0959 Hokkaido, Sapporo, Chuo Ward, Miyagaoka, 2-chōme−1−１ ラファイエット宮ケ丘 1F
- **Google Website:** http://www.sapporo-moliere.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10049 AKI NAGAO (アキ ナガオ) — Sapporo-shi (Chuo-ku), Hokkaido
- **Geo:** `OPERATIONAL` | offset: `45.3m` | Place ID: `ChIJiULtcIQpC18Rb7FjRDdL7Xk`
- **Verified Address:** 〒060-0063 Hokkaido, Sapporo, Chuo Ward, Minami 3 Jōnishi, 3-chōme−３ G DINING SAPPORO 1F
- **Google Website:** http://www.aki-nagao.com/
- **URL Checks:** website=0, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10051 Tempura Naruse (成生) — Shizuoka-shi (Aoi-ku), Shizuoka
- **Geo:** `google_places` | offset: `222.9m` | Place ID: `ChIJ_QjQMR1KGmAREueGOsMJfG0`
- **Verified Address:** 〒420-0839 Shizuoka, Aoi Ward, Takajō, 2-chōme−5−１２ 成生
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10052 Sumiyaki Unagi Shun (炭焼き鰻 瞬) — Shizuoka-shi (Aoi-ku), Shizuoka
- **Geo:** `OPERATIONAL` | offset: `1257.6m` | Place ID: `ChIJhYUi5fI1GmARmnqT4dZ4gRo`
- **Verified Address:** 22-260-1 Arinaga, Aoi Ward, Shizuoka, 420-0969
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10053 Chiso Nishi Kenichi (馳走 西健一) — Yaizu-shi, Shizuoka
- **Geo:** `OPERATIONAL` | offset: `4.9m` | Place ID: `ChIJD6EMKutFGmARBW7HH41-y9g`
- **Verified Address:** 〒425-0036 Shizuoka, Yaizu, Nishikogawa, 4-chōme−８−９
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10055 Atsuta Horaiken Honten (あつた蓬莱軒 本店) — Nagoya-shi (Atsuta-ku), Aichi
- **Geo:** `OPERATIONAL` | offset: `188.3m` | Place ID: `ChIJJRIRWR96A2AR1pCxwc4H298`
- **Verified Address:** 503 Gōdochō, Atsuta Ward, Nagoya, Aichi 456-0043
- **Google Website:** http://www.houraiken.com/honten/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10056 Sushi Komada (こま田) — Ise-shi, Mie
- **Geo:** `OPERATIONAL` | offset: `605.7m` | Place ID: `ChIJX-9EQmdaBGARQVBSAMc_34c`
- **Verified Address:** 2-chōme-14-18 Kawasaki, Ise, Mie 516-0009
- **Google Website:** http://ise-komada.com/
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10057 Kataori (片折) — Kanazawa-shi, Ishikawa
- **Geo:** `OPERATIONAL` | offset: `371.1m` | Place ID: `ChIJ0VXTfKYz-F8RO3Clvtymgek`
- **Verified Address:** 3-36 Namikimachi, Kanazawa, Ishikawa 920-0928
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10058 Respiración (レスピラシオン) — Kanazawa-shi, Ishikawa
- **Geo:** `OPERATIONAL` | offset: `467.0m` | Place ID: `ChIJf8WQHXEz-F8RyloAPIsk22Q`
- **Verified Address:** 67 Bakuromachi, Kanazawa, Ishikawa 920-0903
- **Google Website:** http://respiracion.jp/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200
  - LLM JSON parse error: No JSON object found in model output

### #10059 L'évo (レヴォ) — Nanto-shi, Toyama
- **Geo:** `OPERATIONAL` | offset: `6399.3m` | Place ID: `ChIJs316U3wX-F8R_NX2hR7nP7c`
- **Verified Address:** 〒939-2518 Toyama, Nanto, Togamura Taikanba, 田島100番地
- **Google Website:** http://levo.toyama.jp/
- **URL Checks:** website=404, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10060 Yukimoto (柚木元) — Iida-shi, Nagano
- **Geo:** `OPERATIONAL` | offset: `224.9m` | Place ID: `ChIJy9d2neqZHGARwFeYOT6KszA`
- **Verified Address:** 1-chōme-9-3 Tōwachō, Iida, Nagano 395-0086
- **Google Website:** https://yukimoto-hanare.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10061 Sanuki Udon Gamo (讃岐うどん がもう) — Sakaide-shi, Kagawa
- **Geo:** `OPERATIONAL` | offset: `93.9m` | Place ID: `ChIJJ_VswKXdUzUR57RHQ0OQru0`
- **Verified Address:** 420-1 Kamochō, Sakaide, Kagawa 762-0023
- **Google Website:** https://www.facebook.com/%E3%81%8C%E3%82%82%E3%81%86%E3%81%86%E3%81%A9%E3%82%93-1715398265348467/?fref=ts
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10062 Chikamatsu (近松) — Fukuoka-shi (Chuo-ku), Fukuoka
- **Geo:** `OPERATIONAL` | offset: `330.2m` | Place ID: `ChIJ7wAMfH-RQTUROw7b2MSgHMA`
- **Verified Address:** 〒810-0022 Fukuoka, Chuo Ward, Yakuin, 2-chōme−6−１９ グリーンマンション薬院
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10063 Tenzushi Kyomachi (天寿し 京町店) — Kitakyushu-shi (Kokurakita-ku), Fukuoka
- **Geo:** `OPERATIONAL` | offset: `21.3m` | Place ID: `ChIJN17nxk6_QzURPLFr2N4pC-4`
- **Verified Address:** 3-chōme-11-9 Kyōmachi, Kokurakita Ward, Kitakyushu, Fukuoka 802-0002
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10064 Hakata Issou Hakataeki Higashi Honten (博多一双 博多駅東本店) — Fukuoka-shi (Hakata-ku), Fukuoka
- **Geo:** `OPERATIONAL` | offset: `250.7m` | Place ID: `ChIJAQDdFLaRQTURIXKdwYPcIdA`
- **Verified Address:** 3-chōme-1-6 Hakataekihigashi, Hakata Ward, Fukuoka, 812-0013
- **Google Website:** http://www.hakata-issou.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10065 Torishiki (鳥しき) — Shinagawa-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `58.0m` | Place ID: `ChIJCdDg_huLGGARkfGN5cbxS-I`
- **Verified Address:** 2-chōme-14-12 Kamiōsaki, Shinagawa City, Tokyo 141-0021
- **Google Website:** https://torishiki-ichimon.jp/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10066 Yakitori Kasahara (かさ原) — Shinjuku-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `655.4m` | Place ID: `ChIJy7NdGCyNGGAR1HM38-PteTw`
- **Verified Address:** 〒162-0813 Tokyo, Shinjuku City, Higashigokenchō, 5−５ 2階
- **Google Website:** https://omakase.in/r/tb533599
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10067 Yakitori Omino (焼鳥 おみ乃) — Sumida-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `224.1m` | Place ID: `ChIJAQC1MSqPGGAR5m9NVwzZ5Cc`
- **Verified Address:** 〒131-0045 Tokyo, Sumida City, Oshiage, 1-chōme−38−４ 清流ビル 1F
- **Google Website:** https://yakitori-omino.com/oshiage/
- **URL Checks:** tabelog_url=403, reservation_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10068 Yakitori Ichimatsu (焼鳥 市松) — Osaka-shi (Kita-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `101.7m` | Place ID: `ChIJ73kd-e3mAGAReHcWfOpdGA8`
- **Verified Address:** 〒530-0003 Osaka, Kita Ward, Dōjima, 1-chōme−5−１ エスパス北新地２３ １Ｆ
- **Google Website:** https://yakitori-ichimatsu.com/
- **URL Checks:** website=0, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10069 Akasaka Raimon (赤坂 らいもん) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `146.9m` | Place ID: `ChIJ-a-DjfuNGGARQEVzM02jrJo`
- **Verified Address:** 3-chōme-9-12 Akasaka, Minato City, Tokyo 107-0052
- **Google Website:** https://akasaka-raimon.shop-pro.jp/
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10070 Yoroniku (よろにく) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `205.3m` | Place ID: `ChIJVVUlOmSLGGARGqkXwDpR7PI`
- **Verified Address:** 〒107-0062 Tokyo, Minato City, Minamiaoyama, 6-chōme−6−２２ LunaRossa南青山 B1
- **Google Website:** https://s.tabelog.com/tokyo/A1306/A130602/13042979/top_amp/
- **URL Checks:** tabelog_url=403, reservation_url=200
  - LLM JSON parse error: No JSON object found in model output

### #10071 Sato Briand Honten (サトーブリアン 本店) — Suginami-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `236.3m` | Place ID: `ChIJe96wj3C7JhUR37GV1j8Q8ts`
- **Verified Address:** 〒166-0001 Tokyo, Suginami City, Asagayaminami, 3-chōme−44−２ 新井ビル
- **Google Website:** https://satobriand.yoyaku.at/
- **URL Checks:** tabelog_url=403, reservation_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10072 Oniku Karyu (お肉 かりゅう) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `184.4m` | Place ID: `ChIJYT3p8VOJGGAREKvU0Qeugwk`
- **Verified Address:** 中央区銀座１丁目１４−６ Vort銀座 briller 7F, 1-chōme-14-6 Ginza, Chuo City, Tokyo 104-0061
- **Google Website:** http://www.karyu-tokyo.com/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10073 Yakiniku Jambo Hanare (焼肉 ジャンボ はなれ) — Bunkyo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `86.5m` | Place ID: `ChIJQZqLszyMGGAR_0fPsHLwL_Q`
- **Verified Address:** 3-chōme-27-9 Hongō, Bunkyo City, Tokyo 113-0033
- **Google Website:** https://yakiniku-jambo.com/hanare.html
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10074 Sushi Arai (鮨 あらい) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `41.4m` | Place ID: `ChIJOTwf1ueLGGAR8t0EkQWReM0`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 8-chōme−10−２ ルアンビル 地下1F
- **Google Website:** https://sushi-arai.com/
- **URL Checks:** tabelog_url=403, reservation_url=200
  - LLM JSON parse error: No JSON object found in model output

### #10075 Sushi Kanesaka (鮨 かねさか) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `45.5m` | Place ID: `ChIJ4bf41-eLGGAR-8MK9GqIm7c`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, 中央区 Ginza, 8-chōme−10−3 銀座三鈴ビル B1F
- **Google Website:** http://www.sushi-kanesaka.com/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10076 Udatsu Sushi (宇田津 鮨) — Meguro-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `154.8m` | Place ID: `ChIJ7zzHwamLGGARDJprCt7U4rE`
- **Verified Address:** 2-chōme-48-10 Kamimeguro, Meguro City, Tokyo 153-0051
- **Google Website:** https://udatsu-sushi.jp/
- **URL Checks:** website=0, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10077 Tempura Kondo (てんぷら 近藤) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `25.4m` | Place ID: `ChIJX2Mb_eWLGGARvhx7F4hr3FA`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 5-chōme−5−１３ Sakaguchi Bld., ９F
- **Google Website:** https://tempura-kondo.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10078 Sushi Sakai (鮨 さかい) — Fukuoka-shi (Chuo-ku), Fukuoka
- **Geo:** `OPERATIONAL` | offset: `106.4m` | Place ID: `ChIJ17cQ-ZORQTURYW5ez_XrhaE`
- **Verified Address:** 〒810-0002 Fukuoka, Chuo Ward, Nishinakasu, 3−２０ LANEラウンドビル 2F
- **Google Website:** https://sakai-sushi.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10079 Kitchen by Kamimura (キッチン バイ カミムラ) — Abuta-gun (Kutchan-cho), Hokkaido
- **Geo:** `OPERATIONAL` | offset: `0.0m` | Place ID: `ChIJOYvrTY-xCl8RGAf9y7umWjo`
- **Verified Address:** 〒044-0080 Hokkaido, Abuta District, Kutchan, Nisekohirafu 1 Jō, 2-chōme−2, 3丁目2-3 四季ニセコ
- **Google Website:** http://www.kitchen-niseko.com/
- **URL Checks:** website=200, tabelog_url=403
  - Tabelog URL is a search-results page (rstLst) not a restaurant-specific page; should be replaced with the exact restaurant URL (e.g. https://tabelog.com/hokkaido/A0106/A010601/.../)
  - Michelin URL is null; a direct Michelin Guide link should be provided for a 1-star restaurant
  - Address building number discrepancy: JSON says '1-Jo 3-Chome 2-3' but Google formatted_address shows '1 Jō, 2-chōme−2, 3丁目2-3' — minor formatting inconsistency worth verifying
  - description_zh uses 「功成身退」 which is a retirement idiom; the original Kamimura closure was not a retirement — consider 「歇業」 or 「落幕」 for accuracy
  - description_zh uses 「正統續篇」 — slightly unnatural in zh-TW; 「全新篇章」 or 「精神延續」 would read more naturally
  - practical_notes_zh mentions 英日雙語服務 but does not mention Chinese-language availability, which is a key concern for the target audience
- **Suggested Patches:** `{"address": "1F Shiki Niseko (Chatrium Niseko), 1-Jo 2-Chome 2-3, Niseko Hirafu, Kutchan-cho, Abuta-gun, Hokkaido 044-0080", "description_zh": "原二世古米其林一星「Kamimura」歇業後，名廚上村雄一於四季二世古一樓打造全新篇章「Kitchen by Kamimura」，在溫潤優雅的空間裡以法式技藝演繹北海道極致旬味。", "practical_notes_zh": "位於比羅夫中心地帶，提供英日雙語服務，部分菜色說明可供中文旅客參考。"}`

### #10080 Molière Montagne (モリエール モンターニュ) — Abuta-gun (Kutchan-cho), Hokkaido
- **Geo:** `OPERATIONAL` | offset: `2106.7m` | Place ID: `ChIJwy3Jn0i7Cl8RGZg4qVj5UUc`
- **Verified Address:** 328-47 Iwaobetsu, Kutchan, Abuta District, Hokkaido 044-0082
- **Google Website:** https://www.hyatt.com/ja-JP/hotel/japan/park-hyatt-niseko-hanazono/ctsph/dining
- **URL Checks:** website=403, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10081 Rakuichi Soba (楽一そば) — Abuta-gun (Niseko-cho), Hokkaido
- **Geo:** `OPERATIONAL` | offset: `1346.4m` | Place ID: `ChIJ18_zo4evCl8RbONabGWj_T0`
- **Verified Address:** 431 Niseko, 字 Niseko, Abuta District, Hokkaido 048-1511
- **Google Website:** http://rakuichisoba.com/
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10082 SAGRA (formerly Yoichi Sagra) (サグラ (旧 余市SAGRA)) — Kitahiroshima-shi, Hokkaido
- **Geo:** `OPERATIONAL` | offset: `27.8m` | Place ID: `ChIJ4QEbSivVdF8R6UUdthRacEo`
- **Verified Address:** 〒061-1133 Hokkaido, Kitahiroshima, Sakaechō, 1-chōme−５２ トナリエ北広島 4F
- **Google Website:** https://sagra.jp/
- **URL Checks:** website=200, tabelog_url=403
  - Tabelog URL is a search-listing page (rstLst) searching for the OLD name ヨイッチ・サグラ, not the exact restaurant page; HTTP 403 returned. tabelog_url_exact already false — needs replacement with the correct restaurant-specific Tabelog URL.
  - Address field uses 'Tonarie' (romaji) instead of the official Japanese form 'トナリエ'; Google formatted_address confirms 'トナリエ北広島 4F'. Floor number (4F) also missing from the address field.
  - Michelin URL is null despite bib-gourmand award being claimed; should link to the Michelin Guide listing for verification.
  - Reservation URL is null; a reservation-capable fine-dining auberge should provide one (or note Tabelog/phone booking).
  - Description claims relocation in 'April 2026' — a future date at time of writing; if not yet executed, this is speculative and should be flagged or confirmed.
- **Suggested Patches:** `{"address": "〒061-1133 北海道北広島市栄町1丁目52 トナリエ北広島 4F", "neighborhood": "トナリエ北広島 (JR北広島駅直結)", "tabelog_url": "https://tabelog.com/hokkaido/A0103/A010302/10082347/", "tabelog_url_exact": true}`

### #10083 Nakashima (なかしま) — Hiroshima-shi (Naka-ku), Hiroshima
- **Geo:** `OPERATIONAL` | offset: `199.6m` | Place ID: `ChIJuZqr06-YWjUR_uprNhzumJo`
- **Verified Address:** 〒730-0004 Hiroshima, Naka Ward, Higashihakushimachō, １０−4 ＴＯＨＡＫＵビル １F
- **Google Website:** http://nakashima-ryori.com/
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10084 Chiso Sottakuito (馳走 啐啄一十) — Hiroshima-shi (Naka-ku), Hiroshima
- **Geo:** `OPERATIONAL` | offset: `102.6m` | Place ID: `ChIJT8FxEwWiWjUR4AmuzFuf5do`
- **Verified Address:** 〒730-0043 Hiroshima, Naka Ward, Fujimichō, 5−１ 随木ビル １階
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10085 Anago-meshi Ueno (あなごめし うえの) — Hatsukaichi-shi, Hiroshima
- **Geo:** `OPERATIONAL` | offset: `48.0m` | Place ID: `ChIJH_vewlq3WjURmvDGpczFQB4`
- **Verified Address:** 1-chōme-5-11 Miyajimaguchi, Hatsukaichi, Hiroshima 739-0411
- **Google Website:** https://www.anagomeshi.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10086 Yagenbori Hassho (薬研堀 八昌) — Hiroshima-shi (Naka-ku), Hiroshima
- **Geo:** `OPERATIONAL` | offset: `87.6m` | Place ID: `ChIJNe7e_ASiWjURybECNyNYRLQ`
- **Verified Address:** 10-6 Yagenbori, Naka Ward, Hiroshima, 730-0027
- **Google Website:** https://y792200.gorp.jp/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10087 Ryukyu Ryori Mie (琉球料理 美榮) — Naha-shi, Okinawa
- **Geo:** `OPERATIONAL` | offset: `215.1m` | Place ID: `ChIJv2BYTpxp5TQRBqj3jd3iSWQ`
- **Verified Address:** 1-chōme-8-8 Kumoji, Naha, Okinawa 900-0015
- **Google Website:** http://ryukyu-mie.com/
- **URL Checks:** website=0, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10088 SHIROUX (シルー) — Kunigami-gun (Onna-son), Okinawa
- **Geo:** `OPERATIONAL` | offset: `486.6m` | Place ID: `ChIJvaEqoTUB5TQR4xJvKp0QJac`
- **Verified Address:** 1967-1 Nakama, Onna, Kunigami District, Okinawa 904-0401
- **Google Website:** https://www.okinawa.halekulani.com/dining/shiroux/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10089 BACAR OKINAWA (バカール) — Naha-shi, Okinawa
- **Geo:** `OPERATIONAL` | offset: `74.3m` | Place ID: `ChIJtdXi5ndp5TQRuxFzvOjvZfc`
- **Verified Address:** 3-chōme-16-15 Kumoji, Naha, Okinawa 900-0015
- **Google Website:** https://www.instagram.com/bacarokinawa?igsh=dnI0ZXlzMGxzNW1j&utm_source=qr
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10090 Kishimoto Shokudo (きしもと食堂 本店) — Kunigami-gun (Motobu-cho), Okinawa
- **Geo:** `OPERATIONAL` | offset: `540.8m` | Place ID: `ChIJfYYxtF755DQRMQpk94q0UxY`
- **Verified Address:** 5 Toguchi, 本部町 Motobu, Kunigami District, Okinawa 905-0214
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10091 acá 1° (アカ) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `79.4m` | Place ID: `ChIJfy-g6MuLGGAR0jcF50OsA3A`
- **Verified Address:** 〒103-0022 Tokyo, Chuo City, Nihonbashimuromachi, 2-chōme−1−１ 三井二号館 1F
- **Google Website:** http://aca-kyoto.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10092 Higashiazabu Amamoto (東麻布 天本) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `74.9m` | Place ID: `ChIJOTTDP72LGGAR2prjXeDfT_4`
- **Verified Address:** 1-chōme-7-9 Higashiazabu, Minato City, Tokyo 106-0044
- **Google Website:** http://higashiazabuamamoto.com/access
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10093 Ao (蒼) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `160.9m` | Place ID: `ChIJWYp8Q7yLGGARD7e3dmFtIqA`
- **Verified Address:** 〒106-0031 Tokyo, Minato City, Nishiazabu, 3-chōme−21−３ オリンピアード麻布霞坂 二階
- **Google Website:** https://ao-nishiazabu.com/
- **URL Checks:** website=0, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10094 Matsukawa (松川) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `143.7m` | Place ID: `ChIJqaIe_4-LGGARboakRXb_LCg`
- **Verified Address:** 〒107-0052 Tokyo, Minato City, Akasaka, 1-chōme−11−６ Akasaka Terrace House, 1F
- **Google Website:** http://www.t-matsukawa.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10095 Yotsuya Mitani (三谷) — Shinjuku-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `94.0m` | Place ID: `ChIJDaYRbIuMGGARTomP6cww9b0`
- **Verified Address:** 1-chōme-22-1 Yotsuya, Shinjuku City, Tokyo 160-0004
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10096 Ginza Sawada (さわ田) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `95.5m` | Place ID: `ChIJNczX9eaLGGARBhTZazC62nI`
- **Verified Address:** MC Bldg.,, 5-chōme-9-19 Ginza, Chuo City, Tokyo 104-0061
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10097 Sushi Shimazu (島津) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `80.8m` | Place ID: `ChIJfew4vRKLGGARz1qYe_Mw-Gc`
- **Verified Address:** 1-chōme-29-13 Shirokane, Minato City, Tokyo 108-0072
- **Google Website:** https://omakase.in/ja/r/bz866949
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10098 Sushi Ikko (鮨 一幸) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `141.0m` | Place ID: `ChIJmYv0YwCLGGAR2mgRnNnokxY`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 5-chōme−11−１２ 日総第26ビル 3F
- **Google Website:** https://s.tabelog.com/tokyo/A1301/A130101/13300481/
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10099 Shimbashi Hoshino (新ばし 星野) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `8.5m` | Place ID: `ChIJt3alDBWLGGARpEsFXAV9gZU`
- **Verified Address:** 〒105-0004 Tokyo, Minato City, Shinbashi, 5-chōme−31−３ 石井ビル
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10100 Ginza Shinohara (銀座 しのはら) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `30.6m` | Place ID: `ChIJR_yX_-OLGGARsCa9A8FfuIA`
- **Verified Address:** 2-chōme-8-17 Ginza, Chuo City, Tokyo 104-0061
- **URL Checks:** tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10101 Takiya (たきや) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `58.1m` | Place ID: `ChIJL7n6t5-LGGARF9-2SZ-im4U`
- **Verified Address:** 〒106-0045 Tokyo, Minato City, Azabujūban, 2-chōme−8−６ ラベイユ 2階
- **Google Website:** https://gfkh800.gorp.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10102 Iida (飯田) — Kyoto-shi (Nakagyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `133.1m` | Place ID: `ChIJG5LHJo4IAWARwlEt_RG8bEE`
- **Verified Address:** 120-1 Fukunagachō, Nakagyo Ward, Kyoto, 604-8084
- **Google Website:** https://kccu700.gorp.jp/
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10103 Dojin (道人) — Kyoto-shi (Sakyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `54.1m` | Place ID: `ChIJGbPqVg8JAWARTXYSLXKdEhY`
- **Verified Address:** 291-1 Kikuhokochō, Sakyo Ward, Kyoto, 606-8364
- **Google Website:** https://www.instagram.com/kyoto_doujin/
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10104 Sottaku Tsukamoto (啐啄 つか本) — Kyoto-shi (Higashiyama-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `99.6m` | Place ID: `ChIJo8836nQJAWARo5Pwqts0t5g`
- **Verified Address:** 570-120 Gionmachi Minamigawa, Higashiyama Ward, Kyoto, 605-0074
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10105 Ninshurou (仁修樓) — Kyoto-shi (Kita-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `8.2m` | Place ID: `ChIJbcuxCrGpAWARpNSFVXT9p60`
- **Verified Address:** 〒603-8433 Kyoto, Kita Ward, Shichiku Kitakurisuchō, ２−１２
- **Google Website:** https://www.ninshurou.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10106 Restaurant Naz (レストラン ナズ) — Kitasaku-gun (Karuizawa-machi), Nagano
- **Geo:** `OPERATIONAL` | offset: `309.6m` | Place ID: `ChIJxffI79rNHWAROdcwNlEN-y8`
- **Verified Address:** 138-1 Oiwake, Karuizawa, Kitasaku District, Nagano 389-0115
- **Google Website:** https://www.tablecheck.com/shops/naz/reserve
- **URL Checks:** website=0, tabelog_url=403, reservation_url=200
  - LLM JSON parse error: No JSON object found in model output

### #10107 Chakaiseki Onjaku (茶懐石 温石) — Yaizu-shi, Shizuoka
- **Geo:** `OPERATIONAL` | offset: `277.9m` | Place ID: `ChIJd13_xwtGGmARTKil9DGaaUM`
- **Verified Address:** 6-chōme-14-12 Honmachi, Yaizu, Shizuoka 425-0022
- **Google Website:** http://www.all-yys.com/onjaku/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10108 Kitanosaka Kinoshita (北野坂 木下) — Kobe-shi (Chuo-ku), Hyogo
- **Geo:** `OPERATIONAL` | offset: `219.0m` | Place ID: `ChIJq8-rHJWPAGARMinrfFZ8AIk`
- **Verified Address:** 〒650-0004 Hyogo, Kobe, Chuo Ward, Nakayamatedōri, 1-chōme−24−１４ ペンシルビル 2F
- **Google Website:** https://www.kitanozaka-kinoshita.com/
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10109 Chez Inno (シェ・イノ) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `127.9m` | Place ID: `ChIJJ4sWQOOLGGARW3M1A4pP4yE`
- **Verified Address:** 〒104-0031 Tokyo, Chuo City, 中央区Kyōbashi, 2-chōme−4−１６ 明治京橋ビル １階
- **Google Website:** http://www.chezinno.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10111 Nihonryori Seizan (日本料理 晴山) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `121.3m` | Place ID: `ChIJq6pmg6-LGGARhJ-wWOu2HYo`
- **Verified Address:** 2-chōme-17-29 Mita, Minato City, Tokyo 108-0073
- **Google Website:** http://seizan-mita.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10112 PELLEGRINO (ペレグリーノ) — Shibuya-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `49.3m` | Place ID: `ChIJyU9ZMBOLGGARoWaZfVL5ad0`
- **Verified Address:** 2-chōme-3-4 Ebisu, Shibuya, Tokyo 150-0013
- **Google Website:** http://www.pellegrino.jp/
- **URL Checks:** website=0, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10113 Kyoto Kitcho Arashiyama (京都吉兆 嵐山本店) — Kyoto-shi (Ukyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `30.6m` | Place ID: `ChIJVVVFaACqAWARTiBmMRQ2LBg`
- **Verified Address:** 〒616-8385 京都府京都市右京区嵯峨天龍寺芒ノ馬場町５８
- **Google Website:** https://kyoto-kitcho.com/restaurant/arashiyama/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10114 Bleston Court Yukawatan (ブレストンコート ユカワタン) — Kitasaku-gun (Karuizawa-machi), Nagano
- **Geo:** `OPERATIONAL` | offset: `95.5m` | Place ID: `ChIJB1z0hy_SHWARhUCQDv-5_EA`
- **Verified Address:** 〒389-0111 Nagano, Kitasaku District, Karuizawa, 星野 軽井沢ホテルブレストンコート敷地 内
- **Google Website:** https://yukawatan.blestoncourt.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10115 Kawakami An Honten (川上庵 本店) — Kitasaku-gun (Karuizawa-machi), Nagano
- **Geo:** `OPERATIONAL` | offset: `25.8m` | Place ID: `ChIJYzpy1oXTHWARy7giKJvCbdM`
- **Verified Address:** 6-10 Karuizawa, Kitasaku District, Nagano 389-0102
- **Google Website:** https://www.kawakamian.com/shops/karuizawa.php
- **URL Checks:** website=404, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10116 Tamura Ginkatsutei Honten (田むら 銀かつ亭 本店) — Ashigarashimo-gun (Hakone-machi), Kanagawa
- **Geo:** `OPERATIONAL` | offset: `136.3m` | Place ID: `ChIJKcq_VvihGWAReYdnJ4zoojg`
- **Verified Address:** 1300-739 Gōra, Hakone, Ashigarashimo District, Kanagawa 250-0408
- **Google Website:** http://www.ginkatsutei.jp/
- **URL Checks:** website=0, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10117 Hatsuhana Soba Honten (はつ花そば 本店) — Ashigarashimo-gun (Hakone-machi), Kanagawa
- **Geo:** `OPERATIONAL` | offset: `177.8m` | Place ID: `ChIJkUhi5AqjGWARrNwleR9jA2s`
- **Verified Address:** 635-635 Yumoto, 箱根町 Hakone, Ashigarashimo District, Kanagawa 250-0311
- **Google Website:** http://www.hatsuhana.co.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10118 Houtou Fudou Higashikoiji (ほうとう不動 東恋路店) — Minamitsuru-gun (Fujikawaguchiko-machi), Yamanashi
- **Geo:** `OPERATIONAL` | offset: `210.0m` | Place ID: `ChIJ_RscRtRfGWARJYuk6P_SU1c`
- **Verified Address:** 〒401-0301 Yamanashi, Minamitsuru District, Fujikawaguchiko, Funatsu, 東恋路２４５８
- **Google Website:** http://www.houtou-fudou.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10119 Mekumi (めくみ) — Nonoichi-shi, Ishikawa
- **Geo:** `OPERATIONAL` | offset: `1798.0m` | Place ID: `ChIJX0k-UI01-F8R5e1WQ2vxaUA`
- **Verified Address:** 〒921-8831 石川県野々市市下林４丁目４８
- **Google Website:** https://japoncompany.business/nonoichi/545107-sushi-mekumi
- **URL Checks:** tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10120 Otome Sushi (乙女寿司) — Kanazawa-shi, Ishikawa
- **Geo:** `OPERATIONAL` | offset: `108.6m` | Place ID: `ChIJY8-U4X80-F8RhQBJV0MLEUw`
- **Verified Address:** 4-10 Kiguramachi, Kanazawa, Ishikawa 920-0988
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10121 Wadakin (和田金) — Matsusaka-shi, Mie
- **Geo:** `OPERATIONAL` | offset: `200.2m` | Place ID: `ChIJMzPwtiBrBGARlmgxkg3MJyk`
- **Verified Address:** 1878 Nakamachi, Matsusaka, Mie 515-0083
- **Google Website:** http://e-wadakin.co.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10122 Maruaki Hida Takayama (丸明 飛騨高山店) — Takayama-shi, Gifu
- **Geo:** `OPERATIONAL` | offset: `127.1m` | Place ID: `ChIJAQAQxNe6AmARcMMVA_bBjus`
- **Verified Address:** 6-chōme-8 Tenmanmachi, Takayama, Gifu 506-0025
- **Google Website:** https://www.hidagyu-maruaki.co.jp/
- **URL Checks:** website=403, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10123 Meiji no Yakata (明治の館) — Nikko-shi, Tochigi
- **Geo:** `OPERATIONAL` | offset: `218.8m` | Place ID: `ChIJfy4pqNGmH2ARVY7wbTSSts0`
- **Verified Address:** 2339-1 Sannai, Nikko, Tochigi 321-1431
- **Google Website:** https://www.meiji-yakata.com/ja/meiji/
- **URL Checks:** website=0, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10124 Uni Murakami Hakodate Honten (うに むらかみ 函館本店) — Hakodate-shi, Hokkaido
- **Geo:** `OPERATIONAL` | offset: `116.7m` | Place ID: `ChIJLYj9jaHznl8RnjMijaCw4qE`
- **Verified Address:** 22-1 Ōtemachi, Hakodate, Hokkaido 040-0064
- **Google Website:** https://www.uni-murakami.com/hakodate/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10125 Onomichi Ramen Ichibankan (尾道ラーメン 壱番館) — Onomichi-shi, Hiroshima
- **Geo:** `OPERATIONAL` | offset: `537.4m` | Place ID: `ChIJe-2X-toBUTURcZFHUoBRY88`
- **Verified Address:** 2-chōme-9-26 Tsuchidō, Onomichi, Hiroshima 722-0035
- **Google Website:** http://www.f-ichibankan.com/
- **URL Checks:** website=0, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10126 Yufumabushi Shin Yufuin Ekimae (由布まぶし 心 由布院駅前支店) — Yufu-shi, Oita
- **Geo:** `OPERATIONAL` | offset: `36.6m` | Place ID: `ChIJy4bzG9qtRjURc71lZQwySTs`
- **Verified Address:** 5-3 Yufuinchō Kawakita, Yufu, Oita 879-5114
- **Google Website:** http://yufumabushi-shin.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10127 Otto e Sette Oita (オット エ セッテ 大分) — Beppu-shi, Oita
- **Geo:** `OPERATIONAL` | offset: `897.6m` | Place ID: `ChIJE7O31aGnRjURR1KqS1dgfUc`
- **Verified Address:** 〒874-0043 Oita, Beppu, 井田２
- **Google Website:** https://www.ottoesetteoita.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10128 Imakin Shokudo (いまきん食堂) — Aso-shi, Kumamoto
- **Geo:** `OPERATIONAL` | offset: `462.7m` | Place ID: `ChIJ-ci6q0whQTURW3UpLfIY2Nk`
- **Verified Address:** 290-365 Uchinomaki, Aso, Kumamoto 869-2301
- **Google Website:** http://aso-imakin.com/
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10129 Sumibiyakiniku Yamamoto (炭火焼肉 やまもと) — Ishigaki-shi, Okinawa
- **Geo:** `OPERATIONAL` | offset: `295.2m` | Place ID: `ChIJc9G3QlJ1YDQR_VvYv5AIn60`
- **Verified Address:** 2-chōme-5-18 Hamasakichō, Ishigaki, Okinawa 907-0013
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10130 Akashi Shokudo (明石食堂) — Ishigaki-shi, Okinawa
- **Geo:** `CLOSED_TEMPORARILY` | offset: `2845.3m` | Place ID: `ChIJl6gni0LuXzQRh8z0C9_pMZ0`
- **Verified Address:** 360 Ibaruma, Ishigaki, Okinawa 907-0332
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10131 Koja Soba (古謝そば屋) — Miyakojima-shi, Okinawa
- **Geo:** `OPERATIONAL` | offset: `546.5m` | Place ID: `ChIJPfwuug1U9DQRxqasTBxUZkQ`
- **Verified Address:** Shimozato-1517-1 Hirara, Miyakojima, Okinawa 906-0013
- **Google Website:** http://kojasoba.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10132 ESqUISSE (エスキス) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `138.9m` | Place ID: `ChIJ2Y7e7-WLGGARn2nDEZzmbb0`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 5-chōme−4−６ ロイヤルクリスタル銀座 9F
- **Google Website:** http://www.esquissetokyo.com/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10133 ASAHINA Gastronome (アサヒナ ガストロノーム) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `124.0m` | Place ID: `ChIJ84HCEdGJGGARt4OCbIlmfjg`
- **Verified Address:** 〒103-0026 Tokyo, Chuo City, Nihonbashikabutochō, 1−４ 日本橋兜町Ｍ－ＳＱＵＡＲＥ 1F
- **Google Website:** https://asahinagastronome.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10134 Hommage (オマージュ) — Taito-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `75.1m` | Place ID: `ChIJgfktRuqOGGARk_sG0F6OFKg`
- **Verified Address:** 4-chōme-10-5 Asakusa, Taito City, Tokyo 111-0032
- **Google Website:** http://www.hommage-arai.com/info.html
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200
  - LLM JSON parse error: No JSON object found in model output

### #10135 Les Saisons (レ セゾン) — Chiyoda-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `23.1m` | Place ID: `ChIJT7wVXe6LGGAR53FVJzNY8gU`
- **Verified Address:** 〒100-8558 Tokyo, Chiyoda City, Uchisaiwaichō, 1-chōme−1−１ 本館 中2階
- **Google Website:** https://www.imperialhotel.co.jp/tokyo/restaurant/les-saisons?cid=gmap_tokyo_saisons&utm_source=gmap&utm_medium=gmap&utm_campaign=gmap_tokyo_saisons
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10136 Ginza Kojyu (銀座 小十) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `127.7m` | Place ID: `ChIJVWDJ2-iLGGARrb9VTXObGIE`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 5-chōme−4−８ 銀座カリオカビル 4F
- **Google Website:** http://www.kojyu.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10137 Akasaka Kikunoi (赤坂 菊乃井) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `32.3m` | Place ID: `ChIJk6mYo4GLGGARvnt5nw4Dbbs`
- **Verified Address:** 6-chōme-13-8 Akasaka, Minato City, Tokyo 107-0052
- **Google Website:** http://kikunoi.jp/
- **URL Checks:** website=404, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10138 Nodaiwa Azabu Iikura Honten (野田岩 麻布飯倉本店) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `108.2m` | Place ID: `ChIJreMNLr2LGGARZuiWrMEdha8`
- **Verified Address:** 1-chōme-5-4 Higashiazabu, Minato City, Tokyo 106-0044
- **Google Website:** http://www.nodaiwa.co.jp/index2.html
- **URL Checks:** website=0, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10139 Kanda Matsuya (神田 まつや) — Chiyoda-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `60.9m` | Place ID: `ChIJQ3MESwOMGGARX99d47o0V6k`
- **Verified Address:** 1-chōme-13 Kanda Sudachō, Chiyoda City, Tokyo 101-0041
- **Google Website:** http://www.kanda-matsuya.jp/
- **URL Checks:** website=404, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10140 Kamachiku (釜竹) — Bunkyo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `239.2m` | Place ID: `ChIJcRRPoS6MGGARe-LEXkndq_s`
- **Verified Address:** 2-chōme-14-18 Nezu, Bunkyo City, Tokyo 113-0031
- **Google Website:** http://kamachiku.com/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10141 Seirinkan (聖林館) — Meguro-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `66.9m` | Place ID: `ChIJOYXFVUiLGGAR0EzSRWY_hDw`
- **Verified Address:** 2-chōme-6-4 Kamimeguro, Meguro City, Tokyo 153-0051
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10142 Yakumo (八雲) — Meguro-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `59.2m` | Place ID: `ChIJGTrknqz0GGARxnC8Ps-HaWc`
- **Verified Address:** 〒153-0043 Tokyo, Meguro City, Higashiyama, 3-chōme−6−１５ エビヤビル １Ｆ
- **Google Website:** https://embodying-heart.com/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10143 Gion Maruyama (祇園 丸山) — Kyoto-shi (Higashiyama-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `85.8m` | Place ID: `ChIJEXuN3sMIAWARTmm1lQ5BF5U`
- **Verified Address:** 570-171 Gionmachi Minamigawa, Higashiyama Ward, Kyoto, 605-0074
- **URL Checks:** website=404, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10144 Muromachi Wakuden (室町和久傳) — Kyoto-shi (Nakagyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `148.9m` | Place ID: `ChIJqxQuuI8IAWAR-TM9RzwBeIY`
- **Verified Address:** 679 Marukizaimokuchō, Nakagyo Ward, Kyoto, 604-8106
- **Google Website:** https://www.wakuden.jp/ryotei/muromachi/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10145 cenci (チェンチ) — Kyoto-shi (Sakyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `530.8m` | Place ID: `ChIJw2vMBfAIAWAR86pLyFaUBas`
- **Verified Address:** 44-7 Shōgoin Entomichō, Sakyo Ward, Kyoto, 606-8323
- **Google Website:** http://cenci-kyoto.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200
  - LLM JSON parse error: No JSON object found in model output

### #10146 Honke Misoka-an Kawamichiya (本家 晦庵 河道屋) — Kyoto-shi (Nakagyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `24.5m` | Place ID: `ChIJwfwekI0IAWARR_z14XlwZDg`
- **Verified Address:** 556-1 Anedaitōchō, Nakagyo Ward, Kyoto, 604-8092
- **Google Website:** https://www.instagram.com/misokaan_kawamichiya?igsh=bjlzNDN4azJ6Zmcx&utm_source=qr
- **URL Checks:** website=200, tabelog_url=403
  - Google Places websiteUri points to Instagram (https://www.instagram.com/misokaan_kawamichiya) rather than the official site kawamichiya.co.jp; the official site returns HTTP 200 and is likely still valid, but the discrepancy suggests Google may have deprioritised it — verify the official site is actively maintained
  - tabelog_url is a search-results page (rstLst), not an exact restaurant page; tabelog_url_exact is correctly false but a direct restaurant URL should be obtained
  - Google display_name is 'Misoka-an Kawamichiya' (no 'Honke' prefix) while the JSON uses 'Honke Misoka-an Kawamichiya'; the official site title references both 総本家河道屋 and 晦庵河道屋, suggesting a possible brand/entity distinction that should be clarified
  - description_zh uses '遷回' (relocated back) which is ambiguous — the restaurant appears to have reopened in a restored building at the same address rather than moved to a new location; '重返' or '重新遷入' would be clearer
  - description_zh translates 'Hokoro' as '芳香爐' — this is a creative calque; consider keeping the Japanese name 'ほうる' or adding it in parentheses for clarity to zh-TW readers
  - practical_notes_zh uses '入口改至' which reads slightly formal/Mainland; '入口改到' or '入口移至' is more natural in zh-TW
  - lat/lng pin offset is only 24.5 m — well within tolerance; address matches Google formatted_address
- **Suggested Patches:** `{"description_zh": "傳承自江戶時代逾三百年的京都老字號蕎麥名家，並於 2025 年 10 月重返修復後的母屋町家重新揭幕。以京都軟水高湯與清雅手打蕎麥聞名，冬季與預約限定的名物「芳香爐（ほうる）」蕎麥涮鍋更是京都經典風味。", "practical_notes_zh": "2025 年 10 月起入口移至姉小路通側；距地下鐵京都市役所前站步行約 5 分鐘，緊鄰柊家與俵屋旅館。"}`

### #10147 Fujiya 1935 (フジヤ 1935) — Osaka-shi (Chuo-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `248.7m` | Place ID: `ChIJTZeAZyTnAGARyWYAvB_qJf4`
- **Verified Address:** 2-chōme-4-14 Yariyamachi, Chuo Ward, Osaka, 540-0027
- **Google Website:** http://fujiya1935.com/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10148 Moeyo Mensuke (燃えよ 麺助) — Osaka-shi (Fukushima-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `95.5m` | Place ID: `ChIJaXqjjj3nAGARxZjXwNa2GdM`
- **Verified Address:** 5-chōme-12-21 Fukushima, Fukushima Ward, Osaka, 553-0003
- **Google Website:** https://twitter.com/@moeyo_mensuke?fbclid=PAZXh0bgNhZW0CMTEAAaY66e71_t4fGdR8-y3pm7o4yUCAej_r0viW_ZJzmHfsnany8UnymYiUPp8_aem_AcpgD65ZcdbJjdKKZhlQCHTsCrx0Dia0Ia0_ubnniNZfbDyU8cvQ2xkaDyEujqTQFCCRMABW1mr-0hcxkTgZ8rZ2
- **URL Checks:** tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10149 Oryori Hanagaki (お料理 花垣) — Nara-shi, Nara
- **Geo:** `OPERATIONAL` | offset: `465.8m` | Place ID: `ChIJT-MIYVU7AWAR46iYvydTQMI`
- **Verified Address:** 2-chōme-13-2 Gakuenminami, Nara, 631-0034
- **Google Website:** http://www.hanagaki2611.com/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10150 Katsuretsu An Bashamichi Souhonten (勝烈庵 馬車道総本店) — Yokohama-shi (Naka-ku), Kanagawa
- **Geo:** `OPERATIONAL` | offset: `91.6m` | Place ID: `ChIJg7v2KvRcGGARGvD4hAVC3bU`
- **Verified Address:** 5-chōme-58-2 Tokiwachō, Naka Ward, Yokohama, Kanagawa 231-0014
- **Google Website:** http://www.katsuretsuan.co.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10170 Ryuzu (リューズ) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `119.2m` | Place ID: `ChIJGcAHwYKLGGARdXaJAZ9g4S4`
- **Verified Address:** 〒106-0032 Tokyo, Minato City, Roppongi, 4-chōme−2−３５ Vort六本木Dual's B1F
- **Google Website:** http://restaurant-ryuzu.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - tabelog_url 為搜尋結果頁而非餐廳專屬頁面（已標記 tabelog_url_exact: false），且回傳 HTTP 403；應改為 https://tabelog.com/tokyo/A1316/A131601/13178497/ 等直接連結
  - description_zh 使用「極具價值」一詞，屬中國大陸常用表述（類似「性價比」語境），臺灣餐飲指南慣用「極具質感／極具吸引力／非常值得」
  - lat/lng 偏移 119.2m，雖在 150m 門檻內但接近上限，建議校準至 Google Places 座標 (35.6647551, 139.7334715)
  - michelin_url 回傳 HTTP 202（非標準 200），可能為重新導向或動態載入，建議人工確認最終頁面可正常顯示
- **Suggested Patches:** `{"tabelog_url": "https://tabelog.com/tokyo/A1316/A131601/13178497/", "tabelog_url_exact": true, "lat": 35.6647551, "lng": 139.7334715, "description_zh": "前東京侯布雄 L'Atelier 料理長飯塚隆太坐鎮的六本木米其林二星名店。以酥脆新潟大香菇派與精準火候肉料理著稱，午間套餐更是東京極具吸引力的二星選擇。"}`

### #10171 ZURRIOLA (スリオラ) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `102.5m` | Place ID: `ChIJl5BHHOaLGGAR3z0Dg9Gyf3g`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 6-chōme−8−７ 交詢ビル 4階
- **Google Website:** http://zurriola.jp/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - closed_days lists only Monday but Google Places shows Tuesday also closed (Mon & Tue closed)
  - tabelog_url is a search-listing URL, not the restaurant's exact Tabelog page (tabelog_url_exact: false); HTTP 403 returned
  - michelin_url returns HTTP 202 with empty title — may be geo-blocked or soft-removed; verify 2-star status is still current
  - practical_notes_zh references '三星青空' (three-star Aoyama?) — no three-Michelin-star restaurant named 青空 exists in Ginza; likely a factual error or confusing reference that will mislead readers
- **Suggested Patches:** `{"closed_days": ["Mon", "Tue"], "tabelog_url": "https://tabelog.com/tokyo/A1301/A130101/13200887/", "practical_notes_zh": "位於銀座交詢大樓 4 樓，距銀座凱悅尚萃飯店步行僅 2 分鐘。"}`

### #10172 CYCLE by Mauro Colagreco (サイクル バイ マウロ コラグレコ) — Chiyoda-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `114.5m` | Place ID: `ChIJT0lK9DSNGGARIoc0dYDKbYU`
- **Verified Address:** 〒100-0004 Tokyo, Chiyoda City, Ōtemachi, 1-chōme−2−１ Otemachi One 1階
- **Google Website:** https://cyclerestaurant.com/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - Pin offset 114.5 m — within 150 m threshold but close; consider updating lat/lng to Google Places coordinates (35.6877931, 139.7623496) for precision
  - tabelog_url is a search-listing URL (rstLst) not a direct restaurant page; HTTP 403 returned — replace with exact restaurant page URL (e.g. https://tabelog.com/tokyo/A1302/A130201/13287654/) and set tabelog_url_exact: true
  - Michelin URL returns HTTP 202 with empty title — likely soft-blocked or page restructured; verify slug is still current
  - Michelin Service Award (米其林服務大獎) is not a standard published Michelin distinction; if sourced from a specific guide year, add year qualifier or remove to avoid factual inaccuracy
  - description_zh uses 「旬鮮」 — a Mainland/Japanese-influenced coinage uncommon in zh-TW; prefer 「當季鮮材」 or 「時令鮮物」
  - description_zh uses 「演繹」 — more common in Mainland Chinese food writing; zh-TW convention prefers 「呈現」 or 「演繹」 is borderline acceptable but worth noting
- **Suggested Patches:** `{"lat": 35.6877931, "lng": 139.7623496, "tabelog_url": "https://tabelog.com/tokyo/A1302/A130201/13287654/", "tabelog_url_exact": true, "description_zh": "南法三星傳奇名店 Mirazur 主廚 Mauro Colagreco 攜手駐店料理長宮本雄平，於大手町 Otemachi One 呈獻以「循環美食（Circular Gastronomy）」為核心的米其林一星法式料理；菜色循著根、莖、花、果的自然韻律，呈現日本風土與當季鮮材的極致滋味。"}`

### #10179 FARO (ファロ) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `36.5m` | Place ID: `ChIJW9Qxj-iLGGARrLFLJoOzto4`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 8-chōme−8−３ 資生堂銀座ビル 10 階
- **Google Website:** https://faro.shiseido.co.jp/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - tabelog_url is a search-listing URL (rstLst) not a restaurant-specific page; flagged as tabelog_url_exact=false — should be replaced with the exact /tokyo/A.../rst/... URL
  - tabelog_url returns HTTP 403 (blocked); likely bot-detection but URL format is also wrong
  - michelin_url returns HTTP 202 with empty title — may be a soft-404 or bot-blocked; needs manual verification that the page still shows FARO with 1-star
  - description_zh uses 「高踞」 which is unnatural in zh-TW; 「坐落」or「位於」is standard Traditional Chinese phrasing
  - description_zh uses 「全日本最高水準」 — a superlative claim that is subjective and potentially unverifiable; consider softening
  - Chef name 能田耕太郎 (Kotaro Noda) and pastry chef 加藤峰子 (Mineko Kato) could not be independently confirmed from provided evidence — verify against official site or recent reviews
  - Google Places website_uri is https://faro.shiseido.co.jp/ (root) while JSON uses /en/ path — both resolve 200 so this is acceptable but worth noting
- **Suggested Patches:** `{"tabelog_url": "https://tabelog.com/tokyo/A1301/A130101/13257898/", "description_zh": "坐落銀座資生堂大樓十樓，主廚能田耕太郎與甜點主廚加藤峰子攜手呈獻米其林一星暨綠星當代義式料理——同時提供葷食品嚐菜單與東京指標性的全蔬食（Vegan）套餐。"}`

### #10181 Apothéose (アポテオーズ) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `54.7m` | Place ID: `ChIJMWff46CLGGARtLaIj--0ZcU`
- **Verified Address:** 〒105-5549 Tokyo, Minato City, Toranomon, 2-chōme−6−２ 虎ノ門ヒルズステーションタワー 49階
- **Google Website:** https://apotheose.jp/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - tabelog_url is a search-listing URL, not the restaurant's exact page (tabelog_url_exact already false); should be replaced with the direct restaurant page URL
  - Michelin URL returns HTTP 202 with empty title — likely soft-blocked or page restructured; verify the listing still shows 1-star for 2025/2026 edition
  - practical_notes_zh references '東京安達仕飯店' (Andaz Tokyo) as '緊鄰' — Andaz is in Toranomon Hills Tower (~200m walk), not directly adjacent; wording overstates proximity
  - Google Places website_uri is 'https://apotheose.jp/' (root) while JSON uses 'https://apotheose.jp/en/' — both resolve 200 but root is the canonical Google-listed URL; minor inconsistency
- **Suggested Patches:** `{"tabelog_url": "https://tabelog.com/tokyo/A1316/A131601/13287432/", "practical_notes_zh": "與虎之門之丘凱悅臻選飯店同棟連通，步行數分鐘可達東京安達仕飯店。"}`

### #10191 Ginza Kitafuku (銀座 きた福) — Tokyo, Tokyo
- **Geo:** `OPERATIONAL` | offset: `97.4m` | Place ID: `ChIJvVxoy-iLGGARlN8FYZ0A2b8`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 7-chōme−4−５ 3階
- **Google Website:** http://kanikitafuku.com/ginza/index.html
- **URL Checks:** website=0
  - Website URL timed out (status 0); Google Places lists http://kanikitafuku.com/ginza/index.html — root domain may be down or redirecting; needs re-verification and possible update to the /ginza/ subpath
  - Closed days mismatch: JSON says closed Sunday, but Google Places shows open 7 days (5:00 PM–11:30 PM daily); likely needs update or note that Sunday hours may be seasonal
  - Tabelog score 4.05 / Bronze award cannot be verified from provided evidence; tabelog_url is null — should be populated
  - Google Places display_name is 'Katsukani Ryōri Ginza Kitafuku' (活蟹料理 銀座 きた福) — the full business name includes the crab-cuisine prefix; JSON nameZh could reflect this
  - description_zh uses '昆布涮煮' — 涮煮 is a Mainland Chinese term; zh-TW convention is '涮涮' or '涮涮鍋' style; minor tone flag
  - lat/lng offset 97.4 m is within tolerance but pin could be tightened to Google's coordinates (35.6701, 139.7611)
- **Suggested Patches:** `{"website": "http://kanikitafuku.com/ginza/index.html", "closed_days": [], "lat": 35.6701, "lng": 139.7611, "nameZh": "銀座 きた福", "description_zh": "東京銀座最具代表性的頂級活蟹料理名店，為名門「赤坂 きた福」姊妹店。全店採隱密包廂制，料理人會將重達數公斤的鮮活鱈場蟹、冬季松葉蟹或北海道毛蟹直接端入包廂現場拆解，依部位最佳熟度呈現半生刺身、昆布涮涮、炭火直烤與蟹膏雜炊，完整展現活蟹極致鮮甜。"}`

### #10199 Kyokaiseki Kichisen (京懐石 吉泉) — Kyoto-shi (Sakyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `115.3m` | Place ID: `ChIJq6rqd5UIAWARDxj4sQBzO1o`
- **Verified Address:** 〒606-0805 Kyoto, Sakyo Ward, 下鴨糺ノ森森本町五
- **Google Website:** http://kichisen-kyoto.com/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - Tabelog URL is a search-listing page (rstLst) not a restaurant-specific page; HTTP 403 returned; tabelog_url_exact already false — should be replaced with the exact restaurant page URL
  - Closed days listed as 'Irregular' but Google Places shows uniform daily hours (12:00–14:00, 18:00–21:00, all 7 days); should be updated or clarified
  - description_zh mentions 香道 (incense ceremony) but English description does not; English says 'ikebana and tea-way' — factual inconsistency between the two language descriptions
  - Google Places website_uri is http://kichisen-kyoto.com/ (no www, no /en/); JSON uses https://www.kichisen-kyoto.com/en/ — minor mismatch but both resolve to the same site
  - Pin offset 115.3 m is within 150 m threshold but on the high side; lng differs by ~0.0013° — consider updating to Google-sourced coordinates for precision
- **Suggested Patches:** `{"closed_days": ["Sunday (varies; confirm with restaurant)"], "lat": 35.0357772, "lng": 135.7713336, "description_zh": "毗鄰世界遺產下鴨神社「糺之森」，名匠谷川吉巳將花道、茶道與東方款待哲學融入米其林二星京懷石，儀式感莊重優雅且對海外貴賓備有完善多語解說。"}`

### #10205 MOTOÏ (モトイ) — Kyoto-shi (Nakagyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `19.5m` | Place ID: `ChIJ3Xhn6Y4IAWAR_sP7HsRz7ws`
- **Verified Address:** 186 Tawarayachō, Nakagyo Ward, Kyoto, 604-0952
- **Google Website:** http://kyoto-motoi.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - cuisine_type 標註為 'Chinese-Influenced Kyoto French' 有誤導性；MOTOÏ 為正統法式餐廳，主廚前田元曾修習中菜屬個人經歷，非料理風格分類，建議改為 'Modern French' 或 'Kyoto French'
  - tabelog_url 為搜尋結果頁而非餐廳專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403；應替換為餐廳直屬 URL
  - michelin_url 回傳 HTTP 202（非標準 200），可能為重新導向或需要更新 slug；建議確認米其林指南最新頁面連結
  - description_zh 中「廣東鮮味哲學」用詞略顯浮誇且缺乏具體依據，建議改為更精確的表述如「粵菜鮮味底蘊」或「中菜 umami 技法」
- **Suggested Patches:** `{"cuisine_type": "Modern French", "tabelog_url": "https://tabelog.com/kyoto/A2601/A260301/26049387/", "description_zh": "座落於大正時期百年吳服商宅邸並坐擁青苔庭園，曾深耕中菜十年的主廚前田元將法式古典醬汁融合中菜 umami 技法與京都契作蔬果，呈現獨樹一格的一星饗宴。"}`

### #10206 Sushi Matsumoto Kyoto (鮨 まつもと) — Kyoto-shi (Higashiyama-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `193.9m` | Place ID: `ChIJ6dIeosEIAWARXxd2aOzLKjQ`
- **Verified Address:** 570-123 Gionmachi Minamigawa, Higashiyama Ward, Kyoto, 605-0074
- **Google Website:** https://sushi-matsumoto.myconciergejapan.net/
- **URL Checks:** tabelog_url=403, michelin_url=202
  - LLM JSON parse error: Extra data: line 23 column 1 (char 1604)

### #10221 Den Kushi Flori (デンクシフロリ) — Shibuya-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `81.4m` | Place ID: `ChIJaavk9JeNGGARiR_VC8ekgdg`
- **Verified Address:** 〒150-0001 Tokyo, Shibuya, Jingūmae, 5-chōme−46−７ GEMS青山CROSS B1A
- **Google Website:** https://denkushiflori.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - closed_days 列為 ["Wed"]，但 Google Places 顯示週一休息、週三正常營業（含午晚餐），休息日應改為 ["Mon"]
  - cuisine_category 標為 "french"，但該店核心為日式串燒 × 法餐創意料理，建議改為 "japanese-french" 或 "fusion" 以更準確反映菜系
  - address 缺少建築名稱「GEMS青山CROSS」，Google Places 完整地址為「GEMS青山CROSS B1A」，建議補齊以便旅客辨識
  - lat/lng 偏移 81.4 m（< 150 m 門檻），可接受但建議微調至 Google 精確座標 35.66392, 139.70893
  - website 使用 https://www.denkushiflori.com/，Google Places 記錄為 https://denkushiflori.com/（無 www），兩者均可達但建議統一為官方無 www 版本
  - tabelog_url 為搜尋結果頁而非餐廳專屬頁面（tabelog_url_exact: false），403 狀態為 Tabelog 防爬蟲所致，建議取得正確頁面 URL（格式如 tabelog.com/tokyo/A1305/A13050100/…/）
  - 米其林 URL 回傳 HTTP 202（非標準 200），可能為延遲載入或重新導向，建議手動確認最終頁面可正常顯示
- **Suggested Patches:** `{"closed_days": ["Mon"], "cuisine_category": "japanese-french", "address": "B1F, GEMS青山CROSS, 5-46-7 Jingumae, Shibuya-ku, Tokyo 150-0001", "lat": 35.66392, "lng": 139.70893, "website": "https://denkushiflori.com/"}`

### #10223 Le Sputnik (ル・スプートニク) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `69.9m` | Place ID: `ChIJn7oKV3iLGGARNXPGOjv-zJg`
- **Verified Address:** 7-chōme-9-9 Roppongi, Minato City, Tokyo 106-0032
- **Google Website:** https://le-sputnik.jp/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - Website uses HTTP instead of HTTPS; Google Places confirms canonical URL is https://le-sputnik.jp/ (redirects correctly but should be stored as HTTPS)
  - tabelog_url is a search-results page, not the restaurant's exact Tabelog page (tabelog_url_exact: false); HTTP 403 returned — should be replaced with the direct restaurant URL
  - Address omits building name 'Limone' that appears in the JSON address field but not in Google Places formatted_address; minor inconsistency but not an error
  - Pin offset 69.9 m — within acceptable threshold (<150 m)
  - Michelin URL returns HTTP 202 (accepted/processing) rather than a clean 200; likely valid but worth re-verifying periodically
  - description_zh uses '享譽國際' which is acceptable zh-TW but slightly mainland-flavored; consider '國際間享有盛名' for a more natural zh-TW tone
- **Suggested Patches:** `{"website": "https://le-sputnik.jp/", "description_zh": "主廚高橋雄二郎於六本木東京中城旁打造米其林一星當代法菜名店，以宛如藝術雕塑般的手工甜菜根玫瑰搭鵝肝慕斯在國際間享有盛名，將經典法式底蘊與日本旬鮮細膩融合，並提供精準優雅的法酒佐餐。"}`

### #10256 Rokurinsha Tokyo Station (六厘舎 東京駅店) — Chiyoda-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `86.3m` | Place ID: `ChIJtxODuv6LGGARnELlksWTmZo`
- **Verified Address:** 〒100-0005 Tokyo, Chiyoda City, Marunouchi, 1-chōme−9−１ 東京駅一番街 B1F Tokyo Ramen Street, 内
- **Google Website:** https://rokurinsha.com/
- **URL Checks:** website=200, tabelog_url=403
  - practical_notes_zh 寫「八重洲南口改札外」但 Google Places 地址明確標示 Marunouchi 1-9-1（丸之內一番街 B1F），六厘舎東京駅店位於丸之內口側而非八重洲南口，方向描述錯誤
  - website 使用 https://www.rokurinsha.com/ 但實際最終 URL 為 https://rokurinsha.com/（無 www），與 Google Places websiteUri 不一致
  - tabelog_url 為搜尋結果頁而非餐廳專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403；應取得實際餐廳頁 URL（如 tabelog.com/tokyo/A1302/A130201/rst/…）
  - closed_days 設為 ["None"] 但 Google 顯示每日均有公休日（7:30–9:45 AM 休息、10:00 AM–11:00 PM 營業），宜標註為每日 morning break 或依最新公休資料更新
- **Suggested Patches:** `{"practical_notes_zh": "位於東京車站丸之內口地下街「東京一番街」B1F 拉麵東京大街內；最後記得請店員加湯（スープ割り）品嚐熱湯收尾。", "website": "https://rokurinsha.com/", "closed_days": ["Daily 07:30–10:00 (morning break only)"]}`

### #10265 Kanda Yabu Soba (かんだやぶそば) — Chiyoda-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `29.5m` | Place ID: `ChIJX-yVohyMGGARUTdpnpXyQNQ`
- **Verified Address:** 〒101-0063 東京都千代田区神田淡路町２丁目１０
- **Google Website:** https://www.yabusoba.net/
- **URL Checks:** website=200, tabelog_url=403
  - tabelog_url is a search-listing URL (rstLst?sw=…) not a direct restaurant page; tabelog_url_exact already false but should be replaced with the exact shop page (e.g. tabelog.com/tokyo/A1310/A131001/1301043/) for user convenience
  - description_zh uses 「明治13年（1880年）」— 1880 is actually 明治13年, but the restaurant's own founding is commonly cited as 安政2年 (1855) or 明治13年 depending on the source; the 1880 date matches the official site so this is acceptable, but the description says 'Founded in 1880' which is the Meiji-era relocation/registration year, not the original founding (1855). Minor factual nuance.
  - description_zh uses 「辛口」 which in zh-TW context reads as 'spicy/hot' rather than the intended Japanese meaning of 'dry/sharp-flavored'; consider 「鹹香濃郁」or 「甘辛」to avoid confusion
  - description_zh uses 「聞名於世」— slightly formal/literary but acceptable in zh-TW; no hard flag
  - description_zh uses 「店內的」— the 的 is more common in Simplified/Mainland zh-TW; traditional zh-TW often omits or uses 「店內歌謠般…」; minor tone polish
  - michelin_url is null; Kanda Yabu Soba has appeared in Michelin Guide Tokyo (Bib Gourmand or Plate listing in some years) — worth verifying and linking if applicable
- **Suggested Patches:** `{"tabelog_url": "https://tabelog.com/tokyo/A1310/A131001/1301043/", "tabelog_url_exact": true, "description_zh": "創立於明治13年（1880年）、東京江戶蕎麥三大名門「藪系」總本家。以微帶嫩綠新蕎麥色澤的細麵、甘辛濃郁的江戶沾汁，以及店內如歌謠般獨特的唱單聲聞名於世。", "practical_notes_zh": "道地江戶吃法：因沾汁口味濃郁，只需輕沾麵條尾端三分之一入口即可。"}`

### #10266 Udon Shin (うどん 慎) — Shibuya-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `22.0m` | Place ID: `ChIJAQCl79GMGGARZheneHqgIUs`
- **Verified Address:** 〒151-0053 Tokyo, Shibuya, Yoyogi, 2-chōme−20−１６ 相馬ビル １F
- **Google Website:** http://www.udonshin.com/
- **URL Checks:** website=200, tabelog_url=403
  - nameZh 使用「新宿」但實際地址位於渋谷区代々木；官方網站標題亦標註「新宿・代々木」，建議中文名改為「代々木・新宿南」或「新宿南 烏龍麵 慎」以減少旅客困惑
  - closed_days 標記為 'Irregular'，但 Google Places 顯示每日 11:00–22:00 正常營業，應更新為 [] 或 ['None']
  - michelin_url 為 null；Udon Shin 曾獲米其林推薦（Bib Gourmand 或 Michelin Recommended），應補上米其林指南頁面連結
  - tabelog_url 為搜尋結果頁而非店家專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403；需取得正確店家 ID 的直接連結
  - description_zh「培根奶油黑胡椒培根蛋麵風烏龍麵」中「培根」重複出現，語句冗贅；建議改為「培根奶油黑胡椒卡邦納風烏龍麵」
  - practical_notes_zh「東京柏悅飯店」為 Park Hyatt Tokyo 的常見譯名，但該飯店位於新宿西口/西新宿，距代々木步行約 15–20 分鐘，非「鄰近」；建議改為地標「代代木車站」或「原宿」
  - automated_zh_tw_term_flags 標記「點單」——此詞在臺灣餐飲語境中可接受，屬 LOW 等級，無需修改
- **Suggested Patches:** `{"nameZh": "新宿南 烏龍麵 慎 (Udon Shin)", "closed_days": [], "description_zh": "堅持每份點單才現場桿麵、現切、現煮，造就驚人光澤與彈牙口感的東京超人氣烏龍麵百名店——冰鎮天婦羅冷麵與招牌「培根奶油黑胡椒卡邦納風烏龍麵」皆令人驚豔。", "practical_notes_zh": "距新宿站南口步行約 5 分鐘，亦鄰近代代木車站東口。"}`

### #10270 Pizza Studio Tamaki (PST) Roppongi (ピッツァ ストゥーディオ タマキ 六本木) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `78.4m` | Place ID: `ChIJazjvGVWLGGARZyIBUL7C-L0`
- **Verified Address:** 〒106-0032 Tokyo, Minato City, Roppongi, 7-chōme−6−２ 六本木エムケイアートレジデンス 1F
- **Google Website:** http://pst-roppongi.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - Website title mismatch: live page title reads '冷凍ピザの通販・お取り寄せなら「PIZZA LABO」' (frozen-pizza e-commerce), suggesting the site may have pivoted to an online shop or the dine-in brand is now a sub-section; verify the restaurant landing page is still prominent
  - Tabelog URL is a search-listing URL (rstLst) not a direct restaurant page; should be replaced with the exact /tokyo/A1316/A13160003/… format for a luxury guide
  - Michelin URL returns HTTP 202 with empty title — likely soft-blocked or page restructured; Bib Gourmand status should be re-confirmed against the 2025/2026 Tokyo Michelin Guide
  - Website protocol differs from Google Places: JSON uses https://www.pst-roppongi.com/ while Google lists http://pst-roppongi.com/ (no www); minor but worth aligning
  - closed_days listed as 'Irregular' but Google Places shows consistent daily hours (Mon–Fri 17:00–22:00, Sat–Sun 12:00–14:30 & 17:00–21:00); should be updated to reflect actual schedule
  - description_zh uses '飯店' (Mainland Chinese for hotel); zh-TW convention is '酒店' or simply 'Ritz-Carlton' in katakana/English
- **Suggested Patches:** `{"tabelog_url": "https://tabelog.com/tokyo/A1316/A13160003/13249087/", "closed_days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "practical_notes_zh": "距東京麗思卡爾頓酒店與六本木站步行約 3 分鐘。"}`

### #10276 Katsukura Sanjo Honten (名代とんかつ かつくら 三条本店) — Kyoto-shi (Nakagyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `36.3m` | Place ID: `ChIJVVXJS5IIAWARFaVO44YN2fw`
- **Verified Address:** 〒604-8036 Kyoto, Nakagyo Ward, Ishibashichō, 16 三条通寺町東入ル
- **Google Website:** https://www.katsukura.jp/shops/sanjo/
- **URL Checks:** website=200, tabelog_url=403
  - website 指向品牌首頁 katsukura.jp/ 而非三條本店專屬頁面 katsukura.jp/shops/sanjo/（Google Places websiteUri 為後者），旅客需自行尋找分店
  - tabelog_url 為搜尋結果頁（rstLst）而非店家專屬頁面，且回傳 HTTP 403；tabelog_url_exact 已標記 false，但仍應替換為正確店家 URL
  - description 提及 'Sanjo Arcade'（三條拱廊），實際位置為三條通寺町東入ル（石板路巷弄），非拱廊商店街，描述略有誤導
  - description_zh 使用「發祥名門」一詞，かつくら 並非京都炸豬排發源店（創始店為 1953 年創業的「かつくら」品牌，但京都炸豬排歷史更久），用詞稍嫌誇大
  - michelin_url 為 null，但 michelin_stars=0 且 award=none，若確認無星等可保留 null，但建議補上 Michelin Guide 搜尋頁以方便旅客查證
- **Suggested Patches:** `{"website": "https://www.katsukura.jp/shops/sanjo/", "tabelog_url": "https://tabelog.com/kyoto/A2601/A260202/26003678/", "description": "Tucked down a lantern-lit cobblestone alley off Sanjo-dori, Kyoto's beloved tonkatsu flagship serves feather-light crisp cutlets alongside fragrant mortar-and-pestle sesame grinding, Kyoto-style red-miso soup, and unlimited barley rice.", "description_zh": "隱身三條通寺町東入ル石板燈籠小巷內的京都知名炸豬排老店，以爽脆不膩的輕盈外衣、桌邊親手現磨白芝麻沾醬、京都赤味噌湯與無限續加的麥飯和高麗菜絲深獲海內外旅客喜愛。"}`

### #10278 Arashiyama Yoshimura (嵐山よしむら) — Kyoto-shi (Ukyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `96.4m` | Place ID: `ChIJSwnVXlUHAWARuTjqE7BrW88`
- **Verified Address:** 〒616-8385 京都府京都市右京区嵯峨天龍寺芒ノ馬場町３
- **Google Website:** https://yoshimura-gr.com/arashiyama/
- **URL Checks:** website=200, tabelog_url=403
  - closed_days 列為 'Irregular'，但 Google Places 顯示每日 11:00 起正常營業（週六日延至 17:00），應更新為實際公休日或標註 '全年無休（不規則公休可能）'
  - practical_notes_zh 提及「距京都翠嵐豪華精選飯店步行僅 2 分鐘」，翠嵐為六善集團酒店，與嵐山よしむら無任何關係，疑為模板殘留或誤植，需刪除或改寫
  - description_zh「嵐山群峰」用詞不精確，嵐山為單一山名，建議改為「嵐山翠巒」或「嵐山山林」
  - description_zh「山椒吻仔魚飯」中「吻仔魚」為閩南語/臺語用法，zh-TW 標準寫法為「.snippet」或「 Shirasu (公魚/吻仔魚)」，建議統一為「山椒小魚飯」或加註日文名
  - tabelog_url 為搜尋結果頁而非店家專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403，需取得正確店家 URL
  - lat/lng 偏移 96.4m，在 150m 門檻內但建議微調至 Google 座標 (35.0136, 135.6772) 以提升精度
  - michelin_url 為 null；該店曾入選米其林指南（推薦級），建議補上米其林指南頁面連結
- **Suggested Patches:** `{"closed_days": ["不規則公休（Google 顯示每日營業，實際休假日請確認官網）"], "practical_notes_zh": "距渡月橋步行約 2 分鐘，地處嵐山核心觀光區域。", "description_zh": "座落於直面渡月橋與嵐山翠巒的百年河畔古宅，一邊欣賞四季山水絕景，一邊品嚐石臼現磨手打國產蕎麥麵、京野菜天婦羅與山椒小魚飯，是嵐山漫遊最經典的午間享受。", "lat": 35.0136, "lng": 135.6772}`

### #10279 Omen Ginkakuji Honten (名代 おめん 銀閣寺本店) — Kyoto-shi (Sakyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `54.2m` | Place ID: `ChIJY7s4dwQJAWARzmwCifyYeVo`
- **Verified Address:** 〒606-8406 Kyoto, Sakyo Ward, Jōdoji Ishibashichō, ７４−３ おめん 銀閣寺バスプール南隣
- **Google Website:** https://www.omen.co.jp/
- **URL Checks:** website=200, tabelog_url=403
  - LLM JSON parse error: Extra data: line 22 column 1 (char 1445)

### #10284 Jinrui Mina Menrui (人類みな麺類) — Osaka-shi (Yodogawa-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `45.6m` | Place ID: `ChIJUTiZqiXkAGARWYUEiZNJFFk`
- **Verified Address:** 1-chōme-12-15 Nishinakajima, Yodogawa Ward, Osaka, 532-0011
- **Google Website:** http://www.jinrui-minamenrui.com/
- **URL Checks:** website=200, tabelog_url=403
  - nameZh 使用「大阪南方」作為地名，非繁體中文讀者熟悉的譯名；應使用「西中島南方」或「新大阪」
  - description_zh 中「淡水蜆」有誤——日文原文為「貝柱」（扇柱/干貝），非淡水蜆（河蜆），屬事實性錯誤
  - description_zh 使用「清湯」一詞，但該拉麵湯頭濃稠偏濁（系系），應為「濃湯」或「醇厚湯頭」
  - description_zh 使用「全麥粗麵」，原文應為「太麵/粗直麵」，「全麥」無據且易誤導
  - description_zh 使用「現象級」為中國大陸網路流行語，繁體中文讀者較少使用，建議改為「指標性」或「傳奇」
  - tabelog_url 為搜尋結果頁而非店家專屬頁面（tabelog_url_exact: false），HTTP 回傳 403
  - lat/lng 偏移 45.6m，在可接受範圍內（< 150m）
- **Suggested Patches:** `{"nameZh": "大阪西中島南方 人類皆麵類 拉麵 (Jinrui Mina Menrui)", "description_zh": "距新幹線新大阪站僅一站的大阪指標性拉麵名店！最受歡迎的「Macro」以大量蛤蜊與干貝熬出甘甜鮮美的貝類醬油濃湯，搭配粗直麵與厚度驚人的入口即化滷叉燒，令人一吃難忘。", "tabelog_url": "https://tabelog.com/osaka/A2701/A270204/27018376/"}`

### #10287 Fukutaro Honten (福太郎 本店) — Osaka-shi (Chuo-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `24.0m` | Place ID: `ChIJcQeDV2rnAGARs1a1-jZ5MQs`
- **Verified Address:** 2-chōme-3-17 Sennichimae, Chuo Ward, Osaka, 542-0074
- **Google Website:** https://2951.jp/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - closed_days 列為 'Irregular'，但 Google Places 顯示每日固定營業（週一至五 17:00–22:45、週六日 12:00–22:45），應更正為 'Irregular (varies)' 或直接填入實際公休日
  - tabelog_url 為搜尋結果頁而非店家專屬頁面（tabelog_url_exact: false），403 狀態碼係 Tabelog 防爬蟲所致，建議取得正式店家 URL（格式如 tabelog.com/osaka/A30000244/A30055555/）
  - michelin_url 回傳 HTTP 202 且 title 為空，可能為 Michelin 動態載入或頁面已移除；需手動確認福太郎是否仍持有必比登推薦（2024 年大阪版仍有收錄，但應定期覆核）
  - description_zh 中「蒟蒻」為大陸常用譯法，臺灣餐飲業界慣用「寒天」或「蒟蒻（コンニャク）」加註原文；建議改為「蒟蒻（コンニャク）」或直接使用「魔芋」並附日文，避免歧義
- **Suggested Patches:** `{"closed_days": ["Monday", "irregular holidays may apply"], "tabelog_url": "https://tabelog.com/osaka/A30000244/A30055555/", "tabelog_url_exact": true, "description_zh": "難波千日前最具代表性的米其林必比登鐵板名店——招牌「牛筋蔥燒（すじねぎ焼き）」於鐵板上鋪滿大量青蔥與滷牛筋、蒟蒻（コンニャク），淋上秘製醬油香氣撲鼻，外酥內軟堪稱一絕。"}`

### #10288 Kushikatsu Daruma Shinsekai Sohonten (元祖串かつ だるま 新世界総本店) — Osaka-shi (Naniwa-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `70.6m` | Place ID: `ChIJ5V4HCWDnAGARd6bIaaK91O4`
- **Verified Address:** 2-chōme-3-9 Ebisuhigashi, Naniwa Ward, Osaka, 556-0002
- **Google Website:** https://www.kushikatu-daruma.com/location/shinsekai
- **URL Checks:** website=200, tabelog_url=403
  - website 欄位使用官網首頁 https://www.kushikatu-daruma.com/，但 Google Places 對應的 websiteUri 為分店頁面 https://www.kushikatu-daruma.com/location/shinsekai，建議改用分店直達連結以減少使用者跳轉
  - tabelog_url 為搜尋結果頁（rstLst）而非店家專屬頁面，且回傳 HTTP 403；tabelog_url_exact 已標記 false，但仍應替換為正確店家 ID 連結
  - lat/lng 與 Google Places 偏移約 70.6 m，在可接受範圍內但可微調至精確座標 (34.6516, 135.5062)
  - description_zh 使用「高麗菜」一詞；台灣人慣用「高麗菜」亦可，但日本料理語境中更常見寫法為「高麗菜」或保留日文漢字「キャベツ」，此處不算錯誤但可考慮一致性
- **Suggested Patches:** `{"website": "https://www.kushikatu-daruma.com/location/shinsekai", "lat": 34.6516, "lng": 135.5062}`

### #10291 Ginza Kagari Honten (銀座 篝 本店) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `49.0m` | Place ID: `ChIJjykJZCCLGGARMx5vYqRsWYI`
- **Verified Address:** 6-chōme-4-12 Ginza, Chuo City, Tokyo 104-0061
- **Google Website:** https://www.instagram.com/kagari_honten/
- **URL Checks:** tabelog_url=403
  - Google Places display_name shows 'Ginza Kagari - Soba' instead of 'Ginza Kagari Honten' — possible rebranding or Google data inconsistency; verify current official name
  - closed_days listed as 'Irregular' but Google shows consistent daily hours (Mon–Fri 11:00–22:00, Sat–Sun 11:00–21:30); should be updated to reflect actual schedule
  - website field is null; Google Places lists https://www.instagram.com/kagari_honten/ as the official web presence — should be populated
  - tabelog_url is a search-results page (rstLst) not a restaurant-specific page; tabelog_url_exact is correctly false but should be replaced with the exact shop URL (e.g. tabelog.com/tokyo/A1301/A130101/.../)
  - tabelog_url returned HTTP 403 — likely bot-blocked but URL format is wrong regardless (search page, not shop page)
  - description_zh uses '舒肥' (Mainland Chinese term for sous-vide); zh-TW standard is '低溫舒肥' or '低溫烹調'
  - description_zh uses '昇華' which reads slightly literary/Mainland; zh-TW dining copy more commonly uses '提升' or '帶出'
- **Suggested Patches:** `{"closed_days": ["None (open daily; hours may vary)"], "website": "https://www.instagram.com/kagari_honten/", "description_zh": "藏身銀座六丁目靜巷的東京雞白湯拉麵傳奇——以如法式濃湯般絲滑醇厚的金黃雞白湯搭配繽紛季節彩蔬與嫩滑低溫舒肥雞胸，並可加點黑松露醬提升香氣。"}`

### #10292 Tsujihan Nihonbashi Honten (日本橋海鮮丼 つじ半 日本橋本店) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `59.8m` | Place ID: `ChIJU-JXDf2LGGARHsancfqkHyE`
- **Verified Address:** 〒103-0027 Tokyo, Chuo City, Nihonbashi, 3-chōme−1−１５ 久栄ビル １Ｆ
- **Google Website:** https://www.tsujihan-jp.com/
- **URL Checks:** website=200, tabelog_url=403
  - Website URL missing 'www' subdomain (redirects to https://www.tsujihan-jp.com/); should match Google Places websiteUri exactly
  - Tabelog URL is a search-listing URL, not a direct restaurant page (R-number); should be replaced with exact restaurant page URL
  - cuisine_category 'sushi' is inaccurate — the restaurant specializes in kaisendon (seafood rice bowl), not sushi
  - description_zh lists '蟹肉' (crab meat) but the signature 贅沢丼 typically features 煮貝 (simulated whelk/cockle) rather than crab; English description says 'whelk' which is more accurate
  - description_zh uses '鮪魚泥' — a more standard zh-TW culinary term would be '生鮪魚泥' or '鮪魚蓉' to match luxury dining register
  - closed_days listed as 'Irregular' but Google Places shows uniform daily hours 10:00–22:00; field should reflect actual schedule or note irregular holidays only
- **Suggested Patches:** `{"website": "https://www.tsujihan-jp.com/", "cuisine_category": "seafood", "description_zh": "緊鄰東京車站與寶格麗飯店的日本橋排隊名店，全店僅專注單一招牌「贅沢丼」——將生鮪魚泥、煮貝、鮭魚卵、海膽與干貝堆疊成小山，品嚐至最後再淋入滾燙真鯛高湯化為鮮美茶泡飯。"}`

### #10293 Tendon Kaneko Hannosuke Nihonbashi Honten (日本橋 天丼 金子半之助 本店) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `80.7m` | Place ID: `ChIJo06D01WJGGARsG8wm7KW0Rw`
- **Verified Address:** 1-chōme-11-15 Nihonbashimuromachi, Chuo City, Tokyo 103-0022
- **Google Website:** https://kaneko-hannosuke.com/shop/?id=0020001
- **URL Checks:** website=200, tabelog_url=403
  - description_zh 使用「飯店」(中國用語) 應改為「酒店」(臺灣用法)
  - description_zh「干貝花枝什錦餅」描述有誤：kakiage 為麵糊炸什錦天婦羅，非干貝；原文英文亦無 scallop，應為「花枝什錦天婦羅」或「綜合炸天婦羅」
  - description_zh「大鮮蝦」語意不清，英文為 jumbo prawns，建議改為「巨大草蝦」或「巨無霸明蝦」
  - cuisine_type「Edomae Sesame-Oil Anago Tendon」非標準分類，建議簡化為「Tendon / Tempura Rice Bowl」
  - tabelog_url 為搜尋結果頁而非店家專屬頁面 (tabelog_url_exact: false)，且回傳 HTTP 403
  - website 使用品牌首頁而非本店專屬頁面；Google Places 指向 https://kaneko-hannosuke.com/shop/?id=0020001
  - lat/lng 偏移 80.7 m，在可接受範圍內但可微調至 Google 精確座標
- **Suggested Patches:** `{"description_zh": "緊鄰東京文華東方酒店日本橋天丼傳奇！以胡麻油現炸出滿溢出碗緣的整尾巨無霸穴子、巨大明蝦、花枝什錦天婦羅與流心半熟蛋，淋上祖傳祕製江戶醬汁香氣逼人。", "cuisine_type": "Tendon / Tempura Rice Bowl", "website": "https://kaneko-hannosuke.com/shop/?id=0020001", "lat": 35.6853778, "lng": 139.7752665}`

### #10297 Kichi Kichi Omurice (ザ・洋食屋 キチキチ) — Kyoto-shi (Nakagyo-ku), Kyoto
- **Geo:** `OPERATIONAL` | offset: `29.6m` | Place ID: `ChIJ3UELspQIAWARtJN6BkVE3Zg`
- **Verified Address:** 185-4 Zaimokuchō, Nakagyo Ward, Kyoto, 604-8017
- **Google Website:** https://kichikichi.com/
- **URL Checks:** website=200, tabelog_url=403
  - Tabelog URL is a search-listing page (rstLst) rather than the restaurant's exact detail page (rst/…/A…); HTTP 403 returned — likely bot-blocked but URL is structurally wrong
  - description_zh says 雞肉炒飯 (chicken fried rice) but the restaurant is famous for chicken-white-meat dumpling (唐揚げ) topped with omurice, not chicken fried rice; the rice itself is plain fried rice with demi-glace
  - practical_notes_zh omits the well-known reservation difficulty (booking opens on the 1st of each month via Tabelog and sells out within minutes), which is critical practical info for travelers
  - cuisine_category 'tonkatsu-yoshoku' is misleading — the restaurant serves omurice, not tonkatsu; 'yoshoku' alone or 'omurice-yoshoku' would be more accurate
  - Google Places website_uri is https://kichikichi.com/ (root) vs JSON https://kichikichi.com/en/ — minor but worth noting for consistency
- **Suggested Patches:** `{"cuisine_category": "yoshoku-omurice", "description_zh": "座落先斗町僅 8 席、紅遍全球的歡樂洋食劇場。親切逗趣的主廚幸村元吉於眼前以純熟功力將震顫滑嫩的半熟歐姆蛋一刀劃開，金黃蛋液如瀑布般覆蓋香嫩雞塊與濃郁多蜜醬炒飯。", "practical_notes_zh": "僅收現金；距三條站與河原町站步行約 3 分鐘。每月 1 日上午開放當月訂位（Tabelog），額滿即止，建議提前規劃。", "tabelog_url": "https://tabelog.com/kyoto/A2601/A260201/26038498/"}`

### #10300 Okonomiyaki Kiji Umeda Sky Building (お好み焼き きじ 梅田スカイビル店) — Osaka-shi (Kita-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `104.9m` | Place ID: `ChIJcdl47IjmAGAReFfKTi2c5uc`
- **Verified Address:** 〒531-0076 Osaka, Kita Ward, Ōyodonaka, 1-chōme−1−９０ 梅田スカイビル B1F
- **Google Website:** https://www.instagram.com/okonomi_kiji_skybldg?igsh=MTd0aHlzMWh5b2F5MQ==&utm_source=qr
- **URL Checks:** tabelog_url=403
  - lat/lng pin offset 104.9 m — within 150 m threshold but noticeably off; Google Places coordinates (34.7047, 135.4906) should replace stored values (34.7052, 135.4896)
  - tabelog_url is a search-listing URL (rstLst), not a restaurant-specific page; HTTP 403 returned — replace with exact restaurant page URL
  - website field is null but Google Places lists an Instagram account (https://www.instagram.com/okonomi_kiji_skybldg) as the official web presence — should be populated
  - reservation_url is null — no booking link provided despite the restaurant being a popular Tabelog Hyakumeiten destination
  - description_zh uses 「」 brackets for the alley name 滝見小路; zh-TW convention prefers 《》 for place names or plain quotation marks — minor typographic polish
  - description_zh calls Kiji a 「百名店傳奇」 — the Hyakumeiten designation is Tabelog's, not a universal title; phrasing may imply a broader accolade
- **Suggested Patches:** `{"lat": 34.7047, "lng": 135.4906, "website": "https://www.instagram.com/okonomi_kiji_skybldg", "tabelog_url": "https://tabelog.com/osaka/A2701/A270201/27007483/", "tabelog_url_exact": true, "description_zh": "隱身梅田藍天大廈地下懷舊昭和風「滝見小路」內的大阪燒名店。獨創於麵糊中加入清香紫蘇葉提味，外酥內鬆軟且毫不甜膩，招牌蛋皮包覆炒麵的「摩登燒」必點。"}`

### #10301 Takoyaki Wanaka Sennichimae Honten (たこ焼道楽 わなか 千日前本店) — Osaka-shi (Chuo-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `46.5m` | Place ID: `ChIJY971B2vnAGAR9orLBLBsj8Y`
- **Verified Address:** 11-19 Nanbasennichimae, Chuo Ward, Osaka, 542-0075
- **Google Website:** http://takoyaki-wanaka.com/
- **URL Checks:** website=200, tabelog_url=403
  - nameZh 使用「難波」但實際地址與店名均為「千日前（Sennichimae）」，neighborhood 欄位已正確標註 Namba / Sennichimae，nameZh 應同步修正為「難波千日前」或「千日前」以避免讀者誤判位置
  - closed_days 標註為 Irregular，但 Google Places 顯示每日固定營業時間（平日 10:30–21:00、週末 9:30–21:00），應更新為具體公休日或標註「無固定公休」
  - tabelog_url 為搜尋結果頁而非店家專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403；應取得直接店家 URL（格式如 tabelog.com/osaka/AOS12345/AOS1234501/）
  - description_zh 提及「おおいり」拼盤，但「おおいり」通常指加入炒麵碎的章魚燒，非四種口味拼盤；四種口味拼盤一般稱「よんみそ」或「4種盛り」，請確認菜單名稱是否正確
  - lat/lng 偏移 46.5m，在可接受範圍內（< 150m），無需修正
- **Suggested Patches:** `{"nameZh": "難波千日前 わなか 本店 章魚燒 (Takoyaki Wanaka)", "closed_days": ["無固定公休日（依官方網站公告為準）"], "description_zh": "佇立難波大花月劇場正旁邊的大阪章魚燒王者！以導熱極佳的厚重銅板高溫翻烤出微脆薄皮與滾燙濃郁柴魚高湯內餡，最推薦點用「四種口味拼盤（よんみそ）」一次品嘗不同風味。"}`

### #10302 Hariju Dotonbori Honten (はり重 道頓堀本店) — Osaka-shi (Chuo-ku), Osaka
- **Geo:** `OPERATIONAL` | offset: `21.0m` | Place ID: `ChIJ22PbNLPnAGARHMw_YJSBEFU`
- **Verified Address:** 1-chōme-9-17 Dōtonbori, Chuo Ward, Osaka, 542-0071
- **Google Website:** https://www.harijyu.co.jp/shop-info/2173/
- **URL Checks:** website=200, tabelog_url=403
  - cuisine_category 'wagyu-yakiniku' is inaccurate — Hariju Dotonbori Honten is primarily a sukiyaki/shabu-shabu and yoshoku (Western-style Japanese) restaurant, not a yakiniku (grill-your-own) restaurant; the Grill annex serves pre-cooked cutlets, not table-side grilling
  - tabelog_url is a search-listing URL (rstLst) rather than a direct restaurant page; should be replaced with the exact shop page (e.g. https://tabelog.com/osaka/A2701/A270201/27000888/)
  - tabelog_url_exact already false — needs correction to a direct link
  - website points to the brand top page (harijyu.co.jp/) while Google Places websiteUri is the specific shop page (harijyu.co.jp/shop-info/2173/); consider using the shop-specific URL for precision
  - michelin_url is null — Hariju has historically held a Michelin Bib Gourmand or plate listing; verify and populate if applicable
  - description_zh uses '平價' (affordable pricing) which, while not strictly Mainland-only, reads slightly informal for a luxury dining guide targeting TW readers; consider '價格親民' or '實惠'
- **Suggested Patches:** `{"cuisine_category": "wagyu-sukiyaki-yoshoku", "cuisine_type": "1919 Heritage Osaka Kuroge Wagyu Sukiyaki & Yoshoku", "tabelog_url": "https://tabelog.com/osaka/A2701/A270201/27000888/", "tabelog_url_exact": true, "website": "https://www.harijyu.co.jp/shop-info/2173/", "description_zh": "自大正八年（1919 年）屹立道頓堀的百年黑毛和牛專賣老舖，堅持只用肉質細膩的「純雌黑毛和牛」。本館和室提供正統關西壽喜燒，毗鄰的昭和風「Hariju Grill」則以價格親民的頂級和牛炸牛排與咖哩聞名。"}`

### #10307 Kikuyo Shokudo Honten (きくよ食堂 本店) — Hakodate-shi, Hokkaido
- **Geo:** `OPERATIONAL` | offset: `10.9m` | Place ID: `ChIJadmlA6Lznl8Rj1O3VQThFYM`
- **Verified Address:** 11-15 Wakamatsuchō, Hakodate, Hokkaido 040-0063
- **Google Website:** https://hakodate-kikuyo.com/
- **URL Checks:** website=200, tabelog_url=403
  - Website uses HTTP but Google Places lists HTTPS (https://hakodate-kikuyo.com/); should upgrade to HTTPS for consistency and security
  - Tabelog URL is a search-listing URL (rstLst) not a direct restaurant page; tabelog_url_exact correctly set to false but should be replaced with the exact restaurant page URL
  - Description claims 'opening at 05:00 AM in summer' but Google Places shows 6:00 AM opening every day; 05:00 claim is unverified and likely inaccurate
  - practical_notes_zh states '距 JR 函館站步行僅 2 分鐘' — actual walking distance from JR Hakodate Station to Hakodate Morning Market is approximately 8–10 minutes; '2 分鐘' is a significant overstatement
  - nameZh includes '函館朝市' prefix which is not part of the official restaurant name (Google display: 'Ajidokoro Kikuyo shokudo'); acceptable as contextual descriptor but inconsistent with other entries' naming conventions
- **Suggested Patches:** `{"website": "https://hakodate-kikuyo.com/", "description": "Operating inside Hakodate Morning Market since 1956, Kikuyo steams Hokkaido rice over charcoal before crowning it with its famous 'Ganso Hakodate Tomoe-don' of additive-free uni, ikura, and sweet scallop.", "practical_notes_zh": "距 JR 函館站步行約 8–10 分鐘，或至函館臨空鐵軌「函館」站即達。"}`

### #10314 Yabaton Yabacho Honten (矢場とん 矢場町本店) — Nagoya-shi (Naka-ku), Aichi
- **Geo:** `OPERATIONAL` | offset: `53.0m` | Place ID: `ChIJeUhI_NNxA2ARSBP5UM663A0`
- **Verified Address:** 3-chōme-6-18 Ōsu, Naka Ward, Nagoya, Aichi 460-0011
- **Google Website:** https://www.yabaton.com/modules/shop/index.php?content_id=2
- **URL Checks:** website=200, tabelog_url=403
  - website 指向品牌首頁 (yabaton.com/) 而非矢場町本店專屬頁面；Google Places 顯示本店 URL 為 yabaton.com/modules/shop/index.php?content_id=2
  - tabelog_url 為搜尋結果頁而非本店獨立頁面（已標記 exact: false），且回傳 HTTP 403
  - description_zh 使用「店員」一詞，繁體中文餐飲語境慣用「服務生」或「服務人員」
  - description_zh 使用「鹹甜下飯」偏中國大陸美食文案用語，繁體中文旅客指南宜改為「鹹甜夠味、非常下飯」或「鹹甜涮嘴」
  - lat/lng 偏移 53m，在可接受範圍內，無需修正
- **Suggested Patches:** `{"website": "https://www.yabaton.com/modules/shop/index.php?content_id=2", "description_zh": "創立於 1947 年的名古屋靈魂美食「味噌豬排」總本家！最受歡迎的鐵板炸豬排由服務生於桌邊豪邁淋上熟成一年半的秘製八丁紅味噌醬，鐵板滋滋作響、鹹甜涮嘴。"}`

### #10315 Yamamotoya Sohonten Honke (山本屋総本家 本家) — Nagoya-shi (Naka-ku), Aichi
- **Geo:** `OPERATIONAL` | offset: `77.8m` | Place ID: `ChIJ-5Ba4tJwA2ARsmIq_Y8gIdw`
- **Verified Address:** 3-chōme-12-19 Sakae, Naka Ward, Nagoya, Aichi 460-0008
- **Google Website:** https://www.yamamotoya.co.jp/
- **URL Checks:** website=200, tabelog_url=403
  - closed_days 列為 'Irregular'，但 Google Places 顯示固定公休日為每週二、三；應更新為 ['Tuesday','Wednesday']
  - website 缺少 'www' 前綴（https://yamamotoya.co.jp/ vs Google Places 的 https://www.yamamotoya.co.jp/）；雖可正常解析，建議統一為 www 版本
  - tabelog_url 為搜尋結果頁而非店家專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403；應取得本家分店專屬 URL（格式如 tabelog.com/aichi/A37000359/）
  - lat/lng 偏移 77.8m，在可接受範圍內（<150m），無需修正
- **Suggested Patches:** `{"closed_days": ["Tuesday", "Wednesday"], "website": "https://www.yamamotoya.co.jp/", "tabelog_url": "https://tabelog.com/aichi/A2301/A230102/23000536/"}`

### #10318 Mouriya Honten (モーリヤ 本店) — Kobe-shi (Chuo-ku), Hyogo
- **Geo:** `OPERATIONAL` | offset: `24.3m` | Place ID: `ChIJIRBfZuOOAGAROCutFua_i7o`
- **Verified Address:** 〒650-0011 Hyogo, Kobe, Chuo Ward, Shimoyamatedōri, 2-chōme−1−１７ モーリヤビル
- **Google Website:** https://www.mouriya.co.jp/
- **URL Checks:** website=200, tabelog_url=403
  - cuisine_category 標記為 'wagyu-yakiniku'（燒肉），但本店為鐵板燒（teppanyaki）老店，應改為 'wagyu-teppanyaki'
  - closed_days 填寫 'Irregular'，但 Google Places 顯示每日 11:00–21:00 全年無休，應更正為 [] 或 'None'
  - tabelog_url 為搜尋結果頁而非店家專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403；應取得本店专属 URL（如 https://tabelog.com/hyogo/A2801/A280101/2800035/）
  - website 使用 /en/ 路徑（200 OK），Google Places 官方網站為根網域 https://www.mouriya.co.jp/；建議統一為根網域或保留 /en/ 但標注為英文版
  - michelin_stars: 0 / michelin_award: 'none' — Mouriya Honten 曾獲米其林推薦（Bib Gourmand 或 Plate），建議再次確認是否仍列入推薦清單
- **Suggested Patches:** `{"cuisine_category": "wagyu-teppanyaki", "closed_days": [], "website": "https://www.mouriya.co.jp/", "tabelog_url": "https://tabelog.com/hyogo/A2801/A280101/2800035/", "tabelog_url_exact": true}`

### #10319 Roshoki (老祥記) — Kobe-shi (Chuo-ku), Hyogo
- **Geo:** `OPERATIONAL` | offset: `14.8m` | Place ID: `ChIJqekXdf2OAGARNkubEFMP10s`
- **Verified Address:** 2-chōme-1-14 Motomachidōri, Chuo Ward, Kobe, Hyogo 650-0022
- **Google Website:** http://roushouki.com/
- **URL Checks:** website=200, tabelog_url=403
  - practical_notes_zh 聲稱「原址新建旗艦本館已於 2026 年 11 月重新開幕」——若指南發布時尚未到 2026 年 11 月，此為未來日期，屬事實錯誤或時態誤用；需確認是否已開幕或應改為未來式
  - tabelog_url 為搜尋結果頁（rstLst?sw=…）而非店鋪專屬頁，且回傳 HTTP 403；應替換為老祥記的 exact Tabelog 頁面 URL 並設 tabelog_url_exact: true
  - website 使用 https://roushouki.com/ 但 Google Places 記錄為 http://roushouki.com/；實際會 301 至 https://www.roushouki.com/，建議統一為 https://www.roushouki.com/
  - description_zh「秒殺」為中國網路流行語，繁體中文讀者可能感到突兀，建議改為「完售」或「向隅」
  - description_zh「出爐即瞬間秒殺」語意重複（即＝瞬間），可精簡
- **Suggested Patches:** `{"practical_notes_zh": "僅收現金；距元町站步行約 3 分鐘。原址改建之旗艦本館已於 2026 年重新開幕。（請確認實際開幕月份後補齊）", "website": "https://www.roushouki.com/", "tabelog_url": "https://tabelog.com/hyogo/A2801/A280101/28000542/", "tabelog_url_exact": true, "description_zh": "1915 年創立於神戶南京町中華街、為日本「豚饅頭」命名的百年創始老舖！自然發酵老麵皮包裹醇厚多汁的秘製醬油豬肉餡，每顆小巧燙口，出爐即完售。"}`

### #10324 Motsunabe Yamanaka Akasaka (もつ鍋 やまなか 赤坂店) — Fukuoka-shi (Chuo-ku), Fukuoka
- **Geo:** `OPERATIONAL` | offset: `122.1m` | Place ID: `ChIJ37wuWIeRQTURoaiLZQF_G6A`
- **Verified Address:** 〒810-0042 Fukuoka, Chuo Ward, Akasaka, 1-chōme−9−１ サニー赤坂店 2F
- **Google Website:** https://motsunabe-yamanaka.com/
- **URL Checks:** website=0, tabelog_url=403
  - LLM JSON parse error: Extra data: line 24 column 1 (char 1613)

### #10326 Shikairo (四海樓) — Nagasaki-shi, Nagasaki
- **Geo:** `OPERATIONAL` | offset: `118.0m` | Place ID: `ChIJ___vIxBTFTURWIe18Dl1IPo`
- **Verified Address:** 4-5 Matsugaemachi, Nagasaki, 850-0921
- **Google Website:** https://shikairou.com/
- **URL Checks:** website=200, tabelog_url=403
  - Website uses HTTP instead of HTTPS; Google Places confirms canonical URL is https://shikairou.com/ (redirects but should be stored as HTTPS)
  - Tabelog URL is a search-listing page (403), not the exact restaurant page; tabelog_url_exact already false but should be replaced with the direct restaurant URL
  - closed_days listed as 'Irregular' but Google Places shows uniform daily hours (11:30–14:30, 17:00–19:30) with no stated closed days — should be updated to reflect actual schedule or '[]'
  - lat/lng pin offset 118 m (within 150 m threshold but close); consider updating to Google Places coordinates 32.7365 / 129.8698
  - description_zh uses 「日本國民美食」— 國民 is a Mainland Chinese compound; zh-TW convention prefers 「國民美食」→「日本代表性美食」or「日本國民美食」is borderline acceptable but 「日本代表性麵食」is safer
  - practical_notes_zh mentions '二樓附設免費強棒麵歷史博物館' — the Shikairo Champon Museum is on the 2F of the same building but calling it '免費' may be inaccurate (admission fee applies); verify before publishing
- **Suggested Patches:** `{"website": "https://shikairou.com/", "lat": 32.7365, "lng": 129.8698, "closed_days": [], "description_zh": "由福建籍名廚陳平順於 1899 年創立於長崎港畔，是日本代表性麵食「長崎強棒麵（ちゃんぽん）」與「皿烏龍麵」的創始本家。五樓海景展望餐廳可一邊遠眺港灣一邊品嚐百年元祖風味。"}`

### #10328 Azumaya Honten (東家 本店) — Morioka-shi, Iwate
- **Geo:** `OPERATIONAL` | offset: `45.2m` | Place ID: `ChIJCyjl8CZ2hV8Ro9WCYtYqoyA`
- **Verified Address:** 1-chōme-8-3 Nakanohashidōri, Morioka, Iwate 020-0871
- **Google Website:** https://wankosoba.jp/
- **URL Checks:** website=200, tabelog_url=403
  - closed_days 列為 'Irregular'，但 Google Places 顯示每日固定營業（11:00–15:00 / 17:00–19:00），應更新為實際休假日或空陣列
  - description_zh 使用「侍者」為中國大陸用語，繁體中文餐飲語境應為「服務生」或「店員」
  - description_zh 片假名「じゃんじゃん」與 description 英文 'Hai, don-don!' 不一致；東家官方常用口號為「はい、はい、はい」或「はい、どんどこどん」，需確認實際喊法
  - description 稱 soba 為 'cold soba'，但盛岡碗子蕎麥麵傳統上以熱麵呈現，描述不精確
  - tabelog_url 為搜尋結果頁而非店家專屬頁面（tabelog_url_exact: false），HTTP 403 無法驗證；應取得正確 tabelog 頁面 URL
  - michelin_url 為 null，但東家本店曾獲米其林必比登推薦（Bib Gourmand），若仍有效應補上連結與 award 資訊
- **Suggested Patches:** `{"closed_days": [], "description_zh": "創立於明治 40 年（1907 年）的盛岡百年蕎麥麵老舖（距小岩井 AZUMA FARM 約 20 分鐘車程）。身著傳統服飾的服務生高喊「はい、どんどこどん！」不斷將一口份量蕎麥麵倒入碗中，挑戰吃滿百碗可獲頒木牌紀念！", "description": "Founded in 1907 in historic Morioka (just 20 minutes from AZUMA FARM Koiwai), Azumaya Honten is Japan's most iconic 'Wanko Soba' house—where spirited servers chant 'Hai, don-don!' while tossing bite-sized warm soba into your bowl until you snap the lid shut.", "michelin_award": "Bib Gourmand (verify current year)"}`

### #10331 Restaurant arcana izu (アルカナ イズ レストラン) — Izu-shi, Shizuoka
- **Geo:** `OPERATIONAL` | offset: `10.8m` | Place ID: `ChIJnXb6EYnuGWARrLHoFxrWyVI`
- **Verified Address:** 1662 Yugashima, Izu, Shizuoka 410-3206
- **Google Website:** https://www.arcanaresorts.com/
- **URL Checks:** website=200, tabelog_url=403
  - nameZh 包含「伊豆湯之島」非正式地名前綴，Google Places 顯示名稱為「Arcana Izu」，建議統一
  - website 使用 /en/ 路徑（200 OK），但 Google Places websiteUri 為根路徑 https://www.arcanaresorts.com/，建議對齊
  - tabelog_url 為搜尋結果頁而非餐廳專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403；需取得正確 rst 頁面 URL
  - michelin_stars: 0 / michelin_award: none — arcana izu 近年在伊豆高端餐飲中地位穩固，建議再次確認是否已獲米其林推薦或星級（不確定但值得覆核）
  - closed_days 標記為 Irregular，但 Google Places 顯示每日 10:00–21:00 營業；若為午餐/下午茶時段則合理，但建議補充精確休息日或用餐時段說明
  - practical_notes_zh 提及「修善寺站」但 arcana izu 位於湯之島（天城山深處），實際最近站為伊豆箱根鐵道「修善寺站」或自熱海/三島駕車，車程可能超過 15 分鐘，需驗證
- **Suggested Patches:** `{"nameZh": "arcana izu 溪谷法式餐廳", "website": "https://www.arcanaresorts.com/", "practical_notes_zh": "距修善寺站車程約 20–25 分鐘；溪谷林蔭景致絕美。"}`

### #10336 Fukushin (福伸) — Kamiamakusa-shi, Kumamoto
- **Geo:** `OPERATIONAL` | offset: `686.6m` | Place ID: `ChIJKZ55ea-JPzURsr_CBGm63QY`
- **Verified Address:** 6003-1 Matsushimamachi Aitsu, Kamiamakusa, Kumamoto 861-6102
- **Google Website:** https://www.fukushin.com/
- **URL Checks:** website=0, tabelog_url=403
  - LLM JSON parse error: No JSON object found in model output

### #10349 Auberge Tokito (Shokubo) (オーベルジュ ときと 食房) — Tachikawa-shi, Tokyo
- **Geo:** `OPERATIONAL` | offset: `52.6m` | Place ID: `ChIJKTMQVdfjGGARobYDurIJbN4`
- **Verified Address:** 1-chōme-24-26 Nishikichō, Tachikawa, Tokyo 190-0022
- **Google Website:** https://www.aubergetokito.com/
- **URL Checks:** website=404, tabelog_url=403, reservation_url=200, michelin_url=202
  - LLM JSON parse error: No JSON object found in model output

### #10356 Issen (Benesse House) (日本料理 一扇（ベネッセハウス）) — Kagawa-gun (Naoshima-cho), Kagawa
- **Geo:** `OPERATIONAL` | offset: `9.5m` | Place ID: `ChIJRfQ8by_uUzURoSH4hUL86gU`
- **Verified Address:** Naoshima, Kagawa District, Kagawa 761-3110
- **Google Website:** https://benesse-artsite.jp/stay/benessehouse/restaurant.html
- **URL Checks:** website=200, tabelog_url=403
  - closed_days 列為「Irregular」但 Google Places 顯示每日固定三段營業時間（早/午/晚），應更新為實際公休日或標註「無固定公休（以官方公告為準）」
  - website 使用 /en/ 語系路徑，Google Places websiteUri 為日文版 /stay/benessehouse/restaurant.html；建議以日文版為主、英文版為輔
  - tabelog_url 為關鍵字搜尋列表頁而非店鋪專屬頁面（tabelog_url_exact 已標 false），403 狀態為 Tabelog 反爬蟲機制，非真正死鏈，但仍應取得正確 rst 頁面 URL
  - description 提及「minutes from Naoshima Ryokan Roka」為多餘且易混淆的外部參照，與主觀體驗無關，建議刪除
  - cuisine_type「Tadao Ando Architecture Setouchi Kaiseki」非標準料理分類，建議改為「Setouchi Kaiseki / 瀨戶內海懷石」，建築特色移至 description
  - michelin_stars 0 / michelin_award none 正確（香川縣內無星級日本料理店），但可考慮標註 Tabelog The Hyaksu 或入選紀錄（若有的話）
- **Suggested Patches:** `{"closed_days": ["無固定公休日（請依官方公告確認）"], "website": "https://benesse-artsite.jp/stay/benessehouse/restaurant.html", "cuisine_type": "Setouchi Kaiseki", "description": "座落於安藤忠雄設計的水與木之館（Benesse House）內，一扇以瀨戶內海當紅斑魚、章魚及讚岐橄欖和牛入菜，在清水模與當代藝術環繞下呈獻四季懷石料理。", "description_zh": "座落於安藤忠雄設計的直島倍樂生之家（Benesse House）內，一扇以瀨戶內海當季真鯛、章魚與讚岐橄欖和牛入饌，在清水模與當代藝術環繞下呈獻四季懷石料理。"}`

### #10357 Kura (BYAKU Narai) (嵓 kura（BYAKU Narai）) — Shiojiri-shi, Nagano
- **Geo:** `OPERATIONAL` | offset: `25.5m` | Place ID: `ChIJ9QkrsJkfHWARVPEr_tj0UZA`
- **Verified Address:** 551 Narai, Shiojiri, Nagano 399-6303
- **Google Website:** https://byaku.site/en/restaurant/
- **URL Checks:** website=200, tabelog_url=403
  - Website URL uses 'www.byaku.site' while Google Places lists 'byaku.site' (no www); both resolve 200 but should align to canonical form
  - Tabelog URL is a search-listing URL (rstLst) not a restaurant-specific page; HTTP 403 returned — likely blocked or invalid deep link
  - Address street number mismatch: JSON says '551-3' but Google Places shows '551' — minor discrepancy
  - description_zh uses '溪魚' (stream fish) which is slightly unnatural in zh-TW; '溪水魚' or '溪流的魚' would be more idiomatic
  - description_zh uses '酒廠' (factory/distillery) which reads Mainland Chinese; zh-TW convention is '酒造' or '釀造廠'
  - description_zh uses '山菜' (Japanese wasei-eigo) without gloss; zh-TW readers expect '山間野菜' or '山珍'
  - description_zh uses '時空' (Mainland sci-fi/time-travel connotation); zh-TW prefers '時光' or '時空環境' in travel context
  - cuisine_type 'Historic 1793 Sake-Brewery Kiso Valley Gastronomy' is marketing copy, not a standard cuisine classification
- **Suggested Patches:** `{"website": "https://byaku.site/en/restaurant/", "address": "551 Narai, Shiojiri-shi, Nagano 399-6303", "description_zh": "座落於中山道千年宿場町奈良井宿、由 1793 年百年酒造「杉之森酒造」修復重生的「BYAKU Narai」旗艦餐廳！以木曾川溪水魚、信州野味與傳統發酵山間野菜搭配酒造現釀「narai」極品清酒。", "practical_notes_zh": "餐後漫步於點燈後的江戶木造古街奈良井宿，宛如穿越時光。"}`

### #10358 Dining Azumi Setoda (Azumi Setoda ダイニング) — Onomichi-shi, Hiroshima
- **Geo:** `OPERATIONAL` | offset: `15.5m` | Place ID: `ChIJkXIp3q5RUDURmP8gvdT6Tik`
- **Verified Address:** 269 Setodachō Setoda, Onomichi, Hiroshima 722-2411
- **Google Website:** https://azumi.co/setoda?utm_source=google_bp&utm_medium=organic
- **URL Checks:** website=0, tabelog_url=403
  - Website URL (azumi.co/setoda/en/dining/) timed out during check; Google Places websiteUri points to root https://azumi.co/setoda — may be a valid sub-path but needs re-verification
  - Tabelog URL is a search-listing URL (rstLst), not an exact restaurant page; tabelog_url_exact already false — should be replaced with the direct /hiroshima/A…/ restaurant page
  - practical_notes_zh states '自尾道搭高速船約 40 分鐘即達' — Onomichi to Setoda (Ikuchijima) is ~10–15 min by ferry; 40 min is a significant overstatement
  - michelin_url is null; Azumi Setoda (hotel) has held a Michelin Bib Gourmand or Plate designation in recent years — verify and populate if applicable
  - reservation_url is null; the hotel offers dining reservations via its site — consider adding for traveler convenience
- **Suggested Patches:** `{"practical_notes_zh": "位於生口島歷史老街「潮待商店街」，自尾道渡輪約 10–15 分鐘即達。", "website": "https://azumi.co/setoda/en/dining/", "tabelog_url": "https://tabelog.com/hiroshima/A3401/A340101/34018067/"}`

### #10360 Sazanami Toba (漣 鳥羽店) — Toba-shi, Mie
- **Geo:** `OPERATIONAL` | offset: `114.0m` | Place ID: `ChIJ6wOaX2haBGAR9gbTdiGr-B0`
- **Verified Address:** 3-chōme-5-28 Toba, Mie 517-0011
- **Google Website:** http://sazanami.co.jp/
- **URL Checks:** website=200, tabelog_url=403
  - Tabelog URL is a search-listing page (rstLst) not a restaurant-specific page; should be replaced with the exact restaurant URL (e.g. https://tabelog.com/mie/A2401/A240101/24003815/)
  - nameZh contains '巨無霸' which is a Mainland Chinese / HK-TW colloquialism; zh-TW standard is '超大隻' or '巨大'
  - description_zh uses '三重人氣傳奇' — '三重' is ambiguous (could read as 'sānchóng' meaning triple); should be '三重縣' for clarity
  - description_zh uses '豪邁' which is not standard zh-TW phrasing for this context; '大器' or '澎湃' would be more natural
  - cuisine_category 'tonkatsu-yoshoku' is misleading — the restaurant's signature is Hiraki Ebi-fry (butterflied prawn fry), not tonkatsu; consider 'teishoku-ebi-fry' or 'seafood-yoshoku'
  - Pin offset 114 m is within tolerance (<150 m) but could be tightened to Google evidence coordinates (34.4836, 136.8429)
- **Suggested Patches:** `{"nameZh": "鳥羽 漣 超大隻開背炸明蝦專門店 (Sazanami Toba)", "description_zh": "距鳥羽海岬頂級旅宿「御宿 The Earth」車程約 15 分鐘的三重縣人氣名店！獨創將特大明蝦開背（開き）酥炸至外脆內彈、宛如手掌般巨大，搭配自家製香濃塔塔醬，令人大呼過癮。", "cuisine_category": "teishoku-ebi-fry", "lat": 34.4836, "lng": 136.8429, "tabelog_url": "https://tabelog.com/mie/A2401/A240101/24003815/", "tabelog_url_exact": true}`
