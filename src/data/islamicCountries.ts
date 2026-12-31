/**
 * Comprehensive directory of OIC Islamic countries, major cities, capitals, and GPS lookup helpers.
 */
import { calculateDistanceMeters } from '../utils/mosqueUtils';

export interface IslamicCountryCity {
  id: string;
  countryEn: string;
  countryAr: string;
  name: string; // e.g. "Tunis, Tunisia"
  nameAr: string; // e.g. "تونس، تونس"
  capital: string;
  capitalAr: string;
  lat: number;
  lng: number;
  timezone: string;
  region:
    | 'Arab Maghreb'
    | 'Middle East'
    | 'Gulf'
    | 'South Asia'
    | 'Central Asia'
    | 'Southeast Asia'
    | 'Sub-Saharan Africa'
    | 'Europe'
    | 'Americas';
  regionAr: string;
}

export interface IslamicCountryGroup {
  countryEn: string;
  countryAr: string;
  region: IslamicCountryCity['region'];
  regionAr: string;
  cities: IslamicCountryCity[];
}

/**
 * Helper to concisely define multiple major cities per Islamic country.
 */
function countryCities(
  countryEn: string,
  countryAr: string,
  capital: string,
  capitalAr: string,
  timezone: string,
  region: IslamicCountryCity['region'],
  regionAr: string,
  cities: Array<{
    id: string;
    cityEn: string;
    cityAr: string;
    lat: number;
    lng: number;
    labelAr?: string;
  }>
): IslamicCountryCity[] {
  return cities.map((c) => ({
    id: c.id,
    countryEn,
    countryAr,
    name: `${c.cityEn}, ${countryEn}`,
    nameAr: `${c.cityAr}، ${countryAr}`,
    capital,
    capitalAr: c.labelAr || capitalAr,
    lat: c.lat,
    lng: c.lng,
    timezone,
    region,
    regionAr,
  }));
}

/**
 * Comprehensive list of all 57 Islamic countries (OIC members & Muslim-majority nations)
 * plus major Muslim communities worldwide, with each country's most important cities.
 */
