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

    if (id) {
      const service = dbRepository.getServiceById(id);
      if (!service) {
        return NextResponse.json({ success: false, error: 'Service not found' }, { status: 404 });
      }
      const vendor = dbRepository.getVendorById(service.vendorId);
      return NextResponse.json({ success: true, service, vendor });
    }

    const services = dbRepository.getServices(locality, category, search, popular ? true : undefined);
    const vendors = dbRepository.getVendors(locality, category);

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
