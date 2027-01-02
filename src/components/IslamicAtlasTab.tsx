// SPDX-License-Identifier: Apache-2.0
// Copyright 2026-2027 Elayba Nizar - Tunisia (MUSLIM OS / نظام المسلم)

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Compass,
  Globe,
  History,
  Landmark,
  Layers,
  MapPin,
  RotateCcw,
  Route,
  Search,
  Sparkles,
  Users,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  ATLAS_DYNASTY_ERAS,
  ATLAS_JOURNEYS,
  ATLAS_LOCATIONS,
  AtlasLocation,
  AtlasSiteCategory,
} from '../data/islamicAtlasData';
import { ISLAMIC_SCHOLARS } from '../data/islamicScholarsData';

interface IslamicAtlasTabProps {
  isArabic: boolean;
  darkMode: boolean;
  focusPlaceId?: string | null;
  onNavigateTab?: (tab: string, focusId?: string) => void;
}

type AtlasViewMode = 'world' | 'maghreb_andalus' | 'tunisia';

interface CountryRegion {
  id: string;
  nameAr: string;
  nameEn: string;
  labelLat: number;
  labelLng: number;
  points: Array<[number, number]>; // [lat, lng]
  fillDark: string;
  fillLight: string;
  highlight?: boolean;
}

interface SeaLabel {
  id: string;
  nameAr: string;
  nameEn: string;
  lat: number;
  lng: number;
}

interface InteractionHub {
  id: string;
  titleAr: string;
  titleEn: string;
  placeIds: [string, string];
  summaryAr: string;
  summaryEn: string;
  exchangeTagAr: string;
  exchangeTagEn: string;
}

const CATEGORY_COLORS: Record<AtlasSiteCategory, string> = {
  mosque: '#fbbf24',
  university_school: '#34d399',
  historical_center: '#38bdf8',
  zawiya: '#fb7185',
};

// Wider illustrative projection so Yemen, Timbuktu, and Delhi sit comfortably inside the painted landmasses
function projectWorld(lat: number, lng: number): { x: number; y: number } {
  const minLng = -14;
  const maxLng = 82;
  const minLat = 12;
  const maxLat = 45;
  const x = ((lng - minLng) / (maxLng - minLng)) * 900 + 50;
  const y = ((maxLat - lat) / (maxLat - minLat)) * 440 + 45;
  return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
}

function projectMaghreb(lat: number, lng: number): { x: number; y: number } {
  const minLng = -10.5;
  const maxLng = 13.5;
  const minLat = 30.2;
  const maxLat = 40.8;
  const x = ((lng - minLng) / (maxLng - minLng)) * 880 + 60;
  const y = ((maxLat - lat) / (maxLat - minLat)) * 430 + 45;
  return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
}

function projectTunisia(lat: number, lng: number): { x: number; y: number } {
  const minLng = 7.0;
  const maxLng = 12.2;
  const minLat = 32.8;
  const maxLat = 37.6;
  const x = ((lng - minLng) / (maxLng - minLng)) * 680 + 160;
  const y = ((maxLat - lat) / (maxLat - minLat)) * 440 + 40;
  return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
}

const WORLD_REGIONS: CountryRegion[] = [
  {
    id: 'andalus',
    nameAr: 'الأندلس (إسبانيا والبرتغال)',
    nameEn: 'Al-Andalus (Iberia)',
    labelLat: 39.2,
    labelLng: -4.2,
    points: [[42.2, -9.2], [43.0, -1.8], [41.5, 3.0], [38.0, 0.2], [36.2, -5.6], [37.0, -9.0]],
    fillDark: '#134e3e',
    fillLight: '#cfe2cf',
  },
  {
    id: 'europe_bg',
    nameAr: 'جنوب أوروبا',
    nameEn: 'S. Europe',
    labelLat: 43.2,
    labelLng: 13.0,
    points: [[45.0, 2.0], [45.0, 25.0], [41.0, 22.0], [38.5, 16.0], [41.2, 12.0], [43.0, 7.0]],
    fillDark: '#0b2c25',
    fillLight: '#dce6dc',
  },
  {
    id: 'morocco',
    nameAr: 'المغرب',
    nameEn: 'Morocco',
    labelLat: 31.8,
    labelLng: -6.8,
    points: [[35.8, -5.8], [35.2, -2.2], [32.0, -1.2], [27.5, -8.5], [28.0, -12.8], [33.5, -8.5]],
    fillDark: '#115744',
    fillLight: '#c8dfcd',
  },
  {
    id: 'algeria',
    nameAr: 'الجزائر',
    nameEn: 'Algeria',
    labelLat: 28.5,
    labelLng: 2.5,
    points: [[35.2, -2.2], [36.9, 8.4], [33.0, 9.2], [24.0, 11.2], [21.0, 4.5], [25.0, -5.0], [32.0, -1.2]],
    fillDark: '#0f4c3b',
    fillLight: '#d3e5d1',
  },
  {
    id: 'tunisia',
    nameAr: 'تونس (إفريقية)',
    nameEn: 'Tunisia',
    labelLat: 34.4,
    labelLng: 9.7,
    points: [[37.3, 8.7], [37.0, 11.2], [35.5, 11.3], [33.2, 11.4], [31.5, 9.4], [34.0, 7.6]],
    fillDark: '#1f6f54',
    fillLight: '#b9dcc1',
    highlight: true,
  },
  {
    id: 'libya',
    nameAr: 'ليبيا',
    nameEn: 'Libya',
    labelLat: 27.2,
    labelLng: 17.5,
    points: [[33.2, 11.4], [32.8, 15.0], [30.5, 19.5], [32.8, 25.0], [22.0, 25.0], [22.0, 10.5], [29.0, 9.8]],
    fillDark: '#0e4436',
    fillLight: '#d8e6cf',
  },
  {
    id: 'west_africa',
    nameAr: 'مالي وغرب إفريقيا',
    nameEn: 'West Africa / Mali',
    labelLat: 16.5,
    labelLng: -5.5,
    points: [[25.0, -12.5], [25.0, -4.5], [21.0, 4.5], [14.0, 4.0], [12.8, -11.5], [17.0, -13.5]],
    fillDark: '#134d3e',
    fillLight: '#d9dfc3',
  },
  {
    id: 'sahel_central',
    nameAr: 'الصحراء والسودان',
    nameEn: 'Sahara & Sudan',
    labelLat: 17.0,
    labelLng: 18.0,
    points: [[22.0, 4.5], [22.0, 25.0], [22.0, 35.0], [12.5, 36.0], [12.5, 4.0]],
    fillDark: '#0c392e',
    fillLight: '#e3e4cc',
  },
  {
    id: 'egypt',
    nameAr: 'مصر',
    nameEn: 'Egypt',
    labelLat: 26.8,
    labelLng: 29.8,
    points: [[31.6, 25.0], [31.5, 32.5], [31.0, 34.4], [29.5, 32.6], [22.0, 36.5], [22.0, 25.0]],
    fillDark: '#145a45',
    fillLight: '#c7dfc4',
  },
  {
    id: 'levant',
    nameAr: 'بلاد الشام وفلسطين',
    nameEn: 'Levant & Palestine',
    labelLat: 33.8,
    labelLng: 36.8,
    points: [[37.0, 35.8], [37.0, 41.0], [33.5, 39.2], [29.5, 35.0], [31.2, 34.2], [35.5, 35.6]],
    fillDark: '#17624c',
    fillLight: '#cbe2c9',
  },
  {
    id: 'anatolia',
    nameAr: 'تركيا (الأناضول)',
    nameEn: 'Turkiye (Anatolia)',
    labelLat: 39.4,
    labelLng: 34.5,
    points: [[41.4, 26.0], [42.0, 35.0], [41.5, 43.0], [37.0, 43.5], [36.8, 35.8], [36.4, 27.5], [40.0, 26.2]],
    fillDark: '#10493b',
    fillLight: '#d1e1cd',
  },
  {
    id: 'iraq',
    nameAr: 'العراق',
    nameEn: 'Iraq',
    labelLat: 32.6,
    labelLng: 43.8,
    points: [[37.0, 41.0], [36.5, 45.8], [30.0, 48.2], [29.0, 46.5], [32.0, 39.2], [34.5, 39.8]],
    fillDark: '#165e48',
    fillLight: '#c5dec6',
  },
  {
    id: 'arabia',
    nameAr: 'الحجاز ونجد (السعودية)',
    nameEn: 'Arabian Peninsula',
    labelLat: 23.0,
    labelLng: 46.5,
    points: [[31.8, 35.2], [32.0, 39.2], [29.0, 46.5], [27.0, 50.0], [24.0, 56.5], [19.0, 55.0], [17.0, 44.0], [20.5, 39.5], [28.0, 34.8]],
    fillDark: '#135340',
    fillLight: '#dce2c2',
  },
  {
    id: 'yemen',
    nameAr: 'اليمن',
    nameEn: 'Yemen',
    labelLat: 15.2,
    labelLng: 46.5,
    points: [[17.6, 42.8], [17.6, 52.5], [13.0, 48.5], [12.6, 43.2]],
    fillDark: '#1a6149',
    fillLight: '#d0dec0',
  },
  {
    id: 'iran',
    nameAr: 'فارس وخراسان (إيران)',
    nameEn: 'Iran & Khorasan',
    labelLat: 32.5,
    labelLng: 55.0,
    points: [[38.8, 44.8], [37.4, 54.0], [37.2, 61.5], [29.0, 62.0], [25.5, 57.0], [29.5, 50.5], [30.2, 48.2], [36.5, 45.8]],
    fillDark: '#0f4739',
    fillLight: '#d4e2cc',
  },
  {
    id: 'transoxiana',
    nameAr: 'ما وراء النهر (أوزبكستان)',
    nameEn: 'Transoxiana',
    labelLat: 41.2,
    labelLng: 64.5,
    points: [[44.2, 54.5], [44.2, 73.5], [37.5, 72.0], [37.2, 61.5], [38.0, 54.8]],
    fillDark: '#18644d',
    fillLight: '#c4ddc8',
  },
  {
    id: 'india',
    nameAr: 'السند والهند',
    nameEn: 'Sindh & India',
    labelLat: 26.8,
    labelLng: 74.5,
    points: [[35.5, 70.0], [35.0, 80.5], [17.5, 81.0], [18.5, 71.0], [24.0, 66.5], [29.5, 62.5], [35.0, 66.0]],
    fillDark: '#124e3e',
    fillLight: '#d1e1c6',
  },
];