export const ALL_ISLAMIC_CITIES: IslamicCountryCity[] = [
  // ================= HOLY SANCTUARIES & GULF =================
  ...countryCities('Saudi Arabia', 'المملكة العربية السعودية', 'Riyadh', 'الرياض', 'Asia/Riyadh', 'Gulf', 'الخليج والجزيرة العربية', [
    { id: 'sa-mecca', cityEn: 'Mecca', cityAr: 'مكة المكرمة', lat: 21.3891, lng: 39.8579, labelAr: 'مكة المكرمة (الحرم المكي)' },
    { id: 'sa-medina', cityEn: 'Medina', cityAr: 'المدينة المنورة', lat: 24.5247, lng: 39.5692, labelAr: 'المدينة المنورة (المسجد النبوي)' },
    { id: 'sa-riyadh', cityEn: 'Riyadh', cityAr: 'الرياض', lat: 24.7136, lng: 46.6753 },
    { id: 'sa-jeddah', cityEn: 'Jeddah', cityAr: 'جدة', lat: 21.4858, lng: 39.1925 },
    { id: 'sa-dammam', cityEn: 'Dammam', cityAr: 'الدمام', lat: 26.4207, lng: 50.0888 },
    { id: 'sa-taif', cityEn: 'Taif', cityAr: 'الطائف', lat: 21.2854, lng: 40.4262 },
    { id: 'sa-abha', cityEn: 'Abha', cityAr: 'أبها', lat: 18.2164, lng: 42.5053 },
    { id: 'sa-tabuk', cityEn: 'Tabuk', cityAr: 'تبوك', lat: 28.3835, lng: 36.5662 },
  ]),
  ...countryCities('Palestine', 'فلسطين', 'Al-Quds', 'القدس الشريف', 'Asia/Jerusalem', 'Middle East', 'بلاد الشام والشرق الأوسط', [
    { id: 'ps-jerusalem', cityEn: 'Jerusalem (Al-Quds)', cityAr: 'القدس الشريف', lat: 31.7767, lng: 35.2345, labelAr: 'القدس الشريف (المسجد الأقصى)' },
    { id: 'ps-gaza', cityEn: 'Gaza', cityAr: 'غزة', lat: 31.5017, lng: 34.4668 },
    { id: 'ps-hebron', cityEn: 'Hebron (Al-Khalil)', cityAr: 'الخليل', lat: 31.5326, lng: 35.0998 },
    { id: 'ps-nablus', cityEn: 'Nablus', cityAr: 'نابلس', lat: 32.2211, lng: 35.2544 },
    { id: 'ps-ramallah', cityEn: 'Ramallah', cityAr: 'رام الله', lat: 31.9038, lng: 35.2034 },
  ]),
  ...countryCities('UAE', 'الإمارات العربية المتحدة', 'Abu Dhabi', 'أبوظبي', 'Asia/Dubai', 'Gulf', 'الخليج والجزيرة العربية', [
    { id: 'ae-dubai', cityEn: 'Dubai', cityAr: 'دبي', lat: 25.2048, lng: 55.2708 },
    { id: 'ae-abudhabi', cityEn: 'Abu Dhabi', cityAr: 'أبوظبي', lat: 24.4539, lng: 54.3773 },
    { id: 'ae-sharjah', cityEn: 'Sharjah', cityAr: 'الشارقة', lat: 25.3463, lng: 55.4209 },
    { id: 'ae-alain', cityEn: 'Al Ain', cityAr: 'العين', lat: 24.1302, lng: 55.8023 },
    { id: 'ae-rak', cityEn: 'Ras Al Khaimah', cityAr: 'رأس الخيمة', lat: 25.8007, lng: 55.9762 },
  ]),
  ...countryCities('Qatar', 'قطر', 'Doha', 'الدوحة', 'Asia/Qatar', 'Gulf', 'الخليج والجزيرة العربية', [
    { id: 'qa-doha', cityEn: 'Doha', cityAr: 'الدوحة', lat: 25.2854, lng: 51.5310 },
    { id: 'qa-wakrah', cityEn: 'Al Wakrah', cityAr: 'الوكرة', lat: 25.1715, lng: 51.6034 },
    { id: 'qa-khor', cityEn: 'Al Khor', cityAr: 'الخور', lat: 25.6804, lng: 51.4969 },
    { id: 'qa-rayyan', cityEn: 'Al Rayyan', cityAr: 'الريان', lat: 25.2522, lng: 51.4393 },
  ]),
  ...countryCities('Kuwait', 'الكويت', 'Kuwait City', 'مدينة الكويت', 'Asia/Kuwait', 'Gulf', 'الخليج والجزيرة العربية', [
    { id: 'kw-kuwait', cityEn: 'Kuwait City', cityAr: 'مدينة الكويت', lat: 29.3759, lng: 47.9774 },
    { id: 'kw-hawalli', cityEn: 'Hawalli', cityAr: 'حولي', lat: 29.3328, lng: 48.0286 },
    { id: 'kw-salmiya', cityEn: 'Salmiya', cityAr: 'السالمية', lat: 29.3342, lng: 48.0761 },
    { id: 'kw-jahra', cityEn: 'Al Jahra', cityAr: 'الجهراء', lat: 29.3375, lng: 47.6581 },
    { id: 'kw-ahmadi', cityEn: 'Al Ahmadi', cityAr: 'الأحمدي', lat: 29.0769, lng: 48.0839 },
  ]),
  ...countryCities('Oman', 'سلطنة عُمان', 'Muscat', 'مسقط', 'Asia/Muscat', 'Gulf', 'الخليج والجزيرة العربية', [
    { id: 'om-muscat', cityEn: 'Muscat', cityAr: 'مسقط', lat: 23.5880, lng: 58.3829 },
    { id: 'om-salalah', cityEn: 'Salalah', cityAr: 'صلالة', lat: 17.0151, lng: 54.0924 },
    { id: 'om-sohar', cityEn: 'Sohar', cityAr: 'صحار', lat: 24.3461, lng: 56.7075 },
    { id: 'om-nizwa', cityEn: 'Nizwa', cityAr: 'نزوى', lat: 22.9333, lng: 57.5333 },
    { id: 'om-sur', cityEn: 'Sur', cityAr: 'صور', lat: 22.5667, lng: 59.5289 },
  ]),
  ...countryCities('Bahrain', 'البحرين', 'Manama', 'المنامة', 'Asia/Bahrain', 'Gulf', 'الخليج والجزيرة العربية', [
    { id: 'bh-manama', cityEn: 'Manama', cityAr: 'المنامة', lat: 26.2285, lng: 50.5860 },
    { id: 'bh-muharraq', cityEn: 'Muharraq', cityAr: 'المحرق', lat: 26.2572, lng: 50.6119 },
    { id: 'bh-riffa', cityEn: 'Riffa', cityAr: 'الرفاع', lat: 26.1300, lng: 50.5550 },
    { id: 'bh-isa-town', cityEn: 'Isa Town', cityAr: 'مدينة عيسى', lat: 26.1736, lng: 50.5478 },
  ]),
  ...countryCities('Yemen', 'اليمن', 'Sanaa', 'صنعاء', 'Asia/Aden', 'Gulf', 'الخليج والجزيرة العربية', [
    { id: 'ye-sanaa', cityEn: 'Sanaa', cityAr: 'صنعاء', lat: 15.3694, lng: 44.1910 },
    { id: 'ye-aden', cityEn: 'Aden', cityAr: 'عدن', lat: 12.7855, lng: 45.0187 },
    { id: 'ye-taiz', cityEn: 'Taiz', cityAr: 'تعز', lat: 13.5789, lng: 44.0219 },
    { id: 'ye-mukalla', cityEn: 'Al Mukalla', cityAr: 'المكلا', lat: 14.5425, lng: 49.1242 },
    { id: 'ye-hudaydah', cityEn: 'Al Hudaydah', cityAr: 'الحديدة', lat: 14.7979, lng: 42.9540 },
    { id: 'ye-ibb', cityEn: 'Ibb', cityAr: 'إب', lat: 13.9667, lng: 44.1667 },
  ]),

  // ================= ARAB MAGHREB & NORTH AFRICA =================
  ...countryCities('Tunisia', 'تونس', 'Tunis', 'تونس', 'Africa/Tunis', 'Arab Maghreb', 'المغرب العربي وشمال إفريقيا', [
    { id: 'tn-tunis', cityEn: 'Tunis', cityAr: 'تونس', lat: 36.8065, lng: 10.1815, labelAr: 'تونس (جامع الزيتونة المعمور)' },
    { id: 'tn-sfax', cityEn: 'Sfax', cityAr: 'صفاقس', lat: 34.7406, lng: 10.7603 },
    { id: 'tn-sousse', cityEn: 'Sousse', cityAr: 'سوسة', lat: 35.8256, lng: 10.6369 },
    { id: 'tn-kairouan', cityEn: 'Kairouan', cityAr: 'القيروان', lat: 35.6781, lng: 10.0963, labelAr: 'القيروان (جامع عقبة بن نافع)' },
    { id: 'tn-bizerte', cityEn: 'Bizerte', cityAr: 'بنزرت', lat: 37.2746, lng: 9.8739 },
    { id: 'tn-gabes', cityEn: 'Gabes', cityAr: 'قابس', lat: 33.8815, lng: 10.0982 },
    { id: 'tn-monastir', cityEn: 'Monastir', cityAr: 'المنستير', lat: 35.7643, lng: 10.8113 },
    { id: 'tn-mahdia', cityEn: 'Mahdia', cityAr: 'المهدية', lat: 35.5024, lng: 11.0457 },
    { id: 'tn-chebba', cityEn: 'Chebba (Al-Adhima)', cityAr: 'الشابة العظيمة', lat: 35.2372, lng: 11.1150, labelAr: 'الشابة العظيمة (الزاوية والرباط التاريخي)' },
    { id: 'tn-teboulba', cityEn: 'Teboulba (Al-Areeqa)', cityAr: 'طبلبة العريقة', lat: 35.6389, lng: 10.9758, labelAr: 'طبلبة العريقة (الرباط والزوايا التاريخية)' },
    { id: 'tn-nabeul', cityEn: 'Nabeul', cityAr: 'نابل', lat: 36.4561, lng: 10.7376 },
    { id: 'tn-gafsa', cityEn: 'Gafsa', cityAr: 'قفصة', lat: 34.4250, lng: 8.7842 },
    { id: 'tn-tozeur', cityEn: 'Tozeur', cityAr: 'توزر', lat: 33.9197, lng: 8.1335 },
  ]),
  ...countryCities('Algeria', 'الجزائر', 'Algiers', 'الجزائر', 'Africa/Algiers', 'Arab Maghreb', 'المغرب العربي وشمال إفريقيا', [
    { id: 'dz-algiers', cityEn: 'Algiers', cityAr: 'الجزائر العاصمة', lat: 36.7538, lng: 3.0588, labelAr: 'الجزائر (جامع الجزائر الأعظم)' },
    { id: 'dz-oran', cityEn: 'Oran', cityAr: 'وهران', lat: 35.6977, lng: -0.6308 },
    { id: 'dz-constantine', cityEn: 'Constantine', cityAr: 'قسنطينة', lat: 36.3650, lng: 6.6147 },
    { id: 'dz-annaba', cityEn: 'Annaba', cityAr: 'عنابة', lat: 36.9000, lng: 7.7667 },
    { id: 'dz-tlemcen', cityEn: 'Tlemcen', cityAr: 'تلمسان', lat: 34.8783, lng: -1.3150 },
    { id: 'dz-setif', cityEn: 'Setif', cityAr: 'سطيف', lat: 36.1911, lng: 5.4137 },
    { id: 'dz-batna', cityEn: 'Batna', cityAr: 'باتنة', lat: 35.5559, lng: 6.1741 },
    { id: 'dz-ghardaia', cityEn: 'Ghardaia', cityAr: 'غرداية', lat: 32.4909, lng: 3.6735 },
  ]),
  ...countryCities('Morocco', 'المغرب', 'Rabat', 'الرباط', 'Africa/Casablanca', 'Arab Maghreb', 'المغرب العربي وشمال إفريقيا', [
    { id: 'ma-rabat', cityEn: 'Rabat', cityAr: 'الرباط', lat: 34.0209, lng: -6.8416 },
    { id: 'ma-casablanca', cityEn: 'Casablanca', cityAr: 'الدار البيضاء', lat: 33.5731, lng: -7.5898, labelAr: 'الدار البيضاء (مسجد الحسن الثاني)' },
    { id: 'ma-fez', cityEn: 'Fez', cityAr: 'فاس', lat: 34.0181, lng: -5.0078, labelAr: 'فاس (جامع القرويين)' },
    { id: 'ma-marrakech', cityEn: 'Marrakech', cityAr: 'مراكش', lat: 31.6295, lng: -7.9811 },
    { id: 'ma-tangier', cityEn: 'Tangier', cityAr: 'طنجة', lat: 35.7595, lng: -5.8340 },
    { id: 'ma-agadir', cityEn: 'Agadir', cityAr: 'أكادير', lat: 30.4278, lng: -9.5981 },
    { id: 'ma-meknes', cityEn: 'Meknes', cityAr: 'مكناس', lat: 33.8935, lng: -5.5473 },
    { id: 'ma-oujda', cityEn: 'Oujda', cityAr: 'وجدة', lat: 34.6814, lng: -1.9086 },
  ]),
  ...countryCities('Libya', 'ليبيا', 'Tripoli', 'طرابلس', 'Africa/Tripoli', 'Arab Maghreb', 'المغرب العربي وشمال إفريقيا', [
    { id: 'ly-tripoli', cityEn: 'Tripoli', cityAr: 'طرابلس', lat: 32.8872, lng: 13.1913 },
    { id: 'ly-benghazi', cityEn: 'Benghazi', cityAr: 'بنغازي', lat: 32.1194, lng: 20.0868 },
    { id: 'ly-misrata', cityEn: 'Misrata', cityAr: 'مصراتة', lat: 32.3754, lng: 15.0925 },
    { id: 'ly-zliten', cityEn: 'Zliten', cityAr: 'زليتن', lat: 32.4674, lng: 14.5687 },
    { id: 'ly-sabha', cityEn: 'Sabha', cityAr: 'سبها', lat: 27.0377, lng: 14.4283 },
  ]),
  ...countryCities('Mauritania', 'موريتانيا', 'Nouakchott', 'نواكشوط', 'Africa/Nouakchott', 'Arab Maghreb', 'المغرب العربي وشمال إفريقيا', [
    { id: 'mr-nouakchott', cityEn: 'Nouakchott', cityAr: 'نواكشوط', lat: 18.0735, lng: -15.9582, labelAr: 'نواكشوط (بلاد شنقيط)' },
    { id: 'mr-nouadhibou', cityEn: 'Nouadhibou', cityAr: 'نواذيبو', lat: 20.9419, lng: -17.0384 },
    { id: 'mr-chinguetti', cityEn: 'Chinguetti', cityAr: 'شنقيط', lat: 20.4630, lng: -12.3620 },
    { id: 'mr-kiffa', cityEn: 'Kiffa', cityAr: 'كيفة', lat: 16.6166, lng: -11.4045 },
  ]),
  ...countryCities('Egypt', 'مصر', 'Cairo', 'القاهرة', 'Africa/Cairo', 'Middle East', 'بلاد الشام والشرق الأوسط', [
    { id: 'eg-cairo', cityEn: 'Cairo', cityAr: 'القاهرة', lat: 30.0444, lng: 31.2357, labelAr: 'القاهرة (الجامع الأزهر الشريف)' },
    { id: 'eg-alexandria', cityEn: 'Alexandria', cityAr: 'الإسكندرية', lat: 31.2001, lng: 29.9187 },
    { id: 'eg-giza', cityEn: 'Giza', cityAr: 'الجيزة', lat: 30.0131, lng: 31.2089 },
    { id: 'eg-mansoura', cityEn: 'Mansoura', cityAr: 'المنصورة', lat: 31.0409, lng: 31.3785 },
    { id: 'eg-tanta', cityEn: 'Tanta', cityAr: 'طنطا', lat: 30.7865, lng: 31.0004 },
    { id: 'eg-asyut', cityEn: 'Asyut', cityAr: 'أسيوط', lat: 27.1809, lng: 31.1837 },
    { id: 'eg-luxor', cityEn: 'Luxor', cityAr: 'الأقصر', lat: 25.6872, lng: 32.6396 },
    { id: 'eg-aswan', cityEn: 'Aswan', cityAr: 'أسوان', lat: 24.0889, lng: 32.8998 },
  ]),
  ...countryCities('Sudan', 'السودان', 'Khartoum', 'الخرطوم', 'Africa/Khartoum', 'Arab Maghreb', 'المغرب العربي وشمال إفريقيا', [
    { id: 'sd-khartoum', cityEn: 'Khartoum', cityAr: 'الخرطوم', lat: 15.5007, lng: 32.5599 },
    { id: 'sd-omdurman', cityEn: 'Omdurman', cityAr: 'أم درمان', lat: 15.6445, lng: 32.4777 },
    { id: 'sd-portsudan', cityEn: 'Port Sudan', cityAr: 'بورتسودان', lat: 19.6158, lng: 37.2164 },
    { id: 'sd-kassala', cityEn: 'Kassala', cityAr: 'كسلا', lat: 15.4509, lng: 36.4000 },
    { id: 'sd-wadmadani', cityEn: 'Wad Madani', cityAr: 'ود مدني', lat: 14.4012, lng: 33.5199 },
  ]),

  // ================= LEVANT & MIDDLE EAST =================
  ...countryCities('Jordan', 'الأردن', 'Amman', 'عمّان', 'Asia/Amman', 'Middle East', 'بلاد الشام والشرق الأوسط', [
    { id: 'jo-amman', cityEn: 'Amman', cityAr: 'عمّان', lat: 31.9454, lng: 35.9284 },
    { id: 'jo-zarqa', cityEn: 'Zarqa', cityAr: 'الزرقاء', lat: 32.0728, lng: 36.0880 },
    { id: 'jo-irbid', cityEn: 'Irbid', cityAr: 'إربد', lat: 32.5568, lng: 35.8469 },
    { id: 'jo-aqaba', cityEn: 'Aqaba', cityAr: 'العقبة', lat: 29.5321, lng: 35.0063 },
    { id: 'jo-karak', cityEn: 'Al Karak', cityAr: 'الكرك', lat: 31.1853, lng: 35.7048 },
  ]),
  ...countryCities('Syria', 'سوريا', 'Damascus', 'دمشق', 'Asia/Damascus', 'Middle East', 'بلاد الشام والشرق الأوسط', [
    { id: 'sy-damascus', cityEn: 'Damascus', cityAr: 'دمشق', lat: 33.5138, lng: 36.2765, labelAr: 'دمشق (الجامع الأموي الكبير)' },
    { id: 'sy-aleppo', cityEn: 'Aleppo', cityAr: 'حلب', lat: 36.2021, lng: 37.1343 },
    { id: 'sy-homs', cityEn: 'Homs', cityAr: 'حمص', lat: 34.7324, lng: 36.7137 },
    { id: 'sy-hama', cityEn: 'Hama', cityAr: 'حماة', lat: 35.1318, lng: 36.7578 },
    { id: 'sy-latakia', cityEn: 'Latakia', cityAr: 'اللاذقية', lat: 35.5317, lng: 35.7901 },
  ]),
  ...countryCities('Lebanon', 'لبنان', 'Beirut', 'بيروت', 'Asia/Beirut', 'Middle East', 'بلاد الشام والشرق الأوسط', [
    { id: 'lb-beirut', cityEn: 'Beirut', cityAr: 'بيروت', lat: 33.8938, lng: 35.5018 },
    { id: 'lb-tripoli', cityEn: 'Tripoli', cityAr: 'طرابلس', lat: 34.4335, lng: 35.8442 },
    { id: 'lb-sidon', cityEn: 'Sidon', cityAr: 'صيدا', lat: 33.5572, lng: 35.3729 },
    { id: 'lb-tyre', cityEn: 'Tyre', cityAr: 'صور', lat: 33.2705, lng: 35.2038 },
  ]),
  ...countryCities('Iraq', 'العراق', 'Baghdad', 'بغداد', 'Asia/Baghdad', 'Middle East', 'بلاد الشام والشرق الأوسط', [
    { id: 'iq-baghdad', cityEn: 'Baghdad', cityAr: 'بغداد', lat: 33.3152, lng: 44.3661, labelAr: 'بغداد (دار السلام)' },
    { id: 'iq-basra', cityEn: 'Basra', cityAr: 'البصرة', lat: 30.5085, lng: 47.7804 },
    { id: 'iq-mosul', cityEn: 'Mosul', cityAr: 'الموصل', lat: 36.3350, lng: 43.1189 },
    { id: 'iq-erbil', cityEn: 'Erbil', cityAr: 'أربيل', lat: 36.1911, lng: 44.0092 },
    { id: 'iq-najaf', cityEn: 'Najaf', cityAr: 'النجف', lat: 31.9996, lng: 44.3120 },
    { id: 'iq-karbala', cityEn: 'Karbala', cityAr: 'كربلاء', lat: 32.6160, lng: 44.0249 },
    { id: 'iq-kirkuk', cityEn: 'Kirkuk', cityAr: 'كركوك', lat: 35.4681, lng: 44.3922 },
  ]),
  ...countryCities('Iran', 'إيران', 'Tehran', 'طهران', 'Asia/Tehran', 'Middle East', 'بلاد الشام والشرق الأوسط', [
    { id: 'ir-tehran', cityEn: 'Tehran', cityAr: 'طهران', lat: 35.6892, lng: 51.3890 },
    { id: 'ir-mashhad', cityEn: 'Mashhad', cityAr: 'مشهد', lat: 36.2605, lng: 59.6168 },
    { id: 'ir-isfahan', cityEn: 'Isfahan', cityAr: 'أصفهان', lat: 32.6546, lng: 51.6680 },
    { id: 'ir-shiraz', cityEn: 'Shiraz', cityAr: 'شيراز', lat: 29.5918, lng: 52.5837 },
    { id: 'ir-tabriz', cityEn: 'Tabriz', cityAr: 'تبريز', lat: 38.0962, lng: 46.2738 },
    { id: 'ir-qom', cityEn: 'Qom', cityAr: 'قم', lat: 34.6416, lng: 50.8746 },
  ]),
  ...countryCities('Turkey', 'تركيا', 'Ankara', 'أنقرة', 'Europe/Istanbul', 'Middle East', 'بلاد الشام والشرق الأوسط', [
    { id: 'tr-istanbul', cityEn: 'Istanbul', cityAr: 'إسطنبول', lat: 41.0082, lng: 28.9784, labelAr: 'إسطنبول (جامع آيا صوفيا والسلطان أحمد)' },
    { id: 'tr-ankara', cityEn: 'Ankara', cityAr: 'أنقرة', lat: 39.9334, lng: 32.8597 },
    { id: 'tr-izmir', cityEn: 'Izmir', cityAr: 'إزمير', lat: 38.4237, lng: 27.1428 },
    { id: 'tr-bursa', cityEn: 'Bursa', cityAr: 'بورصة', lat: 40.1885, lng: 29.0610 },
    { id: 'tr-konya', cityEn: 'Konya', cityAr: 'قونية', lat: 37.8746, lng: 32.4932 },
    { id: 'tr-antalya', cityEn: 'Antalya', cityAr: 'أنطاليا', lat: 36.8969, lng: 30.7133 },
    { id: 'tr-gaziantep', cityEn: 'Gaziantep', cityAr: 'غازي عنتاب', lat: 37.0662, lng: 37.3833 },
  ]),

  // ================= SOUTH ASIA =================
  ...countryCities('Pakistan', 'باكستان', 'Islamabad', 'إسلام آباد', 'Asia/Karachi', 'South Asia', 'جنوب آسيا', [
    { id: 'pk-islamabad', cityEn: 'Islamabad', cityAr: 'إسلام آباد', lat: 33.6844, lng: 73.0479, labelAr: 'إسلام آباد (فيصل مسجد)' },
    { id: 'pk-karachi', cityEn: 'Karachi', cityAr: 'كراتشي', lat: 24.8607, lng: 67.0011 },
    { id: 'pk-lahore', cityEn: 'Lahore', cityAr: 'لاهور', lat: 31.5204, lng: 74.3587 },
    { id: 'pk-peshawar', cityEn: 'Peshawar', cityAr: 'بيشاور', lat: 34.0151, lng: 71.5249 },
    { id: 'pk-multan', cityEn: 'Multan', cityAr: 'ملتان', lat: 30.1575, lng: 71.5249 },
    { id: 'pk-faisalabad', cityEn: 'Faisalabad', cityAr: 'فيصل آباد', lat: 31.4504, lng: 73.1350 },
    { id: 'pk-quetta', cityEn: 'Quetta', cityAr: 'كويتا', lat: 30.1798, lng: 66.9750 },
  ]),
  ...countryCities('Bangladesh', 'بنغلاديش', 'Dhaka', 'دكا', 'Asia/Dhaka', 'South Asia', 'جنوب آسيا', [
    { id: 'bd-dhaka', cityEn: 'Dhaka', cityAr: 'دكا', lat: 23.8103, lng: 90.4125, labelAr: 'دكا (مسجد بيت المكرم)' },
    { id: 'bd-chittagong', cityEn: 'Chittagong', cityAr: 'شيتاغونغ', lat: 22.3569, lng: 91.7832 },
    { id: 'bd-sylhet', cityEn: 'Sylhet', cityAr: 'سيلهت', lat: 24.8949, lng: 91.8687 },
    { id: 'bd-khulna', cityEn: 'Khulna', cityAr: 'خولنا', lat: 22.8456, lng: 89.5403 },
    { id: 'bd-rajshahi', cityEn: 'Rajshahi', cityAr: 'راجشاهي', lat: 24.3745, lng: 88.6042 },
  ]),
  ...countryCities('Afghanistan', 'أفغانستان', 'Kabul', 'كابل', 'Asia/Kabul', 'South Asia', 'جنوب آسيا', [
    { id: 'af-kabul', cityEn: 'Kabul', cityAr: 'كابل', lat: 34.5553, lng: 69.2075 },
    { id: 'af-herat', cityEn: 'Herat', cityAr: 'هرات', lat: 34.3529, lng: 62.2040 },
    { id: 'af-kandahar', cityEn: 'Kandahar', cityAr: 'قندهار', lat: 31.6289, lng: 65.7372 },
    { id: 'af-mazar', cityEn: 'Mazar-i-Sharif', cityAr: 'مزار شريف', lat: 36.7090, lng: 67.1109 },
  ]),
  ...countryCities('Maldives', 'المالديف', 'Malé', 'ماليه', 'Indian/Maldives', 'South Asia', 'جنوب آسيا', [
    { id: 'mv-male', cityEn: 'Malé', cityAr: 'ماليه', lat: 4.1755, lng: 73.5093 },
    { id: 'mv-addu', cityEn: 'Addu City', cityAr: 'مدينة أدو', lat: -0.6300, lng: 73.1586 },
  ]),

  // ================= SOUTHEAST ASIA =================
  ...countryCities('Indonesia', 'إندونيسيا', 'Jakarta', 'جاكرتا', 'Asia/Jakarta', 'Southeast Asia', 'جنوب شرق آسيا', [
    { id: 'id-jakarta', cityEn: 'Jakarta', cityAr: 'جاكرتا', lat: -6.2088, lng: 106.8456, labelAr: 'جاكرتا (مسجد الاستقلال الأكبر)' },
    { id: 'id-surabaya', cityEn: 'Surabaya', cityAr: 'سورابايا', lat: -7.2575, lng: 112.7521 },
    { id: 'id-bandung', cityEn: 'Bandung', cityAr: 'باندونغ', lat: -6.9175, lng: 107.6191 },
    { id: 'id-medan', cityEn: 'Medan', cityAr: 'ميدان', lat: 3.5952, lng: 98.6722 },
    { id: 'id-yogyakarta', cityEn: 'Yogyakarta', cityAr: 'يوغياكارتا', lat: -7.7956, lng: 110.3695 },
    { id: 'id-banda-aceh', cityEn: 'Banda Aceh', cityAr: 'باندا آتشيه', lat: 5.5483, lng: 95.3238 },
    { id: 'id-makassar', cityEn: 'Makassar', cityAr: 'ماكاسار', lat: -5.1477, lng: 119.4327 },
  ]),
  ...countryCities('Malaysia', 'ماليزيا', 'Kuala Lumpur', 'كوالالمبور', 'Asia/Kuala_Lumpur', 'Southeast Asia', 'جنوب شرق آسيا', [
    { id: 'my-kuala-lumpur', cityEn: 'Kuala Lumpur', cityAr: 'كوالالمبور', lat: 3.1390, lng: 101.6869, labelAr: 'كوالالمبور (المسجد الوطني)' },
    { id: 'my-putrajaya', cityEn: 'Putrajaya', cityAr: 'بوتراجايا', lat: 2.9264, lng: 101.6964 },
    { id: 'my-penang', cityEn: 'George Town (Penang)', cityAr: 'جورج تاون (بينانغ)', lat: 5.4141, lng: 100.3288 },
    { id: 'my-johor', cityEn: 'Johor Bahru', cityAr: 'جوهور بهرو', lat: 1.4927, lng: 103.7414 },
    { id: 'my-kota-kinabalu', cityEn: 'Kota Kinabalu', cityAr: 'كوتا كينابالو', lat: 5.9804, lng: 116.0735 },
  ]),
  ...countryCities('Brunei', 'بروناي', 'Bandar Seri Begawan', 'بندر سري بكاوة', 'Asia/Brunei', 'Southeast Asia', 'جنوب شرق آسيا', [
    { id: 'bn-bandar-seri-begawan', cityEn: 'Bandar Seri Begawan', cityAr: 'بندر سري بكاوة', lat: 4.9031, lng: 114.9398, labelAr: 'بندر سري بكاوة (جامع السلطان عمر علي)' },
    { id: 'bn-kuala-belait', cityEn: 'Kuala Belait', cityAr: 'كوالا بلايت', lat: 4.5836, lng: 114.2312 },
  ]),

  // ================= CENTRAL ASIA & CAUCASUS =================
  ...countryCities('Uzbekistan', 'أوزبكستان', 'Tashkent', 'طشقند', 'Asia/Tashkent', 'Central Asia', 'آسيا الوسطى والقوقاز', [
    { id: 'uz-tashkent', cityEn: 'Tashkent', cityAr: 'طشقند', lat: 41.2995, lng: 69.2401 },
    { id: 'uz-samarkand', cityEn: 'Samarkand', cityAr: 'سمرقند', lat: 39.6542, lng: 66.9597, labelAr: 'سمرقند (بلاد الإمام البخاري)' },
    { id: 'uz-bukhara', cityEn: 'Bukhara', cityAr: 'بخارى', lat: 39.7747, lng: 64.4286 },
    { id: 'uz-namangan', cityEn: 'Namangan', cityAr: 'نمنغان', lat: 41.0011, lng: 71.6683 },
  ]),
  ...countryCities('Kazakhstan', 'كازاخستان', 'Astana', 'أستانا', 'Asia/Almaty', 'Central Asia', 'آسيا الوسطى والقوقاز', [
    { id: 'kz-astana', cityEn: 'Astana', cityAr: 'أستانا', lat: 51.1694, lng: 71.4491, labelAr: 'أستانا (مسجد حضرة سلطان)' },
    { id: 'kz-almaty', cityEn: 'Almaty', cityAr: 'ألماتي', lat: 43.2220, lng: 76.8512 },
    { id: 'kz-shymkent', cityEn: 'Shymkent', cityAr: 'شيمكنت', lat: 42.3417, lng: 69.5901 },
    { id: 'kz-turkistan', cityEn: 'Turkistan', cityAr: 'تركستان', lat: 43.3019, lng: 68.2692 },
  ]),
  ...countryCities('Azerbaijan', 'أذربيجان', 'Baku', 'باكو', 'Asia/Baku', 'Central Asia', 'آسيا الوسطى والقوقاز', [
    { id: 'az-baku', cityEn: 'Baku', cityAr: 'باكو', lat: 40.4093, lng: 49.8671 },
    { id: 'az-ganja', cityEn: 'Ganja', cityAr: 'كنجة', lat: 40.6828, lng: 46.3606 },
    { id: 'az-sumqayit', cityEn: 'Sumqayit', cityAr: 'سومقاييت', lat: 40.5855, lng: 49.6317 },
  ]),
  ...countryCities('Kyrgyzstan', 'قيرغيزستان', 'Bishkek', 'بيشكك', 'Asia/Bishkek', 'Central Asia', 'آسيا الوسطى والقوقاز', [
    { id: 'kg-bishkek', cityEn: 'Bishkek', cityAr: 'بيشكك', lat: 42.8746, lng: 74.5698 },
    { id: 'kg-osh', cityEn: 'Osh', cityAr: 'أوش', lat: 40.5140, lng: 72.8161 },
  ]),
  ...countryCities('Tajikistan', 'طاجيكستان', 'Dushanbe', 'دوشنبه', 'Asia/Dushanbe', 'Central Asia', 'آسيا الوسطى والقوقاز', [
    { id: 'tj-dushanbe', cityEn: 'Dushanbe', cityAr: 'دوشنبه', lat: 38.5598, lng: 68.7870 },
    { id: 'tj-khujand', cityEn: 'Khujand', cityAr: 'خجند', lat: 40.2826, lng: 69.6222 },
  ]),
  ...countryCities('Turkmenistan', 'تركمانستان', 'Ashgabat', 'عشق آباد', 'Asia/Ashgabat', 'Central Asia', 'آسيا الوسطى والقوقاز', [
    { id: 'tm-ashgabat', cityEn: 'Ashgabat', cityAr: 'عشق آباد', lat: 37.9601, lng: 58.3261 },
    { id: 'tm-turkmenabat', cityEn: 'Turkmenabat', cityAr: 'تركمان آباد', lat: 39.0733, lng: 63.5786 },
  ]),

  // ================= SUB-SAHARAN AFRICA & HORN OF AFRICA =================
  ...countryCities('Senegal', 'السنغال', 'Dakar', 'داكار', 'Africa/Dakar', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'sn-dakar', cityEn: 'Dakar', cityAr: 'داكار', lat: 14.7167, lng: -17.4677, labelAr: 'داكار (جامع مسالك الجنان)' },
    { id: 'sn-touba', cityEn: 'Touba', cityAr: 'طوبى', lat: 14.8500, lng: -15.8833, labelAr: 'طوبى (المسجد الكبير)' },
    { id: 'sn-thies', cityEn: 'Thiès', cityAr: 'تييس', lat: 14.7910, lng: -16.9359 },
    { id: 'sn-saintlouis', cityEn: 'Saint-Louis', cityAr: 'سانت لويس', lat: 16.0179, lng: -16.4896 },
  ]),
  ...countryCities('Nigeria', 'نيجيريا', 'Abuja', 'أبوجا', 'Africa/Lagos', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'ng-abuja', cityEn: 'Abuja', cityAr: 'أبوجا', lat: 9.0765, lng: 7.3986, labelAr: 'أبوجا (المسجد الوطني)' },
    { id: 'ng-lagos', cityEn: 'Lagos', cityAr: 'لاغوس', lat: 6.5244, lng: 3.3792 },
    { id: 'ng-kano', cityEn: 'Kano', cityAr: 'كانو', lat: 12.0022, lng: 8.5920 },
    { id: 'ng-kaduna', cityEn: 'Kaduna', cityAr: 'كادونا', lat: 10.5105, lng: 7.4165 },
    { id: 'ng-sokoto', cityEn: 'Sokoto', cityAr: 'سوكوتو', lat: 13.0059, lng: 5.2476 },
    { id: 'ng-ibadan', cityEn: 'Ibadan', cityAr: 'إبادان', lat: 7.3775, lng: 3.9470 },
  ]),
  ...countryCities('Mali', 'مالي', 'Bamako', 'باماكو', 'Africa/Bamako', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'ml-bamako', cityEn: 'Bamako', cityAr: 'باماكو', lat: 12.6392, lng: -8.0029 },
    { id: 'ml-timbuktu', cityEn: 'Timbuktu', cityAr: 'تمبكتو', lat: 16.7666, lng: -3.0026, labelAr: 'تمبكتو التاريخية (مسجد سنكوري)' },
    { id: 'ml-sikasso', cityEn: 'Sikasso', cityAr: 'سيكاسو', lat: 11.3176, lng: -5.6665 },
  ]),
  ...countryCities('Niger', 'النيجر', 'Niamey', 'نيامي', 'Africa/Niamey', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'ne-niamey', cityEn: 'Niamey', cityAr: 'نيامي', lat: 13.5116, lng: 2.1254 },
    { id: 'ne-zinder', cityEn: 'Zinder', cityAr: 'زيندر', lat: 13.8053, lng: 8.9883 },
    { id: 'ne-agadez', cityEn: 'Agadez', cityAr: 'أغاديز', lat: 16.9733, lng: 7.9911 },
  ]),
  ...countryCities('Chad', 'تشاد', "N'Djamena", 'نجامينا', 'Africa/Ndjamena', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'td-ndjamena', cityEn: "N'Djamena", cityAr: 'نجامينا', lat: 12.1348, lng: 15.0557 },
    { id: 'td-moundou', cityEn: 'Moundou', cityAr: 'موندو', lat: 8.5667, lng: 16.0833 },
    { id: 'td-abeche', cityEn: 'Abéché', cityAr: 'أبشي', lat: 13.8292, lng: 20.8324 },
  ]),
  ...countryCities('Somalia', 'الصومال', 'Mogadishu', 'مقديشو', 'Africa/Mogadishu', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'so-mogadishu', cityEn: 'Mogadishu', cityAr: 'مقديشو', lat: 2.0469, lng: 45.3182, labelAr: 'مقديشو (مسجد فخر الدين)' },
    { id: 'so-hargeisa', cityEn: 'Hargeisa', cityAr: 'هرجيسا', lat: 9.5624, lng: 44.0770 },
    { id: 'so-kismayo', cityEn: 'Kismayo', cityAr: 'كيسمايو', lat: -0.3582, lng: 42.5454 },
    { id: 'so-bosaso', cityEn: 'Bosaso', cityAr: 'بوصاصو', lat: 11.2842, lng: 49.1816 },
  ]),
  ...countryCities('Djibouti', 'جيبوتي', 'Djibouti City', 'مدينة جيبوتي', 'Africa/Djibouti', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'dj-djibouti', cityEn: 'Djibouti City', cityAr: 'مدينة جيبوتي', lat: 11.5721, lng: 43.1456 },
    { id: 'dj-alisabieh', cityEn: 'Ali Sabieh', cityAr: 'علي صبيح', lat: 11.1558, lng: 42.7125 },
  ]),
  ...countryCities('Comoros', 'جزر القمر', 'Moroni', 'موروني', 'Indian/Comoro', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'km-moroni', cityEn: 'Moroni', cityAr: 'موروني', lat: -11.7172, lng: 43.2473 },
    { id: 'km-mutsamudu', cityEn: 'Mutsamudu', cityAr: 'موتسامودو', lat: -12.1667, lng: 44.4000 },
  ]),
  ...countryCities('Guinea', 'غينيا', 'Conakry', 'كوناكري', 'Africa/Conakry', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'gn-conakry', cityEn: 'Conakry', cityAr: 'كوناكري', lat: 9.6412, lng: -13.5784, labelAr: 'كوناكري (مسجد فيصل الكبير)' },
    { id: 'gn-kankan', cityEn: 'Kankan', cityAr: 'كانكان', lat: 10.3854, lng: -9.3057 },
    { id: 'gn-labe', cityEn: 'Labé', cityAr: 'لابي', lat: 11.3182, lng: -12.2833 },
  ]),
  ...countryCities('Guinea-Bissau', 'غينيا بيساو', 'Bissau', 'بيساو', 'Africa/Bissau', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'gw-bissau', cityEn: 'Bissau', cityAr: 'بيساو', lat: 11.8632, lng: -15.5977 },
    { id: 'gw-bafata', cityEn: 'Bafatá', cityAr: 'بافاتا', lat: 12.1717, lng: -14.6578 },
  ]),
  ...countryCities('Burkina Faso', 'بوركينا فاسو', 'Ouagadougou', 'واغادوغو', 'Africa/Ouagadougou', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'bf-ouagadougou', cityEn: 'Ouagadougou', cityAr: 'واغادوغو', lat: 12.3714, lng: -1.5197 },
    { id: 'bf-bobo', cityEn: 'Bobo-Dioulasso', cityAr: 'بوبو ديولاسو', lat: 11.1771, lng: -4.2979 },
  ]),
  ...countryCities('Sierra Leone', 'سيراليون', 'Freetown', 'فريتاون', 'Africa/Freetown', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'sl-freetown', cityEn: 'Freetown', cityAr: 'فريتاون', lat: 8.4844, lng: -13.2344 },
    { id: 'sl-bo', cityEn: 'Bo', cityAr: 'بو', lat: 7.9647, lng: -11.7383 },
  ]),
  ...countryCities('The Gambia', 'غامبيا', 'Banjul', 'بانجول', 'Africa/Banjul', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'gm-banjul', cityEn: 'Banjul', cityAr: 'بانجول', lat: 13.4549, lng: -16.5790 },
    { id: 'gm-serekunda', cityEn: 'Serekunda', cityAr: 'سيريكوندا', lat: 13.4383, lng: -16.6781 },
  ]),
  ...countryCities('Ivory Coast', 'ساحل العاج (كوت ديفوار)', 'Yamoussoukro', 'ياموسوكرو', 'Africa/Abidjan', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'ci-yamoussoukro', cityEn: 'Abidjan', cityAr: 'أبيدجان', lat: 5.3600, lng: -4.0083 },
    { id: 'ci-yamoussoukro-cap', cityEn: 'Yamoussoukro', cityAr: 'ياموسوكرو', lat: 6.8276, lng: -5.2893 },
    { id: 'ci-bouake', cityEn: 'Bouaké', cityAr: 'بواكي', lat: 7.6939, lng: -5.0303 },
  ]),
  ...countryCities('Cameroon', 'الكاميرون', 'Yaoundé', 'ياوندي', 'Africa/Douala', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'cm-yaounde', cityEn: 'Yaoundé', cityAr: 'ياوندي', lat: 3.8480, lng: 11.5021 },
    { id: 'cm-douala', cityEn: 'Douala', cityAr: 'دوالا', lat: 4.0511, lng: 9.7679 },
    { id: 'cm-garoua', cityEn: 'Garoua', cityAr: 'غاروا', lat: 9.3014, lng: 13.3977 },
    { id: 'cm-maroua', cityEn: 'Maroua', cityAr: 'ماروا', lat: 10.5910, lng: 14.3159 },
  ]),
  ...countryCities('Benin', 'بنين', 'Porto-Novo', 'بورتو نوفو', 'Africa/Porto-Novo', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'bj-porto-novo', cityEn: 'Porto-Novo', cityAr: 'بورتو نوفو', lat: 6.4969, lng: 2.6289 },
    { id: 'bj-cotonou', cityEn: 'Cotonou', cityAr: 'كوتونو', lat: 6.3703, lng: 2.3912 },
    { id: 'bj-parakou', cityEn: 'Parakou', cityAr: 'باراكو', lat: 9.3372, lng: 2.6303 },
  ]),
  ...countryCities('Togo', 'توغو', 'Lomé', 'لومي', 'Africa/Lome', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'tg-lome', cityEn: 'Lomé', cityAr: 'لومي', lat: 6.1375, lng: 1.2123 },
    { id: 'tg-sokode', cityEn: 'Sokodé', cityAr: 'سوكودي', lat: 8.9833, lng: 1.1333 },
  ]),
  ...countryCities('Gabon', 'الغابون', 'Libreville', 'ليبرفيل', 'Africa/Libreville', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'ga-libreville', cityEn: 'Libreville', cityAr: 'ليبرفيل', lat: 0.4162, lng: 9.4673 },
    { id: 'ga-portgentil', cityEn: 'Port-Gentil', cityAr: 'بورت جنتيل', lat: -0.7193, lng: 8.7815 },
  ]),
  ...countryCities('Uganda', 'أوغندا', 'Kampala', 'كامبالا', 'Africa/Kampala', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'ug-kampala', cityEn: 'Kampala', cityAr: 'كامبالا', lat: 0.3476, lng: 32.5825, labelAr: 'كامبالا (مسجد أوغندا الوطني)' },
    { id: 'ug-jinja', cityEn: 'Jinja', cityAr: 'جينجا', lat: 0.4390, lng: 33.2032 },
    { id: 'ug-mbale', cityEn: 'Mbale', cityAr: 'مبالي', lat: 1.0821, lng: 34.1750 },
  ]),
  ...countryCities('Mozambique', 'موزمبيق', 'Maputo', 'مابوتو', 'Africa/Maputo', 'Sub-Saharan Africa', 'إفريقيا جنوب الصحراء', [
    { id: 'mz-maputo', cityEn: 'Maputo', cityAr: 'مابوتو', lat: -25.9692, lng: 32.5732 },
    { id: 'mz-nampula', cityEn: 'Nampula', cityAr: 'نامبولا', lat: -15.1165, lng: 39.2666 },
    { id: 'mz-beira', cityEn: 'Beira', cityAr: 'بيرا', lat: -19.8436, lng: 34.8389 },
  ]),

  // ================= EUROPE & AMERICAS =================
  ...countryCities('Bosnia & Herzegovina', 'البوسنة والهرسك', 'Sarajevo', 'سراييفو', 'Europe/Sarajevo', 'Europe', 'أوروبا', [
    { id: 'ba-sarajevo', cityEn: 'Sarajevo', cityAr: 'سراييفو', lat: 43.8563, lng: 18.4131, labelAr: 'سراييفو (جامع الغازي خسرو بك)' },
    { id: 'ba-mostar', cityEn: 'Mostar', cityAr: 'موستار', lat: 43.3438, lng: 17.8078 },
    { id: 'ba-tuzla', cityEn: 'Tuzla', cityAr: 'توزلا', lat: 44.5384, lng: 18.6671 },
    { id: 'ba-zenica', cityEn: 'Zenica', cityAr: 'زينيتسا', lat: 44.2017, lng: 17.9040 },
  ]),
  ...countryCities('Albania', 'ألبانيا', 'Tirana', 'تيرانا', 'Europe/Tirane', 'Europe', 'أوروبا', [
    { id: 'al-tirana', cityEn: 'Tirana', cityAr: 'تيرانا', lat: 41.3275, lng: 19.8187, labelAr: 'تيرانا (جامع نامازكاه الكبير)' },
    { id: 'al-shkoder', cityEn: 'Shkodër', cityAr: 'شقودرة', lat: 42.0693, lng: 19.5033 },
    { id: 'al-durres', cityEn: 'Durrës', cityAr: 'دورس', lat: 41.3246, lng: 19.4565 },
  ]),
  ...countryCities('Guyana', 'غيانا', 'Georgetown', 'جورج تاون', 'America/Guyana', 'Americas', 'الأمريكتان', [
    { id: 'gy-georgetown', cityEn: 'Georgetown', cityAr: 'جورج تاون', lat: 6.8013, lng: -58.1551 },
    { id: 'gy-linden', cityEn: 'Linden', cityAr: 'ليندن', lat: 6.0081, lng: -58.3071 },
  ]),
  ...countryCities('Suriname', 'سورينام', 'Paramaribo', 'باراماريبو', 'America/Paramaribo', 'Americas', 'الأمريكتان', [
    { id: 'sr-paramaribo', cityEn: 'Paramaribo', cityAr: 'باراماريبو', lat: 5.8520, lng: -55.2038 },
    { id: 'sr-nickerie', cityEn: 'Nieuw Nickerie', cityAr: 'نيو نيكيري', lat: 5.9261, lng: -56.9729 },
  ]),

  // ================= INTERNATIONAL METROPOLISES =================
  ...countryCities('United Kingdom', 'المملكة المتحدة', 'London', 'لندن', 'Europe/London', 'Europe', 'أوروبا', [
    { id: 'uk-london', cityEn: 'London', cityAr: 'لندن', lat: 51.5074, lng: -0.1278, labelAr: 'لندن (مسجد ريجنت بارك)' },
    { id: 'uk-birmingham', cityEn: 'Birmingham', cityAr: 'برمنغهام', lat: 52.4862, lng: -1.8904 },
    { id: 'uk-manchester', cityEn: 'Manchester', cityAr: 'مانشستر', lat: 53.4808, lng: -2.2426 },
    { id: 'uk-bradford', cityEn: 'Bradford', cityAr: 'برادفورد', lat: 53.7960, lng: -1.7594 },
  ]),
  ...countryCities('United States', 'الولايات المتحدة', 'Washington, D.C.', 'واشنطن', 'America/New_York', 'Americas', 'الأمريكتان', [
    { id: 'us-new-york', cityEn: 'New York', cityAr: 'نيويورك', lat: 40.7128, lng: -74.0060, labelAr: 'نيويورك (المركز الإسلامي بنيويورك)' },
    { id: 'us-dearborn', cityEn: 'Dearborn (Michigan)', cityAr: 'ديربورن (ميشيغان)', lat: 42.3223, lng: -83.1763 },
    { id: 'us-chicago', cityEn: 'Chicago', cityAr: 'شيكاغو', lat: 41.8781, lng: -87.6298 },
    { id: 'us-los-angeles', cityEn: 'Los Angeles', cityAr: 'لوس أنجلوس', lat: 34.0522, lng: -118.2437 },
    { id: 'us-houston', cityEn: 'Houston', cityAr: 'هيوستن', lat: 29.7604, lng: -95.3698 },
  ]),
];

