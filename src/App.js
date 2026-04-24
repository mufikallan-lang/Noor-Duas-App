import { useState, useEffect, useRef } from "react";

// ── PALETTE ──────────────────────────────────────────────────────────────────
const P = {
  bg: "#FFF5F8",
  bgCard: "#FFFFFF",
  pink1: "#F9A8C9",
  pink2: "#F472B6",
  pink3: "#EC4899",
  rose: "#FFE4EE",
  peach: "#FFD6C0",
  mint: "#C8F0E0",
  lavender: "#E8D5FF",
  sky: "#C8E8FF",
  yellow: "#FFF3C0",
  text: "#3D1F2E",
  textMid: "#7D4E6A",
  textLight: "#B08FA0",
  border: "#F0D8E4",
  shadow: "rgba(236,72,153,0.10)",
  white: "#FFFFFF",
};

const GR = {
  pink: "linear-gradient(135deg,#F9A8C9 0%,#F472B6 100%)",
  soft: "linear-gradient(135deg,#FFE4EE 0%,#FFF5F8 100%)",
  card: "linear-gradient(145deg,#fff 0%,#FFF0F6 100%)",
  peach: "linear-gradient(135deg,#FFD6C0 0%,#FFB8A0 100%)",
  mint: "linear-gradient(135deg,#C8F0E0 0%,#A8E8CC 100%)",
  lavender: "linear-gradient(135deg,#E8D5FF 0%,#D0B8FF 100%)",
  sky: "linear-gradient(135deg,#C8E8FF 0%,#A8D0FF 100%)",
  header: "linear-gradient(135deg,#F9A8C9 0%,#EC4899 60%,#C026A8 100%)",
};

