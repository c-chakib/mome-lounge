/* =========================================================
   MÔME LOUNGE — Flagship Editorial Interactive Script
   Languages: FR (default) · TN (Tunisian Arabic RTL) · EN
   Features: Menu Tabs, Lightbox Gallery, Live Hours,
   WhatsApp/Email Reservation Handoff, Verified Reviews & Roasts
   ========================================================= */

const BUSINESS = {
  name: "Môme Lounge",
  phoneDisplay: "+216 29 353 370",
  whatsappNumber: "21629353370",
  email: "contact@momelounge.tn"
};

const TRANSLATIONS = {
  fr: {
    pageTitle: "Môme Lounge — Café & Brunch Parisien · Ariana, Tunisie",
    skipLink: "Aller au contenu principal",
    brandSub: "LOUNGE · ARIANA",
    navAtmosphere: "L'Ambiance",
    navMenu: "La Carte",
    navReviews: "Vrais Avis",
    navRoast: "Les 1★",
    navContact: "Contact",
    navReserve: "Réserver",
    statusOpen: "Ouvert · Jusqu'à 23h00",
    statusClosed: "Fermé · Ouvre à 08h00",

    heroEyebrow: "ROUTE X2 · ARIANA, TUNISIE · R5W6+89",
    heroTitle: "Brunch Parisien,<br /><em>Âme Tunisienne.</em>",
    heroSubtitle: "Café de spécialité, généreux brunch <strong>Le Parisien</strong>, suspensions en rotin et terrasse à damier noir &amp; blanc — pour vos matins calmes et vos espressos tardifs.",
    heroCtaMenu: "Découvrir la Carte",
    heroCtaRoast: "Lire les 1★ & Nos Réponses",
    heroRatingNote: "294 vrais avis Google (on a gardé les mauvais aussi)",
    heroCaption: "Salon intérieur, bar espresso en marbre & mur végétal, Route X2.",
    zoomBtn: "Agrandir ↗",

    factHoursLabel: "HORAIRES",
    factHoursVal: "Tous les jours · 08h00 – 23h00",
    factPriceLabel: "BUDGET MOYEN",
    factPriceVal: "30 – 40 DT / personne",
    factZonesLabel: "ESPACES",
    factZonesVal: "Fumeur & Non-Fumeur",
    factPhoneLabel: "LIGNE DIRECTE",

    expEyebrow: "01 / L'ESPACE & L'AMBIANCE",
    expTitle: "Pensé pour savourer,<br /><em>pas pour courir.</em>",
    expLead: "Quittez le rythme de la Route X2 et entrez dans un décor mêlant élégance parisienne noir mat, suspensions en rotin doré, mur végétal du sol au plafond et terrasse à damier. Idéal pour un café au calme comme pour un brunch XXL entre amis.",
    bento1Badge: "02 · SIGNATURE MAISON",
    bento1Title: "Le Brunch Parisien",
    bento1Desc: "Planches en bois généreuses : charcuterie roulée, fromages, croissants chauds, pancakes moelleux, champignons sautés, œufs, bol yaourt granola et cafés latte.",
    bento2Badge: "03 · TERRASSE EXTÉRIEURE",
    bento2Title: "Le Patio à Damier",
    bento2Desc: "Façade blanche épurée, parasols noir mat, verdure apaisante et espaces séparés fumeur & non-fumeur.",
    bento3Badge: "04 · SAVOIR-FAIRE BARISTA",
    bento3Title: "L'Art du Latte & du Marbre",
    bento3Desc: "Extractions précises, micro-mousse soyeuse et présentation soignée sous la lumière chaude des suspensions en rotin.",
    bento4Badge: "04 · DOUCEURS DU MATIN",
    bento4Title: "Viennoiseries, Pancakes & Granola",
    bento4Desc: "Croissants feuilletés, pancakes aériens et bols gourmands servis sur nos céramiques sauge et ardoise.",
    hl1Title: "Bar Espresso en Marbre",
    hl1Desc: "Espressos équilibrés, lattes veloutés avec latte art et smoothies frais préparés à la minute.",
    hl2Title: "Calme & Convivial",
    hl2Desc: "Noté « Calme, facile de discuter » par nos clients — parfait pour vos rendez-vous et matinées détente.",
    hl3Title: "Portions Généreuses",
    hl3Desc: "L'un de nos points les plus cités sur Google Maps : venez avec un bon appétit, vous repartirez comblé.",
    hl4Title: "Conseil Paiement Honnête",
    hl4Desc: "Gardez un peu d'espèces sur vous — notre TPE aime parfois prendre sa pause café sans prévenir !",

    menuEyebrow: "02 / LA CARTE DU LOUNGE",
    menuTitle: "Des Croissants de 8h à <em>l'Espresso de 23h</em>",
    menuLead: "Un aperçu des plats et boissons les plus commandés chez Môme Lounge, issus de notre carte et des avis clients. Budget moyen : <strong>30–40 DT</strong> par personne.",
    tabBrunch: "Brunch & Petit-Déj",
    tabCoffee: "Cafés & Boissons",
    tabMains: "Plats & Salé",
    tabSweet: "Sucré & Viennoiseries",
    tabAll: "Toute la Carte",
    menuFootnote: '<strong>NOTE :</strong> Les suggestions ci-dessus proviennent des informations publiques et des avis clients de Môme Lounge. Les tarifs du jour sont confirmés sur place — appelez le <a href="tel:+21629353370" dir="ltr">+216 29 353 370</a> pour réserver un brunch de groupe.',
    quickBookBrunch: "Réserver le Brunch Le Parisien →",
    quickBookPrefill: "Je souhaite réserver pour le Brunch Le Parisien.",

    revEyebrow: "03 / AVIS GOOGLE MAPS VÉRIFIÉS",
    revTitle: "Les Lettres d'Amour<br /><em>(Clients 4★ &amp; 5★)</em>",
    leaveReviewBtn: "Laisser un avis Google ↗",
    rbCount: "294 AVIS GOOGLE",

    roastEyebrow: "04 / TRANSPARENCE TOTALE · ZÉRO AVIS SUPPRIMÉ",
    roastTitle: "Les 1★ &amp; <em>Nos Réponses Sans Filtre</em>",
    roastLead: "La plupart des cafés cachent leurs mauvais avis. Chez nous, nos vrais avis 1★ et 2★ Google sont affichés fièrement — accompagnés des réponses sarcastiques (mais fair-play) que chaque barista rêve d'écrire.",
    toneLabel: "TON DE LA RÉPONSE",
    toneSarcasticBtn: "Sarcastique & Cash",
    toneCorporateBtn: "Corporate Ennuyeux",
    badgeSarcastic: "Môme Lounge · Réponse Sarcastique & Cash",
    badgeCorporate: "Môme Lounge · Réponse Corporate Standard",

    contactEyebrow: "05 / NOUS TROUVER À L'ARIANA",
    contactTitle: "Visiter Môme Lounge &amp; <em>Nous Contacter</em>",
    contactLead: "Ouvert tous les jours de 08h00 à 23h00 sur la Route X2, Ariana. Passez pour un latte tranquille, réservez votre brunch via WhatsApp ou appelez-nous directement.",
    infoTitle: "Informations Pratiques",
    addrLabel: "ADRESSE",
    addrVal: "Route X2, Ariana, Tunisie",
    phoneLabel: "TÉLÉPHONE & WHATSAPP",
    whatsappDirect: "WhatsApp ↗",
    emailLabel: "E-MAIL",
    emailNote: "Adresse de contact personnalisable pour le propriétaire.",
    socialLabel: "RÉSEAUX & MAPS",
    copyBtn: "Copier",
    hoursHeader: "HORAIRES D'OUVERTURE",
    hoursBadge: "7J / 7",
    dayMon: "Lundi",
    dayTue: "Mardi",
    dayWed: "Mercredi",
    dayThu: "Jeudi",
    dayFri: "Vendredi",
    daySat: "Samedi",
    daySun: "Dimanche",

    formTitle: "Réserver une Table",
    formSub: "Remplissez vos préférences — votre message de réservation WhatsApp ou e-mail sera préparé instantanément.",
    fieldName: "Nom complet",
    phName: "ex. Amine Ben Ali",
    fieldPhone: "Téléphone",
    fieldDate: "Date",
    fieldTime: "Heure",
    fieldGuests: "Personnes",
    fieldZone: "Espace souhaité",
    optNonSmoking: "Salon Non-Fumeur (Intérieur)",
    optTerrace: "Terrasse à Damier (Fumeur)",
    optQuiet: "Coin Calme (Travail / Lecture)",
    optInquiry: "Renseignement général",
    fieldMsg: "Précisions (optionnel)",
    phMsg: "ex. Brunch Le Parisien pour 2, anniversaire...",
    formSubmit: "Préparer la réservation",
    formErr: "Merci d'indiquer au moins votre nom, votre téléphone et une date.",
    handoffTitle: "RÉSERVATION PRÊTE À ENVOYER",
    handoffWaBtn: "Envoyer sur WhatsApp ↗",
    handoffMailBtn: "Envoyer par E-mail ↗",
    handoffCopyBtn: "Copier",
    buildBookingText: ({ name, phone, date, time, guests, zoneLabel, note }) =>
      `Bonjour Môme Lounge,\nJe souhaite réserver une table :\n• Nom : ${name}\n• Téléphone : ${phone}\n• Date & Heure : ${date} à ${time}\n• Personnes : ${guests}\n• Espace : ${zoneLabel}${note ? `\n• Note : ${note}` : ""}`,
    bookingSubject: "Réservation Table — Môme Lounge",
    toastForm: "Réservation prête — envoyez-la sur WhatsApp ou par e-mail !",
    toastCopied: (val) => `${val} copié dans le presse-papiers !`,

    footerSub: "LOUNGE · ROUTE X2 · ARIANA",
    footerTagline: "Café de spécialité, brunch parisien et assez d'autodérision pour encadrer nos avis 1 étoile.",
    footerDirections: "Itinéraire Google Maps ↗",
    footerCity: "Ariana, Tunisie",
    lightboxClose: "Fermer ✕"
  },

  tn: {
    pageTitle: "Môme Lounge — قهوة وبرانش باريزيان · أريانة، تونس",
    skipLink: "تعدّى للمحتوى الرئيسي",
    brandSub: "لاونج · أريانة",
    navAtmosphere: "الجوّ والفضاء",
    navMenu: "المونو",
    navReviews: "آراء الحرفاء",
    navRoast: "الـ 1★",
    navContact: "تواصل معانا",
    navReserve: "احجز طاولة",
    statusOpen: "محلول توّا · للـ 23:00",
    statusClosed: "مسكّر · يحلّ 08:00",

    heroEyebrow: "طريق X2 · أريانة، تونس · كود R5W6+89",
    heroTitle: "برانش باريزيان،<br /><em>روح تونسية.</em>",
    heroSubtitle: "قهوة على أصولها، برانش <strong>Le Parisien</strong> يشرّح القلب، ضوء راتان دافي وتيراس داميي أبيض وأكحل — لصباحات رايقة وإسبريسو الليل.",
    heroCtaMenu: "شوف المونو",
    heroCtaRoast: "اقرا الـ 1★ وردودنا",
    heroRatingNote: "294 رأي حقيقي على Google (خلّينا حتى الخايبين)",
    heroCaption: "الصالون الداخلي، بار الإسبريسو بالرخام والحيط الأخضر، طريق X2.",
    zoomBtn: "تكبير ↗",

    factHoursLabel: "أوقات العمل",
    factHoursVal: "كل يوم · 08:00 – 23:00",
    factPriceLabel: "الميزانية المتوسطة",
    factPriceVal: "30 – 40 دينار / للشخص",
    factZonesLabel: "الفضاءات",
    factZonesVal: "للمدخنين وغير المدخنين",
    factPhoneLabel: "التليفون المباشر",

    expEyebrow: "01 / الفضاء والجوّ",
    expTitle: "بلاصة للروقان،<br /><em>موش للزربة.</em>",
    expLead: "اخرج من حسّ طريق X2 وادخل لفضاء مزيان يجمع بين الأناقة الباريزيانية الكحلة، فوانيس الراتان الدافية، الحيط الأخضر والتيراس الداميي. سواء جيت تشرب قهوة وحدك ولا تعمل برانش كبير مع صحابك، بلاصتك حاضرة.",
    bento1Badge: "02 · سبيسيال الدار",
    bento1Title: "برانش Le Parisien",
    bento1Desc: "بلونشات خشب معبّية: شاركوتري، أجبان، كرواسون سخون، بانكيك طريّ، شومبينيون وعظم، بول ياغورت غرانولا وقهوة لاتيه.",
    bento2Badge: "03 · التيراس البرّانية",
    bento2Title: "التيراس الداميي",
    bento2Desc: "ديكور أبيض وأكحل، باراسول شيك، خضرة تفتح النفس وفضاءات مفصولة للمدخنين وغير المدخنين.",
    bento3Badge: "04 · صنعة الباريستا",
    bento3Title: "فنّ اللاتيه والرخام",
    bento3Desc: "قهوة متوازنة، حليب كريمي بالرسم وتقديم راقي تحت ضوء فوانيس الراتان الدافية.",
    bento4Badge: "04 · حلو الصباح",
    bento4Title: "كرواسون، بانكيك وغرانولا",
    bento4Desc: "كرواسون مقرمش، بانكيك خفيف وبول ياغورت غرانولا يتقدّمو في صحون أنيقة.",
    hl1Title: "بار إسبريسو بالرخام",
    hl1Desc: "إسبريسو مظبوط، لاتيه بالرسم وسموذي فريش يتحضّر على البلاصة.",
    hl2Title: "هدوء وروقان",
    hl2Desc: "الحرفاء يقيموه « هادي وساهل تحكي فيه » — مثالي للقاءات، القعدة والبرانش الرايق.",
    hl3Title: "الكمية تشرّح القلب",
    hl3Desc: "أكثر حاجة يحكيو عليها في Google Maps: أجي جيعان، تخرج شبعان وفرحان.",
    hl4Title: "نصيحة صريحة في الخلاص",
    hl4Desc: "خلّي معاك شوية كاش — ماكينة الكارطة متاعنا ساعات تحب تاخو بوز قهوة وحدها!",

    menuEyebrow: "02 / شنوة نقدمو",
    menuTitle: "من كرواسون الـ 8 متاع الصباح <em>لإسبريسو الـ 11 متاع الليل</em>",
    menuLead: "لمحة على أكثر الحاجات المطلوبة في Môme Lounge حسب القائمة وآراء الحرفاء. المعدّل: <strong>30–40 دينار</strong> للشخص.",
    tabBrunch: "برانش وفطور صباح",
    tabCoffee: "قهوة ومشروبات",
    tabMains: "فطور ومالح",
    tabSweet: "حلو وباتيسري",
    tabAll: "المونو الكل",
    menuFootnote: '<strong>ملاحظة:</strong> القائمة هذي مجمّعة من المعطيات العمومية وآراء الحرفاء. الأسوام اليومية تتأكد على عين المكان — كلّمنا على <a href="tel:+21629353370" dir="ltr">+216 29 353 370</a> لحجز برانش جماعي.',
    quickBookBrunch: "احجز برانش Le Parisien ←",
    quickBookPrefill: "نحب نحجز لبرانش Le Parisien.",

    revEyebrow: "03 / آراء حقيقية من GOOGLE MAPS",
    revTitle: "كلام يفرّح القلب<br /><em>(حرفاء 4★ و 5★)</em>",
    leaveReviewBtn: "خلّي رأيك على Google ↗",
    rbCount: "294 رأي على GOOGLE",

    roastEyebrow: "04 / شفافية 100% · ما نفسخو حتى كومونتار",
    roastTitle: "الـ 1★ <em>وردودنا الصريحة بالضحك</em>",
    roastLead: "أغلب القهاوي يخبّيو الآراء الخايبة. نحنا حطّينا الـ 1★ والـ 2★ الحقيقيين في الواجهة — ومعاهم الردود الساخرة والخفيفة اللي كل باريستا يتمنّى يكتبها (مع وعد صادق نتحسنو).",
    toneLabel: "مود الردّ",
    toneSarcasticBtn: "قصف خفيف وواقعي",
    toneCorporateBtn: "ردّ رسمي مملّ",
    badgeSarcastic: "Môme Lounge · ردّ ساخر وصريح",
    badgeCorporate: "Môme Lounge · ردّ رسمي عادي",

    contactEyebrow: "05 / وين تلقانا في أريانة",
    contactTitle: "زورنا في Môme Lounge <em>وتواصل معانا</em>",
    contactLead: "محلولين كل يوم من 08:00 للـ 23:00 في طريق X2، أريانة. تعدّى لقهوة رايقة، احجز طاولتك على واتساب ولا كلّمنا ديريكت.",
    infoTitle: "معلومات التواصل",
    addrLabel: "العنوان",
    addrVal: "طريق X2، أريانة، تونس",
    phoneLabel: "التليفون وواتساب",
    whatsappDirect: "واتساب ↗",
    emailLabel: "الإيمايل",
    emailNote: "إيمايل قابل للتبديل حسب بريد القهوة الرسمي.",
    socialLabel: "صفحاتنا والموقع",
    copyBtn: "نسخ",
    hoursHeader: "أوقات العمل",
    hoursBadge: "7 أيام / 7",
    dayMon: "الإثنين",
    dayTue: "الثلاثاء",
    dayWed: "الأربعاء",
    dayThu: "الخميس",
    dayFri: "الجمعة",
    daySat: "السبت",
    daySun: "الأحد",

    formTitle: "احجز طاولة",
    formSub: "عمّر تفاصيلك — يتحضّرلك ميساج واتساب ولا إيمايل جاهز للبعثان في ثانية.",
    fieldName: "الاسم الكامل",
    phName: "مثال: أمين بن علي",
    fieldPhone: "رقم التليفون",
    fieldDate: "النهار",
    fieldTime: "الوقت",
    fieldGuests: "قداش من شخص",
    fieldZone: "البلاصة اللي تحبها",
    optNonSmoking: "الصالون الداخلي (غير مدخنين)",
    optTerrace: "التيراس الداميي (مدخنين)",
    optQuiet: "ركن هادي (خدمة / مطالعة)",
    optInquiry: "استفسار عام",
    fieldMsg: "ملاحظات (اختياري)",
    phMsg: "مثال: برانش Le Parisien لـ 2، عيد ميلاد...",
    formSubmit: "حضّر الحجز",
    formErr: "بالله اكتب اسمك، رقم تليفونك والنهار باش نحضّرولك الحجز.",
    handoffTitle: "حجزك حاضر للبعثان",
    handoffWaBtn: "ابعث على واتساب ↗",
    handoffMailBtn: "ابعث بالإيمايل ↗",
    handoffCopyBtn: "نسخ",
    buildBookingText: ({ name, phone, date, time, guests, zoneLabel, note }) =>
      `عسلامة Môme Lounge،\nنحب نحجز طاولة:\n• الاسم: ${name}\n• التليفون: ${phone}\n• التاريخ والوقت: ${date} مع ${time}\n• عدد الأشخاص: ${guests}\n• الفضاء: ${zoneLabel}${note ? `\n• ملاحظة: ${note}` : ""}`,
    bookingSubject: "حجز طاولة — Môme Lounge",
    toastForm: "حجزك حاضر — ابعثو على واتساب ولا بالإيمايل!",
    toastCopied: (val) => `تنسخ ${val}!`,

    footerSub: "لاونج · طريق X2 · أريانة",
    footerTagline: "قهوة على أصولها، برانش باريزيان، وروح خفيفة تخلّينا نعلّقو حتى آراء النجمة الوحدة.",
    footerDirections: "الطريق على Google Maps ↗",
    footerCity: "أريانة، تونس",
    lightboxClose: "سكّر ✕"
  },

  en: {
    pageTitle: "Môme Lounge — Coffee & Parisian Brunch · Ariana, Tunisia",
    skipLink: "Skip to main content",
    brandSub: "LOUNGE · ARIANA",
    navAtmosphere: "Atmosphere",
    navMenu: "Menu",
    navReviews: "Reviews",
    navRoast: "The 1★s",
    navContact: "Contact",
    navReserve: "Reserve",
    statusOpen: "Open Now · Until 23:00",
    statusClosed: "Closed · Opens 08:00",

    heroEyebrow: "ROUTE X2 · ARIANA, TUNISIA · R5W6+89",
    heroTitle: "Parisian Brunch,<br /><em>Ariana Soul.</em>",
    heroSubtitle: "Specialty coffee, generous <strong>Le Parisien</strong> brunch boards, warm rattan lighting, and a checkered terrace made for unhurried mornings and late-night espresso.",
    heroCtaMenu: "Explore the Menu",
    heroCtaRoast: "Read the 1★ Roasts & Replies",
    heroRatingNote: "294 real Google Reviews (we kept the bad ones too)",
    heroCaption: "Interior lounge, marble espresso bar & botanical wall, Route X2.",
    zoomBtn: "Expand ↗",

    factHoursLabel: "HOURS",
    factHoursVal: "Daily · 08:00 – 23:00",
    factPriceLabel: "TYPICAL SPEND",
    factPriceVal: "30 – 40 TND / person",
    factZonesLabel: "ZONES",
    factZonesVal: "Smoking & Non-Smoking",
    factPhoneLabel: "DIRECT LINE",

    expEyebrow: "01 / THE SPACE & VIBE",
    expTitle: "Designed for slow coffee,<br /><em>not rushed mornings.</em>",
    expLead: "Step off Route X2 into a space where matte-black Parisian minimalism meets warm woven rattan, a floor-to-ceiling botanical wall, and a black-and-white checkered patio. Ideal for a quiet espresso or a table-filling Sunday brunch.",
    bento1Badge: "02 · SIGNATURE EXPERIENCE",
    bento1Title: "Le Parisien Brunch",
    bento1Desc: "Wooden boards loaded with rolled charcuterie, cheeses, warm croissants, fluffy pancakes, sautéed mushrooms, eggs, granola yogurt bowls, and specialty lattes.",
    bento2Badge: "03 · OUTDOOR PATIO",
    bento2Title: "The Checkered Terrace",
    bento2Desc: "Crisp white facade, matte-black umbrellas, evergreen greenery, and separate smoking & non-smoking comfort.",
    bento3Badge: "04 · BARISTA CRAFT",
    bento3Title: "Marble Espresso & Latte Art",
    bento3Desc: "Balanced extractions, silky micro-foam rosetta pours, and warm rattan-lit counter ambiance.",
    bento4Badge: "04 · MORNING PASTRIES",
    bento4Title: "Viennoiseries, Pancakes & Granola",
    bento4Desc: "Flaky butter croissants, fluffy pancakes, and chocolate-drizzled granola bowls served on sage & slate ceramics.",
    hl1Title: "Marble Espresso Bar",
    hl1Desc: "Expertly pulled espresso, velvety lattes with rosetta art, and refreshing cold smoothies.",
    hl2Title: "Quiet & Conversation-Friendly",
    hl2Desc: 'Rated "Quiet, easy to talk" by guests—ideal for catch-ups, dates, and calm brunch mornings.',
    hl3Title: "Generous Portions",
    hl3Desc: "One of our most-mentioned highlights on Google Maps: come hungry, leave very full.",
    hl4Title: "Honest Payment Tip",
    hl4Desc: "Cards are welcome when the terminal cooperates—we recommend keeping cash handy just in case!",

    menuEyebrow: "02 / WHAT WE SERVE",
    menuTitle: "From 8 AM Croissants to <em>11 PM Espresso</em>",
    menuLead: "A curated snapshot of Môme Lounge's most-ordered dishes and drinks, as featured on our tables and guest reviews. Average spend: <strong>30–40 TND</strong> per person.",
    tabBrunch: "Brunch & Breakfast",
    tabCoffee: "Coffee & Drinks",
    tabMains: "Savory & Mains",
    tabSweet: "Sweet & Pastries",
    tabAll: "Full Menu",
    menuFootnote: '<strong>NOTE:</strong> Menu highlights are compiled from publicly visible Môme Lounge listings and guest reviews. Exact daily prices are confirmed in-lounge—call <a href="tel:+21629353370" dir="ltr">+216 29 353 370</a> for group brunch bookings.',
    quickBookBrunch: "Reserve Le Parisien Brunch →",
    quickBookPrefill: "I'd like to reserve a table for Le Parisien Brunch.",

    revEyebrow: "03 / VERIFIED GOOGLE MAPS REVIEWS",
    revTitle: "The Love Letters<br /><em>(4★ &amp; 5★ Guests)</em>",
    leaveReviewBtn: "Leave a Google Review ↗",
    rbCount: "294 GOOGLE REVIEWS",

    roastEyebrow: "04 / UNFILTERED TRANSPARENCY · NO DELETED COMMENTS",
    roastTitle: "The 1★ Roasts &amp; <em>Our Honest Replies</em>",
    roastLead: "Most cafés hide their bad reviews. We put our real 1-star and 2-star Google reviews front and center—paired with the witty, slightly sarcastic replies every barista secretly wishes they could write.",
    toneLabel: "REPLY TONE",
    toneSarcasticBtn: "Sarcastic & Real",
    toneCorporateBtn: "Boring Corporate PR",
    badgeSarcastic: "Môme Lounge · Unfiltered Sarcastic Reply",
    badgeCorporate: "Môme Lounge · Standard Corporate Reply",

    contactEyebrow: "05 / FIND US IN ARIANA",
    contactTitle: "Visit Môme Lounge &amp; <em>Get in Touch</em>",
    contactLead: "Open every single day from 8:00 AM to 11:00 PM on Route X2, Ariana. Drop by for a quiet morning latte, book via WhatsApp, or call us directly.",
    infoTitle: "Business Information",
    addrLabel: "ADDRESS",
    addrVal: "Route X2, Ariana, Tunisia",
    phoneLabel: "PHONE & WHATSAPP",
    whatsappDirect: "WhatsApp ↗",
    emailLabel: "EMAIL",
    emailNote: "Customizable business contact email for the owner.",
    socialLabel: "SOCIAL & MAPS",
    copyBtn: "Copy",
    hoursHeader: "OPENING HOURS",
    hoursBadge: "7 DAYS / WEEK",
    dayMon: "Monday",
    dayTue: "Tuesday",
    dayWed: "Wednesday",
    dayThu: "Thursday",
    dayFri: "Friday",
    daySat: "Saturday",
    daySun: "Sunday",

    formTitle: "Reserve a Table",
    formSub: "Fill in your preferences—your WhatsApp or email booking message will be generated instantly.",
    fieldName: "Full Name",
    phName: "e.g. Amine Ben Ali",
    fieldPhone: "Phone Number",
    fieldDate: "Date",
    fieldTime: "Time",
    fieldGuests: "Guests",
    fieldZone: "Preferred Zone",
    optNonSmoking: "Non-Smoking Lounge (Indoor)",
    optTerrace: "Checkered Terrace (Smoking)",
    optQuiet: "Quiet Corner (Work / Reading)",
    optInquiry: "General Inquiry",
    fieldMsg: "Notes (optional)",
    phMsg: "e.g. Le Parisien Brunch for 2, birthday...",
    formSubmit: "Prepare Reservation",
    formErr: "Please enter at least your name, phone number, and preferred date.",
    handoffTitle: "RESERVATION READY TO SEND",
    handoffWaBtn: "Send via WhatsApp ↗",
    handoffMailBtn: "Send via Email ↗",
    handoffCopyBtn: "Copy",
    buildBookingText: ({ name, phone, date, time, guests, zoneLabel, note }) =>
      `Hello Môme Lounge,\nI'd like to reserve a table:\n• Name: ${name}\n• Phone: ${phone}\n• Date & Time: ${date} at ${time}\n• Guests: ${guests}\n• Seating: ${zoneLabel}${note ? `\n• Note: ${note}` : ""}`,
    bookingSubject: "Table Reservation — Môme Lounge",
    toastForm: "Reservation ready—send it via WhatsApp or Email!",
    toastCopied: (val) => `Copied ${val} to clipboard!`,

    footerSub: "LOUNGE · ROUTE X2 · ARIANA",
    footerTagline: "Specialty coffee, Parisian brunch, and enough self-awareness to frame our 1-star reviews.",
    footerDirections: "Google Maps Directions ↗",
    footerCity: "Ariana, Tunisia",
    lightboxClose: "Close ✕"
  }
};

