import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { categoryId, categoryTitle, name, phone, eventDate, notes, location, userId } = body;

    if (!name || !phone || !categoryId) {
      return NextResponse.json(
        { success: false, error: 'Name, phone number, and service category are required.' },
        { status: 400 }
      );
    }

    // Clean phone number
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid 10-digit mobile number.' },
        { status: 400 }
      );
    }

    let inquiryId = `inq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    // 1. Save to Supabase inquiries table if configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (supabaseUrl && supabaseAnonKey) {
      try {
        const supabase = createClient(supabaseUrl, supabaseAnonKey);
        const { data: dbData, error: dbError } = await supabase
          .from('inquiries')
          .insert([
            {
              user_id: userId || null,
              category_id: categoryId,
              category_title: categoryTitle || categoryId,
              customer_name: name.trim(),
              customer_phone: cleanPhone,
              event_date: eventDate || null,
              venue_locality: location?.locality || 'Nagpur',
              venue_city: location?.city || 'Nagpur',
              venue_address: location?.formattedAddress || null,
              notes: notes ? notes.trim() : null,
              status: 'pending',
            },
          ])
          .select('id')
          .single();

        if (dbData?.id) {
          inquiryId = dbData.id;
        } else if (dbError) {
          console.warn('Supabase inquiries table insert notice:', dbError.message);
        }
      } catch (err) {
        console.warn('Supabase insert fallback:', err);
      }
    }

    // 2. Also keep local audit log in data/inquiries.json
    try {
      const dataDir = path.join(process.cwd(), 'data');
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }

      const filePath = path.join(dataDir, 'inquiries.json');
      let inquiries: any[] = [];
      if (fs.existsSync(filePath)) {
        try {
          const fileContent = fs.readFileSync(filePath, 'utf-8');
          inquiries = JSON.parse(fileContent);
        } catch {
          inquiries = [];
        }
      }

      inquiries.unshift({
        id: inquiryId,
        categoryId,
        categoryTitle,
        customerName: name.trim(),
        customerPhone: cleanPhone,
        eventDate,
        notes,
        location,
        status: 'pending',
        createdAt: new Date().toISOString(),
      });

      fs.writeFileSync(filePath, JSON.stringify(inquiries.slice(0, 100), null, 2), 'utf-8');
    } catch {
      // Ignore file write errors on serverless
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Inquiry registered successfully! Our Nagpur coordinator will contact you via WhatsApp with verified quotes.',
        inquiryId,
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error('Inquiry submission error:', err);
    return NextResponse.json(
      { success: false, error: err.message || 'Failed to submit inquiry.' },
      { status: 500 }
    );
  }
}