// ── ALL DUAS DATA ─────────────────────────────────────────────────────────────
const DUAS = [
  // MORNING
  { id: 1, cat: "Morning Adhkar", icon: "🌅", color: P.peach, gradient: GR.peach,
    title: "Upon Waking Up",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    translit: "Alhamdu lillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushur",
    trans: "All praise is for Allah who gave us life after having taken it from us, and unto Him is the Resurrection.",
    ref: "Sahih al-Bukhari 6312" },
  { id: 2, cat: "Morning Adhkar", icon: "🌞", color: P.yellow, gradient: GR.peach,
    title: "Morning Remembrance (x3)",
    arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
    translit: "Asbahna wa asbahal-mulku lillahi walhamdu lillahi, la ilaha illallahu wahdahu la sharika lah",
    trans: "We have entered the morning and the whole kingdom belongs to Allah. Praise be to Allah. There is no god but Allah alone, with no partner.",
    ref: "Sahih Muslim 2723" },
  { id: 3, cat: "Morning Adhkar", icon: "☀️", color: P.mint, gradient: GR.mint,
    title: "Sayyid al-Istighfar (Morning)",
    arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ",
    translit: "Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana abduk",
    trans: "O Allah, You are my Lord. There is no god but You. You created me and I am Your servant.",
    ref: "Sahih al-Bukhari 6306" },

  // EVENING
  { id: 4, cat: "Evening Adhkar", icon: "🌙", color: P.lavender, gradient: GR.lavender,
    title: "Evening Remembrance",
    arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ",
    translit: "Amsayna wa amsal-mulku lillahi walhamdu lillah",
    trans: "We have entered the evening and the whole kingdom belongs to Allah. All praise is for Allah.",
    ref: "Sahih Muslim 2723" },
  { id: 5, cat: "Evening Adhkar", icon: "🌟", color: P.sky, gradient: GR.sky,
    title: "Protection in the Evening",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    translit: "A'udhu bikalimatillahit-tammati min sharri ma khalaq",
    trans: "I seek refuge in the perfect words of Allah from the evil of what He has created.",
    ref: "Sahih Muslim 2709" },
  { id: 6, cat: "Evening Adhkar", icon: "🌃", color: P.rose, gradient: GR.pink,
    title: "Ayatul Kursi (Evening)",
    arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ",
    translit: "Allahu la ilaha illa huwal-hayyul-qayyum",
    trans: "Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence. (Ayatul Kursi — Recite fully, Al-Baqarah 2:255)",
    ref: "Al-Quran 2:255" },

  // BED
  { id: 7, cat: "Before Bed", icon: "😴", color: P.lavender, gradient: GR.lavender,
    title: "Dua Before Sleeping",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    translit: "Bismika Allahumma amutu wa ahya",
    trans: "In Your name, O Allah, I die and I live.",
    ref: "Sahih al-Bukhari 6324" },
  { id: 8, cat: "Before Bed", icon: "🌙", color: P.mint, gradient: GR.mint,
    title: "Surah Al-Mulk Before Bed",
    arabic: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
    translit: "Tabarakal-ladhi biyadihil-mulku wa huwa 'ala kulli shay'in qadir",
    trans: "Blessed is He in whose hand is dominion, and He is over all things competent. (Recite Surah Al-Mulk fully — 30 verses — it intercedes for you on the Day of Judgment.)",
    ref: "Tirmidhi 2891" },
  { id: 9, cat: "Before Bed", icon: "📿", color: P.peach, gradient: GR.peach,
    title: "Tasbeeh Before Sleeping",
    arabic: "سُبْحَانَ اللَّهِ (٣٣) الْحَمْدُ لِلَّهِ (٣٣) اللَّهُ أَكْبَرُ (٣٤)",
    translit: "SubhanAllah (33x) · Alhamdulillah (33x) · Allahu Akbar (34x)",
    trans: "Glory be to Allah (33x), All praise to Allah (33x), Allah is the Greatest (34x). Better for you than a servant.",
    ref: "Sahih al-Bukhari 3705" },
  { id: 10, cat: "Before Bed", icon: "🤲", color: P.sky, gradient: GR.sky,
    title: "Amana Rasool (Before Sleep)",
    arabic: "آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ",
    translit: "Amanar-rasulu bima unzila ilayhi mir-rabbihi wal-mu'minun...",
    trans: "The Messenger has believed in what was revealed to him from his Lord, and so have the believers... (Recite Al-Baqarah 285-286 fully)",
    ref: "Al-Quran 2:285-286" },

  // WAKING UP
  { id: 11, cat: "After Waking Up", icon: "🌄", color: P.yellow, gradient: GR.peach,
    title: "Dua After Waking",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي وَرَدَّ عَلَيَّ رُوحِي وَأَذِنَ لِي بِذِكْرِهِ",
    translit: "Alhamdu lillahil-ladhi 'afani fi jasadi wa radda 'alayya ruhi wa adhina li bidhikrih",
    trans: "Praise be to Allah who gave health to my body and returned my soul and permitted me to remember Him.",
    ref: "Tirmidhi 3401" },

  // TOILET
  { id: 12, cat: "Toilet Etiquette", icon: "🚪", color: P.mint, gradient: GR.mint,
    title: "Before Entering Toilet",
    arabic: "بِسْمِ اللَّهِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
    translit: "Bismillah, Allahumma inni a'udhu bika minal-khubthi wal-khaba'ith",
    trans: "In the name of Allah. O Allah, I seek refuge with You from evil and the workers of evil.",
    ref: "Sahih al-Bukhari 142" },
  { id: 13, cat: "Toilet Etiquette", icon: "✅", color: P.peach, gradient: GR.peach,
    title: "After Leaving Toilet",
    arabic: "غُفْرَانَكَ",
    translit: "Ghufranaka",
    trans: "I seek Your forgiveness.",
    ref: "Abu Dawud 30, Tirmidhi 7" },

  // SNEEZING
  { id: 14, cat: "Sneezing", icon: "🤧", color: P.sky, gradient: GR.sky,
    title: "Dua When Sneezing",
    arabic: "الْحَمْدُ لِلَّهِ",
    translit: "Alhamdulillah",
    trans: "All praise is for Allah. (Say this when you sneeze)",
    ref: "Sahih al-Bukhari 6224" },
  { id: 15, cat: "Sneezing", icon: "💬", color: P.lavender, gradient: GR.lavender,
    title: "Reply to Someone Sneezing",
    arabic: "يَرْحَمُكَ اللَّهُ",
    translit: "Yarhamukallah",
    trans: "May Allah have mercy on you. (Say this to someone who says Alhamdulillah after sneezing)",
    ref: "Sahih al-Bukhari 6224" },
  { id: 16, cat: "Sneezing", icon: "🙏", color: P.rose, gradient: GR.pink,
    title: "Sneezer's Response Back",
    arabic: "يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ",
    translit: "Yahdikumullahu wa yuslihu balakum",
    trans: "May Allah guide you and set your affairs right. (Response to Yarhamukallah)",
    ref: "Sahih al-Bukhari 6224" },

  // LEAVING HOME
  { id: 17, cat: "Home & Going Out", icon: "🚶", color: P.mint, gradient: GR.mint,
    title: "Leaving the House",
    arabic: "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    translit: "Bismillah, tawakkaltu 'alallah, wa la hawla wa la quwwata illa billah",
    trans: "In the name of Allah, I place my trust in Allah, and there is no power or might except with Allah.",
    ref: "Abu Dawud 5095, Tirmidhi 3426" },
  { id: 18, cat: "Home & Going Out", icon: "🛡️", color: P.lavender, gradient: GR.lavender,
    title: "Protection When Going Out",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ",
    translit: "Allahumma inni a'udhu bika an adilla aw udalla, aw azilla aw uzalla",
    trans: "O Allah, I seek refuge in You from leading others astray or being led astray, from causing others to stumble or being made to stumble.",
    ref: "Abu Dawud 5094, Tirmidhi 3427" },
  { id: 19, cat: "Home & Going Out", icon: "🏠", color: P.peach, gradient: GR.peach,
    title: "Entering the House",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلِجِ وَخَيْرَ الْمَخْرَجِ، بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا",
    translit: "Allahumma inni as'aluka khayral-mawliji wa khayral-makhraji, bismillahi walajna, wa bismillahi kharajna",
    trans: "O Allah, I ask You for the best entry and the best exit. In the name of Allah we enter, and in the name of Allah we leave.",
    ref: "Abu Dawud 5096" },

  // FOOD
  { id: 20, cat: "Food & Drink", icon: "🍽️", color: P.yellow, gradient: GR.peach,
    title: "Before Eating",
    arabic: "بِسْمِ اللَّهِ",
    translit: "Bismillah",
    trans: "In the name of Allah. (If you forget to say it at the beginning, say: Bismillahi fi awwalihi wa akhirih)",
    ref: "Abu Dawud 3767" },
  { id: 21, cat: "Food & Drink", icon: "✨", color: P.mint, gradient: GR.mint,
    title: "After Eating",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
    translit: "Alhamdu lillahil-ladhi at'amana wa saqana wa ja'alana Muslimin",
    trans: "Praise be to Allah Who has fed us and given us drink and made us Muslims.",
    ref: "Abu Dawud 3850" },

  // VEHICLE / TRAVEL
  { id: 22, cat: "Travel & Vehicle", icon: "🚗", color: P.sky, gradient: GR.sky,
    title: "Before Entering a Vehicle",
    arabic: "بِسْمِ اللَّهِ",
    translit: "Bismillah",
    trans: "In the name of Allah. (Say before entering any vehicle)",
    ref: "Abu Dawud 2602" },
  { id: 23, cat: "Travel & Vehicle", icon: "✈️", color: P.lavender, gradient: GR.lavender,
    title: "While Travelling",
    arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ",
    translit: "Subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila rabbina lamunqalibun",
    trans: "Glory be to Him Who has made this subservient to us, and we could never have it on our own, and indeed to our Lord we shall return.",
    ref: "Al-Quran 43:13-14" },
  { id: 24, cat: "Travel & Vehicle", icon: "🌍", color: P.peach, gradient: GR.peach,
    title: "Dua for a Journey",
    arabic: "اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَٰذَا وَاطْوِ عَنَّا بُعْدَهُ",
    translit: "Allahumma hawwin 'alayna safarana hadha watwi 'anna bu'dah",
    trans: "O Allah, make this journey easy for us and make its distance short for us.",
    ref: "Sahih Muslim 1342" },

  // WEATHER
  { id: 25, cat: "Weather & Nature", icon: "🌧️", color: P.sky, gradient: GR.sky,
    title: "When It Rains",
    arabic: "اللَّهُمَّ صَيِّبًا نَافِعًا",
    translit: "Allahumma sayyiban nafi'a",
    trans: "O Allah, make it a beneficial rain.",
    ref: "Sahih al-Bukhari 1032" },
  { id: 26, cat: "Weather & Nature", icon: "🥵", color: P.peach, gradient: GR.peach,
    title: "When Weather is Very Hot",
    arabic: "اللَّهُمَّ أَجِرْنَا مِنَ النَّارِ",
    translit: "Allahumma ajirna minan-nar",
    trans: "O Allah, protect us from the Fire. (The Prophet ﷺ said: when you feel intense heat, it is from the breath of Hell, so seek refuge with Allah from it.)",
    ref: "Sahih al-Bukhari 537" },

  // HEALTH
  { id: 27, cat: "Health & Healing", icon: "🤒", color: P.mint, gradient: GR.mint,
    title: "Dua for Fever",
    arabic: "بِسْمِ اللَّهِ الْكَبِيرِ، أَعُوذُ بِاللَّهِ الْعَظِيمِ مِنْ شَرِّ كُلِّ عِرْقٍ نَعَّارٍ وَمِنْ شَرِّ حَرِّ النَّارِ",
    translit: "Bismillahil-kabir, a'udhu billahil-'azim min sharri kulli 'irqin na''arin wa min sharri harrin-nar",
    trans: "In the name of Allah the Great, I seek refuge in Allah the Mighty from the evil of every throbbing vein and from the evil of the heat of the Fire.",
    ref: "Tirmidhi 2075" },
  { id: 28, cat: "Health & Healing", icon: "💊", color: P.lavender, gradient: GR.lavender,
    title: "Dua for Pain on Body",
    arabic: "أَعُوذُ بِعِزَّةِ اللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ",
    translit: "A'udhu bi'izzatillahi wa qudratihi min sharri ma ajidu wa uhadhir",
    trans: "I seek refuge in the might of Allah and His power from the evil of what I feel and what I am wary of. (Place hand on pain and say 7 times)",
    ref: "Sahih Muslim 2202" },
  { id: 29, cat: "Health & Healing", icon: "🌿", color: P.mint, gradient: GR.mint,
    title: "Ruqyah for Healing",
    arabic: "اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اشْفِهِ وَأَنْتَ الشَّافِي",
    translit: "Allahumma rabban-nasi, adh-hibil-ba'sa, ishfihi wa antash-shafi",
    trans: "O Allah, Lord of mankind, remove the affliction and heal him, for You are the Healer.",
    ref: "Sahih al-Bukhari 5743" },

  // WEALTH
  { id: 30, cat: "Wealth & Rizq", icon: "💰", color: P.yellow, gradient: GR.peach,
    title: "Dua to Increase Wealth & Rizq",
    arabic: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
    translit: "Allahumma-kfini bihalilaka 'an haramika wa aghnini bifadhlika 'amman siwak",
    trans: "O Allah, suffice me with what You have made lawful against what You have made unlawful, and make me independent of all those besides You.",
    ref: "Tirmidhi 3563" },
  { id: 31, cat: "Wealth & Rizq", icon: "🛡️", color: P.lavender, gradient: GR.lavender,
    title: "Dua to Protect from Poverty",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْفَقْرِ وَالْقِلَّةِ وَالذِّلَّةِ",
    translit: "Allahumma inni a'udhu bika minal-faqri wal-qillati wadh-dhilla",
    trans: "O Allah, I seek refuge in You from poverty, scarcity, and humiliation.",
    ref: "Abu Dawud 1544" },

  // EMOTIONAL
  { id: 32, cat: "Emotional Wellbeing", icon: "💙", color: P.sky, gradient: GR.sky,
    title: "Dua to Remove Sadness & Worry",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ",
    translit: "Allahumma inni a'udhu bika minal-hammi wal-hazani, wal-'ajzi wal-kasali",
    trans: "O Allah, I seek refuge in You from anxiety and sorrow, from weakness and laziness, from miserliness and cowardice, from debt and the overpowering of men.",
    ref: "Sahih al-Bukhari 6369" },
  { id: 33, cat: "Emotional Wellbeing", icon: "🕊️", color: P.mint, gradient: GR.mint,
    title: "Dua for Relief from Anxiety",
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    translit: "Hasbunallahu wa ni'mal wakil",
    trans: "Allah is sufficient for us and He is the best disposer of affairs.",
    ref: "Al-Quran 3:173" },
  { id: 34, cat: "Emotional Wellbeing", icon: "🌸", color: P.rose, gradient: GR.pink,
    title: "Dua of Prophet Yunus",
    arabic: "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",
    translit: "La ilaha illa anta subhanaka inni kuntu minaz-zalimin",
    trans: "There is no god but You, glory be to You, indeed I was of the wrongdoers. (The dua that saved Prophet Yunus AS from the whale)",
    ref: "Al-Quran 21:87" },

  // OCCASIONAL
  { id: 35, cat: "Occasional", icon: "🕌", color: P.mint, gradient: GR.mint,
    title: "Entering Masjid",
    arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    translit: "Allahumma-ftah li abwaba rahmatik",
    trans: "O Allah, open for me the gates of Your mercy.",
    ref: "Sahih Muslim 713" },
  { id: 36, cat: "Occasional", icon: "🚪", color: P.lavender, gradient: GR.lavender,
    title: "Leaving Masjid",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
    translit: "Allahumma inni as'aluka min fadlik",
    trans: "O Allah, I ask You of Your bounty.",
    ref: "Sahih Muslim 713" },
  { id: 37, cat: "Occasional", icon: "👶", color: P.peach, gradient: GR.peach,
    title: "Dua for a Newborn",
    arabic: "بَارَكَ اللَّهُ لَكَ فِي الْمَوْهُوبِ لَكَ، وَشَكَرْتَ الْوَاهِبَ، وَبَلَغَ أَشُدَّهُ",
    translit: "Barakallahu laka fil-mawhubi laka wa shakarta al-wahiba wa balagha ashuddah",
    trans: "May Allah bless you with what He has bestowed upon you. May you give thanks to the Giver, and may he reach the age of full maturity.",
    ref: "Ibn al-Sunni" },
  { id: 38, cat: "Occasional", icon: "💍", color: P.rose, gradient: GR.pink,
    title: "Congratulating on Marriage",
    arabic: "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    translit: "Barakallahu laka wa baraka 'alayka wa jama'a baynakuma fi khayr",
    trans: "May Allah bless you and shower His blessings upon you, and may He unite you both in goodness.",
    ref: "Abu Dawud 2130, Tirmidhi 1091" },

  // ── COMPLETE SPECIAL DUAS ─────────────────────────────────────────────────
  // AYATUL KURSI
  { id: 39, cat: "Special Duas", icon: "👑", color: P.yellow, gradient: GR.peach,
    title: "Ayatul Kursi — آية الكرسي",
    arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
    translit: "Allahu la ilaha illa huwal-hayyul-qayyum. La ta'khudhuhu sinatun wa la nawm. Lahu ma fis-samawati wa ma fil-ard. Man dhal-ladhi yashfa'u 'indahu illa bi-idhnih. Ya'lamu ma bayna aydihim wa ma khalfahum. Wa la yuhituna bishay'im-min 'ilmihi illa bima sha'. Wasi'a kursiyyuhus-samawati wal-ard. Wa la ya'uduhu hifzuhuma. Wa huwal-'aliyyul-'azim.",
    trans: "Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great. ✦ Recite after every Fard prayer — the only thing between you and Jannah is death. (Nasa'i, authenticated)",
    ref: "Al-Quran 2:255 | Nasa'i 9928" },

  // AMANA RASOOL — COMPLETE
  { id: 40, cat: "Special Duas", icon: "📜", color: P.lavender, gradient: GR.lavender,
    title: "Āmana Rasool — آمَنَ الرَّسُولُ (Complete)",
    arabic: "آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ❋ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
    translit: "Amanar-rasulu bima unzila ilayhi mir-rabbihi wal-mu'minun. Kullun amana billahi wa mala'ikatihi wa kutubihi wa rusulihi, la nufarriqu bayna ahadim-mir-rusulihi, wa qalu sami'na wa ata'na, ghufranaka rabbana wa ilaykal-masir. ❋ La yukallifullahu nafsan illa wus'aha, laha ma kasabat wa 'alayha mak-tasabat. Rabbana la tu'akhidhna in-nasina aw akhta'na. Rabbana wa la tahmil 'alayna isran kama hamaltahu 'alal-ladhina min qablina. Rabbana wa la tuhammilna ma la taqata lana bih. Wa'fu 'anna, waghfir lana, warhamna. Anta mawlana fansurna 'alal-qawmil-kafirin.",
    trans: "The Messenger has believed in what was revealed to him from his Lord, and so have the believers. All of them have believed in Allah and His angels and His books and His messengers, saying: 'We make no distinction between any of His messengers.' And they say: 'We hear and we obey. Your forgiveness, our Lord, and to You is the final destination.' ❋ Allah does not burden a soul beyond that it can bear. It will have the reward of what it earned, and it will bear the consequence of what it did wrong. Our Lord, do not take us to account if we forget or err. Our Lord, lay not upon us a burden like that which You laid upon those before us. Our Lord, burden us not with that which we have no ability to bear. And pardon us, and forgive us, and have mercy upon us. You are our Protector, so give us victory over the disbelieving people. ✦ Recite before sleeping — whoever recites these two verses at night, they will suffice him. (Bukhari)",
    ref: "Al-Quran 2:285-286 | Sahih al-Bukhari 5009" },

  // SAYYIDUL ISTIGHFAR — COMPLETE
  { id: 41, cat: "Special Duas", icon: "💎", color: P.mint, gradient: GR.mint,
    title: "Sayyidul Istighfar — سَيِّدُ الِاسْتِغْفَار (Complete)",
    arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي؛ فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    translit: "Allahumma anta rabbi la ilaha illa ant. Khalaqtani wa ana 'abduk. Wa ana 'ala 'ahdika wa wa'dika mas-tata't. A'udhu bika min sharri ma sana't. Abu'u laka bini'matika 'alayy. Wa abu'u bidhanbiy. Faghfir li, fa-innahu la yaghfirudh-dhunuba illa ant.",
    trans: "O Allah, You are my Lord. There is no god but You. You created me and I am Your servant. I am upon Your covenant and promise as best as I am able. I seek refuge in You from the evil of what I have done. I acknowledge Your blessing upon me, and I acknowledge my sin. So forgive me, for indeed none forgives sins except You. ✦ The MASTER of seeking forgiveness. Whoever says it with conviction in the morning and dies before evening enters Paradise. Whoever says it with conviction in the evening and dies before morning enters Paradise. (Bukhari 6306)",
    ref: "Sahih al-Bukhari 6306" },

  // TRAGEDY
  { id: 42, cat: "Tragedy & Loss", icon: "🤍", color: P.sky, gradient: GR.sky,
    title: "Inna Lillahi — When Tragedy Strikes",
    arabic: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا",
    translit: "Inna lillahi wa inna ilayhi raji'un. Allahumma-jurni fi musibati wa akhlif li khayram-minha.",
    trans: "Indeed, we belong to Allah and indeed to Him we shall return. O Allah, reward me in my affliction and replace it for me with something better. ✦ Umm Salamah said: When Abu Salamah died, I said this dua, and Allah replaced him for me with the Messenger of Allah ﷺ. (Muslim 918)",
    ref: "Sahih Muslim 918" },
  { id: 43, cat: "Tragedy & Loss", icon: "💔", color: P.rose, gradient: GR.pink,
    title: "Dua When Calamity is Overwhelming",
    arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَٰهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَٰهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ",
    translit: "La ilaha illallahul-'azimul-halim. La ilaha illallahu rabbul-'arshil-'azim. La ilaha illallahu rabbus-samawati wa rabbul-ardi wa rabbul-'arshil-karim.",
    trans: "There is no god but Allah, the Almighty, the Forbearing. There is no god but Allah, Lord of the Mighty Throne. There is no god but Allah, Lord of the heavens and Lord of the earth and Lord of the Noble Throne. ✦ The Prophet ﷺ would say this when distressed. (Bukhari 6346, Muslim 2730)",
    ref: "Sahih al-Bukhari 6346, Muslim 2730" },
  { id: 44, cat: "Tragedy & Loss", icon: "🌧️", color: P.lavender, gradient: GR.lavender,
    title: "Dua for the Deceased",
    arabic: "اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ",
    translit: "Allahumma-ghfir lahu warhamhu wa 'afihi wa'fu 'anh, wa akrim nuzulahu, wa wassi' mudkhalah.",
    trans: "O Allah, forgive him and have mercy on him, give him peace and pardon him, honour his entrance, and widen his entry. ✦ (Say 'laha' for a female, 'lahum' for a group)",
    ref: "Sahih Muslim 963" },
  { id: 45, cat: "Tragedy & Loss", icon: "🕊️", color: P.mint, gradient: GR.mint,
    title: "When Facing Any Difficulty",
    arabic: "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا",
    translit: "Allahumma la sahla illa ma ja'altahu sahla, wa anta taj'alul-hazna idha shi'ta sahla.",
    trans: "O Allah, there is no ease except in that which You have made easy, and You make grief and hardship easy if You will.",
    ref: "Ibn Hibban 974, Ibn as-Sunni 351" },

  // MORE WEALTH
  { id: 46, cat: "Wealth & Rizq", icon: "🌟", color: P.peach, gradient: GR.peach,
    title: "Dua of Prophet Sulayman for Provision",
    arabic: "رَبِّ اغْفِرْ لِي وَهَبْ لِي مُلْكًا لَّا يَنبَغِي لِأَحَدٍ مِّن بَعْدِي ۖ إِنَّكَ أَنتَ الْوَهَّابُ",
    translit: "Rabbigh-fir li wa hab li mulkan la yanbaghi li-ahadin min ba'di, innaka antal-wahhab.",
    trans: "My Lord, forgive me and grant me a kingdom such as will not belong to anyone after me. Indeed, You are the Bestower. ✦ A reminder that all provision and dominion is from Allah, Al-Wahhab (The Giver of Gifts).",
    ref: "Al-Quran 38:35" },
  { id: 47, cat: "Wealth & Rizq", icon: "🌿", color: P.mint, gradient: GR.mint,
    title: "Dua for Barakah in Rizq",
    arabic: "اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ",
    translit: "Allahumma barik lana fima razaqtana wa qina 'adhaban-nar.",
    trans: "O Allah, bless us in what You have provided for us and protect us from the punishment of the Fire.",
    ref: "Ibn al-Sunni, Authenticated" },
  { id: 48, cat: "Wealth & Rizq", icon: "🔑", color: P.sky, gradient: GR.sky,
    title: "Istighfar for Opening Doors of Rizq",
    arabic: "اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا ❋ يُرْسِلِ السَّمَاءَ عَلَيْكُم مِّدْرَارًا ❋ وَيُمْدِدْكُم بِأَمْوَالٍ وَبَنِينَ وَيَجْعَل لَّكُمْ جَنَّاتٍ وَيَجْعَل لَّكُمْ أَنْهَارًا",
    translit: "Istaghfiru rabbakum innahu kana ghaffara. Yursilis-sama'a 'alaykum midrara. Wa yumdidkum bi-amwalin wa banina wa yaj'al lakum jannatin wa yaj'al lakum anhara.",
    trans: "Seek forgiveness of your Lord. Indeed, He is ever a Perpetual Forgiver. He will send rain upon you in continuing showers, and give you increase in wealth and children, and provide for you gardens and rivers. ✦ Abundance of Istighfar (seeking forgiveness) opens the doors of provision, rain, wealth, and children.",
    ref: "Al-Quran 71:10-12" },
  { id: 49, cat: "Wealth & Rizq", icon: "💛", color: P.yellow, gradient: GR.peach,
    title: "Dua After Fajr for Rizq",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
    translit: "Allahumma inni as'aluka 'ilman nafi'a, wa rizqan tayyiba, wa 'amalan mutaqabbala.",
    trans: "O Allah, I ask You for beneficial knowledge, good provision, and accepted deeds. ✦ Recommended to say after Fajr prayer.",
    ref: "Ibn Majah 925, authenticated by Al-Albani" },

  // MORE EMOTIONAL WELLBEING
  { id: 50, cat: "Emotional Wellbeing", icon: "🌺", color: P.peach, gradient: GR.peach,
    title: "Dua of Prophet Ayyub — For Hardship",
    arabic: "أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ",
    translit: "Anni massaniyad-durru wa anta arhamur-rahimin.",
    trans: "Indeed, adversity has touched me, and You are the Most Merciful of the merciful. ✦ The dua of Prophet Ayyub (AS) when struck with severe illness for years — Allah responded and removed his hardship. A powerful dua when you feel at your lowest.",
    ref: "Al-Quran 21:83" },
  { id: 51, cat: "Emotional Wellbeing", icon: "🌈", color: P.sky, gradient: GR.sky,
    title: "Dua for Peace of Heart",
    arabic: "اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي سَمْعِي نُورًا، وَفِي بَصَرِي نُورًا",
    translit: "Allahumma-j'al fi qalbi nuran, wa fi sam'i nuran, wa fi basari nuran.",
    trans: "O Allah, place light in my heart, and light in my hearing, and light in my sight. ✦ Part of the Prophet's ﷺ beautiful dua for light — recited when going to the masjid.",
    ref: "Sahih al-Bukhari 6316, Sahih Muslim 763" },
  { id: 52, cat: "Emotional Wellbeing", icon: "🤲", color: P.lavender, gradient: GR.lavender,
    title: "Dua to Mend a Broken Heart",
    arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَىٰ نَفْسِي طَرْفَةَ عَيْنٍ",
    translit: "Ya hayyu ya qayyumu birahmatika astaghith. Aslih li sha'ni kullahu wa la takilni ila nafsi tarfata 'ayn.",
    trans: "O Ever-Living, O Sustainer, in Your mercy I seek relief. Rectify all my affairs and do not leave me to myself even for the blink of an eye. ✦ The Prophet ﷺ said to Fatimah (RA): 'Recite this morning and evening — it is sufficient for all your concerns.'",
    ref: "Hakim 1/545, Al-Albani authenticated" },
  { id: 53, cat: "Emotional Wellbeing", icon: "✨", color: P.rose, gradient: GR.pink,
    title: "Dua for Contentment & Gratitude",
    arabic: "اللَّهُمَّ قَنِّعْنِي بِمَا رَزَقْتَنِي، وَبَارِكْ لِي فِيهِ، وَاخْلُفْ عَلَيَّ كُلَّ غَائِبَةٍ لِي بِخَيْرٍ",
    translit: "Allahumma qanni'ni bima razaqtani, wa barik li fihi, wakhluf 'alayya kulla gha'ibatin li bikhayр.",
    trans: "O Allah, make me content with what You have provided for me, bless it for me, and replace for me every absent thing I have with something better.",
    ref: "Hakim 1/510, authenticated" },
];