/* =========================================================
   Gallery Lightbox Data (5 Editorial Photos)
   ========================================================= */
const GALLERY_ITEMS = [
  {
    src: "./assets/hero-lounge.jpg",
    caption: {
      fr: "01 — Salon intérieur, suspensions en rotin, mur végétal & bar espresso en marbre, Route X2.",
      tn: "01 — الصالون الداخلي، فوانيس الراتان، الحيط الأخضر وبار الإسبريسو بالرخام، طريق X2.",
      en: "01 — Interior lounge, woven rattan pendants, botanical wall & marble espresso bar, Route X2."
    }
  },
  {
    src: "./assets/brunch-spread.jpg",
    caption: {
      fr: "02 — Le Brunch Parisien : charcuterie, fromages, croissants, pancakes, œufs et lattes.",
      tn: "02 — برانش Le Parisien: شاركوتري، أجبان، كرواسون، بانكيك، عظم وقهوة لاتيه.",
      en: "02 — Le Parisien Brunch: charcuterie, cheeses, croissants, pancakes, eggs, and lattes."
    }
  },
  {
    src: "./assets/terrace-patio.jpg",
    caption: {
      fr: "03 — Le Patio à Damier noir & blanc, parasols mat et espaces fumeur & non-fumeur.",
      tn: "03 — التيراس الداميي أبيض وأكحل، باراسول شيك وفضاءات للمدخنين وغير المدخنين.",
      en: "03 — The black-and-white checkered patio, matte umbrellas, and outdoor seating."
    }
  },
  {
    src: "./assets/pastries-table.jpg",
    caption: {
      fr: "04 — Viennoiseries feuilletées, pancakes au sirop d'érable et bol yaourt granola.",
      tn: "04 — كرواسون مقرمش، بانكيك بالعسل وبول ياغورت غرانولا بالشوكولا.",
      en: "04 — Flaky butter croissants, maple pancakes, and dark-chocolate granola yogurt bowl."
    }
  }
];