/**
 * Groups the flat list of Islamic cities by country while preserving curated ordering.
 */
export function groupCitiesByCountry(
  cities: IslamicCountryCity[] = ALL_ISLAMIC_CITIES
): IslamicCountryGroup[] {
  const map = new Map<string, IslamicCountryGroup>();
  for (const city of cities) {
    let group = map.get(city.countryEn);
    if (!group) {
      group = {
        countryEn: city.countryEn,
        countryAr: city.countryAr,
        region: city.region,
        regionAr: city.regionAr,
        cities: [],
      };
      map.set(city.countryEn, group);
    }
    group.cities.push(city);
  }
  return Array.from(map.values());
}

/**
 * Finds the closest city in our Islamic cities catalog given GPS coordinates.
 */
export function findClosestIslamicCity(lat: number, lng: number): IslamicCountryCity {
  let closest = ALL_ISLAMIC_CITIES[0];
  let minDistance = Infinity;

  for (const city of ALL_ISLAMIC_CITIES) {
    const dist = calculateDistanceMeters({ lat, lng }, { lat: city.lat, lng: city.lng });
    if (dist < minDistance) {
      minDistance = dist;
      closest = city;
    }
  }

  return closest;
}

/**
 * Formats GPS location as a custom CityOption if user wants their exact latitude/longitude.
 */