const WORLD_SEAS: SeaLabel[] = [
  { id: 'med', nameAr: 'البحر الأبيض المتوسط', nameEn: 'Mediterranean Sea', lat: 35.8, lng: 18.0 },
  { id: 'atlantic', nameAr: 'المحيط الأطلسي', nameEn: 'Atlantic Ocean', lat: 30.0, lng: -12.0 },
  { id: 'red', nameAr: 'البحر الأحمر', nameEn: 'Red Sea', lat: 21.5, lng: 37.8 },
  { id: 'arabian', nameAr: 'بحر العرب', nameEn: 'Arabian Sea', lat: 15.0, lng: 62.0 },
  { id: 'gulf', nameAr: 'الخليج العربي', nameEn: 'Arabian Gulf', lat: 26.5, lng: 52.0 },
  { id: 'caspian', nameAr: 'بحر قزوين', nameEn: 'Caspian Sea', lat: 41.2, lng: 50.8 },
];

const MAGHREB_REGIONS: CountryRegion[] = [
  {
    id: 'andalus_m',
    nameAr: 'الأندلس (إسبانيا والبرتغال)',
    nameEn: 'Al-Andalus',
    labelLat: 39.1,
    labelLng: -4.2,
    points: [[40.7, -9.8], [40.7, 1.5], [39.0, 0.3], [36.2, -5.6], [37.0, -9.3]],
    fillDark: '#155945',
    fillLight: '#c8dfc8',
  },
  {
    id: 'morocco_m',
    nameAr: 'المغرب الأقصى',
    nameEn: 'Morocco',
    labelLat: 32.8,
    labelLng: -6.2,
    points: [[35.8, -5.8], [35.1, -2.0], [32.2, -1.2], [30.4, -4.0], [30.4, -9.8], [33.6, -8.3]],
    fillDark: '#12503f',
    fillLight: '#d1e4cf',
  },
  {
    id: 'algeria_m',
    nameAr: 'الجزائر (المغرب الأوسط)',
    nameEn: 'Algeria',
    labelLat: 33.4,
    labelLng: 3.3,
    points: [[35.1, -2.0], [36.9, 8.6], [33.8, 7.6], [30.4, 8.0], [30.4, -4.0], [32.2, -1.2]],
    fillDark: '#0f4739',
    fillLight: '#d8e6d3',
  },
  {
    id: 'tunisia_m',
    nameAr: 'تونس (إفريقية)',
    nameEn: 'Tunisia',
    labelLat: 34.7,
    labelLng: 9.7,
    points: [[37.3, 8.7], [37.0, 11.2], [35.6, 11.2], [33.4, 11.3], [30.5, 9.8], [33.8, 7.6], [36.9, 8.6]],
    fillDark: '#1f7457',
    fillLight: '#b5dabe',
    highlight: true,
  },
  {
    id: 'libya_m',
    nameAr: 'ليبيا (طرابلس)',
    nameEn: 'Libya',
    labelLat: 31.8,
    labelLng: 12.6,
    points: [[33.4, 11.3], [32.9, 13.4], [30.4, 13.4], [30.4, 9.8]],
    fillDark: '#0d3e32',
    fillLight: '#dee8d4',
  },
];

const MAGHREB_SEAS: SeaLabel[] = [
  { id: 'med_m', nameAr: 'البحر الأبيض المتوسط', nameEn: 'Mediterranean Sea', lat: 37.9, lng: 5.5 },
  { id: 'atl_m', nameAr: 'المحيط الأطلسي', nameEn: 'Atlantic Ocean', lat: 36.2, lng: -8.8 },
];

const TUNISIA_REGIONS: CountryRegion[] = [
  {
    id: 'tunisia_core',
    nameAr: 'الجمهورية التونسية (إفريقية)',
    nameEn: 'Tunisia (Ifriqiya)',
    labelLat: 35.1,
    labelLng: 9.1,
    points: [
      [37.35, 8.95], [37.25, 10.1], [37.05, 11.05], [36.4, 10.65], [35.8, 10.85],
      [35.45, 11.1], [34.7, 10.82], [33.85, 10.9], [33.2, 11.55], [32.85, 10.2],
      [32.9, 8.1], [33.9, 7.6], [35.2, 8.3], [36.5, 8.35],
    ],
    fillDark: '#1c6d52',
    fillLight: '#bae0c2',
    highlight: true,
  },
  {
    id: 'algeria_t',
    nameAr: 'الجزائر',
    nameEn: 'Algeria',
    labelLat: 35.4,
    labelLng: 7.6,
    points: [[37.2, 7.1], [37.35, 8.95], [36.5, 8.35], [35.2, 8.3], [33.9, 7.6], [32.9, 8.1], [32.9, 7.1]],
    fillDark: '#0d4234',
    fillLight: '#dae6d5',
  },
  {
    id: 'libya_t',
    nameAr: 'ليبيا',
    nameEn: 'Libya',
    labelLat: 33.1,
    labelLng: 11.75,
    points: [[33.2, 11.55], [33.0, 12.15], [32.85, 12.15], [32.85, 10.2]],
    fillDark: '#0d4234',
    fillLight: '#dae6d5',
  },
];