/* =========================================================
   Localized Menu Data (FR · TN · EN)
   ========================================================= */
const MENU_DATA = {
  brunch: [
    {
      name: { fr: "Brunch Le Parisien", tn: "برانش Le Parisien", en: "Le Parisien Brunch" },
      tag: { fr: "Best-Seller", tn: "الأكثر طلباً", en: "Most Ordered" },
      desc: {
        fr: "Notre planche signature ultra-généreuse : charcuterie roulée, fromages, croissants chauds, mini confitures, œufs, pancakes, bol yaourt granola et boissons.",
        tn: "بلونش الدار المعبّية: شاركوتري، أجبان، كرواسون سخون، معجون، عظم، بانكيك، بول ياغورت غرانولا ومشروبات سخونة وباردة.",
        en: "Our signature generous wooden-board spread: rolled charcuterie, cheeses, warm croissants, mini jam jars, eggs, pancakes, yogurt bowl, and hot & cold drinks."
      }
    },
    {
      name: { fr: "Croque Monsieur", tn: "كروك موسيو", en: "Croque Monsieur" },
      tag: { fr: "Classique Français", tn: "كلاسيك فرنسي", en: "French Classic" },
      desc: {
        fr: "Pain brioché doré au four, fromage fondant et garniture savoureuse, servi bien chaud et croustillant.",
        tn: "خبز بريوش محمّر في الفور، جبن ذايب وحشو بنين، يهبط سخون ويقرمش.",
        en: "Golden toasted brioche layered with melted cheese and savory filling, served warm and crisp."
      }
    },
    {
      name: { fr: "Omelette & Champignons Sautés", tn: "أومليت وشومبينيون سوتيه", en: "Sautéed Mushrooms & Omelette" },
      tag: { fr: "Favori Salé", tn: "اختيار مالح", en: "Savory Favorite" },
      desc: {
        fr: "Omelette moelleuse du chef accompagnée de champignons sautés aux herbes, corbeille de pain frais et accompagnements.",
        tn: "أومليت طرية مع شومبينيون سوتيه بالأعشاب، سلة خبز فريش ومقبلات.",
        en: "Fluffy chef's omelette paired with herb-sautéed mushrooms, fresh bread basket, and seasonal sides."
      }
    },
    {
      name: { fr: "Planche Charcuterie & Fromages", tn: "بلونش شاركوتري وأجبان", en: "Charcuterie & Cheese Platter" },
      tag: { fr: "À Partager", tn: "للمشاركة", en: "To Share" },
      desc: {
        fr: "Assortiment soigné de charcuteries roulées et de fromages sélectionnés, idéal pour picorer à deux ou entre amis.",
        tn: "تشكيلة مزيانة من الشاركوتري والأجبان المختارة، هايلة للقعدة مع صحابك.",
        en: "Curated board of rolled cold cuts, assorted cheeses, and accompaniments—ideal for leisurely table grazing."
      }
    },
    {
      name: { fr: "Bol Yaourt & Granola", tn: "بول ياغورت وغرانولا", en: "Granola Yogurt Bowl" },
      tag: { fr: "Frais & Léger", tn: "خفيف وفريش", en: "Light & Fresh" },
      desc: {
        fr: "Yaourt onctueux garni de granola croustillant et d'un filet gourmand de chocolat noir ou caramel.",
        tn: "ياغورت كريمي مع غرانولا مقرمشة ولمسة شوكولا كحلة ولا كراميل.",
        en: "Creamy yogurt topped with crunchy toasted granola and a rich chocolate or caramel drizzle."
      }
    },
    {
      name: { fr: "Corbeille de Pain & Mini Confitures", tn: "سلة خبز ومعجون", en: "Fresh Bread Basket & Mini Jams" },
      tag: { fr: "Essentiel du Matin", tn: "أساسي في الصباح", en: "Morning Essential" },
      desc: {
        fr: "Pain frais du jour servi tiède avec beurre et mini pots de confiture (toujours du jour — jamais vieux de 100 ans).",
        tn: "خبز سخون متاع نهارو مع زبدة ومعجون (فريش ديما — موش عمرو 100 سنة!).",
        en: "Warm bakery basket served with butter and mini artisan jam jars (baked fresh daily—never 100 years old)."
      }
    }
  ],
  coffee: [
    {
      name: { fr: "Espresso Signature & Doppio", tn: "إسبريسو سبيسيال ودوبيو", en: "Signature Espresso & Doppio" },
      tag: { fr: "Savoir-Faire Barista", tn: "صنعة الباريستا", en: "Barista Craft" },
      desc: {
        fr: "Extraction riche et équilibrée préparée à la minute sur notre bar en marbre, avec une crema veloutée.",
        tn: "قهوة متوازنة وقوية تتحضّر على البلاصة في بار الرخام متاعنا بكريمة هايلة.",
        en: "Rich, balanced extraction pulled fresh at our marble espresso bar with velvety crema."
      }
    },
    {
      name: { fr: "Café Latte & Cappuccino Artisanal", tn: "كافيه لاتيه وكابوتشينو", en: "Artisan Café Latte & Cappuccino" },
      tag: { fr: "Coup de Cœur", tn: "المفضّل عند الحرفاء", en: "Guest Favorite" },
      desc: {
        fr: "Lait micro-moussé soyeux versé en latte art rosetta, servi sur nos dessous de verre en crochet.",
        tn: "حليب كريمي برسمة لاتيه آرت مزيانة، يتقدّم على الكوستر الكروشيه متاعنا.",
        en: "Silky micro-foamed milk poured with rosetta latte art, served on our signature crocheted coasters."
      }
    },
    {
      name: { fr: "Iced Lattes & Cafés Glacés", tn: "آيس لاتيه وقهوة باردة", en: "Iced Lattes & Cold Brews" },
      tag: { fr: "Glacé", tn: "بارد ومنعش", en: "Chilled" },
      desc: {
        fr: "Espresso onctueux sur glaçons cristallins avec lait frais et notes subtiles de vanille ou caramel.",
        tn: "إسبريسو بارد بالثلج والحليب الفريش مع نكهة فانيليا ولا كراميل.",
        en: "Smooth espresso over crystal ice with your choice of milk or subtle caramel/vanilla notes."
      }
    },
    {
      name: { fr: "Smoothies & Jus Frais", tn: "سموذي وعصائر طبيعية", en: "Fresh Fruit Smoothies & Juices" },
      tag: { fr: "Rafraîchissant", tn: "منعش", en: "Refreshing" },
      desc: {
        fr: "Mélanges de fruits de saison et jus pressés minute pour les après-midis ensoleillés en terrasse.",
        tn: "كوكتيل غلال متاع الفصل وعصائر فريش مثالية لقعدة التيراس في الشمس.",
        en: "Vibrant seasonal blends and freshly pressed juices for sunny afternoons on the checkered terrace."
      }
    }
  ],
  mains: [
    {
      name: { fr: "Pâtes Crémeuses Champignons ou Saumon", tn: "مقرونة بالكريمة (شومبينيون ولا سومون)", en: "Creamy Mushroom or Salmon Pasta" },
      tag: { fr: "Plat Réconfortant", tn: "بنين ويشبّع", en: "Comfort Plate" },
      desc: {
        fr: "Pâtes al dente nappées d'une sauce crémeuse veloutée aux champignons sautés ou au saumon fondant.",
        tn: "مقرونة طايبة على القاعدة بصوص كريمة غنية بالشومبينيون ولا السومون.",
        en: "Al dente pasta folded into a rich velvety cream sauce with sautéed mushrooms or tender salmon."
      }
    },
    {
      name: { fr: "Escalope Panée, Riz & Légumes Grillés", tn: "إسكالوب بانيه مع روز وخضرة مشوية", en: "Breaded Chicken Cutlet" },
      tag: { fr: "Plat Complet", tn: "طبق رئيسي", en: "Hearty Main" },
      desc: {
        fr: "Escalope dorée et croustillante servie avec riz parfumé et légumes de saison grillés.",
        tn: "إسكالوب مقرمشة ومحمرة تتقدّم مع روز فاوح وخضرة مشوية.",
        en: "Crispy golden escalope served alongside fragrant rice and char-grilled seasonal vegetables."
      }
    },
    {
      name: { fr: "Burgers Gourmets & Sandwichs", tn: "برغر وساندويتشات الدار", en: "Gourmet Burgers & Sandwiches" },
      tag: { fr: "Toute la Journée", tn: "طول النهار", en: "All-Day" },
      desc: {
        fr: "Burgers maison juteux et sandwichs toastés servis chauds avec accompagnements croustillants.",
        tn: "برغر الدار وساندويتشات سخان ومقرمشين لكل وقت.",
        en: "Juicy house burgers and toasted café sandwiches served with crispy sides."
      }
    },
    {
      name: { fr: "Pizzas Artisanales & Steaks", tn: "بيتزا أرتيزانال وستيك", en: "Artisanal Pizzas & Steaks" },
      tag: { fr: "Soirée Lounge", tn: "سهرية اللاونج", en: "Evening Lounge" },
      desc: {
        fr: "Pizzas croustillantes et steaks grillés pour prolonger la soirée autour d'un bon dîner jusqu'à 23h.",
        tn: "بيتزا مقرمشة وستيك مشوي لعشاء مزيان مع صحابك حتى للـ 11 متاع الليل.",
        en: "Stone-baked pizzas and grilled steaks crafted for relaxed dinners from sunset until 11 PM."
      }
    }
  ],
  sweet: [
    {
      name: { fr: "Pancakes Moelleux", tn: "بانكيك طريّ", en: "Fluffy Pancakes" },
      tag: { fr: "Très Bien Noté", tn: "مشهور برشا", en: "Top Rated" },
      desc: {
        fr: "Pancakes dorés et aériens nappés de sirop d'érable, chocolat ou garnitures gourmandes.",
        tn: "بانكيك سخون وخفيف بالعسل، الشوكولا ولا التوبينغ اللي تحبّو.",
        en: "Tall, golden, cloud-soft pancakes drizzled with maple syrup, chocolate, or seasonal toppings."
      }
    },
    {
      name: { fr: "Crêpes Sucrées", tn: "كريب حلوة", en: "Sweet Crêpes" },
      tag: { fr: "Douceur Parisienne", tn: "حلاوة باريزيانية", en: "Parisian Treat" },
      desc: {
        fr: "Crêpes fines et dorées servies tièdes avec garnitures fondantes au choix.",
        tn: "كريب رهيفة وسخونة بالشكلاطة ولا الغلال على كيفك.",
        en: "Delicate golden crêpes folded warm with indulgent spreads and garnishes."
      }
    },
    {
      name: { fr: "Croissant & Pain au Chocolat", tn: "كرواسون وبان أو شوكولا", en: "Croissant & Pain au Chocolat" },
      tag: { fr: "Viennoiserie", tn: "فطور صباح", en: "Morning Pastry" },
      desc: {
        fr: "Viennoiseries feuilletées au beurre, servies tièdes avec votre espresso du matin.",
        tn: "كرواسون وبان أو شوكولا بالزبدة ومقرمشين، سخان مع قهوة الصباح.",
        en: "Flaky, buttery French viennoiseries served warm alongside your morning espresso."
      }
    },
    {
      name: { fr: "Gaufres Chaudes", tn: "قوفر سخونة", en: "Warm Belgian Waffles" },
      tag: { fr: "Pause Sucrée", tn: "تحلية العشية", en: "Sweet Finish" },
      desc: {
        fr: "Croustillantes dehors, fondantes dedans — parfaites avec un cappuccino d'après-midi.",
        tn: "مقرمشة من برّا وطرية من داخل — تحلى برشا مع كابوتشينو العشية.",
        en: "Crisp on the outside, tender inside—made to pair with a late-afternoon cappuccino."
      }
    }
  ]
};

