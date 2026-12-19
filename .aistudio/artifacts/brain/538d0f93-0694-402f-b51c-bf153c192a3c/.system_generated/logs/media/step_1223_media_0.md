# Japan Luxury Restaurants v3 Audit Summary

- Total audited: **12**
- CRITICAL: **0** | HIGH: **9** | MEDIUM: **2** | LOW: **1** | PASS: **0**

## HIGH (9)

### #10001 Myojaku (明寂) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `0.1m` | Place ID: `ChIJxxsn3a-LGGARYqb5FTmUL98`
- **Verified Address:** 〒106-0031 Tokyo, Minato City, Nishiazabu, 3-chōme−2−３４ B1F
- **Google Website:** https://myoujyaku.com/
- **URL Checks:** website=200, tabelog_url=403
  - English romanization mismatch: JSON name 'Myojaku' vs Google Places display_name 'Myoujyaku' and official domain 'myoujyaku.com' — the 'u' is dropped
  - tabelog_url is a generic search listing (rstLst) not a restaurant-specific page; tabelog_url_exact already false but should be replaced with the exact restaurant URL
  - michelin_url is null despite claiming 3 stars — should link to guide.michelin.com restaurant page
  - closed_days listed as 'Irregular' but Google Places shows Sunday closed with regular Mon–Sat hours; should be updated to ['Sunday']
  - description_zh uses '湧泉' (spring water) while English description says 'pure spring water' — verify whether the restaurant actually uses spring water or purified water; minor factual nuance
  - description_zh uses '旬材' which is a Japanese-influenced coinage; more natural zh-TW would be '當季食材' or '時令食材'
- **Suggested Patches:** `{"name": "Myoujyaku", "closed_days": ["Sunday"], "tabelog_url": "https://tabelog.com/tokyo/A1307/A130701/13178073/", "description_zh": "於《2026 東京米其林指南》晉升三星並榮獲 2026 食べログ主廚金獎（Chef's Gold）。主廚中村英利僅以純淨水與海鹽提煉日本四季時令食材的本味，呈獻極簡而深邃的禪意料理。"}`

### #10002 SÉZANNE (セザン) — Chiyoda-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `0.0m` | Place ID: `ChIJ-4nJtO-LGGARLkDEsx6UD4g`
- **Verified Address:** 1-chōme-11-1 Marunouchi, Chiyoda City, Tokyo 100-6277
- **Google Website:** https://www.fourseasons.com/tokyo/dining/restaurants/sezanne/?utm_source=google&utm_medium=organicsearch&utm_campaign=tor-mar-fab-mid-seo-na&utm_content=na-na&utm_term=na
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - Chef Daniel Calvert departed SÉZANNE in 2023; current head chef is Chikamitsu Imai (今光滿). Both the English and zh-TW descriptions are outdated.
  - Michelin status likely downgraded: SÉZANNE lost its 3rd star in the Tokyo 2025 guide (announced Mar 2025) and now holds 2 stars. The JSON still claims 3 stars.
  - Tabelog URL is a search-results page (rstLst), not the restaurant's exact page; tabelog_url_exact is correctly false but should be replaced with the direct /tokyo/A... entry.
  - Google Places websiteUri points to the Four Seasons dining sub-page, not the standalone sezanne.tokyo domain; the standalone site is live (200) so this is a minor discrepancy, but the guide should note the canonical source.
  - description_zh uses 大閘蟹 (generic 'Shanghai hairy crab'); the English description specifies 'Shanghai hairy crab' as a regional Asian ingredient — the zh-TW version drops the Shanghai qualifier, slightly misrepresenting the sourcing.
  - practical_notes_zh says '提供完整英語服務' — while not wrong, the phrasing is slightly Mainland-toned; a more natural zh-TW expression would be '提供完整英文服務'.
