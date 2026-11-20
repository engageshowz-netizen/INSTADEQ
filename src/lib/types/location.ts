export interface UserLocation {
  locality: string;        // e.g. "Dharampeth", "Ramdaspeth", "Besa"
  city: string;            // e.g. "Nagpur"
  state: string;           // e.g. "Maharashtra"
  pincode: string;         // e.g. "440010"
  formattedAddress: string;// Full readable address
  latitude?: number;
  longitude?: number;
  isCustomManual?: boolean;
  detectedViaGps?: boolean;
}

export interface NagpurLocalityItem {
  id: string;
  name: string;
  zone: 'Central' | 'West' | 'South' | 'North' | 'East' | 'Outer';
  pincode: string;
  popularLandmark?: string;
}