// ── PROPHETS' DUAS FROM QURAN ────────────────────────────────────────────────
const PROPHET_DUAS = [
  { id: "p1", prophet: "Prophet Ibrahim (AS)", icon: "🕌", color: P.peach,
    title: "Dua for Himself, Parents & Believers",
    arabic: "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
    translit: "Rabbana-ghfir li wa liwalidayya wa lil-mu'minina yawma yaqumul-hisab.",
    trans: "Our Lord, forgive me and my parents and the believers the Day the account is established.",
    ref: "Al-Quran 14:41", lesson: "Ibrahim AS taught us to always include our parents in our duas." },
  { id: "p2", prophet: "Prophet Ibrahim (AS)", icon: "🕌", color: P.peach,
    title: "Dua for Righteousness & Acceptance",
    arabic: "رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ",
    translit: "Rabbana taqabbal minna, innaka antas-sami'ul-'alim.",
    trans: "Our Lord, accept from us. Indeed, You are the Hearing, the Knowing.",
    ref: "Al-Quran 2:127", lesson: "Said by Ibrahim and Ismail AS while building the Ka'bah — the greatest act of worship." },
  { id: "p3", prophet: "Prophet Musa (AS)", icon: "⚡", color: P.mint,
    title: "Dua for Help & Guidance",
    arabic: "رَبِّ اشْرَحْ لِي صَدْرِي ❋ وَيَسِّرْ لِي أَمْرِي ❋ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ❋ يَفْقَهُوا قَوْلِي",
    translit: "Rabbi-shrah li sadri. Wa yassir li amri. Wahlul 'uqdatam-min lisani. Yafqahu qawli.",
    trans: "My Lord, expand for me my chest, and ease for me my task, and untie the knot from my tongue, that they may understand my speech.",
    ref: "Al-Quran 20:25-28", lesson: "Musa AS made this dua before facing Fir'awn — recite before any difficult speech, presentation or conversation." },
  { id: "p4", prophet: "Prophet Musa (AS)", icon: "⚡", color: P.mint,
    title: "Dua of Need & Humility",
    arabic: "رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",
    translit: "Rabbi inni lima anzalta ilayya min khayrin faqir.",
    trans: "My Lord, indeed I am in need of whatever good You send down to me.",
    ref: "Al-Quran 28:24", lesson: "Musa AS said this when he was alone, poor and helpless. Moments later, his entire life changed. Never underestimate a humble dua." },
  { id: "p5", prophet: "Prophet Yunus (AS)", icon: "🐋", color: P.sky,
    title: "Dua from the Darkness",
    arabic: "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",
    translit: "La ilaha illa anta subhanaka inni kuntu minaz-zalimin.",
    trans: "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.",
    ref: "Al-Quran 21:87", lesson: "Said from inside the whale in 3 layers of darkness. Allah says: 'And thus We save the believers.' The most powerful dua in moments of despair." },
  { id: "p6", prophet: "Prophet Ayyub (AS)", icon: "🌿", color: P.mint,
    title: "Dua During Long Suffering",
    arabic: "أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ",
    translit: "Anni massaniyad-durru wa anta arhamur-rahimin.",
    trans: "Indeed, adversity has touched me, and You are the Most Merciful of the merciful.",
    ref: "Al-Quran 21:83", lesson: "After 18 years of illness and hardship, Allah responded: 'So We responded to him and removed what afflicted him.' Never lose hope." },
  { id: "p7", prophet: "Prophet Zakariyya (AS)", icon: "🤲", color: P.lavender,
    title: "Dua for a Righteous Child",
    arabic: "رَبِّ هَبْ لِي مِن لَّدُنكَ ذُرِّيَّةً طَيِّبَةً ۖ إِنَّكَ سَمِيعُ الدُّعَاءِ",
    translit: "Rabbi hab li mil-ladunka dhurriyyatan tayyibah, innaka sami'ud-du'a.",
    trans: "My Lord, grant me from Yourself a good offspring. Indeed, You are the Hearer of supplication.",
    ref: "Al-Quran 3:38", lesson: "Zakariyya AS was very old and his wife was barren — yet he asked. Allah gave him Yahya (John the Baptist). Ask even when it seems impossible." },
  { id: "p8", prophet: "Prophet Adam (AS)", icon: "🌱", color: P.mint,
    title: "Dua of Repentance",
    arabic: "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
    translit: "Rabbana zalamna anfusana wa illam taghfir lana wa tarhamna lanakunanna minal-khasirin.",
    trans: "Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.",
    ref: "Al-Quran 7:23", lesson: "The first dua of repentance on earth — Adam and Hawwa AS taught us to admit our wrongs and run to Allah, not away from Him." },
  { id: "p9", prophet: "Prophet Sulayman (AS)", icon: "👑", color: P.yellow,
    title: "Dua for Gratitude",
    arabic: "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ",
    translit: "Rabbi awzi'ni an ashkura ni'matakal-lati an'amta 'alayya wa 'ala walidayya wa an a'mala salihan tardahu wa adkhilni birahmatika fi 'ibadikassalihin.",
    trans: "My Lord, enable me to be grateful for Your favor which You have bestowed upon me and upon my parents and to do righteousness of which You approve. And admit me by Your mercy into the ranks of Your righteous servants.",
    ref: "Al-Quran 27:19", lesson: "The wealthiest and most powerful king who ever lived still begged Allah for gratitude and righteousness — not more power." },
  { id: "p10", prophet: "Prophet Muhammad ﷺ", icon: "🌹", color: P.rose,
    title: "Dua for the Best in Both Worlds",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    translit: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar.",
    trans: "Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the punishment of the Fire.",
    ref: "Al-Quran 2:201 | Sahih al-Bukhari 6389", lesson: "The Prophet ﷺ used to say this dua the most. It covers everything — health, wealth, family, success and Jannah in one sentence." },
];