export function createGpsCityOption(lat: number, lng: number, closestCity?: IslamicCountryCity) {
  const cityName = closestCity ? closestCity.name : `${lat.toFixed(3)}, ${lng.toFixed(3)}`;
  const cityNameAr = closestCity
    ? `موقعي الحالي (${closestCity.nameAr})`
    : `موقعي الحالي (${lat.toFixed(3)}°, ${lng.toFixed(3)}°)`;

  return {
    id: 'gps-current-location',
    countryEn: closestCity ? closestCity.countryEn : 'GPS Location',
    countryAr: closestCity ? closestCity.countryAr : 'موقع GPS',
    name: cityName,
    nameAr: cityNameAr,
    capital: closestCity ? closestCity.capital : 'GPS',
    capitalAr: closestCity ? closestCity.capitalAr : 'GPS',
    lat,
    lng,
    timezone:
      closestCity ? closestCity.timezone : Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
    region: closestCity ? closestCity.region : 'Middle East',
    regionAr: closestCity ? closestCity.regionAr : 'الموقع الحالي',
  };
}

/**
 * Requests GPS coordinates via browser navigator.geolocation.
 */
export function requestGpsCoordinates(): Promise<{ lat: number; lng: number }> {
  return new Promise((resolve, reject) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      (err) => {
        reject(err);
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 60000,
      }
    );
  });
}