/* =========================================================
   Real Verbatim Positive Reviews (4★ & 5★)
   ========================================================= */
const POSITIVE_REVIEWS = [
  {
    author: "Akram Mario",
    rating: 5,
    date: { fr: "Il y a 5 mois", tn: "قبل 5 شهور", en: "5 months ago" },
    meta: { fr: "Avis Google · Brunch", tn: "رأي Google · برانش", en: "Google Review · Brunch" },
    featured: true,
    origLang: "en",
    text: `An exceptional destination for coffee lovers who appreciate elegance and excellence. From the moment you step inside, you're welcomed by a beautifully curated space where sophistication meets comfort. The ambiance is serene, the décor is tastefully designed, and every detail has been carefully considered.\n\nThe coffee is nothing short of extraordinary—expertly brewed, beautifully presented, and rich in flavor. The service is impeccable, with a team that is attentive, professional, and genuinely committed to creating a memorable experience.\n\nThis is more than just a coffee lounge; it's a place to relax, indulge, and enjoy a touch of luxury. Truly one of the finest coffee experiences, and unquestionably deserving of +five star. If I ever pass through Tunisia again I know where my coffee at xox`,
    translation: {
      fr: "« Une destination exceptionnelle pour les amateurs de café qui apprécient l'élégance. Ambiance sereine, décor soigné, café extraordinaire et service impeccable. Si je repasse par la Tunisie, je sais déjà où prendre mon café ! »",
      tn: "« بلاصة استثنائية لعشّاق القهوة اللي يحبّو الأناقة والتميز. ديكور مزيان برشا، قهوة بنينة ياسر وسرفيس على أعلى مستوى. كان نعاود نرجع لتونس نعرف وين باش نشرب قهوتي! »"
    },
    tags: {
      fr: ["Calme, facile de discuter", "Aucune attente", "Brunch"],
      tn: ["هادي ومريح", "ما فمّاش انتظار", "برانش"],
      en: ["Quiet, easy to talk", "No wait", "Brunch"]
    },
    ownerReply: {
      fr: "Môme Lounge : Votre table vous attend pour votre prochain passage en Tunisie !",
      tn: "Môme Lounge: طاولتك محفوظة لمرّتك الجاية في تونس!",
      en: "Môme Lounge: Your seat is saved for your next trip to Tunisia!"
    }
  },
  {
    author: "Hajer Sakli",
    rating: 5,
    date: { fr: "Il y a 2 mois", tn: "قبل شهرين", en: "2 months ago" },
    meta: { fr: "Avis Google · Brunch", tn: "رأي Google · برانش", en: "Google Review · Brunch" },
    featured: false,
    origLang: "en",
    text: `We tried the brunch “Parisien” and it’s so yummy. The atmosphere is super nice and calm and the staff is super kind and welcoming ❤️`,
    translation: {
      fr: "« On a testé le brunch “Parisien” et c'était délicieux. L'ambiance est super agréable et calme, et le staff est adorable et accueillant. »",
      tn: "« جرّبنا برانش Parisien وكان بنين برشا. الجوّ هادي ومزيان والخدامة ياسر ملاح ومرحّبين. »"
    },
    tags: {
      fr: ["Cuisine 5/5", "Service 5/5", "Ambiance 5/5"],
      tn: ["الماكلة 5/5", "السرفيس 5/5", "الجوّ 5/5"],
      en: ["Food 5/5", "Service 5/5", "Atmosphere 5/5"]
    },
    ownerReply: {
      fr: "Môme Lounge : Merci beaucoup Hajer !",
      tn: "Môme Lounge: يعطيك الصحة يا هاجر!",
      en: "Môme Lounge: Thank you Hajer!"
    }
  },
  {
    author: "Lobna J",
    rating: 5,
    date: { fr: "Il y a 7 mois", tn: "قبل 7 شهور", en: "7 months ago" },
    meta: { fr: "Local Guide · 63 avis", tn: "Local Guide · 63 رأي", en: "Local Guide · 63 reviews" },
    featured: false,
    origLang: "en",
    text: `The pancake were very good , we ordered the Parisien brunch and it was so much food ✨🥰\nThey dont accepte tickets and the card machine is broken 😔`,
    translation: {
      fr: "« Les pancakes étaient très bons, on a commandé le brunch Parisien et il y avait énormément à manger (ils n'acceptent pas les tickets resto et le TPE était en panne). »",
      tn: "« البانكيك كان بنين برشا، طلبنا برانش Parisien وكانت الكمية كبيرة ياسر (ما يقبلوش تيكي ريستو وماكينة الكارطة كانت معطّلة). »"
    },
    tags: {
      fr: ["Ambiance 5/5", "Portions Généreuses", "Pancakes"],
      tn: ["الجوّ 5/5", "كمية كبيرة", "بانكيك"],
      en: ["Atmosphere 5/5", "Generous Portions", "Pancakes"]
    },
    ownerReply: {
      fr: "Môme Lounge : Ravis que les pancakes vous aient plu ! (Et on va avoir une discussion sérieuse avec notre TPE.)",
      tn: "Môme Lounge: فرحانين اللي عجبك البانكيك! (وماكينة الكارطة باش نعملو معاها حديث جدي.)",
      en: "Môme Lounge: Glad the pancakes won you over! (And we're having a stern talk with our card machine.)"
    }
  },
  {
    author: "Mesbeh Zohra",
    rating: 5,
    date: { fr: "Il y a 9 mois", tn: "قبل 9 شهور", en: "9 months ago" },
    meta: { fr: "Avis Google · 5 avis", tn: "رأي Google · 5 آراء", en: "Google Review · 5 reviews" },
    featured: false,
    origLang: "tn",
    text: `عملنا شقان فطر ماكلة بنينة برشاااااااا و لي يخدمو غادي ياسر ياخذو بالخاطر كل شي كان باهي\nJe recommande vivement`,
    translation: {
      fr: "« On y a fait l'iftar, cuisine délicieuse et équipe hyper attentionnée, tout était parfait. Je recommande vivement ! »",
      en: "“We had iftar here, the food was super delicious and the staff are so kind and attentive, everything was great. I highly recommend.”"
    },
    tags: {
      fr: ["Staff Chaleureux", "Cuisine Délicieuse"],
      tn: ["خدامة ملاح", "ماكلة بنينة"],
      en: ["Warm Staff", "Delicious Food"]
    },
    ownerReply: {
      fr: "Môme Lounge : Merci infiniment !",
      tn: "Môme Lounge: بارك الله فيك ومرحبا بيك ديما!",
      en: "Môme Lounge: Merci beaucoup!"
    }
  },
  {
    author: "Aziz Mahfoudh",
    rating: 4,
    date: { fr: "Il y a 1 an", tn: "قبل عام", en: "1 year ago" },
    meta: { fr: "Local Guide · 13 avis", tn: "Local Guide · 13 رأي", en: "Local Guide · 13 reviews" },
    featured: false,
    origLang: "en",
    text: `We came here for more of a brunch than a breakfast. The food was good, decent quality, nothing over the top. The ambience was nice and added to the overall vibe of the place. The server was extra nice and welcoming, which I appreciated.`,
    translation: {
      fr: "« On est venus pour un brunch. Bonne cuisine, qualité correcte, belle ambiance et serveur super gentil et accueillant, ce que j'ai beaucoup apprécié. »",
      tn: "« جينا للبرانش، الماكلة باهية، الجوّ مزيان برشا والسرفور كان ياسر لطيف ومرحّب وهذي حاجة عجبتني. »"
    },
    tags: {
      fr: ["Serveur Accueillant", "Belle Ambiance", "Brunch"],
      tn: ["سرفور لطيف", "جوّ مزيان", "برانش"],
      en: ["Welcoming Server", "Nice Ambience", "Brunch"]
    },
    ownerReply: {
      fr: "Môme Lounge : Merci pour ce 4★ honnête, Aziz !",
      tn: "Môme Lounge: يعطيك الصحة على الصراحة يا عزيز!",
      en: "Môme Lounge: Appreciate the honest 4 stars, Aziz!"
    }
  }
];