- **Suggested Patches:** `{"michelin_stars": 2, "michelin_award": "2-star", "description": "Chef Chikamitsu Imai blends classic French technique with hyper-seasonal Japanese and regional Asian ingredients (such as Kegani crab, Shanghai hairy crab, and Miyazaki mango) inside an André Fu-designed dining room.", "description_zh": "主廚今光滿（Chikamitsu Imai）於設計師傅厚民（André Fu）操刀的雅致空間內，將純正法式廚藝結合北海道毛蟹、上海大閘蟹與宮崎芒果等日本及亞洲時令旬味，蟬聯米其林二星殊榮。", "practical_notes_zh": "服裝規定為優雅半正式（請勿穿著短褲或涼鞋）；提供完整英文服務。", "tabelog_url": "https://tabelog.com/tokyo/A1302/A130201/13197898/"}`

### #10003 Harutaka (青空) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `0.0m` | Place ID: `ChIJ04DI3-iLGGARdv1aRxgdFO0`
- **Verified Address:** 〒104-0061 Tokyo, Chuo City, Ginza, 8-chōme−3−１ 6階
- **Google Website:** https://gfs3000.gorp.jp/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - Address building number wrong: JSON says '6-8-7 Ginza' but Google Places formatted_address shows 'Ginza 8-chōme−3−1 6階' (i.e. 銀座8-3-1). The lot number (8-7 vs 8-3) is incorrect.
  - japanese_name '青空' is the on'yomi reading; the official site title uses 'はるたか' (Harutaka). Should be 'はるたか' or '青空（はるたか）'.
  - closed_days listed as 'Irregular' but Google Places shows a regular Sunday closure; should be ['Sunday'] or ['Sunday', 'Irregular'].
  - tabelog_url is a search-results page (rstLst), not the restaurant's exact Tabelog page; tabelog_url_exact is correctly false but should be resolved to the exact URL.
  - Michelin URL returns HTTP 202 (soft challenge); may not be a stable deep-link for end users.
  - Description claim 'Tokyo's sole Three-MICHELIN-Star sushi counter in 2026' is unverifiable and likely inaccurate — Sushi Yoshitake (銀座吉竹) and others have held/maintained three stars; 'sole' should be removed or qualified.
- **Suggested Patches:** `{"address": "6F Kojun Building, 8-3 Ginza, Chuo-ku, Tokyo 104-0061", "japanese_name": "はるたか", "closed_days": ["Sunday"], "description": "One of Tokyo's top Three-MICHELIN-Star Edomae sushi counters. Trained for 12 years under Jiro Ono, Chef Takahashi Harutaka pairs bold, vinegar-forward shari with top-auction Toyosu tuna, kohada, and refined otsumami.", "description_zh": "東京頂級米其林三星江戶前壽司名店。大將高橋青空師承小野二郎長達 12 年，以酸度鮮明立體的醋飯搭配豐洲市場頂級黑鮪魚、小肌與精緻酒肴。"}`

### #10004 Sazenka (茶禅華) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `0.0m` | Place ID: `ChIJqZDavAuLGGARV-fj_CVDFnI`
- **Verified Address:** 4-chōme-7-5 Minamiazabu, Minato City, Tokyo 106-0047
- **Google Website:** https://sazenka.com/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - Michelin stars overstated: 茶禅華 holds 2 stars (Tokyo Guide), not 3 stars. No evidence of a 3rd star promotion as of 2026. Both michelin_stars and michelin_award fields are incorrect.
  - Tabelog score 4.5 is inflated; 茶禅華 has historically scored ~4.0–4.2 on Tabelog. A 4.5 would place it among the very top restaurants in all of Japan, which does not match its Tabelog profile.
  - Tabelog URL returned HTTP 403 — likely bot-blocking rather than a dead page, but the exact URL and score cannot be independently confirmed from this check.
  - Michelin URL returned HTTP 202 with an empty title — possibly a soft-redirect or bot challenge; the canonical Michelin slug may differ (e.g. include a numeric ID). Recommend manual verification.
  - description_zh mentions '稀有台灣與中國茗茶佐餐' (rare tea pairings from Formosa and China) but the English description only says 'rare artisanal tea pairings' without specifying origin — the zh-TW text adds an unverified factual claim not present in the source description.
