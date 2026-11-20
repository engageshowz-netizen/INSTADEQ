import { NagpurLocalityItem } from '../types/location';

export const NAGPUR_LOCALITIES: NagpurLocalityItem[] = [
  { id: 'dharampeth', name: 'Dharampeth', zone: 'West', pincode: '440010', popularLandmark: 'Coffee House Square / WHC Road' },
  { id: 'ramdaspeth', name: 'Ramdaspeth', zone: 'Central', pincode: '440010', popularLandmark: 'Central Bazar Road / Hotel Centre Point' },
  { id: 'sadar', name: 'Sadar', zone: 'North', pincode: '440001', popularLandmark: 'Residency Road / Mount Road' },
  { id: 'sitabuldi', name: 'Sitabuldi', zone: 'Central', pincode: '440012', popularLandmark: 'Buldi Interchange / Variety Square' },
  { id: 'civil-lines', name: 'Civil Lines', zone: 'Central', pincode: '440001', popularLandmark: 'High Court / VCA Stadium' },
  { id: 'pratap-nagar', name: 'Pratap Nagar', zone: 'South', pincode: '440022', popularLandmark: 'Ring Road / Orange City Hospital' },
  { id: 'manish-nagar', name: 'Manish Nagar', zone: 'South', pincode: '440015', popularLandmark: 'Railway Crossing / Somalwada' },
  { id: 'besa', name: 'Besa - Pipla', zone: 'South', pincode: '440037', popularLandmark: 'Besa Square / Ghogali Road' },
  { id: 'wardha-road', name: 'Wardha Road', zone: 'South', pincode: '440025', popularLandmark: 'Airport / Pride Hotel' },
  { id: 'shankar-nagar', name: 'Shankar Nagar', zone: 'West', pincode: '440010', popularLandmark: 'Shankar Nagar Square / Bajaj Nagar' },
  { id: 'laxmi-nagar', name: 'Laxmi Nagar', zone: 'South', pincode: '440022', popularLandmark: 'Laxmi Nagar Square / VNIT Campus' },
  { id: 'bajaj-nagar', name: 'Bajaj Nagar', zone: 'West', pincode: '440010', popularLandmark: 'Abhyankar Nagar / VNIT Gate' },
  { id: 'khamla', name: 'Khamla', zone: 'South', pincode: '440025', popularLandmark: 'Khamla Square / Orange City Square' },
  { id: 'trimurti-nagar', name: 'Trimurti Nagar', zone: 'South', pincode: '440022', popularLandmark: 'NIT Complex / Bhamti' },
  { id: 'nandanvan', name: 'Nandanvan', zone: 'East', pincode: '440009', popularLandmark: 'KDK College / Jagnade Square' },
  { id: 'sakkardara', name: 'Sakkardara', zone: 'East', pincode: '440009', popularLandmark: 'Sakkardara Lake / Ayodhya Nagar' },
  { id: 'mahal', name: 'Mahal', zone: 'East', pincode: '440002', popularLandmark: 'Tilak Statue / Kalyaneshwari Mandir' },
  { id: 'gandhibagh', name: 'Gandhibagh & Itwari', zone: 'North', pincode: '440002', popularLandmark: 'Sarafa Bazar / Itwari Station' },
  { id: 'koradi-road', name: 'Koradi Road & Mankapur', zone: 'North', pincode: '440030', popularLandmark: 'Mankapur Sports Complex' },
  { id: 'it-park', name: 'IT Park / Gayatri Nagar', zone: 'South', pincode: '440022', popularLandmark: 'Parsodi / Infotech Tower' },
  { id: 'friends-colony', name: 'Friends Colony & Katol Road', zone: 'West', pincode: '440013', popularLandmark: 'Gittikhadan / KT Nagar' },
  { id: 'hingna-road', name: 'Hingna Road & MIDC', zone: 'Outer', pincode: '440028', popularLandmark: 'ICAD / Hingna T-Point' },
  { id: 'jaripatka', name: 'Jaripatka', zone: 'North', pincode: '440014', popularLandmark: 'Dayanand Park / Kuku Chowk' },
  { id: 'manewada', name: 'Manewada & Omkar Nagar', zone: 'South', pincode: '440027', popularLandmark: 'Manewada Square / Ring Road' },
  { id: 'hudkeshwar', name: 'Hudkeshwar Road', zone: 'South', pincode: '440034', popularLandmark: 'Hudkeshwar Police Station' },
  { id: 'pardi', name: 'Pardi & Bhandara Road', zone: 'East', pincode: '440035', popularLandmark: 'Pardi Flyover / HB Town' },
];

export const DEFAULT_NAGPUR_LOCATION = {
  locality: 'Dharampeth',
  city: 'Nagpur',
  state: 'Maharashtra',
  pincode: '440010',
  formattedAddress: 'Dharampeth, Nagpur, Maharashtra 440010',
  latitude: 21.1458,
  longitude: 79.0628,
  isCustomManual: false,
  detectedViaGps: false,
};

export function searchNagpurLocalities(query: string): NagpurLocalityItem[] {
  if (!query || query.trim() === '') return NAGPUR_LOCALITIES.slice(0, 8);
  const q = query.toLowerCase().trim();
  return NAGPUR_LOCALITIES.filter(
    (loc) =>
      loc.name.toLowerCase().includes(q) ||
      loc.pincode.includes(q) ||
      loc.zone.toLowerCase().includes(q) ||
      (loc.popularLandmark && loc.popularLandmark.toLowerCase().includes(q))
  );
}