/* =========================================================
   Real Verbatim Negative Reviews (1★ & 2★) + Sarcastic / Corporate Replies
   ========================================================= */
const NEGATIVE_REVIEWS = [
  {
    author: "Mayssa Fathallah",
    rating: 1,
    date: { fr: "Il y a 6 mois", tn: "قبل 6 شهور", en: "6 months ago" },
    meta: {
      fr: "Avis Google · Brunch Fête des Mères · Attente : +1h",
      tn: "رأي Google · برانش عيد الأم · انتظار: +ساعة",
      en: "Google Review · Mother's Day Brunch · Wait: 1+ hour"
    },
    origLang: "en",
    text: `It’s a very bad experience !\nThe server is incapable of remembering our order, we came first and we were served last and not even worth it! The brunch is served in pieces and we’re waiting for more than an hour to be served!\n\nNot coming back again!`,
    translation: {
      fr: "« Très mauvaise expérience ! Le serveur n'a pas retenu notre commande, on est arrivés premiers et servis derniers, le brunch est servi par morceaux après plus d'une heure d'attente ! »",
      tn: "« تجربة خايبة برشا! السرفور ما تذكّرش الكوموند، جينا الأولين وتخدمنا اللخرين، والبرانش يهبط بالطروف بعد أكثر من ساعة انتظار! »"
    },
    sarcasticReply: {
      fr: "Ah, la Fête des Mères — le seul dimanche de l'année où toute l'Ariana décide de fêter maman à la même table à 11h00 pile. Servir le brunch « par morceaux », à Paris on appelle ça un menu dégustation en plusieurs services, Mayssa… même si on avoue que notre serveur n'avait pas à traiter votre commande comme un secret d'État. Tentez un mardi prochain : les pancakes arriveront avant même que vous n'ouvriez Google Maps.",
      tn: "إيه نعم عيد الأم… النهار الوحيد في العام اللي أريانة الكل تقرّر فيه تحتفل بأمها في نفس الطاولة مع الـ 11 متاع الصباح! في باريس كي يهبطولك البرانش « بالطروف » يسمّيوه Services، أما حقّك علينا السرفور ما كانش لازم يعامل الكوموند متاعك كأنها سرّ دولة. المرة الجاية جرّب نهار ثلاثاء، نخرجولك البانكيك قبل ما تلحق تحلّ Google Maps.",
      en: `Ah yes, Mother's Day—the one Sunday a year when all of Ariana decides to celebrate mom at the exact same table at 11:00 AM. Serving brunch "in pieces" is actually called courses in Paris, Mayssa, though we admit our waiter shouldn't have treated your order like a classified state secret. Next time, try a Tuesday—we'll have the pancakes out before you can even open Google Maps.`
    },
    corporateReply: {
      fr: "Merci pour votre retour, Mayssa. Nous nous excusons sincèrement pour l'attente prolongée lors de notre service complet de la Fête des Mères et avons renforcé notre organisation aux heures de pointe.",
      tn: "شكراً على ملاحظتك يا ميساء. نعتذرو منك على الانتظار الطويل نهار عيد الأم وقت الضغط الكبير، وقاعدين نحسّنو في التنظيم متاعنا.",
      en: `Thank you for your feedback, Mayssa. We sincerely apologize for the extended wait time and order delays during our fully booked Mother's Day service. We have reviewed our peak-hour workflow with our team.`
    }
  },
  {
    author: "Maha Ferchichi",
    rating: 2,
    date: { fr: "Il y a 9 mois", tn: "قبل 9 شهور", en: "9 months ago" },
    meta: {
      fr: "Local Guide · 17 avis · Budget : 30–40 DT",
      tn: "Local Guide · 17 رأي · 30–40 دينار",
      en: "Local Guide · 17 reviews · Spend: 30–40 TND"
    },
    origLang: "tn-fr",
    text: `Croissant ma7rou9aa chweyaa o thessha salée même si heya pain au chocolat, le9hawi jewna mahrou9in, omlette et charcuterie pas mal`,
    translation: {
      fr: "« Croissant un peu brûlé avec un goût salé alors que c'est un pain au chocolat, cafés brûlés, omelette et charcuterie pas mal. »",
      en: "“Croissant was slightly burnt and tasted salty even though it was a pain au chocolat, the coffees came out burnt, omelette and charcuterie were not bad.”"
    },
    sarcasticReply: {
      fr: "Un pain au chocolat avec un plot twist — sucré, salé et légèrement embrassé par les flammes. Franchement, les boulangeries branchées de Paris facturent un supplément pour « croûte caramélisée au beurre salé », Maha. On a demandé au barista d'arrêter de torréfier l'espresso comme s'il lui devait de l'argent, et on est soulagés que l'omelette et la charcuterie aient survécu à votre tribunal culinaire. Revenez pour le round 2, on laisse le chalumeau en cuisine.",
      tn: "بان أو شوكولا فيها Plot Twist — حلوة، مالحة، ومحروقة شوية! في باريس راهم يزيدو في السوم ويسمّيوها « كراميليزي بالزبدة المالحة » يا مها. الباريستا قلنالو يقصّ من تحريق القهوة كأنها متسلّفة منو فلوس، والحمد لله الأومليت والشاركوتري سلكوها من لجنة التحكيم. أرجع للـ Round 2، نوعدوك نخلّيو الشاليمو في الكوجينة.",
      en: `A pain au chocolat with a plot twist—sweet, salty, and lightly kissed by fire. Honestly, trendy Parisian bakeries charge extra for "salted caramelized crust," Maha. We've told the barista to stop roasting the espresso like it owes him money, and we're thrilled the omelette and charcuterie survived your culinary tribunal. Come back for round two; we promise to leave the blowtorch in the kitchen.`
    },
    corporateReply: {
      fr: "Merci pour votre avis honnête, Maha. Nous sommes ravis que l'omelette et la charcuterie vous aient plu et nous excusons pour la cuisson des viennoiseries et du café ce jour-là.",
      tn: "شكراً على صراحتك يا مها. فرحانين اللي عجبتك الأومليت والشاركوتري، ونعتذرو على الكرواسون والقهوة نهارها.",
      en: `Thank you for sharing your honest review, Maha. We are glad you enjoyed the omelette and charcuterie, and we apologize that the pastries and coffee did not meet our quality standards on your visit.`
    }
  },
  {
    author: "Rawia Mashouli",
    rating: 1,
    date: { fr: "Il y a 3 ans", tn: "قبل 3 سنين", en: "3 years ago" },
    meta: {
      fr: "Avis Google · Petit-déjeuner",
      tn: "رأي Google · فطور صباح",
      en: "Google Review · Breakfast"
    },
    origLang: "tn-fr",
    text: `Petit déjeuner yesir 5ayib bilha9 w service cuisine masa5 wmanahkiwich 3ad 3la l5obiz yebis 9oul 3andou 100 sne bilha9 39 d ndimit ili d5altilha aslan`,
    translation: {
      fr: "« Petit-déjeuner vraiment mauvais, cuisine pas propre et le pain était tellement dur qu'on dirait qu'il a 100 ans — 39 DT, j'ai regretté d'y être entrée. »",
      en: "“Truly terrible breakfast and messy kitchen service, not to mention the bread was so hard it seemed 100 years old—39 TND, I really regret going in.”"
    },
    sarcasticReply: {
      fr: "Du pain vieux de 100 ans ? Rawia, s'il vous plaît, ne dévoilez pas notre recette secrète de levain artisanal Millésime 1926 ! C'est une baguette de musée, ça. Blague à part, 39 DT doivent vous offrir du pain chaud et croustillant — pas une séance de musculation pour la mâchoire. Si vous osez repasser un jour, la corbeille toute fraîche est offerte (moelleux garanti, marteau non requis).",
      tn: "خبز عمرو 100 سنة؟ بالله يا راوية ما تفضحش السّر متاع الخبز الأرتيزانال Vintage 1926! هذيكا باقات متاع متحف راهي. نحيو التمرميد على جنب، 39 دينار لازمك تاكل بيهم خبز سخون ويقرمش موش تعمل بيهم سبور لفمّك. كان نهار تعاود تجي، السلة السخونة على حسابنا (طرية ومضمونة، من غير مطرقة).",
      en: `100-year-old bread? Rawia, please—don't leak our top-secret artisanal Vintage 1926 sourdough recipe online! That's a museum-grade baguette right there. Jokes aside, 39 TND should buy you warm, fresh crunch—not a jaw workout. If you ever brave our doors again, the fresh bread basket is on us (softness guaranteed, no chisel required).`
    },
    corporateReply: {
      fr: "Nous sommes sincèrement désolés que votre petit-déjeuner n'ait pas été à la hauteur, Rawia. La fraîcheur du pain et l'hygiène en cuisine sont des priorités absolues que nous avons renforcées.",
      tn: "نعتذرو منك برشا يا راوية على التجربة هذي. طراوة الخبز ونظافة الكوجينة أولوية قصوى عندنا وزدنا ركّزنا عليهم.",
      en: `We are truly sorry to hear your breakfast fell short of expectations, Rawia. Freshness and kitchen cleanliness are top priorities for us, and we have tightened our bakery checks.`
    }
  },
  {
    author: "Chaima Ben Mansour",
    rating: 1,
    date: { fr: "Il y a 5 mois", tn: "قبل 5 شهور", en: "5 months ago" },
    meta: {
      fr: "Avis Google · 2 avis",
      tn: "رأي Google · رأيان",
      en: "Google Review · 2 reviews"
    },
    origLang: "tn-fr",
    text: `Service 0\nU wont feel welcomed here i dont recommend + mayaarfouch yekhdmou\nServeur t9oul jeyinou ldar bouh mehouch metrobi`,
    translation: {
      fr: "« Service 0. On ne se sent pas bienvenu, je ne recommande pas + ils ne savent pas travailler. Le serveur réagit comme si on débarquait chez son père, malpoli. »",
      en: "“Service 0. You won't feel welcomed here, I don't recommend + they don't know how to work. The server acts like we walked into his father's house, rude.”"
    },
    sarcasticReply: {
      fr: "Pour être honnêtes, on avait BIEN dit à l'équipe de faire sentir les clients « comme à la maison » — on ne pensait juste pas qu'il allait agir comme si vous entriez dans le salon de son père sans enlever vos chaussures. Touché, Chaima. On a gentiment rappelé au staff que Môme Lounge est un café, pas un héritage familial, et qu'un sourire n'est pas déduit de leur salaire.",
      tn: "باش نكونو صرحاء، نحنا وصّينا ليكيب يخلّيو الكليون يحسّ روحو « في دارو »… موش يتعامل معاك كأنك دخلت لدار بوه بالصبّاط! عندك الحق يا شيماء. فكّرناهم باللّطف اللي Môme Lounge قهوة موش ورث العائلة، والضحكة في وجه الناس ما تتقصّش من الشهرية.",
      en: `To be fair, we DID tell our team to make guests feel at home—we just didn't expect him to act like you walked into his dad's living room without taking your shoes off. Touché, Chaima. We've gently reminded the staff that Môme Lounge is a café, not an inherited family estate, and that a warm smile doesn't actually come out of their paycheck.`
    },
    corporateReply: {
      fr: "Nous nous excusons sincèrement pour cet accueil, Chaima. L'hospitalité est au cœur de Môme Lounge et nous avons fait le point directement avec notre équipe en salle.",
      tn: "نعتذرو منك يا شيماء على سوء الاستقبال. المعاملة الباهية أساس خدمتنا وحكينا مباشرة مع الفريق في الصالة.",
      en: `We sincerely apologize for the unwelcoming service you experienced, Chaima. Hospitality is at the heart of Môme Lounge, and we have addressed this directly with our floor staff.`
    }
  },
  {
    author: "Nouha Wefi",
    rating: 1,
    date: { fr: "Il y a 3 ans", tn: "قبل 3 سنين", en: "3 years ago" },
    meta: {
      fr: "Avis Google · Brunch sur place · 30–40 DT",
      tn: "رأي Google · برانش · 30–40 دينار",
      en: "Google Review · Dine-in Brunch · 30–40 TND"
    },
    origLang: "tn",
    text: `مقارنة بقهاوي اخرين اسوام خيالية غالية برشا على ما فما شي لا ديكور لا بنة الا حاجات قليلة يعني عبارة واحد طيش فلوسو و خرج ،الواحد كيما خذاه كيما خلاه 😔😔😔😔`,
    translation: {
      fr: "« Comparé à d'autres cafés, prix astronomiques pour rien — pas de décor, pas de goût à part quelques trucs, comme si on jetait son argent par la fenêtre. »",
      en: "“Compared to other cafés, astronomical prices for nothing—no decor, no taste except a few things, like throwing your money away and leaving.”"
    },
    sarcasticReply: {
      fr: "« Pas de décor » ? Nouha, notre mur végétal géant et nos lustres en rotin viennent de faire un malaise — vite, apportez-leur un double espresso ! Bon, on sait que 30–40 DT ce n'est pas le tarif d'un capucin de quartier, et les goûts ne se discutent pas. Mais si un jour vous avez envie de « jeter votre argent » dans un endroit très bien éclairé avec d'excellents pancakes, nos chaises en terrasse vous attendent.",
      tn: "« لا ديكور »؟ يا نهى الحيط الأخضر والفوانيس متاع الراتان قريب يدوخو — حد يعطيهم دوبل إسبريسو! شوف، نعرفو اللي 30–40 دينار موش سوم كابوسان الحومة، والأذواق تختلف. أما كان نهار تحب « تطيّش فلوسك » في بلاصة ضوّها مزيان وبانكيكها بنين، كراسي التيراس يستناو فيك.",
      en: `"No decor"? Nouha, our floor-to-ceiling botanical wall and woven rattan chandeliers just fainted—someone get them a double espresso. Look, we know 30–40 TND isn't street-corner kapucin pricing, and taste is subjective, so we won't argue with your palate. Still, if you ever feel like "throwing money away" in a very well-lit room with great pancakes, our checkered patio is waiting.`
    },
    corporateReply: {
      fr: "Merci pour votre retour, Nouha. Nous travaillons avec des produits soignés dans un cadre pensé pour la détente, et regrettons que votre visite ne vous ait pas semblé à la hauteur du tarif.",
      tn: "شكراً على رأيك يا نهى. نحاولو ديما نقدّمو جودة وجوّ مزيان يتماشا مع الأسوام، ونتأسّفو اللي التجربة ما عجبتكش.",
      en: `Thank you for your feedback, Nouha. We strive to offer quality ingredients and a relaxing atmosphere that reflects our pricing, and we regret that your visit did not feel worth the value.`
    }
  }
];

