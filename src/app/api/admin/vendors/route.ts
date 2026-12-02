import { NextResponse } from 'next/server';
import { dbRepository } from '@/lib/db/dataStore';
import { ADMIN_LISTING_CATEGORIES } from '@/lib/data/marketplaceData';

export async function GET() {
  try {
    const vendors = await dbRepository.getAllVendorsAsync();
    const services = await dbRepository.getAllServicesAsync();
    return NextResponse.json({
      success: true,
      vendors,
      services,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action } = body;

    if (action === 'onboard_vendor') {
      const {
        businessName,
        phone,
        email,
        partnerPin,
        locality,
        city = 'Nagpur',
        categoryId,
        bio,
        yearsInBusiness = 3,
        startingPrice = 5000,
        shopPhoto,
        licenceType,
        licenceNumber,
        licencePhoto,
        fssaiNumber,
      } = body;

      const cleanPhone = (phone || '').replace(/\D/g, '');
      const cleanPin = (partnerPin || '').replace(/\D/g, '');

      if (!businessName?.trim() || cleanPhone.length < 10 || !email?.trim() || !locality?.trim() || !categoryId) {
        return NextResponse.json(
          { success: false, error: 'Business name, 10-digit phone, email, locality, and category are required.' },
          { status: 400 }
        );
      }

      if (cleanPin.length !== 5) {
        return NextResponse.json(
          { success: false, error: 'Please set a valid 5-digit Partner Login PIN.' },
          { status: 400 }
        );
      }

      if (!shopPhoto?.trim()) {
        return NextResponse.json(
          { success: false, error: 'Shop photo is required to onboard a vendor.' },
          { status: 400 }
        );
      }

      if (!licenceType || !licenceNumber?.trim()) {
        return NextResponse.json(
          { success: false, error: 'Ghumasta or Event Licence number is required.' },
          { status: 400 }
        );
      }

      const isCatering = categoryId.startsWith('catering');
      const cleanFssai = (fssaiNumber || '').replace(/\s+/g, '');
      if (isCatering && cleanFssai.length < 14) {
        return NextResponse.json(
          {
            success: false,
            error: 'Catering vendors cannot be registered without a valid 14-digit FSSAI number.',
          },
          { status: 400 }
        );
      }

      const catDef =
        ADMIN_LISTING_CATEGORIES.find((c) => c.id === categoryId) ||
        ADMIN_LISTING_CATEGORIES[0];

      const badges = [
        'Verified Partner',
        licenceType === 'ghumasta' ? 'Ghumasta Verified' : 'Event Licence Verified',
      ];
      if (isCatering && cleanFssai) {
        badges.push('FSSAI Certified');
      }

      const vendor = await dbRepository.createVendor({
        businessName: businessName.trim(),
        phone: cleanPhone,
        email: email.trim(),
        partnerPin: cleanPin,
        locality: locality.trim(),
        city,
        category: catDef.parentCategory,
        categoryTitle: catDef.label,
        bio: bio?.trim() || `Verified ${catDef.label} specialist serving ${locality.trim()}, Nagpur.`,
        yearsInBusiness: Number(yearsInBusiness) || 3,
        startingPrice: Number(startingPrice) || 5000,
        priceUnit: 'per booking',
        portfolioImages: [shopPhoto.trim(), catDef.defaultImage],
        badges,
        shopPhoto: shopPhoto.trim(),
        licenceType,
        licenceNumber: licenceNumber.trim(),
        licencePhoto: licencePhoto?.trim() || undefined,
        fssaiNumber: isCatering ? cleanFssai : undefined,
      });

      return NextResponse.json({
        success: true,
        vendor,
      });
    }

    if (action === 'add_product') {
      const {
        vendorId,
        vendorName,
        locality,
        title,
        categoryId,
        mrp,
        sellingPrice,
        priceUnit = 'per setup',
        description,
        imageUrl,
        features,
      } = body;

      if (!vendorId || !title?.trim() || !categoryId || !sellingPrice || !description?.trim()) {
        return NextResponse.json(
          {
            success: false,
            error: 'Vendor, product title, category, selling price, and description are required.',
          },
          { status: 400 }
        );
      }

      const catDef =
        ADMIN_LISTING_CATEGORIES.find((c) => c.id === categoryId) ||
        ADMIN_LISTING_CATEGORIES[0];

      const numericMrp = mrp ? Number(mrp) : undefined;
      const numericPrice = Number(sellingPrice);

      const service = await dbRepository.createServiceListing({
        vendorId,
        vendorName: vendorName || 'Verified Vendor',
        title: title.trim(),
        category: catDef.parentCategory,
        categoryTitle: catDef.label,
        subCategory: catDef.label,
        tagline: `${catDef.label} • ${locality || 'Nagpur'}`,
        description: description.trim(),
        mrp: numericMrp && numericMrp > numericPrice ? numericMrp : undefined,
        price: numericPrice,
        priceUnit: priceUnit || 'per setup',
        locality: locality || 'Nagpur',
        availableLocalities: ['All Nagpur Localities', locality || 'Nagpur'],
        features: Array.isArray(features) && features.length > 0
          ? features
          : [catDef.label, 'Verified Nagpur Vendor', 'On-Time Setup'],
        images: [imageUrl?.trim() || catDef.defaultImage],
      });

      return NextResponse.json({
        success: true,
        service,
      });
    }

    return NextResponse.json(
      { success: false, error: 'Invalid action. Use onboard_vendor or add_product.' },
      { status: 400 }
    );
  } catch (err: any) {
    console.error('Admin API error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
