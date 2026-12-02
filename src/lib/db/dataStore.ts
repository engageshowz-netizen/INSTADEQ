import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import {
  MarketplaceCategory,
  Vendor,
  ServiceListing,
  EventPackage,
  INITIAL_VENDORS,
  INITIAL_SERVICES,
  INITIAL_PACKAGES,
} from '@/lib/data/marketplaceData';

export type {
  MarketplaceCategory,
  Vendor,
  ServiceListing,
  EventPackage,
};

export {
  INITIAL_VENDORS,
  INITIAL_SERVICES,
  INITIAL_PACKAGES,
};

export interface OrganiseRequest {
  id: string;
  userId?: string;
  trackingNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  eventType: string;
  eventDate: string;
  eventTime?: string;
  guestCount: number | string;
  budget: string;
  locality: string;
  venueStatus?: 'have_venue' | 'need_venue';
  venueAddress?: string;
  requiredServices: string[];
  eventDetails?: string;
  themePreference?: string;
  status: 'pending' | 'quoted' | 'assigned' | 'completed' | 'cancelled';
  quotes?: {
    organiserName: string;
    proposedBudget: string;
    message: string;
    quotedAt: string;
  }[];
  createdAt: string;
}

export interface CustomerBooking {
  id: string;
  userId?: string;
  bookingNumber: string;
  itemType: 'service' | 'package';
  itemId: string;
  itemTitle: string;
  categoryTitle?: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  eventDate: string;
  locality: string;
  venueAddress: string;
  estimatedPrice: number;
  addOns?: { id: string; name: string; price: number }[];
  notes?: string;
  status: 'pending' | 'quoted' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface CustomerEnquiry {
  id: string;
  userId?: string;
  itemType: 'service' | 'package' | 'general';
  itemId?: string;
  itemTitle: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  eventDate?: string;
  locality: string;
  notes: string;
  status: 'pending' | 'responded' | 'closed';
  responseMessage?: string;
  createdAt: string;
}

export interface CustomerAddress {
  id: string;
  userId: string;
  label: string;
  recipientName: string;
  phone: string;
  locality: string;
  city: string;
  fullAddress: string;
  landmark?: string;
  pincode: string;
  isDefault: boolean;
}

export interface SavedItem {
  id: string;
  userId: string;
  itemType: 'service' | 'package';
  itemId: string;
  savedAt: string;
}

const DB_FILE_PATH = path.join(process.cwd(), 'data', 'db.json');

interface LocalDatabase {
  vendors: Vendor[];
  services: ServiceListing[];
  customVendors?: Vendor[];
  customServices?: ServiceListing[];
  packages: EventPackage[];
  organiseRequests: OrganiseRequest[];
  bookings: CustomerBooking[];
  enquiries: CustomerEnquiry[];
  addresses: CustomerAddress[];
  savedItems: SavedItem[];
}

function getDatabase(): LocalDatabase {
  try {
    const dataDir = path.dirname(DB_FILE_PATH);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    if (!fs.existsSync(DB_FILE_PATH)) {
      const initialDb: LocalDatabase = {
        vendors: INITIAL_VENDORS,
        services: INITIAL_SERVICES,
        customVendors: [],
        customServices: [],
        packages: INITIAL_PACKAGES,
        organiseRequests: [],
        bookings: [],
        enquiries: [],
        addresses: [],
        savedItems: [],
      };
      fs.writeFileSync(DB_FILE_PATH, JSON.stringify(initialDb, null, 2), 'utf-8');
      return initialDb;
    }

    const content = fs.readFileSync(DB_FILE_PATH, 'utf-8');
    const parsed = JSON.parse(content);
    const customVendors: Vendor[] = parsed.customVendors || [];
    const customServices: ServiceListing[] = parsed.customServices || [];
    return {
      vendors: [...customVendors, ...INITIAL_VENDORS],
      services: [...customServices, ...INITIAL_SERVICES],
      customVendors,
      customServices,
      packages: INITIAL_PACKAGES,
      organiseRequests: parsed.organiseRequests || [],
      bookings: parsed.bookings || [],
      enquiries: parsed.enquiries || [],
      addresses: parsed.addresses || [],
      savedItems: parsed.savedItems || [],
    };
  } catch (err) {
    console.error('Error reading local database file:', err);
    return {
      vendors: INITIAL_VENDORS,
      services: INITIAL_SERVICES,
      customVendors: [],
      customServices: [],
      packages: INITIAL_PACKAGES,
      organiseRequests: [],
      bookings: [],
      enquiries: [],
      addresses: [],
      savedItems: [],
    };
  }
}

function saveDatabase(db: LocalDatabase) {
  try {
    const dataDir = path.dirname(DB_FILE_PATH);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing local database file:', err);
  }
}

function getSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  try {
    return createClient(url, key);
  } catch {
    return null;
  }
}

