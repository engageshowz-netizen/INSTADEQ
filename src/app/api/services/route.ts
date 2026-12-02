import { NextResponse } from 'next/server';
import { dbRepository } from '@/lib/db/dataStore';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || undefined;
    const locality = searchParams.get('locality') || undefined;
    const search = searchParams.get('search') || undefined;
    const popular = searchParams.get('popular') === 'true';
    const id = searchParams.get('id');

    const allServices = await dbRepository.getAllServicesAsync();
    const allVendors = await dbRepository.getAllVendorsAsync();

    if (id) {
      const service = allServices.find((s) => s.id === id);
      if (!service) {
        return NextResponse.json({ success: false, error: 'Service not found' }, { status: 404 });
      }
      const vendor = allVendors.find((v) => v.id === service.vendorId);
      return NextResponse.json({ success: true, service, vendor });
    }

    const services = allServices.filter((s) => {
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
        !search ||
        s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.tagline.toLowerCase().includes(search.toLowerCase()) ||
        s.description.toLowerCase().includes(search.toLowerCase()) ||
        s.vendorName.toLowerCase().includes(search.toLowerCase()) ||
        (s.subCategory && s.subCategory.toLowerCase().includes(search.toLowerCase()));
      const matchPopular = !popular || s.isPopular === true;
      return matchCat && matchLoc && matchSearch && matchPopular;
    });

    const vendors = allVendors.filter((v) => {
      const matchCat = !category || category === 'all' || v.category === category;
      const matchLoc =
        !locality ||
        locality.toLowerCase() === 'nagpur' ||
        v.locality.toLowerCase().includes(locality.toLowerCase()) ||
        v.city.toLowerCase() === 'nagpur';
      return matchCat && matchLoc;
    });

    return NextResponse.json({
      success: true,
      count: services.length,
      services,
      vendors,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