const TUNISIA_SEAS: SeaLabel[] = [
  { id: 'med_t', nameAr: 'البحر الأبيض المتوسط', nameEn: 'Mediterranean Sea', lat: 36.6, lng: 11.5 },
  { id: 'gabes_t', nameAr: 'خليج قابس', nameEn: 'Gulf of Gabes', lat: 34.3, lng: 11.3 },
];

const INTERACTION_HUBS: InteractionHub[] = [
  {
    id: 'kairouan-cordoba',
    titleAr: 'التفاعل المغربي الأندلسي (القيروان ↔ قرطبة)',
    titleEn: 'Maghreb–Andalus Exchange (Kairouan ↔ Cordoba)',
    placeIds: ['kairouan-uqba', 'andalus-cordoba'],
    summaryAr: 'تلاقي المدرسة المالكية القيروانية بالحاضرة الأموية في قرطبة، وانتقال المدونة والموطأ والعلوم والقراءات عبر البحر المتوسط.',
    summaryEn: 'Transmission of the Maliki school, Al-Muwatta, Qira’at, and scholarly texts between Kairouan and Cordoba.',
    exchangeTagAr: 'فقه وقراءات',
    exchangeTagEn: 'Fiqh & Qira’at',
  },
  {
    id: 'zaytuna-azhar',
    titleAr: 'جسر المشرق والمغرب (الزيتونة ↔ الأزهر)',
    titleEn: 'Maghreb–Mashriq Bridge (Zaytuna ↔ Al-Azhar)',
    placeIds: ['tunis-zaytuna', 'cairo-azhar'],
    summaryAr: 'تبادل الإجازات العلمية والمخطوطات والرحلات الدراسية بين جامع الزيتونة بتونس والجامع الأزهر بالقاهرة عبر قرون متصلة.',
    summaryEn: 'Centuries of scholarly exchanges, Ijazat, and manuscript sharing between Tunis’s Zaytuna and Cairo’s Al-Azhar.',
    exchangeTagAr: 'إجازات ومخطوطات',
    exchangeTagEn: 'Ijazat & Texts',
  },
  {
    id: 'hijaz-baghdad',
    titleAr: 'محور الحرمين وبغداد (المدينة ↔ بغداد)',
    titleEn: 'Haramayn–Baghdad Axis (Madinah ↔ Baghdad)',
    placeIds: ['madinah-nabawi', 'kufah-baghdad'],
    summaryAr: 'تلاقي رواة الحديث وفقهاء الحجاز مع مدارس العراق واللغة في مواسم الحج والرحلة في طلب العلم.',
    summaryEn: 'Convergence of Hijazi Hadith scholars with Iraqi jurisprudence and linguistic circles during Hajj and study journeys.',
    exchangeTagAr: 'حديث وتفسير',
    exchangeTagEn: 'Hadith & Tafsir',
  },
  {
    id: 'baghdad-damascus-cairo',
    titleAr: 'محور الشام ومصر (دمشق ↔ القاهرة)',
    titleEn: 'Levant–Egypt Corridor (Damascus ↔ Cairo)',
    placeIds: ['damascus-umayyad', 'cairo-azhar'],
    summaryAr: 'تبادل المحدثين والفقهاء بين المدارس الدمشقية والقاهرة، وازدهار شروح الحديث والتاريخ والتراجم.',
    summaryEn: 'Intensive scholarly movement of historians, Hadith masters, and jurists between Damascus and Cairo.',
    exchangeTagAr: 'تاريخ ومصنفات',
    exchangeTagEn: 'History & Works',
  },
  {
    id: 'transoxiana-baghdad',
    titleAr: 'طريق خراسان وما وراء النهر (بخارى ↔ نيسابور)',
    titleEn: 'Silk Road of Knowledge (Bukhara ↔ Nishapur)',
    placeIds: ['bukhara-samarkand', 'nishapur-khurasan'],
    summaryAr: 'تفاعل حواضر خراسان وما وراء النهر في تدوين الصحيحين والحديث والفقه وعلم الكلام والعلوم التطبيقية.',
    summaryEn: 'Intellectual vitality linking Bukhara, Samarkand, and Nishapur in Hadith compilation, theology, and science.',
    exchangeTagAr: 'سنة وعلوم',
    exchangeTagEn: 'Sunnah & Science',
  },
  {
    id: 'fez-timbuktu',
    titleAr: 'طريق القوافل العلمية (فاس ↔ تمبكتو)',
    titleEn: 'Trans-Saharan Caravan Route (Fez ↔ Timbuktu)',
    placeIds: ['fez-qarawiyyin', 'timbuktu-sankore'],
    summaryAr: 'وصول الفقه المالكي وعلوم العربية والقرآن والمخطوطات من جامعة القرويين بفاس إلى مراكز سنكوري بتمبكتو.',
    summaryEn: 'Transmission of Arabic manuscripts, Quranic sciences, and Maliki learning from Fez to Timbuktu.',
    exchangeTagAr: 'مخطوطات وقوافل',
    exchangeTagEn: 'Caravans & Texts',
  },
  {
    id: 'basra-baghdad',
    titleAr: 'مدارس العربية (البصرة ↔ بغداد)',
    titleEn: 'Arabic Grammar Schools (Basra ↔ Baghdad)',
    placeIds: ['basra-arabic', 'kufah-baghdad'],
    summaryAr: 'التنافس والتكامل العلمي بين البصريين والكوفيين في تأسيس النحو والصرف والعروض وعلوم البلاغة.',
    summaryEn: 'Foundational debates and synthesis shaping Arabic grammar, morphology, and rhetoric.',
    exchangeTagAr: 'نحو ولغة',
    exchangeTagEn: 'Grammar & Arabic',
  },
  {
    id: 'istanbul-damascus',
    titleAr: 'التواصل العثماني المشرقي (إسطنبول ↔ دمشق)',
    titleEn: 'Ottoman–Levantine Exchange (Istanbul ↔ Damascus)',
    placeIds: ['istanbul-suleymaniye', 'damascus-umayyad'],
    summaryAr: 'انتقال المكتبات والوقف العلمي وتدريس التفسير والفقه والعلوم العقلية بين السليمانية ودمشق.',
    summaryEn: 'Exchange of endowments, libraries, and advanced curricula between Ottoman Istanbul and Damascus.',
    exchangeTagAr: 'وقف ومكتبات',
    exchangeTagEn: 'Libraries & Waqf',
  },
  {
    id: 'toledo-cordoba',
    titleAr: 'حركة الفكر والترجمة (طليطلة ↔ قرطبة)',
    titleEn: 'Andalusian Synthesis (Toledo ↔ Cordoba)',
    placeIds: ['toledo-andalus', 'andalus-cordoba'],
    summaryAr: 'أحد أبرز مراكز التفاعل الحضاري والعلمي حيث انتقلت علوم الرياضيات والطب والفلسفة والأدب.',
    summaryEn: 'A major hub of cross-cultural intellectual exchange in mathematics, medicine, and philosophy.',
    exchangeTagAr: 'تفاعل حضاري',
    exchangeTagEn: 'Cultural Hub',
  },
  {
    id: 'kairouan-zaytuna',
    titleAr: 'الرباط العلمي التونسي (القيروان ↔ الزيتونة)',
    titleEn: 'Tunisian Scholarly Axis (Kairouan ↔ Zaytuna)',
    placeIds: ['kairouan-uqba', 'tunis-zaytuna'],
    summaryAr: 'امتداد إرث عقبة وسحنون وابن أبي زيد القيرواني إلى جامع الزيتونة ومدارسه الفقهية واللغوية بتونس.',
    summaryEn: 'Direct historical continuity carrying Kairouan’s scholarly heritage into Zaytuna University.',
    exchangeTagAr: 'إرث إفريقية',
    exchangeTagEn: 'Ifriqiya Legacy',
  },
];