// ── SUNNAH PRAYERS DATA ──────────────────────────────────────────────────────
const SUNNAH_PRAYERS = [
  { id: "s1", name: "2 Rak'ah Before Fajr", when: "Before Fajr Fard", rakat: "2",
    icon: "🌄", color: P.peach, importance: "HIGHEST",
    hadith: "The Prophet ﷺ said: 'The two rak'ahs of Fajr are better than the world and everything in it.'",
    ref: "Sahih Muslim 725",
    benefit: "Better than the entire world and all it contains. The Prophet ﷺ NEVER missed these — not even while travelling.",
    tip: "Pray these 2 rak'ahs at home before leaving for Fajr. Keep them light and quick." },
  { id: "s2", name: "4 Rak'ah Before Dhuhr", when: "Before Dhuhr Fard", rakat: "4",
    icon: "🌞", color: P.yellow, importance: "HIGH",
    hadith: "The Prophet ﷺ used to pray 4 rak'ahs before Dhuhr without break.",
    ref: "Tirmidhi 427, Abu Dawud 1253",
    benefit: "Gates of heaven are opened at Dhuhr time. These rak'ahs are prayed at the best time of day.",
    tip: "Pray 4 continuous rak'ahs with one salaam, or 2+2. Recite longer surahs." },
  { id: "s3", name: "2 Rak'ah After Dhuhr", when: "After Dhuhr Fard", rakat: "2",
    icon: "🌤️", color: P.mint, importance: "HIGH",
    hadith: "'Whoever prays 4 before Dhuhr and 4 after, Allah will make the Fire forbidden for him.'",
    ref: "Abu Dawud 1269, Tirmidhi 428",
    benefit: "Combining the before and after Dhuhr Sunnah creates a shield from the Fire.",
    tip: "Pray these immediately after Dhuhr Fard before leaving the prayer area." },
  { id: "s4", name: "4 Rak'ah Before Asr", when: "Before Asr Fard", rakat: "4",
    icon: "☁️", color: P.sky, importance: "MEDIUM",
    hadith: "The Prophet ﷺ said: 'May Allah have mercy on the one who prays 4 rak'ahs before Asr.'",
    ref: "Abu Dawud 1271, Tirmidhi 430",
    benefit: "The Prophet ﷺ made a special du'a for those who pray before Asr — an act of love from him ﷺ.",
    tip: "Many people miss this. Praying it consistently earns special mercy." },
  { id: "s5", name: "2 Rak'ah After Maghrib", when: "After Maghrib Fard", rakat: "2",
    icon: "🌇", color: P.peach, importance: "HIGH",
    hadith: "The Prophet ﷺ never missed the 2 rak'ahs after Maghrib.",
    ref: "Sahih al-Bukhari 1180",
    benefit: "A house of gold is built for you in Jannah for every prayer you guard. The Prophet ﷺ was consistent on these.",
    tip: "Pray immediately after Maghrib Fard. You can pray at home or in the masjid." },
  { id: "s6", name: "2 Rak'ah After Isha", when: "After Isha Fard", rakat: "2",
    icon: "🌃", color: P.lavender, importance: "HIGH",
    hadith: "The Prophet ﷺ consistently prayed 2 rak'ahs after Isha.",
    ref: "Sahih al-Bukhari 1165",
    benefit: "Closes the day with worship. Combined with Witr, it completes the night perfectly.",
    tip: "Pray these before Witr to complete your night Sunnah." },
  { id: "s7", name: "Witr Prayer", when: "After Isha (Last prayer of night)", rakat: "1, 3, 5, 7, or 9",
    icon: "⭐", color: P.rose, importance: "WAJIB (Obligatory for Hanafi)",
    hadith: "The Prophet ﷺ said: 'Allah is Witr (Odd) and He loves what is odd. Pray Witr, O people of the Quran.'",
    ref: "Abu Dawud 1416, Tirmidhi 453",
    benefit: "Witr is the seal of night prayers. The Prophet ﷺ never missed it, even while travelling on his camel.",
    tip: "Minimum is 1 rak'ah. Best is 3 with Dua al-Qunoot. Pray it last before sleeping." },
  { id: "s8", name: "Tahajjud — Night Prayer", when: "Last third of the night", rakat: "2 to 12",
    icon: "🌙", color: P.lavender, importance: "HIGHLY RECOMMENDED",
    hadith: "Allah descends every night to the lowest heaven and says: 'Who is calling upon Me that I may answer? Who is asking of Me that I may give? Who is seeking forgiveness that I may forgive?'",
    ref: "Sahih al-Bukhari 1145, Muslim 758",
    benefit: "The MOST powerful time for duas to be answered. The Prophet ﷺ said people who pray Tahajjud will enter Jannah in peace.",
    tip: "Wake up 1 hour before Fajr. Even 2 rak'ahs is Tahajjud. Start small — consistency over quantity." },
  { id: "s9", name: "Salatul Duha (Chasht)", when: "After sunrise until before Dhuhr", rakat: "2 to 12",
    icon: "☀️", color: P.yellow, importance: "RECOMMENDED",
    hadith: "The Prophet ﷺ said: 'In the morning, charity is due on every joint of your body. Every tasbih is charity. And two rak'ahs of Duha suffices for all of this.'",
    ref: "Sahih Muslim 720",
    benefit: "Replaces the charity due on 360 joints of your body. Opens doors of provision and barakah in your day.",
    tip: "Pray minimum 2, best 4-8 rak'ahs about 15-20 mins after sunrise. Excellent for rizq." },
  { id: "s10", name: "Tahiyyatul Masjid", when: "Upon entering any Masjid", rakat: "2",
    icon: "🕌", color: P.mint, importance: "RECOMMENDED",
    hadith: "The Prophet ﷺ said: 'When any of you enters the Masjid, let him not sit until he has prayed 2 rak'ahs.'",
    ref: "Sahih al-Bukhari 1163",
    benefit: "A greeting to the House of Allah. Shows respect and love for the masjid.",
    tip: "Pray these 2 rak'ahs before sitting, even if the imam is giving khutbah (on Friday, you still pray)." },
];

const CATEGORIES = [...new Set(DUAS.map(d => d.cat))];

const CHECKLIST_ITEMS = [
  { id: "c1", label: "Fajr Prayer (Fard)", icon: "🌄", time: "Dawn", type: "fard" },
  { id: "c2", label: "2 Sunnah Before Fajr", icon: "🌅", time: "Before Fajr", type: "sunnah" },
  { id: "c3", label: "Morning Adhkar", icon: "☀️", time: "After Fajr", type: "dhikr" },
  { id: "c4", label: "Quran after Fajr", icon: "📖", time: "After Fajr", type: "quran" },
  { id: "c5", label: "Salatul Duha (2+ rak'ah)", icon: "🌤️", time: "Mid-Morning", type: "sunnah" },
  { id: "c6", label: "4 Sunnah Before Dhuhr", icon: "🌞", time: "Before Dhuhr", type: "sunnah" },
  { id: "c7", label: "Dhuhr Prayer (Fard)", icon: "🕐", time: "Midday", type: "fard" },
  { id: "c8", label: "2 Sunnah After Dhuhr", icon: "🌿", time: "After Dhuhr", type: "sunnah" },
  { id: "c9", label: "Asr Prayer (Fard)", icon: "🌤️", time: "Afternoon", type: "fard" },
  { id: "c10", label: "Maghrib Prayer (Fard)", icon: "🌇", time: "Sunset", type: "fard" },
  { id: "c11", label: "2 Sunnah After Maghrib", icon: "🌸", time: "After Maghrib", type: "sunnah" },
  { id: "c12", label: "Quran after Maghrib", icon: "📖", time: "After Maghrib", type: "quran" },
  { id: "c13", label: "Evening Adhkar", icon: "🌙", time: "Evening", type: "dhikr" },
  { id: "c14", label: "Isha Prayer (Fard)", icon: "🌃", time: "Night", type: "fard" },
  { id: "c15", label: "2 Sunnah After Isha", icon: "✨", time: "After Isha", type: "sunnah" },
  { id: "c16", label: "Witr Prayer", icon: "⭐", time: "Before Bed", type: "wajib" },
  { id: "c17", label: "Surah Al-Mulk", icon: "📿", time: "Before Bed", type: "quran" },
  { id: "c18", label: "Amana Rasool (2:285-286)", icon: "🤲", time: "Before Bed", type: "quran" },
  { id: "c19", label: "Tasbeeh 33-33-34", icon: "💫", time: "Before Bed", type: "dhikr" },
];

const PRAYER_KEYS = [
  { name: "Fajr",    key: "Fajr",    icon: "🌄", color: P.peach    },
  { name: "Dhuhr",   key: "Dhuhr",   icon: "🌞", color: P.yellow   },
  { name: "Asr",     key: "Asr",     icon: "🌤️", color: P.sky      },
  { name: "Maghrib", key: "Maghrib", icon: "🌇", color: P.peach    },
  { name: "Isha",    key: "Isha",    icon: "🌃", color: P.lavender },
];

const REMINDERS_DEFAULT = [
  { id: "r1", label: "Quran After Fajr", icon: "📖", time: "06:00", enabled: true, color: P.mint },
  { id: "r2", label: "Morning Adhkar", icon: "☀️", time: "06:15", enabled: true, color: P.peach },
  { id: "r3", label: "Quran After Maghrib", icon: "📖", time: "19:00", enabled: true, color: P.sky },
  { id: "r4", label: "Evening Adhkar", icon: "🌙", time: "19:15", enabled: true, color: P.lavender },
  { id: "r5", label: "Surah Al-Mulk", icon: "📿", time: "21:30", enabled: true, color: P.rose },
  { id: "r6", label: "Amana Rasool", icon: "🤲", time: "21:45", enabled: false, color: P.mint },
  { id: "r7", label: "Tasbeeh Before Bed", icon: "💫", time: "22:00", enabled: true, color: P.peach },
  { id: "r8", label: "Fajr Reminder", icon: "🌄", time: "05:00", enabled: false, color: P.sky },
];