/* =========================================================
   App State & Rendering
   ========================================================= */
let currentLang = "fr"; // French main, Tunisian Arabic 2nd, English last
let currentMenuCategory = "brunch";
let currentReplyTone = "sarcastic";
let currentLightboxIndex = 0;
let lastBookingSummary = "";

function applyStaticTranslations(lang) {
  const t = TRANSLATIONS[lang];
  document.documentElement.lang = lang === "tn" ? "ar-TN" : lang;
  document.documentElement.dir = lang === "tn" ? "rtl" : "ltr";
  document.title = t.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  const nameInput = document.getElementById("guestName");
  const msgInput = document.getElementById("guestMessage");
  if (nameInput) nameInput.placeholder = t.phName;
  if (msgInput) msgInput.placeholder = t.phMsg;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function renderMenu(category, lang) {
  const grid = document.getElementById("menuGrid");
  const items =
    category === "all"
      ? [...MENU_DATA.brunch, ...MENU_DATA.coffee, ...MENU_DATA.mains, ...MENU_DATA.sweet]
      : MENU_DATA[category] || [];

  grid.innerHTML = items
    .map(
      (item) => `
      <article class="menu-item">
        <div class="menu-item-top">
          <h3>${item.name[lang]}</h3>
          <span class="menu-tag">${item.tag[lang]}</span>
        </div>
        <p>${item.desc[lang]}</p>
      </article>
    `
    )
    .join("");
}

function renderPositiveReviews(lang) {
  const grid = document.getElementById("positiveReviewsGrid");
  grid.innerHTML = POSITIVE_REVIEWS.map((r) => {
    const stars = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);
    const chips = r.tags[lang].map((tag) => `<span class="review-chip">${tag}</span>`).join("");
    const showTrans = r.translation && r.translation[lang];
    const translationHtml = showTrans
      ? `<p class="review-translation">${r.translation[lang]}</p>`
      : "";
    const quoteDir = r.origLang === "tn" ? 'dir="rtl"' : 'dir="ltr"';

    return `
      <article class="review-card ${r.featured ? "featured-review" : ""}">
        <div>
          <div class="review-top">
            <div>
              <div class="reviewer-name">${r.author}</div>
              <div class="reviewer-meta">${r.meta[lang]} · ${r.date[lang]}</div>
            </div>
            <div class="stars" aria-label="${r.rating}/5">${stars}</div>
          </div>
          <p class="review-quote" ${quoteDir}>“${r.text}”</p>
          ${translationHtml}
        </div>
        <div style="display:flex;flex-direction:column;gap:0.75rem;">
          <div class="review-tags">${chips}</div>
          <div class="owner-mini-reply">${r.ownerReply[lang]}</div>
        </div>
      </article>
    `;
  }).join("");
}