export const dbRepository = {
  async getAllVendorsAsync(): Promise<Vendor[]> {
    const db = getDatabase();
    const map = new Map<string, Vendor>();
    for (const v of db.vendors) {
      map.set(v.id, v);
    }

    const supabase = getSupabaseServerClient();
    if (supabase) {
      try {
        const { data } = await supabase
          .from('inquiries')
          .select('notes')
          .eq('category_id', 'admin_vendor')
          .order('created_at', { ascending: false });
        if (Array.isArray(data)) {
          for (const row of data) {
            try {
              const v = JSON.parse(row.notes || '{}') as Vendor;
              if (v?.id && !map.has(v.id)) {
                map.set(v.id, v);
              }
            } catch {}
          }
        }
      } catch (err) {
        console.warn('Supabase fetch vendors notice:', err);
      }
    }

    return Array.from(map.values());
  },

  async getAllServicesAsync(): Promise<ServiceListing[]> {
    const db = getDatabase();
    const map = new Map<string, ServiceListing>();
    for (const s of db.services) {
      map.set(s.id, s);
    }

    const supabase = getSupabaseServerClient();
    if (supabase) {
      try {
        const { data } = await supabase
          .from('inquiries')
          .select('notes')
          .eq('category_id', 'admin_service')
          .order('created_at', { ascending: false });
        if (Array.isArray(data)) {
          for (const row of data) {
            try {
              const s = JSON.parse(row.notes || '{}') as ServiceListing;
              if (s?.id && !map.has(s.id)) {
                map.set(s.id, s);
              }
            } catch {}
          }
        }
      } catch (err) {
        console.warn('Supabase fetch services notice:', err);
      }
    }

    return Array.from(map.values());
  },

  async createVendor(vendorInput: Omit<Vendor, 'id' | 'rating' | 'reviewCount' | 'verified' | 'badges' | 'portfolioImages'> & { portfolioImages?: string[]; badges?: string[] }): Promise<Vendor> {
    const db = getDatabase();
    const newVendor: Vendor = {
      ...vendorInput,
      id: `v_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      rating: 5.0,
      reviewCount: 1,
      verified: true,
      portfolioImages: vendorInput.portfolioImages && vendorInput.portfolioImages.length > 0
        ? vendorInput.portfolioImages
        : ['/images/decor-mandap-4k.jpg'],
      badges: vendorInput.badges && vendorInput.badges.length > 0
        ? vendorInput.badges
        : ['Verified Partner', 'Nagpur Local'],
    };

    const customVendors = [newVendor, ...(db.customVendors || [])];
    db.customVendors = customVendors;
    db.vendors = [newVendor, ...db.vendors];
    saveDatabase(db);

    const supabase = getSupabaseServerClient();
    if (supabase) {
      try {
        await supabase.from('inquiries').insert([
          {
            category_id: 'admin_vendor',
            category_title: newVendor.businessName,
            customer_name: newVendor.businessName,
            customer_phone: newVendor.phone,
            venue_locality: newVendor.locality,
            venue_city: newVendor.city || 'Nagpur',
            notes: JSON.stringify(newVendor),
            status: 'approved',
          },
        ]);
      } catch (err) {
        console.warn('Supabase save vendor notice:', err);
      }
    }

    return newVendor;
  },

  async createServiceListing(serviceInput: Omit<ServiceListing, 'id' | 'rating' | 'reviewsCount' | 'verified' | 'leadTime'> & { leadTime?: string }): Promise<ServiceListing> {
    const db = getDatabase();
    const newService: ServiceListing = {
      ...serviceInput,
      id: `srv_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      rating: 5.0,
      reviewsCount: 1,
      leadTime: serviceInput.leadTime || '24 hrs',
      verified: true,
      isPopular: true,
    };

    const customServices = [newService, ...(db.customServices || [])];
    db.customServices = customServices;
    db.services = [newService, ...db.services];
    saveDatabase(db);

    const supabase = getSupabaseServerClient();
    if (supabase) {
      try {
        await supabase.from('inquiries').insert([
          {
            category_id: 'admin_service',
            category_title: newService.categoryTitle,
            customer_name: newService.vendorName,
            customer_phone: '9999999999',
            venue_locality: newService.locality,
            venue_city: 'Nagpur',
            notes: JSON.stringify(newService),
            status: 'approved',
          },
        ]);
      } catch (err) {
        console.warn('Supabase save service notice:', err);
      }
    }

    return newService;
  },

  getVendors(locality?: string, category?: string): Vendor[] {
    const db = getDatabase();
    return db.vendors.filter((v) => {
      const matchCat = !category || category === 'all' || v.category === category;
      const matchLoc = !locality || locality.toLowerCase() === 'nagpur' || v.locality.toLowerCase().includes(locality.toLowerCase()) || v.city.toLowerCase() === 'nagpur';
      return matchCat && matchLoc;
    });
  },

  getVendorById(id: string): Vendor | undefined {
    const db = getDatabase();
    return db.vendors.find((v) => v.id === id);
  },

  getServices(locality?: string, category?: string, searchQuery?: string, onlyPopular?: boolean): ServiceListing[] {
    const db = getDatabase();
    return db.services.filter((s) => {
      const matchCat =
        !category ||
        category === 'all' ||
        s.category === category ||
        (category === 'decoration' && s.category === 'decor') ||
        (category === 'catering' && s.category === 'cater') ||
        (category === 'photography' && s.category === 'photo');
      const matchLoc =
        !locality ||
        locality.toLowerCase() === 'nagpur' ||
        s.availableLocalities.includes('All Nagpur Localities') ||
        s.locality.toLowerCase().includes(locality.toLowerCase()) ||
        s.availableLocalities.some((l) => l.toLowerCase().includes(locality.toLowerCase()));
      const matchSearch =
        !searchQuery ||
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.vendorName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchPopular = !onlyPopular || s.isPopular === true;
      return matchCat && matchLoc && matchSearch && matchPopular;
    });
  },

  getServiceById(id: string): ServiceListing | undefined {
    const db = getDatabase();
    return db.services.find((s) => s.id === id);
  },

  getPackages(occasion?: string, searchQuery?: string): EventPackage[] {
    const db = getDatabase();
    return db.packages.filter((p) => {
      const matchOccasion = !occasion || occasion === 'all' || p.occasion.toLowerCase().includes(occasion.toLowerCase());
      const matchSearch =
        !searchQuery ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchOccasion && matchSearch;
    });
  },

  getPackageById(id: string): EventPackage | undefined {
    const db = getDatabase();
    return db.packages.find((p) => p.id === id);
  },

  async createOrganiseRequest(data: Omit<OrganiseRequest, 'id' | 'trackingNumber' | 'createdAt' | 'status'>): Promise<OrganiseRequest> {
    const db = getDatabase();
    const trackingNumber = `ORG-NAG-${Date.now().toString().slice(-6)}`;
    const newRequest: OrganiseRequest = {
      ...data,
      id: `org_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      trackingNumber,
      status: 'pending',
      quotes: [],
      createdAt: new Date().toISOString(),
    };

    db.organiseRequests.unshift(newRequest);
    saveDatabase(db);

    const supabase = getSupabaseServerClient();
    if (supabase) {
      try {
        await supabase.from('inquiries').insert([
          {
            user_id: data.userId || null,
            category_id: 'organise',
            category_title: `Organise: ${data.eventType}`,
            customer_name: data.customerName,
            customer_phone: data.customerPhone,
            event_date: data.eventDate,
            venue_locality: data.locality,
            venue_city: 'Nagpur',
            venue_address: data.venueAddress || null,
            notes: JSON.stringify({
              trackingNumber,
              budget: data.budget,
              guestCount: data.guestCount,
              requiredServices: data.requiredServices,
              eventDetails: data.eventDetails,
              themePreference: data.themePreference,
            }),
            status: 'pending',
          },
        ]);
      } catch (err) {
        console.warn('Supabase sync notice for organise request:', err);
      }
    }

    return newRequest;
  },

  getOrganiseRequests(userId?: string, phone?: string): OrganiseRequest[] {
    const db = getDatabase();
    if (!userId && !phone) return db.organiseRequests;
    return db.organiseRequests.filter((r) => (userId && r.userId === userId) || (phone && r.customerPhone === phone));
  },

  async getAllVendorLeadsAsync(): Promise<OrganiseRequest[]> {
    const db = getDatabase();
    const map = new Map<string, OrganiseRequest>();
    for (const r of db.organiseRequests) {
      map.set(r.id, r);
    }

    // Also pull from data/inquiries.json if present
    try {
      const inqPath = path.join(process.cwd(), 'data', 'inquiries.json');
      if (fs.existsSync(inqPath)) {
        const list = JSON.parse(fs.readFileSync(inqPath, 'utf-8'));
        if (Array.isArray(list)) {
          for (const item of list) {
            if (item?.id && !map.has(item.id) && item.categoryId !== 'admin_vendor' && item.categoryId !== 'admin_service') {
              map.set(item.id, {
                id: item.id,
                trackingNumber: `INQ-${String(item.id).slice(-6).toUpperCase()}`,
                customerName: item.name || 'Customer',
                customerPhone: item.phone || '',
                eventType: item.categoryTitle || item.categoryId || 'Event Inquiry',
                eventDate: item.eventDate || 'Flexible',
                guestCount: 'Custom',
                budget: 'On Request',
                locality: item.location?.locality || 'Nagpur',
                venueStatus: 'have_venue',
                venueAddress: item.location?.formattedAddress || '',
                requiredServices: [item.categoryTitle || 'Event Service'],
                eventDetails: item.notes || '',
                status: 'pending',
                quotes: [],
                createdAt: item.createdAt || new Date().toISOString(),
              });
            }
          }
        }
      }
    } catch {}

    return Array.from(map.values());
  },

  addQuoteToOrganiseRequest(
    leadId: string,
    quote: { organiserName: string; proposedBudget: string; message: string }
  ): OrganiseRequest | null {
    const db = getDatabase();
    const idx = db.organiseRequests.findIndex((r) => r.id === leadId);
    if (idx === -1) return null;

    const req = db.organiseRequests[idx];
    const updatedQuotes = [
      ...(req.quotes || []),
      {
        ...quote,
        quotedAt: new Date().toISOString(),
      },
    ];
    const updated: OrganiseRequest = {
      ...req,
      status: 'quoted',
      quotes: updatedQuotes,
    };
    db.organiseRequests[idx] = updated;
    saveDatabase(db);
    return updated;
  },

  async createBooking(data: Omit<CustomerBooking, 'id' | 'bookingNumber' | 'createdAt' | 'status'>): Promise<CustomerBooking> {
    const db = getDatabase();
    const bookingNumber = `BK-NAG-${Date.now().toString().slice(-6)}`;
    const newBooking: CustomerBooking = {
      ...data,
      id: `bk_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      bookingNumber,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    db.bookings.unshift(newBooking);
    saveDatabase(db);

    const supabase = getSupabaseServerClient();
    if (supabase) {
      try {
        await supabase.from('inquiries').insert([
          {
            user_id: data.userId || null,
            category_id: data.itemType === 'package' ? 'package_booking' : 'service_booking',
            category_title: data.itemTitle,
            customer_name: data.customerName,
            customer_phone: data.customerPhone,
            event_date: data.eventDate,
            venue_locality: data.locality,
            venue_city: 'Nagpur',
            venue_address: data.venueAddress,
            notes: JSON.stringify({
              bookingNumber,
              itemType: data.itemType,
              itemId: data.itemId,
              estimatedPrice: data.estimatedPrice,
              addOns: data.addOns,
              notes: data.notes,
            }),
            status: 'pending',
          },
        ]);
      } catch (err) {
        console.warn('Supabase sync notice for booking:', err);
      }
    }

    return newBooking;
  },

  getBookings(userId?: string, phone?: string): CustomerBooking[] {
    const db = getDatabase();
    if (!userId && !phone) return db.bookings;
    return db.bookings.filter((b) => (userId && b.userId === userId) || (phone && b.customerPhone === phone));
  },

  cancelBooking(id: string, userId?: string): CustomerBooking | null {
    const db = getDatabase();
    const booking = db.bookings.find((b) => b.id === id && (!userId || b.userId === userId));
    if (!booking) return null;
    if (booking.status === 'pending') {
      booking.status = 'cancelled';
      saveDatabase(db);
    }
    return booking;
  },

  async createEnquiry(data: Omit<CustomerEnquiry, 'id' | 'createdAt' | 'status'>): Promise<CustomerEnquiry> {
    const db = getDatabase();
    const newEnquiry: CustomerEnquiry = {
      ...data,
      id: `enq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    db.enquiries.unshift(newEnquiry);
    saveDatabase(db);

    const supabase = getSupabaseServerClient();
    if (supabase) {
      try {
        await supabase.from('inquiries').insert([
          {
            user_id: data.userId || null,
            category_id: data.itemType || 'general',
            category_title: data.itemTitle,
            customer_name: data.customerName,
            customer_phone: data.customerPhone,
            event_date: data.eventDate || null,
            venue_locality: data.locality,
            venue_city: 'Nagpur',
            notes: data.notes,
            status: 'pending',
          },
        ]);
      } catch (err) {
        console.warn('Supabase sync notice for enquiry:', err);
      }
    }

    return newEnquiry;
  },

  getEnquiries(userId?: string, phone?: string): CustomerEnquiry[] {
    const db = getDatabase();
    if (!userId && !phone) return db.enquiries;
    return db.enquiries.filter((e) => (userId && e.userId === userId) || (phone && e.customerPhone === phone));
  },

  getSavedItems(userId: string): SavedItem[] {
    const db = getDatabase();
    return db.savedItems.filter((s) => s.userId === userId);
  },

  toggleSavedItem(userId: string, itemType: 'service' | 'package', itemId: string): boolean {
    const db = getDatabase();
    const existingIndex = db.savedItems.findIndex((s) => s.userId === userId && s.itemType === itemType && s.itemId === itemId);
    if (existingIndex >= 0) {
      db.savedItems.splice(existingIndex, 1);
      saveDatabase(db);
      return false;
    } else {
      db.savedItems.push({
        id: `save_${Date.now()}`,
        userId,
        itemType,
        itemId,
        savedAt: new Date().toISOString(),
      });
      saveDatabase(db);
      return true;
    }
  },

  getAddresses(userId: string): CustomerAddress[] {
    const db = getDatabase();
    return db.addresses.filter((a) => a.userId === userId);
  },

  saveAddress(address: Omit<CustomerAddress, 'id'> & { id?: string }): CustomerAddress {
    const db = getDatabase();
    if (address.id) {
      const idx = db.addresses.findIndex((a) => a.id === address.id && a.userId === address.userId);
      if (idx >= 0) {
        db.addresses[idx] = { ...address, id: address.id };
        saveDatabase(db);
        return db.addresses[idx];
      }
    }

    const newAddress: CustomerAddress = {
      ...address,
      id: `addr_${Date.now()}`,
    };
    db.addresses.push(newAddress);
    saveDatabase(db);
    return newAddress;
  },

  deleteAddress(id: string, userId: string): boolean {
    const db = getDatabase();
    const initialLen = db.addresses.length;
    db.addresses = db.addresses.filter((a) => !(a.id === id && a.userId === userId));
    if (db.addresses.length !== initialLen) {
      saveDatabase(db);
      return true;
    }
    return false;
  },
};