export default function IslamicAtlasTab({
  isArabic,
  darkMode,
  focusPlaceId,
  onNavigateTab,
}: IslamicAtlasTabProps) {
  const [viewMode, setViewMode] = useState<AtlasViewMode>('world');
  const [showCountries, setShowCountries] = useState(true);
  const [showInteractions, setShowInteractions] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<AtlasSiteCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeJourneyId, setActiveJourneyId] = useState<string | null>(null);
  const [activeHubId, setActiveHubId] = useState<string | null>(null);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>('kairouan-uqba');
  const [hoveredPlaceId, setHoveredPlaceId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragStateRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const placeMap = useMemo(() => new Map(ATLAS_LOCATIONS.map((l) => [l.id, l])), []);
  const scholarMap = useMemo(() => new Map(ISLAMIC_SCHOLARS.map((s) => [s.id, s])), []);

  useEffect(() => {
    if (!focusPlaceId) return;
    const target = placeMap.get(focusPlaceId);
    if (!target) return;
    setSelectedPlaceId(focusPlaceId);
    setCategoryFilter('all');
    setSearchQuery('');
    setZoom(1);
    setPan({ x: 0, y: 0 });
    if (target.isTunisiaSpecial) {
      setViewMode('tunisia');
    } else if (target.regionFocus === 'maghreb_andalus_tunisia') {
      setViewMode('maghreb_andalus');
    } else {
      setViewMode('world');
    }
  }, [focusPlaceId, placeMap]);

  const project = (lat: number, lng: number) => {
    if (viewMode === 'tunisia') return projectTunisia(lat, lng);
    if (viewMode === 'maghreb_andalus') return projectMaghreb(lat, lng);
    return projectWorld(lat, lng);
  };

  const regions =
    viewMode === 'tunisia'
      ? TUNISIA_REGIONS
      : viewMode === 'maghreb_andalus'
      ? MAGHREB_REGIONS
      : WORLD_REGIONS;

  const seas =
    viewMode === 'tunisia'
      ? TUNISIA_SEAS
      : viewMode === 'maghreb_andalus'
      ? MAGHREB_SEAS
      : WORLD_SEAS;

  const visibleLocations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ATLAS_LOCATIONS.filter((loc) => {
      if (viewMode === 'tunisia' && !loc.isTunisiaSpecial) return false;
      if (viewMode === 'maghreb_andalus' && loc.regionFocus !== 'maghreb_andalus_tunisia') return false;
      if (categoryFilter !== 'all' && loc.category !== categoryFilter) return false;
      if (!q) return true;
      const linkedScholarNames = loc.scholarIds
        .map((id) => {
          const sc = scholarMap.get(id);
          return sc ? `${sc.nameAr} ${sc.nameEn}` : '';
        })
        .join(' ');
      const haystack = [
        loc.nameAr,
        loc.nameEn,
        loc.cityCountryAr,
        loc.cityCountryEn,
        loc.dynastyOrStateAr,
        loc.eraAr,
        loc.summaryAr,
        linkedScholarNames,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [viewMode, categoryFilter, searchQuery, scholarMap]);

  const visibleIds = useMemo(() => new Set(visibleLocations.map((l) => l.id)), [visibleLocations]);

  const visibleHubs = useMemo(() => {
    if (!showInteractions) return [];
    return INTERACTION_HUBS.filter((hub) => {
      const [a, b] = hub.placeIds;
      const locA = placeMap.get(a);
      const locB = placeMap.get(b);
      if (!locA || !locB) return false;
      if (viewMode === 'tunisia') {
        return locA.isTunisiaSpecial && locB.isTunisiaSpecial;
      }
      if (viewMode === 'maghreb_andalus') {
        return (
          locA.regionFocus === 'maghreb_andalus_tunisia' &&
          locB.regionFocus === 'maghreb_andalus_tunisia'
        );
      }
      return true;
    });
  }, [showInteractions, viewMode, placeMap]);

  const selectedLocation: AtlasLocation =
    placeMap.get(selectedPlaceId) || visibleLocations[0] || ATLAS_LOCATIONS[0];

  const hoveredLocation = hoveredPlaceId ? placeMap.get(hoveredPlaceId) || null : null;
  const activeJourney = useMemo(
    () => ATLAS_JOURNEYS.find((j) => j.id === activeJourneyId) || null,
    [activeJourneyId]
  );
  const activeHub = useMemo(
    () => INTERACTION_HUBS.find((h) => h.id === activeHubId) || null,
    [activeHubId]
  );

  const buildCurvePath = (a: AtlasLocation, b: AtlasLocation) => {
    const p1 = project(a.lat, a.lng);
    const p2 = project(b.lat, b.lng);
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const lift = Math.min(58, Math.max(18, dist * 0.2));
    return {
      d: `M ${p1.x} ${p1.y} Q ${mx} ${my - lift} ${p2.x} ${p2.y}`,
      mx,
      my: my - lift * 0.55,
    };
  };

  const resetCamera = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleModeChange = (mode: AtlasViewMode) => {
    setViewMode(mode);
    setActiveHubId(null);
    resetCamera();
    if (mode === 'tunisia') {
      setSelectedPlaceId('tunis-zaytuna');
    } else if (mode === 'maghreb_andalus') {
      setSelectedPlaceId('kairouan-uqba');
    }
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if ((e.target as HTMLElement).closest('[data-interactive="true"]')) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    setPan({
      x: Math.max(-280, Math.min(280, dragStateRef.current.origX + dx)),
      y: Math.max(-180, Math.min(180, dragStateRef.current.origY + dy)),
    });
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
  };

  const cardBg = darkMode
    ? 'bg-emerald-900/40 border-emerald-800/80 text-amber-50'
    : 'bg-white border-emerald-100 text-emerald-950';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';

  const toPolyPoints = (pts: Array<[number, number]>) =>
    pts
      .map(([lat, lng]) => {
        const pt = project(lat, lng);
        return `${pt.x},${pt.y}`;
      })
      .join(' ');

  return (
    <div className="space-y-6" data-testid="islamic-atlas-tab">
      {/* Header & View Controls */}
      <div className={`rounded-2xl border p-5 sm:p-6 shadow-md space-y-4 ${cardBg}`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">
                {isArabic ? 'الأطلس الإسلامي التجسيدي التفاعلي' : 'Illustrative Interactive Islamic Atlas'}
              </h2>
              <p className={`text-xs sm:text-sm ${mutedText}`}>
                {isArabic
                  ? 'خريطة تجسيدية تفاعلية مستوحاة من الأطالس الإسلامية الكلاسيكية، تُظهر الدول والأقاليم وأماكن التفاعل العلمي والحضاري بين الحواضر الإسلامية.'
                  : 'Stylized illustrative historical map highlighting countries, regions, and centers of scholarly and cultural interaction across the Islamic world.'}
              </p>
            </div>
          </div>

          <span className={`px-3 py-1.5 rounded-xl text-xs font-bold border self-start lg:self-auto ${darkMode ? 'bg-emerald-950 border-emerald-700 text-amber-300' : 'bg-emerald-50 border-emerald-200 text-emerald-900'}`}>
            {isArabic
              ? `${ATLAS_LOCATIONS.length} حاضرة • ${INTERACTION_HUBS.length} محاور تفاعل`
              : `${ATLAS_LOCATIONS.length} Sites • ${INTERACTION_HUBS.length} Interaction Hubs`}
          </span>
        </div>

        {/* View Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            {
              id: 'world' as AtlasViewMode,
              testId: 'atlas-mode-world',
              labelAr: 'خريطة العالم الإسلامي والدول',
              labelEn: 'Full Islamic World & Countries',
            },
            {
              id: 'maghreb_andalus' as AtlasViewMode,
              testId: 'atlas-mode-maghreb',
              labelAr: 'المغرب والأندلس وتونس',
              labelEn: 'Maghreb, Andalusia & Tunisia',
            },
            {
              id: 'tunisia' as AtlasViewMode,
              testId: 'atlas-mode-tunisia',
              labelAr: 'تفصيل تونس (القيروان والزيتونة والساحل)',
              labelEn: 'Tunisia Detail (Kairouan & Zaytuna)',
            },
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              data-testid={mode.testId}
              onClick={() => handleModeChange(mode.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition whitespace-nowrap ${
                viewMode === mode.id
                  ? 'bg-amber-500 text-emerald-950 border-amber-400 shadow-sm'
                  : darkMode
                  ? 'bg-emerald-950 border-emerald-800 text-emerald-100 hover:border-amber-400/50'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              {isArabic ? mode.labelAr : mode.labelEn}
            </button>
          ))}
        </div>

        {/* Search, Journey Selector & Illustrative Layers */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-1">
          <div className="md:col-span-4 relative">
            <Search className="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-3 text-amber-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isArabic ? 'ابحث بدولة، مدينة، معلم أو عالم...' : 'Search country, city, site, or scholar...'}
              className={`w-full ps-9 pe-8 py-2 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 ${
                darkMode
                  ? 'bg-emerald-950/70 border-emerald-800 text-amber-50 placeholder:text-emerald-300/50'
                  : 'bg-[#fdfbf7] border-emerald-200 text-emerald-950'
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={isArabic ? 'مسح البحث' : 'Clear search'}
                className="absolute top-1/2 -translate-y-1/2 end-2.5 text-amber-400 hover:text-amber-300"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="md:col-span-4">
            <select
              value={activeJourneyId || ''}
              onChange={(e) => {
                setActiveJourneyId(e.target.value || null);
                if (e.target.value) setActiveHubId(null);
              }}
              aria-label={isArabic ? 'تتبّع رحلة علمية' : 'Trace Scholarly Journey'}
              className={`w-full px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold focus:outline-none ${
                darkMode ? 'bg-emerald-950 border-emerald-700 text-amber-200' : 'bg-[#fdfbf7] border-emerald-200 text-emerald-950'
              }`}
            >
              <option value="">{isArabic ? 'تتبّع مسار رحلة علمية...' : 'Trace Scholarly Journey...'}</option>
              {ATLAS_JOURNEYS.map((j) => (
                <option key={j.id} value={j.id}>
                  {isArabic ? j.titleAr : j.titleEn}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4 flex flex-wrap items-center gap-1.5 justify-start md:justify-end">
            <Layers className="w-4 h-4 text-amber-400 shrink-0 hidden sm:block" />
            <button
              type="button"
              onClick={() => setShowCountries((v) => !v)}
              className={`px-2.5 py-2 rounded-xl text-[11px] font-bold border transition whitespace-nowrap ${
                showCountries
                  ? 'bg-emerald-700 text-amber-100 border-amber-400'
                  : darkMode
                  ? 'bg-emerald-950/60 border-emerald-800 text-emerald-200'
                  : 'bg-[#fdfbf7] border-emerald-200 text-emerald-900'
              }`}
            >
              {isArabic ? 'أسماء الدول' : 'Country Labels'}
            </button>
            <button
              type="button"
              onClick={() => setShowInteractions((v) => !v)}
              className={`px-2.5 py-2 rounded-xl text-[11px] font-bold border transition whitespace-nowrap flex items-center gap-1 ${
                showInteractions
                  ? 'bg-sky-700/80 text-sky-50 border-sky-300'
                  : darkMode
                  ? 'bg-emerald-950/60 border-emerald-800 text-emerald-200'
                  : 'bg-[#fdfbf7] border-emerald-200 text-emerald-900'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>{isArabic ? 'أماكن التفاعل' : 'Interaction Hubs'}</span>
            </button>
          </div>
        </div>

        {/* Category Filter Legend */}
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: isArabic ? 'كل المعالم' : 'All Sites', dot: null },
            { id: 'mosque', label: isArabic ? 'المساجد والجوامع' : 'Mosques', dot: CATEGORY_COLORS.mosque },
            { id: 'university_school', label: isArabic ? 'المدارس والجامعات' : 'Universities & Madrasas', dot: CATEGORY_COLORS.university_school },
            { id: 'historical_center', label: isArabic ? 'مراكز العلم والحضارة' : 'Historical Centers', dot: CATEGORY_COLORS.historical_center },
            { id: 'zawiya', label: isArabic ? 'الزوايا السنية' : 'Zawiyas', dot: CATEGORY_COLORS.zawiya },
          ].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategoryFilter(c.id as AtlasSiteCategory | 'all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 whitespace-nowrap ${
                categoryFilter === c.id
                  ? 'bg-emerald-700 text-amber-100 border-amber-400'
                  : darkMode
                  ? 'bg-emerald-950/60 border-emerald-800 text-emerald-200'
                  : 'bg-[#fdfbf7] border-emerald-200 text-emerald-900'
              }`}
            >
              {c.dot && (
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block border border-emerald-950/50"
                  style={{ backgroundColor: c.dot }}
                />
              )}
              <span>{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Illustrative Manuscript SVG Map + Place / Interaction Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Illustrative Map Canvas */}
        <div className={`lg:col-span-7 rounded-2xl border overflow-hidden shadow-sm ${cardBg}`}>
          <div className={`px-4 py-2.5 border-b text-xs flex items-center justify-between gap-2 ${darkMode ? 'border-emerald-800 bg-emerald-950/70' : 'border-emerald-100 bg-emerald-50/70'}`}>
            <span className="font-bold flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-400" />
              <span>
                {activeJourney
                  ? isArabic
                    ? `مسار الرحلة: ${activeJourney.titleAr}`
                    : `Route: ${activeJourney.titleEn}`
                  : activeHub
                  ? isArabic
                    ? `محور تفاعل: ${activeHub.titleAr}`
                    : `Exchange: ${activeHub.titleEn}`
                  : isArabic
                  ? 'خريطة تجسيدية تفاعلية — اسحب للتنقل أو اضغط على أي دولة / حاضرة / محور تفاعل'
                  : 'Illustrative Map — Drag to pan, click any site or exchange hub'}
              </span>
            </span>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.2).toFixed(2))))}
                aria-label={isArabic ? 'تكبير الخريطة' : 'Zoom in'}
                className="p-1.5 rounded-lg border border-emerald-600/40 bg-emerald-800/30 hover:bg-emerald-700/50"
              >
                <ZoomIn className="w-3.5 h-3.5 text-amber-400" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.2).toFixed(2))))}
                aria-label={isArabic ? 'تصغير الخريطة' : 'Zoom out'}
                className="p-1.5 rounded-lg border border-emerald-600/40 bg-emerald-800/30 hover:bg-emerald-700/50"
              >
                <ZoomOut className="w-3.5 h-3.5 text-amber-400" />
              </button>
              <button
                type="button"
                onClick={resetCamera}
                aria-label={isArabic ? 'إعادة ضبط العرض' : 'Reset view'}
                className="p-1.5 rounded-lg border border-emerald-600/40 bg-emerald-800/30 hover:bg-emerald-700/50"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
              </button>
            </div>
          </div>

          <div className={`relative h-[470px] overflow-hidden select-none ${darkMode ? 'bg-[#031d19]' : 'bg-[#e2eef0]'}`}>
            <svg
              viewBox="0 0 1000 520"
              className="w-full h-full cursor-grab active:cursor-grabbing"
              data-testid="atlas-illustrative-map"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
            >
              <defs>
                <radialGradient id="atlasOceanGrad" cx="50%" cy="48%" r="65%">
                  <stop offset="0%" stopColor={darkMode ? '#083630' : '#edf6f7'} />
                  <stop offset="100%" stopColor={darkMode ? '#021714' : '#c8dde2'} />
                </radialGradient>
                <pattern id="atlasWavePattern" width="36" height="18" patternUnits="userSpaceOnUse">
                  <path
                    d="M0 9 Q9 3 18 9 T36 9"
                    fill="none"
                    stroke={darkMode ? '#0f4c43' : '#b2ced4'}
                    strokeWidth="0.9"
                    opacity="0.45"
                  />
                </pattern>
                <filter id="atlasGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Sea Background */}
              <rect x="0" y="0" width="1000" height="520" fill="url(#atlasOceanGrad)" />
              <rect x="0" y="0" width="1000" height="520" fill="url(#atlasWavePattern)" />

              {/* Manuscript Ornate Border */}
              <rect
                x="10"
                y="10"
                width="980"
                height="500"
                rx="14"
                fill="none"
                stroke={darkMode ? '#b45309' : '#0f766e'}
                strokeWidth="1.5"
                opacity="0.55"
              />
              <rect
                x="16"
                y="16"
                width="968"
                height="488"
                rx="10"
                fill="none"
                stroke={darkMode ? '#f59e0b' : '#b45309'}
                strokeWidth="0.8"
                strokeDasharray="6 4"
                opacity="0.4"
              />

              {/* Transformed Pan/Zoom Layer */}
              <g
                transform={`translate(${pan.x + 500}, ${pan.y + 260}) scale(${zoom}) translate(-500, -260)`}
              >
                {/* Graticule Lines */}
                {[90, 170, 250, 330, 410].map((yLine) => (
                  <line
                    key={`lat-${yLine}`}
                    x1="20"
                    y1={yLine}
                    x2="980"
                    y2={yLine}
                    stroke={darkMode ? '#145247' : '#a9c7cc'}
                    strokeWidth="0.8"
                    strokeDasharray="4 6"
                    opacity="0.5"
                  />
                ))}
                {[120, 260, 400, 540, 680, 820].map((xLine) => (
                  <line
                    key={`lng-${xLine}`}
                    x1={xLine}
                    y1="20"
                    x2={xLine}
                    y2="500"
                    stroke={darkMode ? '#145247' : '#a9c7cc'}
                    strokeWidth="0.8"
                    strokeDasharray="4 6"
                    opacity="0.5"
                  />
                ))}

                {/* Stylized Countries & Historical Regions */}
                {regions.map((region) => (
                  <g key={region.id}>
                    <polygon
                      points={toPolyPoints(region.points)}
                      fill={darkMode ? region.fillDark : region.fillLight}
                      stroke={region.highlight ? '#f59e0b' : darkMode ? '#2f8c70' : '#4a8570'}
                      strokeWidth={region.highlight ? 2.4 : 1.3}
                      strokeLinejoin="round"
                      opacity={region.highlight ? 0.96 : 0.88}
                    />
                  </g>
                ))}

                {/* Sea Labels */}
                {seas.map((sea) => {
                  const pt = project(sea.lat, sea.lng);
                  return (
                    <text
                      key={sea.id}
                      x={pt.x}
                      y={pt.y}
                      textAnchor="middle"
                      fill={darkMode ? '#5eead4' : '#0f766e'}
                      fontSize="10"
                      fontStyle="italic"
                      opacity="0.65"
                      className="pointer-events-none"
                    >
                      {isArabic ? sea.nameAr : sea.nameEn}
                    </text>
                  );
                })}

                {/* Country / Region Labels */}
                {showCountries &&
                  regions
                    .filter((r) => r.id !== 'europe_bg')
                    .map((region) => {
                      const pt = project(region.labelLat, region.labelLng);
                      return (
                        <g key={`lbl-${region.id}`} className="pointer-events-none">
                          <text
                            x={pt.x}
                            y={pt.y}
                            textAnchor="middle"
                            fill={darkMode ? (region.highlight ? '#fde68a' : '#a7f3d0') : (region.highlight ? '#92400e' : '#065f46')}
                            stroke={darkMode ? '#022c22' : '#f0fdf4'}
                            strokeWidth="3"
                            paintOrder="stroke"
                            fontSize={region.highlight ? '11.5' : '9.5'}
                            fontWeight={region.highlight ? '800' : '700'}
                            opacity={region.highlight ? 0.98 : 0.85}
                          >
                            {isArabic ? region.nameAr : region.nameEn}
                          </text>
                        </g>
                      );
                    })}

                {/* Cultural & Scientific Interaction Corridors (أماكن التفاعل) */}
                {visibleHubs.map((hub) => {
                  const locA = placeMap.get(hub.placeIds[0]);
                  const locB = placeMap.get(hub.placeIds[1]);
                  if (!locA || !locB) return null;
                  const curve = buildCurvePath(locA, locB);
                  const isActiveHub = activeHubId === hub.id;
                  return (
                    <g
                      key={hub.id}
                      data-interactive="true"
                      className="cursor-pointer"
                      onClick={() => {
                        setActiveHubId(isActiveHub ? null : hub.id);
                        setActiveJourneyId(null);
                      }}
                    >
                      <path
                        d={curve.d}
                        fill="none"
                        stroke={isActiveHub ? '#fde047' : '#38bdf8'}
                        strokeWidth={isActiveHub ? 4 : 2.1}
                        strokeDasharray="6 5"
                        opacity={isActiveHub ? 0.98 : 0.65}
                        filter={isActiveHub ? 'url(#atlasGlow)' : undefined}
                      />
                      {/* Interaction Midpoint Diamond */}
                      <g transform={`translate(${curve.mx}, ${curve.my})`}>
                        <polygon
                          points="0,-7 7,0 0,7 -7,0"
                          fill={isActiveHub ? '#f59e0b' : '#0ea5e9'}
                          stroke="#ffffff"
                          strokeWidth="1.4"
                        />
                        {isActiveHub && (
                          <g transform="translate(0, -14)">
                            <rect
                              x="-48"
                              y="-13"
                              width="96"
                              height="18"
                              rx="6"
                              fill={darkMode ? '#022c22' : '#064e3b'}
                              stroke="#fbbf24"
                              strokeWidth="1"
                            />
                            <text
                              x="0"
                              y="-1"
                              textAnchor="middle"
                              fill="#fef3c7"
                              fontSize="9"
                              fontWeight="700"
                            >
                              {isArabic ? hub.exchangeTagAr : hub.exchangeTagEn}
                            </text>
                          </g>
                        )}
                      </g>
                    </g>
                  );
                })}

                {/* Active Documented Scholarly Journey Route */}
                {activeJourney && (() => {
                  const stops = activeJourney.stopPlaceIds
                    .map((pid) => placeMap.get(pid))
                    .filter((p): p is AtlasLocation => Boolean(p));
                  if (stops.length < 2) return null;
                  const ptsStr = stops
                    .map((s) => {
                      const pt = project(s.lat, s.lng);
                      return `${pt.x},${pt.y}`;
                    })
                    .join(' ');
                  return (
                    <g>
                      <polyline
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="6"
                        opacity="0.22"
                        strokeLinejoin="round"
                        points={ptsStr}
                      />
                      <polyline
                        fill="none"
                        stroke="#fbbf24"
                        strokeWidth="3.2"
                        strokeDasharray="8 6"
                        strokeLinejoin="round"
                        points={ptsStr}
                        filter="url(#atlasGlow)"
                      />
                      {stops.map((st, idx) => {
                        const pt = project(st.lat, st.lng);
                        return (
                          <g key={`stop-${st.id}`} transform={`translate(${pt.x + 11}, ${pt.y - 11})`}>
                            <circle r="8.5" fill="#f59e0b" stroke="#fffbeb" strokeWidth="1.4" />
                            <text
                              x="0"
                              y="3"
                              textAnchor="middle"
                              fill="#022c22"
                              fontSize="9"
                              fontWeight="800"
                            >
                              {idx + 1}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  );
                })()}

                {/* Site Markers */}
                {visibleLocations.map((loc) => {
                  const pt = project(loc.lat, loc.lng);
                  const isSelected = loc.id === selectedLocation.id;
                  const isHovered = loc.id === hoveredPlaceId;
                  const isHubEndpoint = activeHub?.placeIds.includes(loc.id);
                  const color = CATEGORY_COLORS[loc.category];
                  return (
                    <g
                      key={loc.id}
                      data-interactive="true"
                      data-testid={`atlas-pin-${loc.id}`}
                      transform={`translate(${pt.x}, ${pt.y})`}
                      className="cursor-pointer"
                      onClick={() => {
                        setSelectedPlaceId(loc.id);
                      }}
                      onMouseEnter={() => setHoveredPlaceId(loc.id)}
                      onMouseLeave={() => setHoveredPlaceId(null)}
                    >
                      {(isSelected || isHubEndpoint) && (
                        <circle
                          r={isSelected ? 17 : 13}
                          fill={isHubEndpoint ? '#38bdf8' : color}
                          opacity="0.28"
                        />
                      )}
                      <circle
                        r={isSelected ? 8.5 : isHovered ? 7.5 : 5.8}
                        fill={isSelected ? '#ffffff' : color}
                        stroke={isSelected ? '#f59e0b' : '#022c22'}
                        strokeWidth={isSelected ? 3 : 1.5}
                      />
                      {(isSelected || isHovered || viewMode === 'tunisia' || loc.isTunisiaSpecial && viewMode !== 'world') && (
                        <text
                          x="0"
                          y={isSelected ? -13 : -10}
                          textAnchor="middle"
                          fill={darkMode ? '#fef3c7' : '#022c22'}
                          stroke={darkMode ? '#022c22' : '#ffffff'}
                          strokeWidth="3.2"
                          paintOrder="stroke"
                          fontSize={isSelected ? '11' : '9.5'}
                          fontWeight={isSelected ? '800' : '700'}
                          className="pointer-events-none"
                        >
                          {isArabic ? loc.cityCountryAr.split('،')[0] : loc.cityCountryEn.split(',')[0]}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>

              {/* Classical Compass Rose (وردة الرياح) */}
              <g transform="translate(64, 456)" opacity="0.88" className="pointer-events-none">
                <circle r="28" fill={darkMode ? '#022c22' : '#f8fafc'} stroke="#f59e0b" strokeWidth="1.2" opacity="0.85" />
                <polygon points="0,-24 5,-5 0,-8 -5,-5" fill="#fbbf24" />
                <polygon points="0,24 5,5 0,8 -5,5" fill={darkMode ? '#34d399' : '#0f766e'} />
                <polygon points="24,0 5,5 8,0 5,-5" fill={darkMode ? '#34d399' : '#0f766e'} />
                <polygon points="-24,0 -5,5 -8,0 -5,-5" fill={darkMode ? '#34d399' : '#0f766e'} />
                <text x="0" y="-29" textAnchor="middle" fill="#fbbf24" fontSize="8.5" fontWeight="800">
                  {isArabic ? 'ش' : 'N'}
                </text>
              </g>
            </svg>

            {/* Floating Hover Tooltip */}
            {hoveredLocation && (
              <div
                className={`pointer-events-none absolute top-3 end-3 px-3 py-2 rounded-xl border text-xs shadow-lg ${
                  darkMode
                    ? 'bg-emerald-950/95 border-amber-500/40 text-amber-50'
                    : 'bg-white/95 border-emerald-200 text-emerald-950'
                }`}
              >
                <div className="font-bold text-amber-500">
                  {isArabic ? hoveredLocation.nameAr : hoveredLocation.nameEn}
                </div>
                <div className={`text-[11px] ${mutedText}`}>
                  {isArabic ? hoveredLocation.cityCountryAr : hoveredLocation.cityCountryEn}
                </div>
              </div>
            )}

            {/* Selected Interaction Hub Callout Overlay */}
            {activeHub && (
              <div
                className={`absolute bottom-3 start-3 end-3 sm:start-auto sm:max-w-sm px-3.5 py-2.5 rounded-xl border text-xs shadow-xl ${
                  darkMode
                    ? 'bg-[#032524]/95 border-sky-400/50 text-sky-50'
                    : 'bg-white/95 border-sky-300 text-slate-900'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-bold text-sky-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{isArabic ? activeHub.titleAr : activeHub.titleEn}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveHubId(null)}
                    aria-label={isArabic ? 'إغلاق' : 'Close'}
                    className="text-sky-300 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="mt-1 leading-relaxed">
                  {isArabic ? activeHub.summaryAr : activeHub.summaryEn}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeHub.placeIds.map((pid) => {
                    const pl = placeMap.get(pid);
                    if (!pl) return null;
                    return (
                      <button
                        key={pid}
                        type="button"
                        onClick={() => setSelectedPlaceId(pid)}
                        className="px-2 py-0.5 rounded-md bg-sky-500/20 border border-sky-400/40 text-[11px] font-bold hover:bg-sky-500/30"
                      >
                        {isArabic ? pl.cityCountryAr.split('،')[0] : pl.cityCountryEn.split(',')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Map Legend + Quick Sites List */}
          <div className={`px-3 py-2 border-t text-[11px] flex flex-wrap items-center justify-between gap-2 ${darkMode ? 'border-emerald-800 bg-emerald-950/70 text-emerald-200/85' : 'border-emerald-100 bg-emerald-50/70 text-emerald-900'}`}>
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                {isArabic ? 'جامع / مسجد' : 'Mosque'}
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                {isArabic ? 'مدرسة / جامعة' : 'University'}
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" />
                {isArabic ? 'مركز علمي' : 'Center'}
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block" />
                {isArabic ? 'زاوية' : 'Zawiya'}
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rotate-45 bg-sky-400 border border-white inline-block" />
                {isArabic ? 'نقطة تفاعل' : 'Exchange Hub'}
              </span>
            </div>
            <span className="font-mono text-amber-500" dir="ltr">
              {visibleLocations.length} / {ATLAS_LOCATIONS.length}
            </span>
          </div>

          <div className={`p-3 border-t max-h-36 overflow-y-auto flex flex-wrap gap-1.5 ${darkMode ? 'border-emerald-800 bg-emerald-950/45' : 'border-emerald-100 bg-emerald-50/35'}`}>
            {visibleLocations.length === 0 ? (
              <span className={`text-xs ${mutedText}`}>
                {isArabic ? 'لا توجد معالم مطابقة لبحثك الحالي.' : 'No sites match your filter.'}
              </span>
            ) : (
              visibleLocations.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => {
                    setSelectedPlaceId(loc.id);
                    if (!visibleIds.has(loc.id)) return;
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition flex items-center gap-1.5 ${
                    loc.id === selectedLocation.id
                      ? 'bg-amber-500 text-emerald-950 border-amber-400'
                      : darkMode
                      ? 'bg-emerald-950 border-emerald-800 text-emerald-200 hover:border-amber-400/50'
                      : 'bg-white border-emerald-200 text-emerald-900 hover:bg-emerald-50'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: CATEGORY_COLORS[loc.category] }}
                  />
                  <span>{isArabic ? loc.nameAr.split('–')[0].trim() : loc.nameEn}</span>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Selected Location Details Dossier */}
        <div className={`lg:col-span-5 rounded-2xl border p-5 sm:p-6 shadow-sm space-y-4 ${cardBg}`}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-amber-500">
                {selectedLocation.dynastyOrStateAr}
              </span>
              <h3 className="text-xl font-bold mt-0.5">
                {isArabic ? selectedLocation.nameAr : selectedLocation.nameEn}
              </h3>
              <p className={`text-xs mt-1 ${mutedText}`}>
                {isArabic ? selectedLocation.cityCountryAr : selectedLocation.cityCountryEn} • {selectedLocation.foundedDateAr}
              </p>
            </div>
            <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
          </div>

          <p className="text-sm leading-relaxed">{selectedLocation.summaryAr}</p>

          <div className={`p-3.5 rounded-xl border ${darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-[#fdfbf7] border-emerald-100'}`}>
            <div className="text-xs font-bold text-amber-500 mb-1 flex items-center gap-1.5">
              <Landmark className="w-3.5 h-3.5" />
              <span>{isArabic ? 'الدور الحضاري والعلمي:' : 'Scientific Role:'}</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed">{selectedLocation.scientificRoleAr}</p>
          </div>

          <div>
            <div className="text-xs font-bold text-amber-500 mb-1.5 flex items-center gap-1.5">
              <History className="w-3.5 h-3.5" />
              <span>{isArabic ? 'محطات وتواريخ موثقة:' : 'Documented Historical Events:'}</span>
            </div>
            <ul className="space-y-1 text-xs sm:text-sm list-disc list-inside">
              {selectedLocation.historicalEventsAr.map((ev, idx) => (
                <li key={idx}>{ev}</li>
              ))}
            </ul>
          </div>

          {selectedLocation.scholarIds.length > 0 && (
            <div className="pt-2 border-t border-emerald-500/15">
              <div className="text-xs font-bold mb-1.5 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-amber-400" />
                <span>{isArabic ? 'الأعلام المرتبطون بهذا المعلم:' : 'Linked Scholars:'}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedLocation.scholarIds.map((sid) => {
                  const sc = scholarMap.get(sid);
                  if (!sc) return null;
                  return (
                    <button
                      key={sid}
                      type="button"
                      onClick={() => onNavigateTab?.('scholars', sid)}
                      className={`px-2.5 py-1 rounded-lg border text-xs font-semibold transition ${
                        darkMode ? 'bg-emerald-950 border-emerald-700 text-amber-300 hover:border-amber-400' : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                      }`}
                    >
                      {isArabic ? sc.nameAr : sc.nameEn}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className={`text-[11px] ${mutedText}`}>
            <strong>{isArabic ? 'المصادر التوثيقية: ' : 'Sources: '}</strong>
            {selectedLocation.sourcesAr.join(' • ')}
          </div>
        </div>
      </div>

      {/* Interaction Hubs Directory (أماكن التفاعل الحضاري والعلمي) */}
      <div className={`rounded-2xl border p-5 space-y-3 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span>{isArabic ? 'أماكن ومحاور التفاعل العلمي والحضاري' : 'Places & Corridors of Scholarly Interaction'}</span>
          </h3>
          <span className={`text-xs ${mutedText}`}>
            {isArabic ? 'اضغط على أي محور لتسليط الضوء عليه على الخريطة التجسيدية' : 'Click any corridor to highlight it on the illustrative map'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {INTERACTION_HUBS.map((hub) => {
            const active = activeHubId === hub.id;
            return (
              <button
                key={hub.id}
                type="button"
                data-testid={`interaction-hub-${hub.id}`}
                onClick={() => {
                  const next = active ? null : hub.id;
                  setActiveHubId(next);
                  setShowInteractions(true);
                  setActiveJourneyId(null);
                  if (!active) {
                    const locA = placeMap.get(hub.placeIds[0]);
                    const locB = placeMap.get(hub.placeIds[1]);
                    if (locA && locB) {
                      if (locA.isTunisiaSpecial && locB.isTunisiaSpecial) {
                        setViewMode('tunisia');
                      } else if (
                        locA.regionFocus === 'maghreb_andalus_tunisia' &&
                        locB.regionFocus === 'maghreb_andalus_tunisia'
                      ) {
                        setViewMode('maghreb_andalus');
                      } else {
                        setViewMode('world');
                      }
                      resetCamera();
                    }
                  }
                }}
                className={`text-start p-3.5 rounded-xl border text-xs space-y-1.5 transition ${
                  active
                    ? 'bg-sky-500/20 border-sky-400 shadow-sm'
                    : darkMode
                    ? 'bg-emerald-950/60 border-emerald-800 hover:border-sky-400/50'
                    : 'bg-[#fdfbf7] border-emerald-100 hover:bg-sky-50/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm text-sky-400">
                    {isArabic ? hub.titleAr : hub.titleEn}
                  </span>
                </div>
                <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold ${darkMode ? 'bg-sky-900/60 text-sky-200' : 'bg-sky-100 text-sky-900'}`}>
                  {isArabic ? hub.exchangeTagAr : hub.exchangeTagEn}
                </span>
                <p className="leading-relaxed">{isArabic ? hub.summaryAr : hub.summaryEn}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Historical Eras & Dynasties Timeline + Documented Journeys */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className={`rounded-2xl border p-5 space-y-3 ${cardBg}`}>
          <h3 className="text-base font-bold flex items-center gap-2">
            <History className="w-4 h-4 text-amber-400" />
            <span>{isArabic ? 'العصور والدول والحضارات الإسلامية' : 'Islamic Dynasties & Historical Eras'}</span>
          </h3>
          <div className="space-y-2.5">
            {ATLAS_DYNASTY_ERAS.map((era) => (
              <div
                key={era.id}
                className={`p-3 rounded-xl border text-xs space-y-1 ${darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-[#fdfbf7] border-emerald-100'}`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-bold text-sm text-amber-500">{era.nameAr}</span>
                  <span className={mutedText}>{era.periodAr}</span>
                </div>
                <p className="leading-relaxed">{era.highlightsAr}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={`rounded-2xl border p-5 space-y-3 ${cardBg}`}>
          <h3 className="text-base font-bold flex items-center gap-2">
            <Route className="w-4 h-4 text-amber-400" />
            <span>{isArabic ? 'الرحلات العلمية الموثقة' : 'Documented Scholarly Journeys'}</span>
          </h3>
          <div className="space-y-2.5">
            {ATLAS_JOURNEYS.map((j) => {
              const active = activeJourney?.id === j.id;
              return (
                <button
                  key={j.id}
                  type="button"
                  onClick={() => {
                    const next = active ? null : j.id;
                    setActiveJourneyId(next);
                    setActiveHubId(null);
                    if (!active && j.stopPlaceIds[0]) {
                      setSelectedPlaceId(j.stopPlaceIds[0]);
                      setViewMode('world');
                      resetCamera();
                    }
                  }}
                  className={`w-full text-start p-3 rounded-xl border text-xs space-y-1 transition ${
                    active
                      ? 'bg-amber-500/20 border-amber-400'
                      : darkMode
                      ? 'bg-emerald-950/60 border-emerald-800 hover:border-amber-400/50'
                      : 'bg-[#fdfbf7] border-emerald-100 hover:bg-emerald-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-amber-500">
                      {isArabic ? j.titleAr : j.titleEn}
                    </span>
                    <span className={mutedText}>{j.eraAr}</span>
                  </div>
                  <p className="leading-relaxed">{j.descriptionAr}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