function renderNegativeReviews(tone, lang) {
  const list = document.getElementById("negativeReviewsList");
  const isCorp = tone === "corporate";
  const t = TRANSLATIONS[lang];

  list.innerHTML = NEGATIVE_REVIEWS.map((r) => {
    const stars = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);
    const showTrans = r.translation && r.translation[lang];
    const translationHtml = showTrans
      ? `<p class="roast-guest-en">${r.translation[lang]}</p>`
      : "";
    const replyBody = isCorp ? r.corporateReply[lang] : r.sarcasticReply[lang];
    const badgeLabel = isCorp ? t.badgeCorporate : t.badgeSarcastic;
    const quoteDir = r.origLang === "tn" ? 'dir="rtl"' : 'dir="ltr"';

    return `
      <article class="roast-card">
        <div class="roast-guest">
          <div class="review-top">
            <div>
              <div class="reviewer-name">${r.author}</div>
              <div class="reviewer-meta">${r.meta[lang]} · ${r.date[lang]}</div>
            </div>
            <div class="roast-stars" aria-label="${r.rating}/5">${stars}</div>
          </div>
          <p class="roast-guest-text" ${quoteDir}>“${r.text}”</p>
          ${translationHtml}
        </div>

        <div class="roast-reply ${isCorp ? "corporate-mode" : ""}">
          <span class="reply-badge">${badgeLabel}</span>
          <p class="reply-text">${replyBody}</p>
        </div>
      </article>
    `;
  }).join("");
}