// ── COMPONENT ─────────────────────────────────────────────────────────────────
export default function NoorDuas() {
  const [tab, setTab] = useState("home");
  const [selCat, setSelCat] = useState("All");
  const [openDua, setOpenDua] = useState(null);
  const [favs, setFavs] = useState([1, 9, 34]);
  const [reminders, setReminders] = useState(REMINDERS_DEFAULT);
  const [checked, setChecked] = useState([]);
  const [copied, setCopied] = useState(false);
  const [search, setSearch] = useState("");
  const [showArabic, setShowArabic] = useState(true);
  const [nextPrayer, setNextPrayer] = useState(null);

  // ── Prayer times state ──
  const [prayerTimes, setPrayerTimes] = useState([]);
  const [prayerLoading, setPrayerLoading] = useState(true);
  const [prayerError, setPrayerError] = useState(null);
  const [cityName, setCityName] = useState("");

  // ── Fetch live prayer times on mount ──
  useEffect(() => {
    async function fetchPrayers() {
      setPrayerLoading(true);
      setPrayerError(null);
      try {
        // 1. Get user coordinates
        const pos = await new Promise((res, rej) =>
          navigator.geolocation.getCurrentPosition(res, rej, { timeout: 8000 })
        );
        const { latitude, longitude } = pos.coords;

        // 2. Reverse-geocode to get city name
        try {
          const geoRes = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );
          const geoData = await geoRes.json();
          const city =
            geoData.address?.city ||
            geoData.address?.town ||
            geoData.address?.village ||
            geoData.address?.county ||
            "";
          const country = geoData.address?.country_code?.toUpperCase() || "";
          setCityName(city ? `${city}, ${country}` : "Your Location");
        } catch {
          setCityName("Your Location");
        }

        // 3. Fetch prayer times from Aladhan API
        const today = new Date();
        const dd = String(today.getDate()).padStart(2, "0");
        const mm = String(today.getMonth() + 1).padStart(2, "0");
        const yyyy = today.getFullYear();
        const apiUrl = `https://api.aladhan.com/v1/timings/${dd}-${mm}-${yyyy}?latitude=${latitude}&longitude=${longitude}&method=2`;
        const res = await fetch(apiUrl);
        const data = await res.json();
        const timings = data.data.timings;

        const built = PRAYER_KEYS.map(p => ({
          ...p,
          time: timings[p.key]?.slice(0, 5) ?? "--:--",
        }));
        setPrayerTimes(built);

        // 4. Work out the next prayer based on current local time
        const nowMins = today.getHours() * 60 + today.getMinutes();
        const idx = built.findIndex(p => {
          const [h, m] = p.time.split(":").map(Number);
          return h * 60 + m > nowMins;
        });
        setNextPrayer(idx === -1 ? 0 : idx); // wrap to Fajr if past Isha
      } catch (err) {
        // Geolocation denied or API failed — fallback to manual entry prompt
        setPrayerError(err.code === 1 ? "location_denied" : "api_error");
        // Still show placeholder structure
        setPrayerTimes(PRAYER_KEYS.map(p => ({ ...p, time: "--:--" })));
        setNextPrayer(0);
      } finally {
        setPrayerLoading(false);
      }
    }
    fetchPrayers();
  }, []);

  const toggleFav = (id) => setFavs(p => p.includes(id) ? p.filter(f => f !== id) : [...p, id]);
  const toggleCheck = (id) => setChecked(p => p.includes(id) ? p.filter(c => c !== id) : [...p, id]);
  const toggleReminder = (id) => setReminders(p => p.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));

  const allCats = ["All", ...CATEGORIES];
  const filteredDuas = DUAS.filter(d => {
    const matchCat = selCat === "All" || d.cat === selCat;
    const matchSearch = !search || d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.trans.toLowerCase().includes(search.toLowerCase()) || d.cat.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const copy = (text) => { navigator.clipboard?.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1800); };

  const date = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

  return (
    <div style={{ background: P.bg, minHeight: "100vh", maxWidth: 430, margin: "0 auto",
      fontFamily: "'Georgia', 'Palatino Linotype', serif", color: P.text,
      position: "relative", paddingBottom: 88, overflowX: "hidden" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Lato:wght@300;400;700&display=swap');
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { width: 0; height: 0; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideUp { from { transform:translateY(100%); } to { transform:translateY(0); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:.6; } }
        .dua-card:active { transform: scale(0.98); }
        .cat-chip:active { transform: scale(0.95); }
        .nav-item:active { transform: scale(0.9); }
        .fab:active { transform: scale(0.95); }
        .section-anim { animation: fadeUp 0.4s ease both; }
      `}</style>

      {/* ── HEADER ── */}
      <div style={{ background: GR.header, padding: "20px 20px 18px", position: "sticky",
        top: 0, zIndex: 50, boxShadow: "0 4px 20px rgba(236,72,153,0.25)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700,
              color: "#fff", letterSpacing: 0.5, textShadow: "0 1px 8px rgba(0,0,0,0.15)" }}>
              نُور Noor Duas
            </div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.82)", marginTop: 2, fontFamily: "'Lato', sans-serif", letterSpacing: 0.8 }}>
              {date}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.7)", fontFamily: "'Lato',sans-serif" }}>
              {cityName || "Locating…"}
            </div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, fontFamily: "monospace" }}>
              {prayerLoading
                ? "⏳ Loading…"
                : nextPrayer !== null && prayerTimes[nextPrayer]
                  ? `${prayerTimes[nextPrayer].icon} ${prayerTimes[nextPrayer].name} · ${prayerTimes[nextPrayer].time}`
                  : "🕌 Prayers"}
            </div>
          </div>
        </div>
        <div style={{ textAlign: "center", marginTop: 10, fontSize: 15, color: "rgba(255,255,255,0.95)",
          fontFamily: "'Playfair Display', serif", direction: "rtl", letterSpacing: 1 }}>
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </div>
      </div>

      {/* ── PAGES ── */}
      {tab === "home" && <HomePage duas={DUAS} favs={favs} toggleFav={toggleFav} setOpenDua={setOpenDua}
        nextPrayer={nextPrayer} setTab={setTab}
        prayerTimes={prayerTimes} prayerLoading={prayerLoading} prayerError={prayerError} cityName={cityName} />}
      {tab === "duas" && <DuasPage duas={filteredDuas} allDuas={DUAS} allCats={allCats} selCat={selCat} setSelCat={setSelCat}
        search={search} setSearch={setSearch} favs={favs} toggleFav={toggleFav} setOpenDua={setOpenDua} />}
      {tab === "occasional" && <OccasionalPage duas={DUAS} favs={favs} toggleFav={toggleFav} setOpenDua={setOpenDua} />}
      {tab === "sunnah" && <SunnahPage />}
      {tab === "prophets" && <ProphetsPage />}
      {tab === "reminders" && <RemindersPage reminders={reminders} setReminders={setReminders} />}
      {tab === "checklist" && <ChecklistPage items={CHECKLIST_ITEMS} checked={checked} toggleCheck={toggleCheck} />}

      {/* ── DUA MODAL ── */}
      {openDua && <DuaModal dua={openDua} onClose={() => setOpenDua(null)}
        isFav={favs.includes(openDua.id)} toggleFav={toggleFav} copy={copy} copied={copied} />}

      {/* ── BOTTOM NAV ── */}
      <BottomNav tab={tab} setTab={setTab} />
    </div>
  );
}

// ── HOME PAGE ─────────────────────────────────────────────────────────────────
function HomePage({ duas, favs, toggleFav, setOpenDua, nextPrayer, setTab, prayerTimes, prayerLoading, prayerError, cityName }) {
  return (
    <div style={{ padding: "16px 16px 0" }}>
      {/* Prayer Times */}
      <SectionTitle>🕌 Prayer Times {cityName ? `— ${cityName}` : ""}</SectionTitle>

      {/* Error banner */}
      {prayerError && (
        <div style={{ background: P.peach, borderRadius: 14, padding: "12px 14px", marginBottom: 12,
          border: `1px solid ${P.border}`, display: "flex", gap: 8, alignItems: "flex-start" }}>
          <span style={{ fontSize: 18 }}>📍</span>
          <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 13, color: P.textMid, lineHeight: 1.5 }}>
            {prayerError === "location_denied"
              ? "Location access was denied. Please allow location permission to see accurate prayer times for your city."
              : "Could not load prayer times. Please check your internet connection and reload."}
          </div>
        </div>
      )}

      <div style={{ background: P.bgCard, borderRadius: 20, overflow: "hidden",
        boxShadow: `0 4px 20px ${P.shadow}`, border: `1px solid ${P.border}` }}>
        {prayerLoading
          ? [0,1,2,3,4].map(i => (
              <div key={i} style={{ display: "flex", alignItems: "center", padding: "13px 16px",
                borderBottom: i < 4 ? `1px solid ${P.border}` : "none" }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: P.rose, marginRight: 12 }} />
                <div style={{ flex: 1, height: 14, borderRadius: 6, background: P.rose, maxWidth: 80 }} />
                <div style={{ width: 52, height: 14, borderRadius: 6, background: P.rose }} />
              </div>
            ))
          : prayerTimes.map((p, i) => (
              <div key={p.name} style={{ display: "flex", alignItems: "center", padding: "13px 16px",
                borderBottom: i < 4 ? `1px solid ${P.border}` : "none",
                background: i === nextPrayer ? `linear-gradient(90deg,${P.rose} 0%,transparent 100%)` : "transparent" }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: p.color,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, marginRight: 12 }}>
                  {p.icon}
                </div>
                <span style={{ flex: 1, fontFamily: "'Lato',sans-serif", fontWeight: 600, fontSize: 14, color: P.text }}>{p.name}</span>
                {i === nextPrayer && (
                  <span style={{ background: P.pink2, color: "#fff", fontSize: 9, fontWeight: 700,
                    padding: "2px 8px", borderRadius: 10, marginRight: 8, letterSpacing: 0.5 }}>NEXT</span>
                )}
                <span style={{ fontFamily: "monospace", fontWeight: 700,
                  color: p.time === "--:--" ? P.textLight : P.pink3, fontSize: 15 }}>
                  {p.time}
                </span>
              </div>
            ))
        }
      </div>

      {/* Dua of Day */}
      <SectionTitle>✨ Dua of the Day</SectionTitle>
      <div className="dua-card" onClick={() => setOpenDua(duas[0])} style={{ background: GR.card,
        borderRadius: 20, padding: 18, border: `1.5px solid ${P.border}`,
        boxShadow: `0 6px 24px ${P.shadow}`, cursor: "pointer", transition: "transform 0.15s" }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontSize: 24 }}>{duas[0].icon}</span>
          <div>
            <div style={{ fontSize: 10, color: P.pink3, fontFamily: "'Lato',sans-serif",
              fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase" }}>{duas[0].cat}</div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 16, color: P.text }}>{duas[0].title}</div>
          </div>
        </div>
        <div style={{ fontSize: 18, color: P.pink3, direction: "rtl", textAlign: "right",
          lineHeight: 2, fontFamily: "'Georgia',serif", background: P.rose, padding: "10px 14px",
          borderRadius: 12, marginBottom: 10 }}>{duas[0].arabic}</div>
        <div style={{ fontSize: 13, color: P.textMid, fontStyle: "italic", lineHeight: 1.6, fontFamily: "'Lato',sans-serif" }}>{duas[0].trans}</div>
      </div>

      {/* Quick Access */}
      <SectionTitle>⚡ Quick Access</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
        {[
          { label: "All Duas", icon: "📖", color: P.rose, tab: "duas" },
          { label: "Sunnah Prayers", icon: "🌹", color: P.peach, tab: "sunnah" },
          { label: "Prophets' Duas", icon: "⭐", color: P.lavender, tab: "prophets" },
          { label: "Occasional Duas", icon: "🌸", color: P.mint, tab: "occasional" },
          { label: "Reminders", icon: "🔔", color: P.sky, tab: "reminders" },
          { label: "Daily Checklist", icon: "✅", color: P.yellow, tab: "checklist" },
        ].map(item => (
          <div key={item.tab} className="dua-card" onClick={() => setTab(item.tab)}
            style={{ background: item.color, borderRadius: 16, padding: "14px",
              cursor: "pointer", transition: "transform 0.15s",
              border: `1px solid ${P.border}`, display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ fontSize: 24 }}>{item.icon}</div>
            <div style={{ fontFamily: "'Lato',sans-serif", fontWeight: 700, fontSize: 13, color: P.text }}>
              {item.label}
            </div>
          </div>
        ))}
      </div>

      {/* Dhikr Row */}
      <SectionTitle>💎 Daily Dhikr</SectionTitle>
      <div style={{ display: "flex", gap: 10, marginBottom: 24, overflowX: "auto" }}>
        {[
          { ar: "سُبْحَانَ اللَّهِ", en: "SubhanAllah", col: P.mint },
          { ar: "الْحَمْدُ لِلَّهِ", en: "Alhamdulillah", col: P.peach },
          { ar: "اللَّهُ أَكْبَرُ", en: "Allahu Akbar", col: P.lavender },
          { ar: "لَا إِلَهَ إِلَّا اللَّه", en: "La ilaha illAllah", col: P.sky },
        ].map(d => (
          <div key={d.en} style={{ flex: "0 0 auto", background: d.col, borderRadius: 14,
            padding: "12px 14px", textAlign: "center", minWidth: 100, border: `1px solid ${P.border}` }}>
            <div style={{ fontSize: 13, color: P.pink3, direction: "rtl", marginBottom: 4, lineHeight: 1.6 }}>{d.ar}</div>
            <div style={{ fontSize: 10, color: P.textMid, fontFamily: "'Lato',sans-serif", fontWeight: 600 }}>{d.en}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── DUAS PAGE ─────────────────────────────────────────────────────────────────
function DuasPage({ duas, allDuas, allCats, selCat, setSelCat, search, setSearch, favs, toggleFav, setOpenDua }) {
  return (
    <div style={{ padding: "16px 16px 0" }}>
      {/* Search */}
      <div style={{ position: "relative", marginBottom: 14 }}>
        <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>🔍</span>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search duas…"
          style={{ width: "100%", padding: "11px 14px 11px 40px", borderRadius: 14,
            border: `1.5px solid ${P.border}`, background: P.bgCard, fontFamily: "'Lato',sans-serif",
            fontSize: 14, color: P.text, outline: "none" }} />
      </div>

      {/* Category chips */}
      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 6, marginBottom: 14, scrollbarWidth: "none" }}>
        {allCats.map(cat => (
          <button key={cat} className="cat-chip" onClick={() => setSelCat(cat)}
            style={{ padding: "7px 14px", borderRadius: 20, fontSize: 11, fontWeight: 700,
              fontFamily: "'Lato',sans-serif", border: `1.5px solid ${selCat === cat ? P.pink3 : P.border}`,
              background: selCat === cat ? GR.pink : P.bgCard,
              color: selCat === cat ? "#fff" : P.textMid, cursor: "pointer", whiteSpace: "nowrap",
              transition: "all 0.18s", letterSpacing: 0.3 }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Count */}
      <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 12, color: P.textLight, marginBottom: 12, fontWeight: 600 }}>
        {duas.length} duas found
      </div>

      {/* Dua cards */}
      {duas.map((dua, i) => (
        <DuaCard key={dua.id} dua={dua} isFav={favs.includes(dua.id)} toggleFav={toggleFav}
          onOpen={() => setOpenDua(dua)} delay={i} />
      ))}
    </div>
  );
}

// ── OCCASIONAL PAGE ───────────────────────────────────────────────────────────
function OccasionalPage({ duas, favs, toggleFav, setOpenDua }) {
  const occasional = duas.filter(d =>
    d.cat === "Special Duas" || d.cat === "Tragedy & Loss" ||
    d.cat === "Occasional" || d.cat === "Sneezing" ||
    d.cat === "Weather & Nature" || d.cat === "Travel & Vehicle" ||
    d.cat === "Toilet Etiquette" || d.cat === "Health & Healing" ||
    d.cat === "Home & Going Out"
  );
  const byCategory = {};
  occasional.forEach(d => {
    if (!byCategory[d.cat]) byCategory[d.cat] = [];
    byCategory[d.cat].push(d);
  });
  return (
    <div style={{ padding: "16px 16px 0" }}>
      <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 700,
        color: P.text, marginBottom: 4 }}>Occasional Duas</div>
      <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 13, color: P.textLight, marginBottom: 16 }}>
        Duas for specific situations in daily life
      </div>

      {/* Featured Special Duas banner */}
      <div style={{ background: GR.pink, borderRadius: 18, padding: "14px 16px", marginBottom: 20,
        boxShadow: `0 4px 16px ${P.shadow}` }}>
        <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 11, fontWeight: 700,
          color: "rgba(255,255,255,0.85)", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 8 }}>
          ✨ Featured — Complete Recitations
        </div>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", scrollbarWidth: "none" }}>
          {duas.filter(d => d.cat === "Special Duas").map(d => (
            <div key={d.id} onClick={() => setOpenDua(d)}
              style={{ flex: "0 0 auto", background: "rgba(255,255,255,0.22)", borderRadius: 14,
                padding: "10px 14px", cursor: "pointer", minWidth: 140, backdropFilter: "blur(4px)",
                border: "1px solid rgba(255,255,255,0.35)" }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>{d.icon}</div>
              <div style={{ fontFamily: "'Lato',sans-serif", fontWeight: 700, fontSize: 12,
                color: "#fff", lineHeight: 1.3 }}>{d.title.split("—")[0].trim()}</div>
            </div>
          ))}
        </div>
      </div>
      {Object.entries(byCategory).map(([cat, ds]) => (
        <div key={cat} style={{ marginBottom: 20 }}>
          <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 11, fontWeight: 700,
            color: P.pink3, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 10,
            paddingLeft: 4, borderLeft: `3px solid ${P.pink2}`, paddingLeft: 8 }}>
            {cat}
          </div>
          {ds.map((dua, i) => (
            <DuaCard key={dua.id} dua={dua} isFav={favs.includes(dua.id)} toggleFav={toggleFav}
              onOpen={() => setOpenDua(dua)} delay={i} />
          ))}
        </div>
      ))}
    </div>
  );
}

// ── CHECKLIST PAGE ────────────────────────────────────────────────────────────
function ChecklistPage({ items, checked, toggleCheck }) {
  const done = checked.length;
  const pct = Math.round((done / items.length) * 100);
  const typeBg = { fard: "#FFD6C0", sunnah: P.rose, dhikr: P.mint, quran: P.lavender, wajib: P.sky };
  const typeLabel = { fard: "Fard", sunnah: "Sunnah", dhikr: "Dhikr", quran: "Quran", wajib: "Wajib" };
  const typeColor = { fard: "#C2410C", sunnah: "#BE185D", dhikr: "#065F46", quran: "#5B21B6", wajib: "#1E40AF" };
  return (
    <div style={{ padding: "16px 16px 0" }}>
      <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 700, color: P.text, marginBottom: 4 }}>
        ✅ Daily Worship Checklist
      </div>
      <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 13, color: P.textLight, marginBottom: 16 }}>
        Track your Fard, Sunnah, Dhikr & Quran for today
      </div>
      {/* Legend */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
        {Object.entries(typeLabel).map(([k, v]) => (
          <span key={k} style={{ background: typeBg[k], color: typeColor[k], fontSize: 10,
            fontFamily: "'Lato',sans-serif", fontWeight: 700, padding: "3px 8px", borderRadius: 8 }}>
            {v}
          </span>
        ))}
      </div>
      {/* Progress */}
      <div style={{ background: P.bgCard, borderRadius: 18, padding: "16px 18px", marginBottom: 20,
        border: `1px solid ${P.border}`, boxShadow: `0 4px 16px ${P.shadow}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontFamily: "'Lato',sans-serif", fontWeight: 700, fontSize: 14, color: P.text }}>
            Today's Progress
          </div>
          <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 20, color: P.pink3 }}>
            {done}/{items.length}
          </div>
        </div>
        <div style={{ background: P.border, borderRadius: 8, height: 10, overflow: "hidden" }}>
          <div style={{ height: "100%", borderRadius: 8, background: GR.pink, width: `${pct}%`, transition: "width 0.4s ease" }} />
        </div>
        <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 12, color: P.textLight, marginTop: 6 }}>
          {pct === 100 ? "🎉 MashaAllah! Full day of worship completed!" : pct >= 50 ? `${pct}% done — keep going! 💪` : `${pct}% — every act counts, start anywhere!`}
        </div>
      </div>
      {items.map((item) => {
        const isDone = checked.includes(item.id);
        return (
          <div key={item.id} className="dua-card" onClick={() => toggleCheck(item.id)}
            style={{ background: isDone ? P.mint : P.bgCard, borderRadius: 16,
              border: `1.5px solid ${isDone ? "#A8E8CC" : P.border}`, padding: "12px 16px",
              marginBottom: 10, display: "flex", alignItems: "center", gap: 12,
              cursor: "pointer", transition: "all 0.2s", boxShadow: `0 2px 10px ${P.shadow}` }}>
            <div style={{ width: 26, height: 26, borderRadius: 13,
              border: `2px solid ${isDone ? "#5BBE9A" : P.pink2}`,
              background: isDone ? "#5BBE9A" : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0, transition: "all 0.2s" }}>
              {isDone && <span style={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>✓</span>}
            </div>
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                <div style={{ fontFamily: "'Lato',sans-serif", fontWeight: 700, fontSize: 14,
                  color: P.text, textDecoration: isDone ? "line-through" : "none", opacity: isDone ? 0.6 : 1 }}>
                  {item.label}
                </div>
                {item.type && (
                  <span style={{ background: typeBg[item.type], color: typeColor[item.type],
                    fontSize: 9, fontFamily: "'Lato',sans-serif", fontWeight: 700,
                    padding: "2px 6px", borderRadius: 6 }}>
                    {typeLabel[item.type]}
                  </span>
                )}
              </div>
              <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 11, color: P.textLight }}>
                {item.time}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── DUA CARD ──────────────────────────────────────────────────────────────────
function DuaCard({ dua, isFav, toggleFav, onOpen, delay }) {
  return (
    <div className="dua-card section-anim" onClick={onOpen}
      style={{ background: P.bgCard, borderRadius: 18, border: `1px solid ${P.border}`,
        padding: "15px 16px", marginBottom: 12, cursor: "pointer",
        boxShadow: `0 3px 14px ${P.shadow}`, transition: "transform 0.15s",
        animationDelay: `${(delay || 0) * 0.04}s` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center", flex: 1 }}>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: dua.color,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
            {dua.icon}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 10, color: P.pink3, fontFamily: "'Lato',sans-serif",
              fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 1 }}>
              {dua.cat}
            </div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 15,
              color: P.text, lineHeight: 1.3 }}>{dua.title}</div>
          </div>
        </div>
        <button onClick={e => { e.stopPropagation(); toggleFav(dua.id); }}
          style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer",
            padding: "0 0 0 8px", flexShrink: 0, color: isFav ? "#F59E0B" : P.border }}>
          {isFav ? "⭐" : "☆"}
        </button>
      </div>
      <div style={{ fontSize: 16, color: P.pink3, direction: "rtl", textAlign: "right",
        lineHeight: 1.9, fontFamily: "'Georgia',serif", marginTop: 10, marginBottom: 6,
        background: P.rose, padding: "8px 12px", borderRadius: 10 }}>
        {dua.arabic}
      </div>
      <div style={{ fontSize: 12, color: P.textMid, fontStyle: "italic", lineHeight: 1.6,
        fontFamily: "'Lato',sans-serif", display: "-webkit-box", WebkitLineClamp: 2,
        WebkitBoxOrient: "vertical", overflow: "hidden" }}>
        {dua.trans}
      </div>
    </div>
  );
}

