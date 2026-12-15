export interface QuranReminder {
  id: string;
  arabic: string;
  translation: string;
  surah: string;
  verseNumber: string;
}

export interface HadithReminder {
  id: string;
  text: string;
  narrator: string;
  reference: string;
}

export interface DailyReminderPair {
  quran: QuranReminder;
  hadith: HadithReminder;
}

export const QURAN_REMINDERS: QuranReminder[] = [
  {
    id: "q-2-43",
    arabic:
      "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ الرَّاكِعِينَ",
    translation:
      "And establish prayer and give Zakat, and bow with those who bow [in worship].",
    surah: "Surah Al-Baqarah",
    verseNumber: "2:43",
  },
  {
    id: "q-9-103",
    arabic:
      "خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا",
    translation:
      "Take from their wealth a charity by which you purify them and cause them increase.",
    surah: "Surah At-Tawbah",
    verseNumber: "9:103",
  },
  {
    id: "q-2-261",
    arabic:
      "مَّثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنبُلَةٍ مِّائَةُ حَبَّةٍ",
    translation:
      "The example of those who spend their wealth in the way of Allah is like a seed of grain that grows seven spikes; in each spike is a hundred grains.",
    surah: "Surah Al-Baqarah",
    verseNumber: "2:261",
  },
  {
    id: "q-2-267",
    arabic:
      "يَا أَيُّهَا الَّذِينَ آمَنُوا أَنفِقُوا مِن طَيِّبَاتِ مَا كَسَبْتُمْ",
    translation:
      "O you who have believed, spend from the good things which you have earned.",
    surah: "Surah Al-Baqarah",
    verseNumber: "2:267",
  },
  {
    id: "q-2-277",
    arabic:
      "إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَأَقَامُوا الصَّلَاةَ وَآتَوُا الزَّكَاةَ لَهُمْ أَجْرُهُمْ عِندَ رَبِّهِمْ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
    translation:
      "Indeed, those who believe and do righteous deeds and establish prayer and give Zakat will have their reward with their Lord, and there will be no fear concerning them, nor will they grieve.",
    surah: "Surah Al-Baqarah",
    verseNumber: "2:277",
  },
  {
    id: "q-51-19",
    arabic: "وَفِي أَمْوَالِهِمْ حَقٌّ لِّلسَّائِلِ وَالْمَحْرُومِ",
    translation:
      "And from their wealth was a rightful share for the beggar and the deprived.",
    surah: "Surah Adh-Dhariyat",
    verseNumber: "51:19",
  },
  {
    id: "q-2-110",
    arabic:
      "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ ۚ وَمَا تُقَدِّمُوا لِأَنفُسِكُم مِّنْ خَيْرٍ تَجِدُوهُ عِندَ اللَّهِ",
    translation:
      "And establish prayer and give Zakat, and whatever good you put forward for yourselves — you will find it with Allah.",
    surah: "Surah Al-Baqarah",
    verseNumber: "2:110",
  },
  {
    id: "q-30-39",
    arabic:
      "وَمَا آتَيْتُم مِّن زَكَاةٍ تُرِيدُونَ وَجْهَ اللَّهِ فَأُولَٰئِكَ هُمُ الْمُضْعِفُونَ",
    translation:
      "And what you give in Zakat, desiring the countenance of Allah — those are the multipliers [of their reward].",
    surah: "Surah Ar-Rum",
    verseNumber: "30:39",
  },
];

export const HADITH_REMINDERS: HadithReminder[] = [
  {
    id: "h-muslim-2588",
    text: "Charity does not decrease wealth, no one forgives except that Allah increases their honor, and no one humbles themselves for the sake of Allah except that Allah raises them in status.",
    narrator: "Abu Hurairah (RA)",
    reference: "Sahih Muslim 2588",
  },
  {
    id: "h-bukhari-8",
    text: "Islam is built upon five pillars: testifying that there is no deity worthy of worship except Allah and that Muhammad is the Messenger of Allah, establishing the prayer, giving Zakat, fasting Ramadan, and performing Hajj to the House.",
    narrator: "Ibn Umar (RA)",
    reference: "Sahih al-Bukhari 8",
  },
  {
    id: "h-bukhari-1410",
    text: "Protect yourself from the Fire, even with half a date given in charity; and if you do not have that, then with a kind word.",
    narrator: "Adi ibn Hatim (RA)",
    reference: "Sahih al-Bukhari 1417",
  },
  {
    id: "h-bukhari-1395",
    text: "Inform them that Allah has made obligatory upon them a charity (Zakat) from their wealth, to be taken from the wealthy among them and given to the poor among them.",
    narrator: "Ibn Abbas (RA) — instruction to Mu'adh ibn Jabal (RA)",
    reference: "Sahih al-Bukhari 1395",
  },
  {
    id: "h-bukhari-1442",
    text: "Every day two angels come down from heaven, and one of them says: 'O Allah, compensate the one who spends [in Your way],' and the other says: 'O Allah, destroy the wealth of the one who withholds.'",
    narrator: "Abu Hurairah (RA)",
    reference: "Sahih al-Bukhari 1442",
  },
  {
    id: "h-bukhari-1427",
    text: "The upper hand (the one that gives) is better than the lower hand (the one that receives). Begin with those who are your dependents.",
    narrator: "Hakim ibn Hizam (RA)",
    reference: "Sahih al-Bukhari 1427",
  },
  {
    id: "h-muslim-1016",
    text: "Allah, the Exalted, says: 'Spend, O son of Adam, and I shall spend on you.'",
    narrator: "Abu Hurairah (RA)",
    reference: "Sahih Muslim 993",
  },
  {
    id: "h-bukhari-1410-b",
    text: "Give charity without delay, for it stands in the way of calamity.",
    narrator: "Reported in Mishkat al-Masabih (At-Tirmidhi)",
    reference: "Jami` at-Tirmidhi (Book of Zakat)",
  },
];

export function getReminderPair(index: number): DailyReminderPair {
  const safeQuranIndex =
    ((index % QURAN_REMINDERS.length) + QURAN_REMINDERS.length) %
    QURAN_REMINDERS.length;
  const safeHadithIndex =
    ((index % HADITH_REMINDERS.length) + HADITH_REMINDERS.length) %
    HADITH_REMINDERS.length;
  return {
    quran: QURAN_REMINDERS[safeQuranIndex],
    hadith: HADITH_REMINDERS[safeHadithIndex],
  };
}