function updateLiveHours(lang) {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const t = TRANSLATIONS[lang];

  document.querySelectorAll("#hoursList li").forEach((li) => {
    li.classList.toggle("today", Number(li.dataset.day) === day);
  });

  const dot = document.querySelector(".status-square");
  const text = document.getElementById("liveStatusText");
  if (hour >= 8 && hour < 23) {
    dot.classList.remove("closed");
    text.textContent = t.statusOpen;
  } else {
    dot.classList.add("closed");
    text.textContent = t.statusClosed;
  }
}

/* =========================================================
   Editorial Lightbox
   ========================================================= */
function updateLightbox() {
  const item = GALLERY_ITEMS[currentLightboxIndex];
  const img = document.getElementById("lightboxImg");
  const cap = document.getElementById("lightboxCaption");
  const counter = document.getElementById("lightboxCounter");
  img.src = item.src;
  img.alt = item.caption[currentLang];
  cap.textContent = item.caption[currentLang];
  counter.textContent = `${String(currentLightboxIndex + 1).padStart(2, "0")} / ${String(GALLERY_ITEMS.length).padStart(2, "0")}`;
}

function openLightbox(index) {
  currentLightboxIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  updateLightbox();
  const lb = document.getElementById("lightbox");
  lb.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  lb.hidden = true;
  document.body.style.overflow = "";
}

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) lang = "fr";
  currentLang = lang;
  try {
    localStorage.setItem("mome_lang", lang);
  } catch {
    // ignore
  }
  applyStaticTranslations(lang);
  renderMenu(currentMenuCategory, lang);
  renderPositiveReviews(lang);
  renderNegativeReviews(currentReplyTone, lang);
  updateLiveHours(lang);

  const lb = document.getElementById("lightbox");
  if (lb && !lb.hidden) updateLightbox();

  const feedback = document.getElementById("formFeedback");
  if (feedback) feedback.textContent = "";
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
}

/* =========================================================
   Scroll Progress, Reveal & Active Nav
   ========================================================= */
function setupScrollEnhancements() {
  const progress = document.getElementById("scrollProgress");
  const sections = ["experience", "menu", "reviews", "roast", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      if (progress) progress.style.width = `${pct}%`;

      let activeId = "";
      for (const sec of sections) {
        if (scrollTop >= sec.offsetTop - 160) activeId = sec.id;
      }
      document.querySelectorAll(".nav-links a[data-nav]").forEach((a) => {
        a.classList.toggle("active-link", a.dataset.nav === activeId);
      });
    },
    { passive: true }
  );

  // Editorial reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  let initialLang = "fr";
  try {
    const saved = localStorage.getItem("mome_lang");
    if (saved && TRANSLATIONS[saved]) initialLang = saved;
  } catch {
    // default fr
  }

  document.getElementById("year").textContent = new Date().getFullYear();

  // Default booking date to today (min = today)
  const dateInput = document.getElementById("visitDate");
  if (dateInput) {
    const todayIso = new Date().toISOString().split("T")[0];
    dateInput.min = todayIso;
    dateInput.value = todayIso;
  }

  setLanguage(initialLang);
  setupScrollEnhancements();

  // Language Switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  // Menu Tabs
  document.querySelectorAll(".menu-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".menu-tab").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      currentMenuCategory = btn.dataset.category;
      renderMenu(currentMenuCategory, currentLang);
    });
  });

  // Quick Book Brunch shortcut
  const quickBookBtn = document.getElementById("quickBookBrunchBtn");
  if (quickBookBtn) {
    quickBookBtn.addEventListener("click", () => {
      const msg = document.getElementById("guestMessage");
      if (msg) msg.value = TRANSLATIONS[currentLang].quickBookPrefill;
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => document.getElementById("guestName")?.focus(), 450);
    });
  }

  // Sarcastic vs Corporate Toggle
  document.querySelectorAll(".tone-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tone-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentReplyTone = btn.dataset.tone;
      renderNegativeReviews(currentReplyTone, currentLang);
    });
  });

  // Copy buttons
  document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(TRANSLATIONS[currentLang].toastCopied(value));
      } catch {
        showToast(value);
      }
    });
  });

  // Lightbox Gallery Triggers
  document.querySelectorAll(".gallery-trigger").forEach((el) => {
    el.addEventListener("click", () => openLightbox(Number(el.dataset.galleryIndex || 0)));
  });
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxBackdrop").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => {
    currentLightboxIndex = (currentLightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    updateLightbox();
  });
  document.getElementById("lightboxNext").addEventListener("click", () => {
    currentLightboxIndex = (currentLightboxIndex + 1) % GALLERY_ITEMS.length;
    updateLightbox();
  });
  document.addEventListener("keydown", (e) => {
    const lb = document.getElementById("lightbox");
    if (!lb || lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") {
      currentLightboxIndex = (currentLightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      updateLightbox();
    }
    if (e.key === "ArrowRight") {
      currentLightboxIndex = (currentLightboxIndex + 1) % GALLERY_ITEMS.length;
      updateLightbox();
    }
  });

  // Mobile Menu Drawer
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  mobileToggle.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
  });
  document.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      mobileToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Reservation Form with Live WhatsApp + Email Handoff
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  const handoffBox = document.getElementById("handoffBox");
  const handoffPreview = document.getElementById("handoffPreview");
  const handoffWhatsApp = document.getElementById("handoffWhatsApp");
  const handoffEmail = document.getElementById("handoffEmail");
  const handoffCopy = document.getElementById("handoffCopy");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const t = TRANSLATIONS[currentLang];
    const name = document.getElementById("guestName").value.trim();
    const phone = document.getElementById("guestPhone").value.trim();
    const date = document.getElementById("visitDate").value;
    const time = document.getElementById("visitTime").value;
    const guests = document.getElementById("guestCount").value;
    const zoneSelect = document.getElementById("seatingZone");
    const zoneLabel = zoneSelect.options[zoneSelect.selectedIndex].textContent;
    const note = document.getElementById("guestMessage").value.trim();

    if (!name || !phone || !date) {
      feedback.textContent = t.formErr;
      feedback.classList.add("error");
      handoffBox.hidden = true;
      return;
    }

    feedback.textContent = "";
    feedback.classList.remove("error");

    lastBookingSummary = t.buildBookingText({ name, phone, date, time, guests, zoneLabel, note });
    handoffPreview.textContent = lastBookingSummary;
    handoffWhatsApp.href = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(lastBookingSummary)}`;
    handoffEmail.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(t.bookingSubject)}&body=${encodeURIComponent(lastBookingSummary)}`;
    handoffBox.hidden = false;
    showToast(t.toastForm);
  });

  if (handoffCopy) {
    handoffCopy.addEventListener("click", async () => {
      if (!lastBookingSummary) return;
      try {
        await navigator.clipboard.writeText(lastBookingSummary);
        showToast(TRANSLATIONS[currentLang].toastCopied("Récapitulatif"));
      } catch {
        showToast(lastBookingSummary);
      }
    });
  }
});