// ── DUA MODAL ─────────────────────────────────────────────────────────────────
function DuaModal({ dua, onClose, isFav, toggleFav, copy, copied }) {
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(61,31,46,0.55)",
      zIndex: 200, display: "flex", alignItems: "flex-end", backdropFilter: "blur(4px)" }}>
      <div onClick={e => e.stopPropagation()}
        style={{ background: P.bg, borderRadius: "28px 28px 0 0", width: "100%", maxWidth: 430,
          margin: "0 auto", padding: "0 0 32px", maxHeight: "88vh", overflowY: "auto",
          animation: "slideUp 0.32s cubic-bezier(0.34,1.56,0.64,1) both" }}>
        {/* Handle */}
        <div style={{ display: "flex", justifyContent: "center", padding: "14px 0 4px" }}>
          <div style={{ width: 44, height: 5, background: P.border, borderRadius: 3 }} />
        </div>
        {/* Header */}
        <div style={{ background: dua.gradient, padding: "16px 20px 20px", margin: "0 16px",
          borderRadius: 20, marginBottom: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: 11, color: "rgba(61,31,46,0.7)", fontFamily: "'Lato',sans-serif",
                fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 3 }}>
                {dua.cat}
              </div>
              <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 20, color: P.text }}>
                {dua.title}
              </div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button onClick={() => toggleFav(dua.id)}
                style={{ background: "rgba(255,255,255,0.7)", border: "none", width: 36, height: 36,
                  borderRadius: 10, cursor: "pointer", fontSize: 16 }}>
                {isFav ? "⭐" : "☆"}
              </button>
              <button onClick={onClose}
                style={{ background: "rgba(255,255,255,0.7)", border: "none", width: 36, height: 36,
                  borderRadius: 10, cursor: "pointer", fontSize: 18, color: P.textMid, fontWeight: 700 }}>
                ✕
              </button>
            </div>
          </div>
        </div>
        <div style={{ padding: "0 16px" }}>
          {/* Arabic */}
          <div style={{ background: P.bgCard, borderRadius: 18, padding: "18px 16px", marginBottom: 14,
            border: `1.5px solid ${P.pink1}`, boxShadow: `0 4px 16px ${P.shadow}` }}>
            <div style={{ fontSize: 10, fontFamily: "'Lato',sans-serif", fontWeight: 700,
              color: P.pink3, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 10 }}>
              Arabic
            </div>
            <div style={{ fontSize: 22, color: P.pink3, direction: "rtl", textAlign: "right",
              lineHeight: 2.1, fontFamily: "'Georgia',serif" }}>
              {dua.arabic}
            </div>
          </div>
          {/* Transliteration */}
          <div style={{ background: P.bgCard, borderRadius: 16, padding: "14px 16px", marginBottom: 12,
            border: `1px solid ${P.border}` }}>
            <div style={{ fontSize: 10, fontFamily: "'Lato',sans-serif", fontWeight: 700,
              color: P.textLight, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 6 }}>
              Transliteration
            </div>
            <div style={{ fontSize: 14, color: P.textMid, fontStyle: "italic", lineHeight: 1.7,
              fontFamily: "'Lato',sans-serif" }}>
              {dua.translit}
            </div>
          </div>
          {/* Translation */}
          <div style={{ background: P.bgCard, borderRadius: 16, padding: "14px 16px", marginBottom: 12,
            border: `1px solid ${P.border}` }}>
            <div style={{ fontSize: 10, fontFamily: "'Lato',sans-serif", fontWeight: 700,
              color: P.textLight, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 6 }}>
              Translation
            </div>
            <div style={{ fontSize: 15, color: P.text, lineHeight: 1.7, fontFamily: "'Lato',sans-serif" }}>
              {dua.trans}
            </div>
          </div>
          {/* Reference */}
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 16 }}>
            <span style={{ fontSize: 14 }}>📚</span>
            <span style={{ fontFamily: "'Lato',sans-serif", fontSize: 12, color: P.textLight, fontStyle: "italic" }}>
              {dua.ref}
            </span>
          </div>
          {/* Actions */}
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => copy(dua.arabic + "\n\n" + dua.translit + "\n\n" + dua.trans)}
              style={{ flex: 1, padding: "13px", borderRadius: 14, border: `1.5px solid ${P.border}`,
                background: P.bgCard, color: P.text, fontSize: 14, cursor: "pointer",
                fontFamily: "'Lato',sans-serif", fontWeight: 700 }}>
              {copied ? "✓ Copied!" : "📋 Copy"}
            </button>
            <button onClick={() => toggleFav(dua.id)}
              style={{ flex: 1, padding: "13px", borderRadius: 14, border: "none",
                background: GR.pink, color: "#fff", fontSize: 14, cursor: "pointer",
                fontFamily: "'Lato',sans-serif", fontWeight: 700 }}>
              {isFav ? "⭐ Saved" : "☆ Save"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── SUNNAH PAGE ───────────────────────────────────────────────────────────────
function SunnahPage() {
  const [selected, setSelected] = useState(null);
  const impColor = { "HIGHEST": "#EC4899", "HIGH": "#F472B6", "MEDIUM": "#F9A8C9",
    "WAJIB (Obligatory for Hanafi)": "#C026D3", "HIGHLY RECOMMENDED": "#7C3AED", "RECOMMENDED": "#10B981" };
  return (
    <div style={{ padding: "16px 16px 0" }}>
      <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, color: P.text, marginBottom: 4 }}>
        🌹 Sunnah & Voluntary Prayers
      </div>
      <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 13, color: P.textLight, marginBottom: 14, lineHeight: 1.6 }}>
        The Prophet ﷺ said: <span style={{ color: P.pink3, fontStyle: "italic" }}>"The nearest a servant comes to his Lord is when he prostrates, so increase in supplication."</span>
      </div>

      {/* Encouragement banner */}
      <div style={{ background: GR.header, borderRadius: 18, padding: "16px", marginBottom: 20,
        boxShadow: `0 4px 20px ${P.shadow}` }}>
        <div style={{ fontSize: 15, color: "#fff", fontFamily: "'Playfair Display',serif",
          fontWeight: 600, marginBottom: 8 }}>💡 Why Pray Sunnah?</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.9)", fontFamily: "'Lato',sans-serif", lineHeight: 1.7 }}>
          On the Day of Judgment, if your Fard prayers are incomplete, Allah will say: <em>"Look to see if My servant has any voluntary prayers."</em> Your Sunnah prayers COMPLETE and PROTECT your Fard prayers.
        </div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginTop: 6, fontFamily: "'Lato',sans-serif" }}>
          Abu Dawud 864, Tirmidhi 413
        </div>
      </div>

      {SUNNAH_PRAYERS.map((s, i) => (
        <div key={s.id} className="dua-card" onClick={() => setSelected(selected === s.id ? null : s.id)}
          style={{ background: P.bgCard, borderRadius: 18, border: `1px solid ${P.border}`,
            marginBottom: 12, overflow: "hidden", boxShadow: `0 3px 14px ${P.shadow}`,
            transition: "all 0.2s", cursor: "pointer" }}>
          {/* Card header */}
          <div style={{ padding: "14px 16px", display: "flex", gap: 12, alignItems: "flex-start" }}>
            <div style={{ width: 44, height: 44, borderRadius: 14, background: s.color,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
              {s.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 6 }}>
                <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 15, color: P.text, flex: 1 }}>
                  {s.name}
                </div>
                <span style={{ background: impColor[s.importance] || P.pink2, color: "#fff",
                  fontSize: 8, fontWeight: 700, padding: "2px 7px", borderRadius: 8,
                  whiteSpace: "nowrap", letterSpacing: 0.3, flexShrink: 0 }}>
                  {s.importance}
                </span>
              </div>
              <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 12, color: P.textLight, marginTop: 2 }}>
                📍 {s.when} · {s.rakat} rak'ah
              </div>
            </div>
          </div>

          {/* Expanded */}
          {selected === s.id && (
            <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${P.border}` }}>
              {/* Hadith */}
              <div style={{ background: P.rose, borderRadius: 12, padding: "12px", margin: "12px 0 10px",
                borderLeft: `3px solid ${P.pink2}` }}>
                <div style={{ fontSize: 10, fontFamily: "'Lato',sans-serif", fontWeight: 700,
                  color: P.pink3, textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>
                  📜 Hadith
                </div>
                <div style={{ fontSize: 13, color: P.text, fontStyle: "italic", lineHeight: 1.7,
                  fontFamily: "'Lato',sans-serif" }}>"{s.hadith}"</div>
                <div style={{ fontSize: 11, color: P.textLight, marginTop: 4 }}>— {s.ref}</div>
              </div>
              {/* Benefit */}
              <div style={{ background: P.mint, borderRadius: 12, padding: "12px", marginBottom: 10 }}>
                <div style={{ fontSize: 10, fontFamily: "'Lato',sans-serif", fontWeight: 700,
                  color: "#059669", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>
                  ✨ Benefit
                </div>
                <div style={{ fontSize: 13, color: P.text, lineHeight: 1.6, fontFamily: "'Lato',sans-serif" }}>
                  {s.benefit}
                </div>
              </div>
              {/* Tip */}
              <div style={{ background: P.lavender, borderRadius: 12, padding: "12px" }}>
                <div style={{ fontSize: 10, fontFamily: "'Lato',sans-serif", fontWeight: 700,
                  color: "#7C3AED", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>
                  💡 How to Pray
                </div>
                <div style={{ fontSize: 13, color: P.text, lineHeight: 1.6, fontFamily: "'Lato',sans-serif" }}>
                  {s.tip}
                </div>
              </div>
            </div>
          )}
          {/* Expand arrow */}
          <div style={{ textAlign: "center", padding: selected === s.id ? "0 0 4px" : "0 0 10px",
            color: P.textLight, fontSize: 12 }}>
            {selected === s.id ? "▲ less" : "▼ see benefits"}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── PROPHETS PAGE ─────────────────────────────────────────────────────────────
function ProphetsPage() {
  const [openP, setOpenP] = useState(null);
  const prophets = [...new Set(PROPHET_DUAS.map(d => d.prophet))];
  return (
    <div style={{ padding: "16px 16px 0" }}>
      <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, color: P.text, marginBottom: 4 }}>
        ⭐ Duas of the Prophets
      </div>
      <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 13, color: P.textLight, marginBottom: 14, lineHeight: 1.6 }}>
        These are the actual words the Prophets of Allah used to call upon Him. Every one of these duas was answered.
      </div>
      {/* Intro card */}
      <div style={{ background: GR.lavender, borderRadius: 18, padding: "14px 16px", marginBottom: 20,
        border: `1px solid ${P.border}` }}>
        <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 14, color: P.text, marginBottom: 6 }}>
          🌟 Why these duas are special
        </div>
        <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 13, color: P.textMid, lineHeight: 1.7 }}>
          These duas were made by the best humans who ever lived, in their most desperate moments. Allah answered every single one of them. When you recite their words, you connect yourself to a chain of divine response spanning thousands of years.
        </div>
      </div>

      {PROPHET_DUAS.map((d, i) => (
        <div key={d.id} className="dua-card" onClick={() => setOpenP(openP === d.id ? null : d.id)}
          style={{ background: P.bgCard, borderRadius: 18, border: `1px solid ${P.border}`,
            marginBottom: 12, overflow: "hidden", boxShadow: `0 3px 14px ${P.shadow}`, cursor: "pointer" }}>
          <div style={{ padding: "14px 16px" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: d.color,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
                {d.icon}
              </div>
              <div>
                <div style={{ fontSize: 10, color: P.pink3, fontFamily: "'Lato',sans-serif",
                  fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>{d.prophet}</div>
                <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 15, color: P.text }}>
                  {d.title}
                </div>
              </div>
            </div>
            <div style={{ fontSize: 17, color: P.pink3, direction: "rtl", textAlign: "right",
              lineHeight: 1.9, fontFamily: "'Georgia',serif", background: P.rose, padding: "10px 12px",
              borderRadius: 10, marginBottom: 8 }}>{d.arabic}</div>
            <div style={{ fontSize: 13, color: P.textMid, fontStyle: "italic", lineHeight: 1.6,
              fontFamily: "'Lato',sans-serif" }}>{d.trans}</div>
          </div>
          {openP === d.id && (
            <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${P.border}` }}>
              <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 13, color: P.textMid,
                fontStyle: "italic", marginTop: 10, marginBottom: 10 }}>{d.translit}</div>
              <div style={{ background: P.lavender, borderRadius: 12, padding: "12px" }}>
                <div style={{ fontSize: 10, fontFamily: "'Lato',sans-serif", fontWeight: 700,
                  color: "#7C3AED", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>
                  💡 Lesson
                </div>
                <div style={{ fontSize: 13, color: P.text, lineHeight: 1.7, fontFamily: "'Lato',sans-serif" }}>
                  {d.lesson}
                </div>
              </div>
              <div style={{ fontSize: 12, color: P.textLight, marginTop: 10, fontFamily: "'Lato',sans-serif" }}>
                📚 {d.ref}
              </div>
            </div>
          )}
          <div style={{ textAlign: "center", padding: "0 0 10px", color: P.textLight, fontSize: 12 }}>
            {openP === d.id ? "▲ less" : "▼ see lesson & transliteration"}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── REMINDERS PAGE ────────────────────────────────────────────────────────────