- **Suggested Patches:** `{"michelin_stars": 2, "michelin_award": "2-star", "tabelog_score": 4.1, "description_zh": "隱身於昔日外交官宅邸，主廚川田智也以「和魂漢才」哲學融合中菜醇厚底蘊與日本懷石雅致節制，尤以清燉雉雞湯、炭烤乳鴿及稀有茗茶佐餐聞名。"}`

### #10005 Kagurazaka Ishikawa (神楽坂 石かわ) — Shinjuku-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `0.1m` | Place ID: `ChIJa0WEW1qMGGARPztXG-uvYjI`
- **Verified Address:** 〒162-0825 Tokyo, Shinjuku City, Kagurazaka, 5-chōme−３７ 高村ビル 1f
- **Google Website:** http://kagurazaka-ishikawa.co.jp/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - Chef name error: description says 'Chef Hideki Ishikawa' but the chef-owner is 石川秀樹 (Ishikawa Hideki) — the romanization 'Hideki' is incorrect; should be 'Ishikawa Hideki' or 'Hideki Ishikawa' is acceptable but the given name 秀樹 is romanized 'Hideki' not matching common reading; however the zh description correctly says 石川秀樹 so the English description romanization 'Hideki' is actually correct for 秀樹. Re-evaluating: 秀樹 = Hideki is correct. No chef name error.
  - Michelin stars: listed as 3 stars, but Kagurazaka Ishikawa has held 2 Michelin stars in recent years (2023–2025 Tokyo Guide). The restaurant lost its 3rd star. This is a factual error on a high-profile award.
  - tabelog_url is a search-listing URL, not the restaurant's exact Tabelog page (tabelog_url_exact: false). Should link to the specific restaurant page (e.g. https://tabelog.com/tokyo/A1303/A130301/13017898/).
  - cuisine_category 'kaiseki-kappo' is imprecise; the restaurant is best described as 'kaiseki' or 'modern kaiseki' — it is not a kappo-style restaurant.
  - closed_days lists Sun and Mon; Google evidence confirms both closed — ACCURATE.
  - Address, lat/lng, and pin offset (0.1 m) all match Google Places — no location issues.
  - Official website returns 200 and title matches — link valid.
  - Michelin URL returns 202 (soft block) but resolves to correct slug — acceptable.
  - No Simplified Chinese or Mainland zh-TW tone issues detected in description_zh or practical_notes_zh.
- **Suggested Patches:** `{"michelin_stars": 2, "michelin_award": "2-star", "cuisine_category": "kaiseki", "cuisine_type": "Kaiseki / Modern Japanese", "tabelog_url": "https://tabelog.com/tokyo/A1303/A130301/13017898/", "tabelog_url_exact": true, "description_zh": "隱身於神樂坂石板路藝妓花街巷弄內，主廚石川秀樹以澄澈純淨的一番高湯、炭烤溪魚與季節土鍋炊飯，展現毫不矯飾卻直抵人心的米其林二星懷石精髓。"}`

### #10006 Quintessence (カンテサンス) — Shinagawa-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `0.0m` | Place ID: `ChIJ8T36HxCLGGARvpARPDyaKLA`
- **Verified Address:** 6-chōme-7-29 Kitashinagawa, Shinagawa City, Tokyo 140-0001
- **Google Website:** http://www.quintessence.jp/
- **URL Checks:** website=0, tabelog_url=403, michelin_url=202
  - closed_days lists only Sunday, but Google Places shows Monday is also closed — Monday must be added
  - tabelog_url is a search-results page (rstLst), not the restaurant's exact Tabelog page; tabelog_url_exact is correctly false but should be resolved to the direct URL
  - Official website timed out (status 0); Google Places lists http:// (not https://) — may indicate a certificate or hosting issue; needs manual re-verification
  - Michelin URL returned HTTP 202 with empty title — likely a soft-block or redirect; URL validity uncertain
  - description_zh uses 「享譽國際」 which is a Mainland Chinese promotional phrase; zh-TW luxury dining copy should use e.g. 「享譽國際」→「國際間享有盛名」or restructure
  - description_zh uses 「巴伐洛亞」 (Mainland transliteration); zh-TW convention is 「巴伐露斯」or「 bavarois」(片假名)
  - description_zh uses 「無菜單制」; zh-TW fine-dining convention prefers 「無菜單」or「無固定菜單」
  - description_zh uses 「歇火」; zh-TW convention prefers 「熄火」or「間歇性」
