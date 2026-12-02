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
        locality,
        city = 'Nagpur',
        categoryId,
        bio,
        yearsInBusiness = 3,
        startingPrice = 5000,
      } = body;

      if (!businessName?.trim() || !phone?.trim() || !locality?.trim() || !categoryId) {
        return NextResponse.json(
          { success: false, error: 'Business name, phone, locality, and category are required.' },
          { status: 400 }
        );
      }

      const catDef =
        ADMIN_LISTING_CATEGORIES.find((c) => c.id === categoryId) ||
        ADMIN_LISTING_CATEGORIES[0];

      const vendor = await dbRepository.createVendor({
        businessName: businessName.trim(),
        phone: phone.replace(/\D/g, ''),
        locality: locality.trim(),
        city,
        category: catDef.parentCategory,
        categoryTitle: catDef.label,
        bio: bio?.trim() || `Verified ${catDef.label} specialist serving ${locality.trim()}, Nagpur.`,
        yearsInBusiness: Number(yearsInBusiness) || 3,
        startingPrice: Number(startingPrice) || 5000,
        priceUnit: 'per booking',
        portfolioImages: [catDef.defaultImage],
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