function RemindersPage({ reminders, setReminders }) {
  const [editingId, setEditingId] = useState(null);
  const [notifStatus, setNotifStatus] = useState("unknown");

  useEffect(() => {
    if ("Notification" in window) {
      setNotifStatus(Notification.permission);
    } else {
      setNotifStatus("unsupported");
    }
  }, []);

  const requestNotifications = async () => {
    if ("Notification" in window) {
      const result = await Notification.requestPermission();
      setNotifStatus(result);
    }
  };

  const toggleReminder = (id) =>
    setReminders(p => p.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));

  const updateTime = (id, newTime) =>
    setReminders(p => p.map(r => r.id === id ? { ...r, time: newTime } : r));

  const scheduleTestNotif = (r) => {
    if (Notification.permission === "granted") {
      new Notification(`🌸 Noor Duas — ${r.label}`, {
        body: `Time for your ${r.label} — ${r.time}`,
        icon: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
      });
    }
  };

  return (
    <div style={{ padding: "16px 16px 0" }}>
      <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, color: P.text, marginBottom: 4 }}>
        🔔 Reminders
      </div>
      <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 13, color: P.textLight, marginBottom: 16 }}>
        Tap the time on any reminder to change it. Toggle the switch to enable/disable.
      </div>

      {/* Notification permission banner */}
      {notifStatus !== "granted" && notifStatus !== "unsupported" && (
        <div style={{ background: P.peach, borderRadius: 16, padding: "14px 16px", marginBottom: 16,
          border: `1px solid ${P.border}` }}>
          <div style={{ fontFamily: "'Lato',sans-serif", fontWeight: 700, fontSize: 14, color: P.text, marginBottom: 6 }}>
            🔔 Enable Notifications
          </div>
          <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 13, color: P.textMid, marginBottom: 10, lineHeight: 1.5 }}>
            Allow notifications so reminders can alert you at the right time.
            {notifStatus === "denied" && " (Currently blocked — please enable in browser settings → Site Permissions)"}
          </div>
          {notifStatus !== "denied" && (
            <button onClick={requestNotifications} style={{ background: GR.pink, border: "none",
              color: "#fff", padding: "10px 20px", borderRadius: 12, fontFamily: "'Lato',sans-serif",
              fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
              Allow Notifications
            </button>
          )}
        </div>
      )}
      {notifStatus === "granted" && (
        <div style={{ background: P.mint, borderRadius: 14, padding: "10px 14px", marginBottom: 16,
          border: `1px solid #A8E8CC`, display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: 16 }}>✅</span>
          <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 13, color: "#065F46", fontWeight: 600 }}>
            Notifications enabled! Tap the bell icon on any reminder to test it.
          </div>
        </div>
      )}

      {reminders.map((r) => (
        <div key={r.id} style={{ background: P.bgCard, borderRadius: 16, border: `1px solid ${P.border}`,
          marginBottom: 10, overflow: "hidden", boxShadow: `0 2px 10px ${P.shadow}` }}>
          <div style={{ padding: "13px 16px", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: r.color,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
              {r.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Lato',sans-serif", fontWeight: 700, fontSize: 14, color: P.text }}>
                {r.label}
              </div>
              {/* Editable time */}
              {editingId === r.id ? (
                <input type="time" value={r.time}
                  onChange={e => updateTime(r.id, e.target.value)}
                  onBlur={() => setEditingId(null)}
                  autoFocus
                  style={{ fontFamily: "monospace", fontSize: 15, color: P.pink3, fontWeight: 700,
                    border: `1.5px solid ${P.pink2}`, borderRadius: 8, padding: "2px 8px",
                    background: P.rose, outline: "none", marginTop: 2 }} />
              ) : (
                <div onClick={() => setEditingId(r.id)}
                  style={{ fontFamily: "monospace", fontSize: 14, color: r.enabled ? P.pink3 : P.textLight,
                    fontWeight: 700, marginTop: 2, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                  {r.time} <span style={{ fontSize: 10, color: P.textLight }}>✏️ tap to change</span>
                </div>
              )}
            </div>
            {/* Test bell */}
            {notifStatus === "granted" && (
              <button onClick={() => scheduleTestNotif(r)}
                style={{ background: P.rose, border: "none", width: 34, height: 34,
                  borderRadius: 10, cursor: "pointer", fontSize: 14, flexShrink: 0 }}>
                🔔
              </button>
            )}
            {/* Toggle */}
            <div onClick={() => toggleReminder(r.id)}
              style={{ width: 48, height: 26, borderRadius: 13,
                background: r.enabled ? GR.pink : P.border, cursor: "pointer",
                position: "relative", transition: "background 0.25s", flexShrink: 0 }}>
              <div style={{ position: "absolute", top: 3, left: r.enabled ? 25 : 3,
                width: 20, height: 20, borderRadius: 10, background: "#fff",
                transition: "left 0.25s", boxShadow: "0 1px 4px rgba(0,0,0,0.18)" }} />
            </div>
          </div>
        </div>
      ))}

      {/* Note about native app */}
      <div style={{ background: P.sky, borderRadius: 14, padding: "14px 16px", marginTop: 8, marginBottom: 20,
        border: `1px solid #A8D0FF` }}>
        <div style={{ fontFamily: "'Lato',sans-serif", fontWeight: 700, fontSize: 13, color: "#1E40AF", marginBottom: 4 }}>
          📱 Want reliable daily reminders?
        </div>
        <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 12, color: "#1E3A8A", lineHeight: 1.6 }}>
          Browser notifications only work when this app is open. For reliable background reminders that wake your phone at the right time — like a real app — the native App Store version (coming soon) will do this perfectly.
        </div>
      </div>
    </div>
  );
}
function BottomNav({ tab, setTab }) {
  const [showMore, setShowMore] = useState(false);
  const main = [
    { key: "home", icon: "🏠", label: "Home" },
    { key: "duas", icon: "📖", label: "Duas" },
    { key: "sunnah", icon: "🌹", label: "Sunnah" },
    { key: "checklist", icon: "✅", label: "Today" },
    { key: "more", icon: "☰", label: "More" },
  ];
  const more = [
    { key: "occasional", icon: "🌸", label: "Occasional" },
    { key: "prophets", icon: "⭐", label: "Prophets" },
    { key: "reminders", icon: "🔔", label: "Reminders" },
  ];
  return (
    <>
      {showMore && (
        <div onClick={() => setShowMore(false)} style={{ position: "fixed", inset: 0, zIndex: 98, background: "rgba(61,31,46,0.3)" }}>
          <div onClick={e => e.stopPropagation()} style={{ position: "fixed", bottom: 72, left: "50%",
            transform: "translateX(-50%)", width: "calc(100% - 32px)", maxWidth: 398,
            background: "#fff", borderRadius: 20, padding: "16px", border: `1px solid ${P.border}`,
            boxShadow: `0 -8px 32px ${P.shadow}`, zIndex: 99 }}>
            <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 10, fontWeight: 700,
              color: P.textLight, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12 }}>
              More Pages
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              {more.map(item => (
                <div key={item.key} onClick={() => { setTab(item.key); setShowMore(false); }}
                  style={{ flex: 1, background: tab === item.key ? P.rose : P.bg, borderRadius: 14,
                    padding: "14px 8px", textAlign: "center", cursor: "pointer",
                    border: `1.5px solid ${tab === item.key ? P.pink2 : P.border}` }}>
                  <div style={{ fontSize: 22, marginBottom: 4 }}>{item.icon}</div>
                  <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 10, fontWeight: 700,
                    color: tab === item.key ? P.pink3 : P.textMid }}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 430, background: "rgba(255,255,255,0.97)",
        borderTop: `1.5px solid ${P.border}`, display: "flex", padding: "8px 0 16px",
        backdropFilter: "blur(12px)", zIndex: 100 }}>
        {main.map(item => {
          const isActive = item.key === "more" ? showMore || more.some(m => m.key === tab) : tab === item.key;
          return (
            <div key={item.key} className="nav-item"
              onClick={() => item.key === "more" ? setShowMore(p => !p) : (setTab(item.key), setShowMore(false))}
              style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
                gap: 3, cursor: "pointer", transition: "transform 0.15s" }}>
              <div style={{ fontSize: 20, filter: isActive ? "none" : "grayscale(60%)" }}>{item.icon}</div>
              <span style={{ fontSize: 9, fontFamily: "'Lato',sans-serif", fontWeight: 700,
                letterSpacing: 0.4, color: isActive ? P.pink3 : P.textLight, textTransform: "uppercase" }}>
                {item.label}
              </span>
              {isActive && <div style={{ width: 20, height: 3, borderRadius: 2, background: GR.pink }} />}
            </div>
          );
        })}
      </div>
    </>
  );
}

// ── HELPERS ───────────────────────────────────────────────────────────────────
function SectionTitle({ children }) {
  return (
    <div style={{ fontFamily: "'Lato',sans-serif", fontSize: 11, fontWeight: 700,
      color: P.textLight, textTransform: "uppercase", letterSpacing: 1.8,
      marginBottom: 10, marginTop: 20, paddingLeft: 2 }}>
      {children}
    </div>
  );
}