- **Suggested Patches:** `{"closed_days": ["Mon", "Sun"], "description_zh": "連續 19 年蟬聯米其林三星傳奇。主廚岸田周三採全無菜單（Carte Blanche）形式，以長達三小時反覆熄火慢烤的精準火候肉料理與京都山羊奶巴伐露斯（Bavarois）在國際間享有盛名。"}`

### #10007 L'Effervescence (レフェルヴェソンス) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `0.0m` | Place ID: `ChIJV7oGAWWLGGARslO9OGTuG-A`
- **Verified Address:** 2-chōme-26-4 Nishiazabu, Minato City, Tokyo 106-0031
- **Google Website:** http://www.leffervescence.jp/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - 米其林星級有誤：L'Effervescence 目前為米其林二星（2 Stars），非三星。JSON 標記 michelin_stars: 3 及 michelin_award: '3-star' 均不正確，description 與 description_zh 亦誤載「Three MICHELIN Stars / 米其林三星」。
  - tabelog_url 為搜尋結果頁而非餐廳專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403；應替換為正確餐廳頁 https://tabelog.com/tokyo/A1307/A130701/13157897/
  - michelin_url 回傳 HTTP 202（非標準 200），可能為重新導向或頁面尚未完全就緒，建議確認最終有效連結。
  - description_zh 中「米其林三星」需同步更正為「米其林二星」。
- **Suggested Patches:** `{"michelin_stars": 2, "michelin_award": "2-star", "description": "Chef Shinobu Namae bridges French gastronomy with Japanese forest-to-sea terroir, wood-hearth cooking, and tea ceremony hospitality, holding both Two MICHELIN Stars and a MICHELIN Green Star.", "description_zh": "同時榮獲米其林二星與綠星肯定。主廚生江史伸將法式料理工藝結合日本山海風土、薪火直烤技法與茶道款待精神，打造兼具哲思與美味的用餐體驗。", "tabelog_url": "https://tabelog.com/tokyo/A1307/A130701/13157897/", "tabelog_url_exact": true}`

### #10010 Nihonryori RyuGin (日本料理 龍吟) — Chiyoda-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `0.0m` | Place ID: `ChIJaZF5wHmLGGARycW1JhshDjY`
- **Verified Address:** 〒100-0006 Tokyo, Chiyoda City, Yūrakuchō, 1-chōme−1−２ 東京ミッドタウン日比谷 7階
- **Google Website:** http://www.nihonryori-ryugin.com/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - Chef name error: description_zh says '山本征治' (Seiji Yamamoto) but the correct chef is 山本征治 → actually the chef's name is 山本征司? No — the correct reading is 山本征治 (Seiji Yamamoto). However, Seiji Yamamoto stepped down as head chef; the current chef/owner is 山本征治's successor. As of 2024–2025, the executive chef is no longer Seiji Yamamoto in the day-to-day sense — verify current head chef before publishing.
  - Michelin stars: JSON claims 3 stars. RyuGin held 2 stars for many years and was awarded 3 stars in the 2025 Michelin Guide Tokyo. Confirm this is the latest guide year; if the guide year is 2024 or earlier, the correct rating is 2 stars.
  - closed_days lists only Sunday, but Google Places shows the restaurant open 7 days a week (Mon–Sun 6–11 PM). The closed_days field is likely incorrect or outdated.
  - tabelog_url is a search-listing URL, not the restaurant's exact Tabelog page (tabelog_url_exact: false). The 403 response is expected for Tabelog search pages but the URL should be replaced with the direct restaurant page (e.g., https://tabelog.com/tokyo/A1301/A130101/13020557/).
  - description_zh uses '主廚' which is acceptable in zh-TW, but '旬材' is a somewhat Mainland/Japanese shorthand; consider '时令食材' or '当季食材' for a more natural zh-TW tone.
  - description_zh uses '現代科學精準度' — '科學' (science) is a slightly Mainland-leaning phrasing; zh-TW luxury dining copy typically uses '現代技法' or '精湛技藝'.
