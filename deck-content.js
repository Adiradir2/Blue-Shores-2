/* Blue Shores — deck content. Text only; all styling lives in the Design Component. */
(function () {
  function L(he, en) { return { he: he, en: en }; }
  var HERO = "assets/hero.jpg";
  var K2 = "assets/render-bridge.jpg";
  var K3 = "assets/render-street.jpg";
  var K6 = "assets/render-park.jpg";

  var SRC = [
    { h: L('עיריית הרצליה — מצגת הסכם הגג 2026', 'Herzliya Municipality — agreement deck 2026'), d: L('מקור רשמי · 14,100 יח"ד · 5 מיליארד ₪ · תשתיות', 'Official · 14,100 units · ₪5B · infrastructure'), u: "https://www.herzliya.muni.il/uploads/n/1774261436.8977.pdf", gov: true },
    { h: L('עיריית הרצליה — שאלות ותשובות', 'Herzliya Municipality — Q&A'), d: L('רשמי · היתרים 2029 · ראש סדר עדיפויות · רק"ל 2030-2033', 'Official · permits 2029 · top priority · LRT 2030-2033'), u: "https://www.herzliya.muni.il/uploads/n/1774261366.6452.pdf", gov: true },
    { h: L('קייזר אדריכלים — התוכנית', 'Kaiser Architects — the plan'), d: L('מתכנני חוף התכלת · הדמיות · חזון אדריכלי', 'Blue Shores planners · renderings · architectural vision'), u: "https://www.kaiser-arch.com/projects-1/%D7%93%D7%A8%D7%95%D7%9D%D6%BE%D7%9E%D7%A2%D7%A8%D7%91-%D7%94%D7%A8%D7%A6%D7%9C%D7%99%D7%94" },
    { h: L('מנהל התכנון — הר/2200/א׳', 'Planning Administration — Har/2200/A'), d: L('התוכנית הרשמית במבא"ת · 504-0396994', 'Official plan · 504-0396994'), u: "https://mavat.iplan.gov.il/SV4/1/5000399529/310", gov: true },
    { h: L('ynet — אישור התוכנית', 'ynet — plan approval'), d: L('הוועדה המחוזית אישרה סופית · 1,600 דיור בר־השגה', 'District committee final approval · 1,600 affordable units'), u: "https://www.ynet.co.il/economy/article/s1kob5xny" },
    { h: L('ביזפורטל — 12,500 דירות', 'Bizportal — 12,500 apartments'), d: L('אישור התוכנית לאחר עשור', 'Plan approved after a decade'), u: "https://www.bizportal.co.il/realestates/news/article/799615" },
    { h: L('ביזפורטל — הסכם הגג 6 מיליארד', 'Bizportal — ₪6B agreement'), d: L('רמ"י + עירייה · 2026–2032 · חוף התכלת עוגן', 'ILA + municipality · 2026–2032 · Blue Shores anchor'), u: "https://www.bizportal.co.il/realestates/news/article/20024299" },
    { h: L('TheMarker — הסכם הגג', 'TheMarker — the agreement'), d: L('5.5 מיליארד ₪ לתשתיות · 45 אלף דירות בעיר', '₪5.5B for infrastructure · 45K apartments citywide'), u: "https://www.themarker.com/realestate/2025-11-23/ty-article/.highlight/0000019a-b11a-d83e-a19b-f77ef0ab0000" },
    { h: L('חוף התכלת בהסכם — 14,100 יח"ד', 'Blue Shores in the agreement — 14,100 units'), d: L('עדכון מספרים · פארק מרכזי · מחלף רב המכר', 'Updated figures · central park · Rav-Mecher interchange'), u: "https://sdedov.co.il/%D7%94%D7%A8%D7%A6%D7%9C%D7%99%D7%94-%D7%97%D7%AA%D7%9E%D7%94-%D7%A2%D7%9C-%D7%94%D7%A1%D7%9B%D7%9D-%D7%92%D7%92-%D7%AA%D7%95%D7%9B%D7%A0%D7%99%D7%AA-%D7%97%D7%95%D7%A3-%D7%94%D7%AA%D7%9B%D7%9C%D7%AA/" },
    { h: L('נת"ע — הקו הירוק', 'NTA — the Green Line'), d: L('39 ק"מ · 62 תחנות · הרצליה↔ת"א · מקטע דרומי 2028', '39 km · 62 stations · Herzliya↔TA · southern segment 2028'), u: "https://www.nta.co.il/light-rail/%D7%94%D7%A7%D7%95-%D7%94%D7%99%D7%A8%D7%95%D7%A7/", gov: true },
    { h: L('תת"ל/71/ג — תקנון (PDF)', 'NTP/71/C — regulations (PDF)'), d: L('תוכנית לאומית מאושרת · הקו הירוק מקטע צפוני', 'Approved national plan · Green Line northern segment'), u: "https://apps.land.gov.il/IturTabotData/takanonim/Artzi/9509574.pdf", gov: true },
    { h: L('עיריית ת"א — רכבת קלה', 'Tel Aviv Municipality — light rail'), d: L('רשת מלאה ~2030 · נת"ע אחראית', 'Full network ~2030 · operated by NTA'), u: "https://www.tel-aviv.gov.il/Residents/Transportation/Pages/masstransporttrain.aspx", gov: true },
    { h: L('עיריית הרצליה — היטל השבחה', 'Herzliya Municipality — betterment levy'), d: L('עמוד רשמי + טפסים · תצהיר פטור 19(ג) · בירור חבות', 'Official page + forms · §19(c) exemption affidavit · liability check'), u: "http://handasa.herzliya.muni.il/Rishuy_bnia/Pages/hashbaha.aspx", gov: true },
    { h: L('עיריית הרצליה — תצהיר פטור מהיטל השבחה 19(ג)(1) (PDF)', 'Herzliya Municipality — §19(c)(1) betterment levy exemption affidavit (PDF)'), d: L('הטופס הרשמי לבקשת פטור עד 140 מ"ר', 'The official form to request the up-to-140 sqm exemption'), u: "https://handasa.herzliya.muni.il/wp-content/uploads/2023/09/%D7%AA%D7%A6%D7%94%D7%99%D7%A8-%D7%9C%D7%A7%D7%91%D7%9C%D7%AA-%D7%A4%D7%98%D7%95%D7%A8-%D7%9E%D7%AA%D7%A9%D7%9C%D7%95%D7%9D-%D7%94%D7%99%D7%98%D7%9C-%D7%94%D7%A9%D7%91%D7%97%D7%94-%D7%A1%D7%A2%D7%99%D7%A3-19-%D7%92-1.pdf", gov: true },
    { h: L('מנהל התכנון — הוראות התכנית הר/2200/א׳ (PDF)', 'Planning Administration — Har/2200/A plan provisions (PDF)'), d: L('תקנון התכנית המאושרת · 504-0396994', 'Approved plan statute · 504-0396994'), u: "https://apps.land.gov.il/IturTabotData/takanonim-h/telmer/5050234.pdf", gov: true },
    { h: L('GovMap — מפת התוכנית', 'GovMap — plan map'), d: L('המפה הממשלתית הרשמית · שכבת תוכניות', 'Official government map · plans layer'), u: "https://www.govmap.gov.il/?c=180911.33,673087.36&z=8&lay=14&b=2", gov: true },
    { h: L('gov.il — המדריך הממשלתי להיטל השבחה', 'gov.il — the official betterment levy guide'), d: L('שיעור ההיטל: מחצית ההשבחה · פטורים · פרק הפטורים', 'Levy rate: half of the betterment · exemptions chapter'), u: "https://www.gov.il/he/pages/bidguide?chapterIndex=8", gov: true },
    { h: L('כל־זכות — פטור מהיטל השבחה', 'Kol-Zchut — betterment levy exemption'), d: L('פטור עד 140 מ"ר לדירת מגורים · סעיף 19(ג)', 'Up to 140 sqm for a residential apartment · §19(c)'), u: "https://www.kolzchut.org.il/he/%D7%A4%D7%98%D7%95%D7%A8_%D7%9E%D7%94%D7%99%D7%98%D7%9C_%D7%94%D7%A9%D7%91%D7%97%D7%94_%D7%9C%D7%91%D7%A0%D7%99%D7%94_%D7%90%D7%95_%D7%94%D7%A8%D7%97%D7%91%D7%94_%D7%A9%D7%9C_%D7%93%D7%99%D7%A8%D7%AA_%D7%9E%D7%92%D7%95%D7%A8%D7%99%D7%9D_%D7%A2%D7%93_140_%D7%9E%22%D7%A8" },
    { h: L('פירון משרד עורכי דין', 'Firon Law Firm'), d: L('הליווי המשפטי של הקבוצה', 'The group\'s legal counsel'), u: "https://www.firon.co.il/he/" },
    { h: L('אתר קבוצת שניידר', 'Schneider Group website'), d: L('ביו · מיתוג · פרויקטים', 'Bio · branding · projects'), u: "https://schgroup.co.il" }
  ];

  var DISC = L(
    'כל הנתונים במצגת מגובים במקורות רשמיים (מנהל התכנון, רמ"י, עיריית הרצליה, נת"ע) או בסיקור תקשורתי מהימן. מגמת השווי מוצגת איכותית בלבד ואינה התחייבות; השווי הנוכחי מתעדכן לפי השוק. מספרי שווי מתוך השמאות אינם מוצגים ללקוח (הגבלת השמאי, תקן 22). גודל התוכנית ~2,000 דונם לפי המקור הרשמי והשמאות. היטל השבחה: שיעור ~50% (סעיף 3), פטור 140 מ"ר בתנאי מגורים 4 שנים (סעיף 19(ג)) — התוספת השלישית לחוק התכנון והבנייה, התשכ"ה־1965. הקרקע חקלאית ואינה זמינה לבנייה מיידית.',
    'All figures are backed by official sources (Planning Administration, ILA, Herzliya Municipality, NTA) or credible media. Value trends are shown qualitatively only and are not a commitment; current value updates with the market. Appraisal value figures are not shown to clients (appraiser restriction, Standard 22). Plan size ~2,000 dunam per the official source and appraisal. Betterment levy: ~50% rate (§3), 140 sqm exemption subject to a 4-year residency condition (§19(c)) — Third Schedule to the Planning and Building Law, 1965. The land is agricultural and is not available for immediate construction.'
  );

  var SLIDES = [
    {
      type: 'cover',
      label: '01',
      kick: L('דרום־מערב הרצליה · רובע חוף הים', 'Southwest Herzliya · Seaside District'),
      t1: L('חוף', 'Blue'),
      t2: L('התכלת', 'Shores'),
      t3: L('הרצליה', 'Herzliya'),
      sub: L('רובע עירוני חדש על קו החוף בהרצליה — הזדמנות השקעה בקרקע פרטית בלב מטרופולין גוש דן.', 'A new seaside urban district in Herzliya — a private-land investment opportunity in the heart of the Gush Dan metropolis.'),
      meta: L('מצגת השקעה · הנתונים מבוססים על מקורות רשמיים ומסמכי תכנון מאושרים', 'Investment presentation · based on official sources and approved planning documents'),
      img: HERO
    },
    {
      type: 'content',
      label: '02',
      pill: L('קבוצת שניידר נדל"ן', 'Schneider Real Estate Group'),
      h: L('שותפות של אנשי מקצוע', 'A Partnership of Professionals'),
      lead: L('מאחורי קבוצת שניידר עומדת קבוצה המורכבת מאנשים איכותיים ביותר — שותפים בעלי אינטרס זהה.', 'Behind Schneider stands a group of top-tier people — partners with one shared interest.'),
      blocks: [
        { t: 'stats', items: [
          { v: L('30', '30'), u: L('שנות ניסיון', 'years of experience'), k: L('בנדל"ן ובנייה בהרצליה', 'in real estate and construction in Herzliya'), gold: true },
          { v: L('2', '2'), u: L('שכונות', 'neighborhoods'), k: L('האירוסים והזמר העברי — הושלמו', 'Irisim and Zemer Ha\'Ivri — completed') },
          { v: L('1', '1'), u: L('הסכם שיתוף', 'agreement'), k: L('כל השותפים תחת אותם תנאים', 'all partners on identical terms') }
        ] },
        { t: 'p', x: L('חברי הקבוצה נמנים על בעלי מקצוע מהשורה הראשונה — מנכ"לים, מהנדסים ואנשי עסקים. את הקבוצה מלווה משפטית משרד עורכי הדין פירון, מהמובילים בישראל, אשר בין חבריו נמנים גם רוכשים בקבוצה עצמה — כמו כל שותף אחר. כל השותפים חתומים תחת אותו הסכם שיתוף, ומכאן אינטרס משותף אחד: <b>עלייה מהירה על הקרקע, תכנון מיטבי, בנייה איכותית ותוצר סופי של בניינים ודירות ברמה גבוהה.</b>', 'The group brings together first-rate professionals — CEOs, engineers and businesspeople. It is supported legally by Firon, one of Israel\'s leading law firms, several of whose own partners are buyers in the group — just like any other partner. All partners sign the same sharing agreement, creating one shared interest: <b>getting on the ground quickly, optimal planning, quality construction and a final product of high-end buildings and apartments.</b>') },
        { t: 'chips', items: [
          { x: L('ליווי משפטי · משרד עורכי הדין פירון — לחצו לאתר', 'Legal counsel · Firon Law Firm — visit their site'), u: 'https://www.firon.co.il/he/', tone: 'gold' },
          { x: L('מהנדסים ומתכננים', 'Engineers & planners') },
          { x: L('מנכ"לים ואנשי עסקים', 'CEOs & businesspeople') },
          { x: L('אינטרס משותף לתוצר איכותי', 'Shared interest in a quality outcome') }
        ] },
        { t: 'p', x: L('קבוצת שניידר נדל"ן, בבעלות ג׳קי שניידר, קבלן ויזם ותיק בהרצליה, מביאה עמה ניסיון של כ־30 שנה בנדל"ן בהרצליה — לרבות הקמת <b>שכונת האירוסים</b> ו<b>שכונת הזמר העברי</b> בעיר, שהושלמו בהצלחה. הקבוצה משמשת כ<b>חברת הניהול</b> ומלווה את התהליך ליווי מקצועי מלא — מהרכישה ועד רישום הזכויות.', 'Schneider Real Estate Group, owned by Jacky Schneider, a veteran Herzliya contractor and developer, brings roughly 30 years of experience in real estate in Herzliya — including the successful development of the <b>Irisim</b> and <b>Zemer Ha\'Ivri</b> neighborhoods. The group serves as the <b>management company</b> and provides full professional support throughout the process — from purchase to registration of rights.') }
      ],
      srclabel: L('אתר הקבוצה:', 'The group\'s website:'),
      srcs: [{ t: L('אתר קבוצת שניידר נדל"ן', 'Schneider Real Estate Group site'), u: 'https://schgroup.co.il' }]
    },
    {
      type: 'content',
      label: '03',
      wide: true,
      pill: L('המתחם והחזון · קייזר אדריכלים', 'The Complex & Vision · Kaiser Architects'),
      h: L('רובע עירוני חדש על קו החוף', 'A New Seaside Urban District'),
      lead: L('רצועת חוף פתוחה בין הים לעיר — מהקרקעות המבוקשות בישראל, בין מרינה הרצליה לגבול תל אביב.', 'An open coastal strip between the sea and the city — among the most sought-after land in Israel, between Herzliya Marina and the Tel Aviv boundary.'),
      blocks: [
        { t: 'status',
          tag: L('הסטטוס התכנוני', 'Planning status'),
          big1: L('אושרה', 'Approved'),
          big2: L('למתן תוקף', 'for validity'),
          date: L('פברואר 2022', 'February 2022'),
          ref: L('תוכנית המתאר "חוף התכלת" · הר/2200/א׳ (504-0396994) · החלטת הוועדה המחוזית ת"א מיום 27.02.2022', 'The "Blue Shores" master plan · Har/2200/A (504-0396994) · Tel Aviv District Committee decision, 27 Feb 2022'),
          x: L('הבסיס לוודאות לגבי <b>הייעוד והזכויות</b>. מכאן, הדרך להיתרי בנייה עוברת בהשלמת <b>תוכנית מפורטת שמכוחה ניתן להוציא היתרי בנייה, הכוללת איחוד וחלוקה</b>.', 'The basis for certainty on <b>land use and rights</b>. From here, the path runs through completing a <b>detailed plan — including consolidation & division — under which building permits can be issued</b>.'),
          note: L('במקביל נחתם <b>הסכם גג</b> עם המדינה למימון הפיתוח והתשתיות.', 'In parallel, an <b>agreement</b> was signed with the State to fund development and infrastructure.') },
        { t: 'morph',
          hint: L('לחצו לתמונה הבאה', 'Tap for the next image'),
          imgs: [
            { src: 'assets/land.jpg', tag: L('היום', 'Today'), cap: L('מבט מדרום · המרינה והעיר ברקע. רצועת הקרקע הפתוחה בין הים לכביש 2.', 'View from the south · the marina and the city in the background. The open strip of land between the sea and Route 2.') },
            { src: 'assets/map.jpg', tag: L('התוכנית המאושרת', 'The approved plan'), cap: L('תוכנית המתאר הר/2200/א׳ — מסומנים: המרינה, מחלף הרב מכר, הפארק החופי וגבול תל אביב.', 'Master plan Har/2200/A — marked: the marina, Rav-Mecher interchange, coastal park and the Tel Aviv boundary.') },
            { src: 'assets/kaiser-render.jpg', tag: L('הדמיה', 'Rendering'), cap: L('הדמיית הרובע במבט מדרום — בלוקים עירוניים, שדרות ירוקות והפארק החופי לאורך הים.', 'Rendering of the district from the south — urban blocks, green boulevards and the coastal park along the sea.') },
            { src: 'assets/kaiser-landuse.jpg', tag: L('ייעודי קרקע', 'Land uses'), cap: L('פריסת השימושים — מגורים, תעסוקה, מסחר ומבני ציבור, לצד כ־700 דונם של פארק חופי.', 'Distribution of uses — residential, employment, commerce and public buildings, alongside about 700 dunams of coastal park.') },
            { src: 'assets/kaiser-green.jpg', tag: L('מערך ירוק', 'Green network'), cap: L('המערך הירוק — מסדרונות אקולוגיים המחברים את העיר לפארק החופי ולים.', 'The green network — ecological corridors linking the city to the coastal park and the sea.') },
            { src: 'assets/kaiser-transport.jpg', tag: L('תנועה ותחבורה', 'Transport'), cap: L('מערך התנועה — הקו הירוק, דרך הים, מחלף הרב מכר והחיבורים לאזור התעסוקה ולרמת השרון.', 'The movement network — the Green Line, Sea Road, the Rav-Mecher interchange and links to the employment zone and Ramat HaSharon.') }
          ],
          credit: L('תמונות: קייזר אדריכלים עבור עיריית הרצליה', 'Images: Kaiser Architects for the Herzliya Municipality') },
        { t: 'chips', items: [
          { x: L('~2,000 דונם', '~2,000 dunam'), tone: 'gold' },
          { x: L('~10% משטח הרצליה', '~10% of Herzliya') },
          { x: L('~14,100 יח"ד', '~14,100 units') },
          { x: L('~463 אלף מ"ר תעסוקה ומסחר', '~463K sqm employment & commerce') },
          { x: L('פארק עירוני ~700 דונם', '~700-dunam urban park') }
        ] },
        { t: 'two', a: K2, b: K3, cap: L('הדמיות: קייזר אדריכלים ומתכנני ערים · עבור עיריית הרצליה', 'Renderings: Kaiser Architects & Urban Planners · for the Herzliya Municipality') }
      ],
      srclabel: L('האדריכלים, התוכנית הרשמית והסיקור:', 'Architects, official plan & coverage:'),
      srcs: [
        { t: L('קייזר אדריכלים — עמוד הפרויקט', 'Kaiser Architects — project page'), u: 'https://www.kaiser-arch.com/projects-1/%D7%93%D7%A8%D7%95%D7%9D%D6%BE%D7%9E%D7%A2%D7%A8%D7%91-%D7%94%D7%A8%D7%A6%D7%9C%D7%99%D7%94' },
        { t: L('מנהל התכנון — הר/2200/א׳ (מבא"ת)', 'Planning Administration — Har/2200/A'), u: 'https://mavat.iplan.gov.il/SV4/1/5000399529/310', gov: true },
        { t: L('הוראות התכנית המאושרות — תקנון הר/2200/א׳ (PDF)', 'Approved plan provisions — Har/2200/A statute (PDF)'), u: 'https://apps.land.gov.il/IturTabotData/takanonim-h/telmer/5050234.pdf', gov: true },
        { t: L('ynet — אישור התוכנית', 'ynet — plan approval'), u: 'https://www.ynet.co.il/economy/article/s1kob5xny' },
        { t: L('ביזפורטל — אישור התוכנית', 'Bizportal — plan approval'), u: 'https://www.bizportal.co.il/realestates/news/article/799615' },
        { t: L('קישור ל-GovMap', 'Link to GovMap'), u: 'https://www.govmap.gov.il/?c=180911.33,673087.36&z=8&lay=14&b=2', gov: true }
      ]
    },
    {
      type: 'content',
      label: '04',
      scrollHidden: true, /* removed from the scroll deck / website; slide mode still shows it */
      wide: true,
      pill: L('המיקום', 'The Location'),
      h: L('תשריט התוכנית והסביבה', 'The Plan Layout and its Surroundings'),
      lead: L('רצועת חוף במרכז המטרופולין — גובלת בכביש 2 במזרח, בים במערב, ברחוב אבא אבן בצפון ובגבול תל אביב בדרום.', 'A coastal strip at the centre of the metropolis — bounded by Route 2 to the east, the sea to the west, Abba Eban St to the north and the Tel Aviv boundary to the south.'),
      blocks: [
        { t: 'media', src: 'assets/map.jpg',
          cap: L('תשריט התוכנית · קייזר אדריכלים עבור עיריית הרצליה — מסומנים: המרינה בצפון, אזור התעסוקה של הרצליה ומחלף הרב מכר במזרח, גבול שיפוט תל אביב (תא/3700) בדרום, הפארק החופי ודרך הים במערב.', 'The plan layout · Kaiser Architects for the Herzliya Municipality — marked: the marina to the north, the Herzliya employment zone and the Rav-Mecher interchange to the east, the Tel Aviv municipal boundary (TA/3700) to the south, and the coastal park and Sea Road to the west.') },
        { t: 'chips', items: [
          { x: L('דקות מהרצליה פיתוח', 'Minutes from Herzliya Pituach') },
          { x: L('צמוד לגבול תל אביב', 'Adjacent to the Tel Aviv boundary') },
          { x: L('שתי תחנות של הקו הירוק בתוך המתחם', 'Two Green Line stations inside the district') }
        ] }
      ],
      srclabel: L('מקורות רשמיים:', 'Official sources:'),
      srcs: [
        { t: L('קישור ל-GovMap', 'Link to GovMap'), u: 'https://www.govmap.gov.il/?c=180911.33,673087.36&z=8&lay=14&b=2', gov: true },
        { t: L('מנהל התכנון — הר/2200/א׳ (מבא"ת)', 'Planning Administration — Har/2200/A'), u: 'https://mavat.iplan.gov.il/SV4/1/5000399529/310', gov: true }
      ]
    },
    {
      type: 'content',
      label: '05',
      pill: L('מהות ההשקעה', 'The Investment'),
      h: L('רכישת זכויות בקרקע', 'Acquiring Land Rights'),
      lead: L('מטר קרקע → זכויות בנייה. השקעה בקרקע פרטית עם פוטנציאל מימוש עתידי.', 'A sqm of land → building rights. An investment in private land with future realization potential.'),
      blocks: [
        { t: 'trend', x: L('מטר קרקע = כ־1.5 מ"ר זכויות בנייה (לפי דו"ח שמאי תקן 22)', '1 sqm of land = ~1.5 sqm of building rights (per Appraisal Standard 22)') },
        { t: 'ul', items: [
          L('גוש וחלקה זמניים עד לפרצלציה, ולאחריה — <b>מגרש תמורה</b> במסגרת איחוד וחלוקה.', 'Temporary block and parcel until parcellation, after which — a <b>replacement plot</b> via consolidation and division.'),
          L('רוכשים זכויות בקרקע, אשר בהמשך ייתרגמו לזכויות בנייה.', 'You acquire land rights, which later translate into building rights.'),
          L('הקרקע פרטית ו<b>נרשמת בטאבו על שם הרוכש</b> — סחירה, וניתנת למכירה ברווח בכל שלב.', 'The land is private and <b>registered in the Land Registry (Tabu)</b> in the buyer\'s name — tradeable, and sellable at a profit at any stage.')
        ] },
        { t: 'note',
          label: L('יתרון מבני', 'Structural advantage'),
          head: L('רכישת קרקע בשלב זה חוסכת עלויות משמעותיות של עשרות אחוזים משווי הדירה', 'Buying land at this stage saves significant costs — tens of percent of an apartment\'s value'),
          items: [
            { v: L('18%', '18%'), k: L('מע"מ', 'VAT'), d: L('על כל דירה חדשה שנמכרת בישראל', 'Charged on every new apartment sold in Israel') },
            { k: L('מס רכישה', 'Purchase tax'), d: L('חיסכון גדול על ידי תשלום מס רכישה רק בגין הקרקע ולא לפי שווי דירה סופית', 'A major saving — purchase tax is paid on the land alone, not on the value of a finished apartment') },
            { k: L('רווח יזמי', 'Developer profit'), d: L('חברי הקבוצה מאורגנים כיזם ולכן חוסכים את רווח היזם', 'Group members are organized as the developer, so the developer\'s profit is saved') },
            { k: L('פטור מהיטל השבחה', 'Betterment levy exemption'), d: L('פטור עד 140 מ"ר לדירת מגורים', 'Exemption up to 140 sqm for a residential apartment'), u: "https://www.gov.il/he/pages/bidguide?chapterIndex=8", ul: L('לנוסח החוק והתנאים ↗', 'Statute & conditions ↗') }
          ],
          /* side-by-side comparison — rendered by the scroll deck in place of the cards above */
          compare: {
            colA: L('קנייה של דירה חדשה מקבלן', 'Buying a new apartment from a developer'),
            colB: L('חוף התכלת · הסכם שיתוף', 'Blue Shores · sharing agreement'),
            ex: {
              label: L('דוגמה להמחשה', 'Illustrative example'),
              land: L('83 מ"ר קרקע', '83 sqm of land'), landV: L('1.2 מיליון ₪', '₪1.2M'),
              apt: L('דירה של כ־125 מ"ר', 'An apartment of ~125 sqm'), aptV: L('6 מיליון ₪', '₪6M'),
              mid: L('אותן זכויות', 'the same rights')
            },
            rows: [
              { k: L('מע"מ 18%', 'VAT 18%'), aL: L('קבלן', 'From a developer'), bL: L('חוף התכלת', 'Blue Shores'), bv2: L('אין על הקרקע', 'None on the land'),
                av: L('~915 אלף ₪', '~₪915K'), a: L('כלול במחיר הדירה (18% מתוך 6 מיליון ₪ כולל מע"מ)', 'Included in the apartment price (18% within ₪6M incl. VAT)'),
                bv: L('אין מע"מ על הקרקע', 'No VAT on the land'), b: L('אין מע"מ על הקרקע ועל רווח היזם — מע"מ חל רק על שירותי הבנייה', 'No VAT on the land or on a developer margin — VAT applies only to construction services'), st: 'saved' },
              { k: L('מס רכישה 6%', 'Purchase tax 6%'), aL: L('קבלן · משווי הדירה', 'Developer · on the apartment'), bL: L('חוף התכלת · מעלות רכישת הקרקע', 'Blue Shores · on the land cost'),
                av: L('~360 אלף ₪', '~₪360K'), a: L('6% משווי הדירה הגמורה (6 מיליון ₪)', '6% of the finished apartment\'s value (₪6M)'),
                bv: L('~68 אלף ₪', '~₪68K'), b: L('6% על עלות רכישת הקרקע (מחיר הקרקע + עמלת שיווק + שכ"ט עו"ד) — חיסכון של כ־292 אלף ₪', '6% of the land acquisition cost (land price + marketing fee + legal fee) — a saving of ~₪292K'), st: 'saved' },
              { k: L('רווח יזמי', 'Developer profit'), aL: L('קבלן · ~15% מהעלויות', 'Developer · ~15% of costs'), bL: L('חוף התכלת · הקבוצה היא היזם', 'Blue Shores · the group is the developer'),
                av: L('~660 אלף ₪', '~₪660K'), a: L('מגולם במחיר הדירה — לפי רווח יזמי מקובל של כ־15% מהעלויות', 'Built into the apartment price — based on a customary developer profit of ~15% of costs'),
                bv: L('0 ₪', '₪0'), b: L('נחסך — חברי הקבוצה הם היזם', 'Saved — the group members act as the developer'), st: 'saved' },
              { k: L('היטל השבחה', 'Betterment levy'), aL: L('קבלן · מגולם במחיר', 'Developer · priced in'), av: L('~400–600 אלף ₪', '~₪400–600K'), bL: L('חוף התכלת · מגורים 4 שנים', 'Blue Shores · live there 4 years'), bv2: L('פטור עד 140 מ"ר', 'Exempt up to 140 sqm'),
                a: L('משולם ע"י היזם ומגולם במחיר', 'Paid by the developer and priced in'),
                b: L('פטור עד 140 מ"ר לדירה שבעליה גרים בה 4 שנים · משקיע שאינו מתגורר חייב בהיטל מלא', 'Exempt up to 140 sqm for an owner who lives in the apartment for 4 years · a non-resident investor pays the full levy'), st: 'cond', u: 'https://www.gov.il/he/pages/bidguide?chapterIndex=8', ul: L('לנוסח החוק והתנאים ↗', 'Statute & conditions ↗') }
            ],
            cards: true,
            foot: L('דוגמה להמחשה בלבד, אינה הצעה או התחייבות לשווי. הסכומים מעוגלים. דירה חדשה נמכרת במחיר הכולל מע"מ; בהסכם השיתוף מע"מ חל רק על שירותי הבנייה. שיעור מס הרכישה על דירה תלוי במעמד הרוכש (6% לצורך ההמחשה). מס הרכישה על הקרקע מחושב על מחיר הקרקע בתוספת עמלת השיווק ושכר טרחת עורך הדין. רווח יזמי לפי הנחה של כ־15% מעלויות הפרויקט. פטור היטל ההשבחה חל רק על בעלים המתגוררים בדירה 4 שנים — משקיע שאינו מתגורר חייב בהיטל מלא. עלויות הבנייה, הפיתוח והמימון אינן כלולות בהשוואה.', 'Illustrative example only — not an offer or a commitment on value. Amounts are rounded. New apartments are sold at a VAT-inclusive price; under the sharing agreement VAT applies only to construction services. Purchase tax on an apartment depends on the buyer\'s status (6% for illustration). Purchase tax on the land is calculated on the land price plus the marketing fee and the legal fee. Developer profit assumes ~15% of project costs. The betterment levy exemption applies only to owners who live in the apartment for 4 years — a non-resident investor pays the full levy. Construction, development and financing costs are not included in this comparison.'),
            savedLabel: L('נחסך', 'Saved'),
            condLabel: L('בתנאים', 'Conditional'),
            costLabel: L('משולם', 'Paid')
          } },
        { t: 'media', src: K6, cap: L('הדמיה: קייזר אדריכלים', 'Rendering: Kaiser Architects') }
      ]
    },
    {
      type: 'content',
      label: '06',
      pill: L('מבנה העסקה', 'Deal Structure'),
      h: L('הסכם שיתוף — לא קבוצת רכישה', 'A Sharing Agreement — Not a Purchase Group'),
      lead: L('מבנה עסקה שקוף, בליווי מקצועי ומשפטי מלא.', 'A transparent deal structure with full professional and legal support.'),
      blocks: [
        { t: 'ul', items: [
          L('<b>הסכם שיתוף בין בעלי הקרקע</b> — לא קבוצת רכישה. מבנה זה חוסך כפל מס רכישה, מע"מ ורווח יזמי.', 'A <b>sharing agreement between landowners</b> — not a purchase group. This structure avoids double purchase tax, VAT and developer profit.'),
          L('קבוצת שניידר משמשת כ<b>חברת הניהול</b> ומלווה ליווי מקצועי.', 'Schneider serves as the <b>management company</b> with full professional support.'),
          L('ליווי משפטי של <b>פירון משרד עורכי דין</b>.', 'Legal counsel by <b>Firon Law Firm</b>.'),
          L('הכספים <b>מוחזקים בנאמנות</b> עד לרישום הזכויות בטאבו.', 'Funds are <b>held in trust</b> until the rights are registered in the Land Registry (Tabu).')
        ] }
      ]
    },
    {
      type: 'content',
      label: '07',
      pill: L('גב המדינה · הסכם הגג', 'State Backing · Agreement'),
      h: L('המדינה מממנת את הפיתוח', 'The State Funds the Development'),
      lead: L('הסכם גג נחתם ב־24.11.2025 בין המדינה (רמ"י, האוצר, השיכון) לעיריית הרצליה.', 'An agreement was signed on 24.11.2025 between the State (ILA, Finance, Housing) and the Herzliya Municipality.'),
      blocks: [
        { t: 'stats', items: [
          { v: L('~6', '~6'), u: L('מיליארד ₪', 'billion ₪'), k: L('היקף ההסכם', 'total agreement'), gold: true },
          { v: L('2026–2032', '2026–2032'), ltr: true, k: L('תקופת הביצוע', 'execution period') },
          { v: L('~14,100', '~14,100'), u: L('יח"ד', 'units'), k: L('חוף התכלת — עוגן ההסכם', 'Blue Shores — the anchor') }
        ] },
        { t: 'ul', items: [
          L('מעל <b>5.5 מיליארד ₪</b> מיועדים לתשתיות, תחבורה, חוף הים ושטחים ירוקים בעיר.', 'Over <b>₪5.5 billion</b> earmarked for infrastructure, transport, the seafront and green spaces in the city.'),
          L('כ־<b>200 מיליון ₪</b> ייעודיים לפארק המרכזי בחוף התכלת.', 'About <b>₪200 million</b> dedicated to the central park at Blue Shores.'),
          L('כ־<b>חצי מיליארד ₪</b> למחלף רב המכר — שער תחבורתי למתחמים החדשים.', 'About <b>half a billion ₪</b> for the Rav-Mecher interchange — a transport gateway to the new complexes.'),
          L('במסגרת ההסכם עודכן חוף התכלת ל־<b>~14,100 יח"ד</b> ו־<b>~463 אלף מ"ר</b> תעסוקה ומסחר.', 'Under the agreement, Blue Shores was updated to <b>~14,100 units</b> and <b>~463K sqm</b> of employment and commerce.'),
          L('חוף התכלת מוגדר על ידי העירייה כפרויקט <b>בראש סדר העדיפויות</b>.', 'Blue Shores is defined by the municipality as a <b>top-priority</b> project.')
        ] },
        { t: 'p', x: L('משמעות ההסכם: המדינה נוטלת על עצמה את מימון הפיתוח והתשתיות מראש. מנגנון זה מאיץ את קצב ההתקדמות, וקרקע פרטית בתחום התכנית נהנית ממנו במישרין.', 'What the agreement means: the State takes on the funding of development and infrastructure up front. This mechanism accelerates progress, and private land within the plan benefits from it directly.') }
      ],
      srclabel: L('מקורות:', 'Sources:'),
      srcs: [
        { t: L('עיריית הרצליה — מצגת הסכם הגג 2026', 'Herzliya Municipality — agreement deck 2026'), u: 'https://www.herzliya.muni.il/uploads/n/1774261436.8977.pdf', gov: true },
        { t: L('עיריית הרצליה — שאלות ותשובות', 'Herzliya Municipality — Q&A'), u: 'https://www.herzliya.muni.il/uploads/n/1774261366.6452.pdf', gov: true },
        { t: L('ביזפורטל — 6 מיליארד ₪', 'Bizportal — ₪6 billion'), u: 'https://www.bizportal.co.il/realestates/news/article/20024299' }
      ]
    },
    {
      type: 'content',
      label: '08',
      pill: L('נגישות ותחבורה', 'Access & Transport'),
      h: L('הקו הירוק במרכז המתחם', 'The Green Line at the Center'),
      lead: L('תת"ל/71/ג — תוכנית לאומית מאושרת. חיבור ישיר בין הרצליה לתל אביב.', 'NTP/71/C — an approved national plan. A direct link between Herzliya and Tel Aviv.'),
      blocks: [
        { t: 'stats', items: [
          { v: L('39', '39'), u: L('ק"מ', 'km'), k: L('אורך הקו הירוק', 'Green Line length') },
          { v: L('62', '62'), u: L('תחנות', 'stations'), k: L('הרצליה ↔ ת"א ↔ חולון/ראשל"צ', 'Herzliya ↔ TA ↔ Holon/Rishon') },
          { v: L('2030–2033', '2030–2033'), ltr: true, k: L('הפעלה מתוכננת', 'planned operation'), gold: true }
        ] },
        { t: 'p', x: L('הקו הירוק (דנקל) מחבר את הרצליה בצפון עד חולון וראשון לציון בדרום, דרך תל אביב. המקטע הצפוני (תת"ל/71/ג) עובר במרכז חוף התכלת ומגדיר את השלד התחבורתי של הרובע. על פי עיריית הרצליה, הרכבות הקלות וה־BRT צפויים להתחיל לפעול בין השנים 2030–2033.', 'The Green Line (Dankal) connects Herzliya in the north to Holon and Rishon LeZion in the south, via Tel Aviv. The northern segment (NTP/71/C) runs through the center of Blue Shores and defines the district\'s transport backbone. Per the Herzliya Municipality, the light rail and BRT are expected to begin operating between 2030 and 2033.') },
        { t: 'map', src: 'assets/green-line.png',
          cap: L('תוואי הקו הירוק במתחם — התחנות "חוף תכלת צפון" ו"חוף תכלת דרום" בלב הרובע, בהמשך לתחנות אבא אבן, החושלים ודפו.', 'The Green Line route through the district — the "Blue Shores North" and "Blue Shores South" stations sit at the heart of the new neighborhood, continuing from Abba Eban, HaHoshlim and Depot.') },
        { t: 'media', src: 'assets/lrail.jpg', cap: L('הדמיית תחנת הרכבת הקלה המתוכננת · לאורך כביש 2, בגבול המזרחי של המתחם, לצד בניין מיקרוסופט והים ברקע', 'Rendering of the planned light-rail station · along Route 2, on the eastern edge of the complex, beside the Microsoft building with the sea behind') }
      ],
      srclabel: L('מקורות רשמיים:', 'Official sources:'),
      srcs: [
        { t: L('נת"ע — הקו הירוק', 'NTA — the Green Line'), u: 'https://www.nta.co.il/light-rail/%D7%94%D7%A7%D7%95-%D7%94%D7%99%D7%A8%D7%95%D7%A7/', gov: true }
      ]
    },
    {
      type: 'sources',
      label: '09',
      pill: L('נספח · מקורות רשמיים', 'Appendix · Official Sources'),
      h: L('אימות עצמאי', 'Independent Verification'),
      lead: L('כל נתון במצגת ניתן לאימות במקור רשמי. מומלץ לעיין.', 'Every figure in this deck can be verified against an official source. Review recommended.')
    },
    {
      type: 'closing',
      label: '10',
      pill: L('ליצירת קשר', 'Contact'),
      h: L('נשמח לעמוד לרשותכם', 'We Are Here for You'),
      lead: L('השיווק נעשה בהמלצה אישית בלבד — חבר מביא חבר. לשאלות, לקבלת מסמכים או לתיאום פגישה:', 'Marketing is by personal referral only — friend brings friend. For questions, documents or to schedule a meeting:'),
      contacts: [
        { where: L('בישראל', 'Israel'), name: L('ג׳קי שניידר', 'Jacky Schneider'), tel: '+972505212994', label: L('050-5212994', '+972-50-5212994') },
        { where: L('בארה"ב', 'USA'), name: L('אדיר שניידר', 'Adir Schneider'), tel: '+13053516285', label: L('+1-305-351-6285', '+1-305-351-6285') }
      ],
      siteLabel: L('קבוצת שניידר נדל"ן — schgroup.co.il', 'Schneider Real Estate Group — schgroup.co.il')
    }
  ];

  /* Section order for the scroll deck / website (slide mode keeps SLIDES order) */
  var SCROLL_ORDER = ['01', '03', '02', '04', '05', '06', '07', '08', '09', '10'];

  window.BS = { SLIDES: SLIDES, SRC: SRC, DISC: DISC, L: L, SCROLL_ORDER: SCROLL_ORDER };
})();