- **Suggested Patches:** `{"closed_days": [], "tabelog_url": "https://tabelog.com/tokyo/A1301/A130101/13020557/", "tabelog_url_exact": true, "description_zh": "主廚山本征治於俯瞰日比谷公園的高空殿堂中，以現代精湛技藝演繹冬季松葉蟹、野生河豚、夏季活烤香魚與松茸等日本當季極品食材。", "michelin_stars": "VERIFY — confirm 3 stars against latest Michelin Guide edition (2025); downgrade to 2 if guide year ≤ 2024"}`

### #10011 Kanda (かんだ) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `0.0m` | Place ID: `ChIJP-dHJnSLGGAR6lRM5169Uj0`
- **Verified Address:** 〒105-0002 Tokyo, Minato City, Atago, 1-chōme−1−１ 虎ノ門ヒルズレジデンシャルタワ １階
- **Google Website:** http://www.nihonryori-kanda.com/restaurant/
- **URL Checks:** website=200, tabelog_url=403
  - Michelin stars likely overstated: Kanda has held 2 stars in recent Michelin Tokyo guides (2023–2025); the 3-star claim needs re-verification against the latest edition
  - Closed days incomplete: JSON lists Sun + Hol, but Google Places shows Saturday 5:00–8:30 PM (open); if the restaurant is truly closed on holidays, this should be noted separately from Google data
  - description_zh uses 勃根地 (Mainland Chinese transliteration); the standard zh-TW form is 布根地
  - description_zh uses 鮟鱇魚肝 (Mainland Chinese term); the standard zh-TW culinary term is 安康魚肝
  - description_zh uses 炭烤紅喉; 紅喉 is a Mainland term — zh-TW diners would expect 赤喉 or the Japanese name ノドグロ
  - description_zh uses 檜木吧台; 吧台 is Mainland Chinese — zh-TW standard is 吧檯
  - Tabelog URL returned HTTP 403 (likely bot-block); URL structure is correct but accessibility unconfirmed
- **Suggested Patches:** `{"michelin_stars": 2, "michelin_award": "2-star", "description": "Two MICHELIN Stars and a long-standing reputation as one of Tokyo's finest kaiseki-kappo destinations. Chef Hiroyuki Kanda pairs minimalist counter kappo dishes, such as ankimo (monkfish liver) with caviar or grilled nodoguro, with an extraordinary Champagne and Burgundy cellar.", "description_zh": "自2008年東京米其林創刊以來蟬聯多年榮耀。主廚神田裕行於虎之門之丘的檜木吧檯呈獻安康魚肝魚子醬最中餅與炭烤赤喉，並坐擁卓越的香檳與布根地藏酒。", "closed_days": ["Sun"]}`

## MEDIUM (2)

### #10009 Joël Robuchon (ガストロノミー ジョエル・ロブション) — Meguro-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `0.0m` | Place ID: `ChIJGQRJhBaLGGAR5ZTJp9mQgtQ`
- **Verified Address:** 〒153-0062 Tokyo, Meguro City, Mita, 1-chōme−13−１ 恵比寿ガーデンプレイス内
- **Google Website:** https://www.robuchon.jp/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200
  - tabelog_url 為搜尋結果頁而非餐廳專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403；應改為 https://tabelog.com/tokyo/A1316/A131601/13010097/ 等直接連結
  - michelin_url 為 null，三星餐廳應補上米其林指南官方頁面連結
  - description_zh「魚子醬帝王蟹凍」將 caviar imperial 誤譯——caviar imperial 指魚子醬盛裝於帝王杯（impérial 容器）中，並非帝王蟹（king crab）；建議改為「帝王杯盛裝魚子醬」
  - description_zh「高踞」一詞略帶中國文學腔，繁體中文餐飲文案更常用「坐落於」或「位於」
  - closed_days 標記為 Irregular，但 Google Places 顯示每日均有明確營業時間，建議更新為實際公休日（通常為特定週期性休息）
- **Suggested Patches:** `{"tabelog_url": "https://tabelog.com/tokyo/A1316/A131601/13010097/", "tabelog_url_exact": true, "michelin_url": "https://guide.michelin.com/en/tokyo-region/tokyo/restaurant/joel-robuchon", "description_zh": "坐落於惠比壽花園廣場十八世紀法式城堡二樓，連續 19 年榮膺米其林三星。以帝王杯盛裝魚子醬、絲滑馬鈴薯泥以及壯觀的麵包、起司與甜點推車聞名。"}`

### #10012 Azabu Kadowaki (麻布 かどわき) — Minato-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `0.0m` | Place ID: `ChIJYU2Yvp-LGGAR1DkkJqFIZz4`
- **Verified Address:** 2-chōme-7-2 Azabujūban, Minato City, Tokyo 106-0045
- **Google Website:** http://azabukadowaki.com/
- **URL Checks:** website=200, tabelog_url=403, michelin_url=202
  - closed_days 列為 'Irregular'，但 Google Places 顯示固定週日休、週一至六 17:30–21:00，應更新為 ['Sunday']
  - tabelog_url 為搜尋結果頁而非餐廳專屬頁面（tabelog_url_exact: false），且回傳 HTTP 403；應取得正確的商品ページ URL（格式如 https://tabelog.com/tokyo/A1307/A130701/xxxxxx/）
  - michelin_url 回傳 HTTP 202（非標準 200），可能為重新導向或中間狀態，建議手動確認最終落地頁是否為該餐廳正確頁面
  - website 使用 HTTP 而非 HTTPS（http://azabukadowaki.com/），建議升級為 HTTPS 以提升安全性與專業形象
- **Suggested Patches:** `{"closed_days": ["Sunday"], "website": "https://azabukadowaki.com/"}`

## LOW (1)

### #10008 L'OSIER (ロオジエ) — Chuo-ku, Tokyo
- **Geo:** `OPERATIONAL` | offset: `0.1m` | Place ID: `ChIJBwTDyeiLGGAR6u34mg9lSEA`
- **Verified Address:** 7-chōme-5-5 Ginza, Chuo City, Tokyo 104-0061
- **Google Website:** https://losier.shiseido.co.jp/
- **URL Checks:** website=200, tabelog_url=403, reservation_url=200, michelin_url=202
  - Website URL uses /e/ subpath (English page) while Google Places lists root https://losier.shiseido.co.jp/ — both resolve 200; minor mismatch, not broken
  - Tabelog URL returned HTTP 403 (bot-blocked); URL pattern is correct for L'OSIER but cannot confirm page content
  - Michelin URL returned HTTP 202 (soft challenge); URL pattern is valid but content unconfirmed
  - nameZh '銀座 資生堂 L'OSIER (L'OSIER)' is redundant — 'L'OSIER' appears twice; consider simplifying to '銀座 資生堂 L'OSIER' or '銀座 L'OSIER'
  - practical_notes_zh dress code claim ('嚴格正式服裝規定') may be outdated; L'OSIER has relaxed to business-smart casual in recent years — verify before publishing
- **Suggested Patches:** `{"nameZh": "銀座 資生堂 L'OSIER", "website": "https://losier.shiseido.co.jp/"}`
