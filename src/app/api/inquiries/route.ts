import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { categoryId, categoryTitle, name, phone, eventDate, notes, location } = body;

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

    const inquiryRecord = {
      id: `inq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      categoryId,
      categoryTitle: categoryTitle || categoryId,
      customerName: name.trim(),
      customerPhone: cleanPhone,
      eventDate: eventDate || null,
      notes: notes ? notes.trim() : null,
      location: location || null,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    // Store in data/inquiries.json locally on the server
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

    inquiries.unshift(inquiryRecord);
    fs.writeFileSync(filePath, JSON.stringify(inquiries, null, 2), 'utf-8');

    return NextResponse.json(
      {
        success: true,
        message: 'Inquiry registered successfully. Our team will contact you shortly.',
        inquiryId: inquiryRecord.id,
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
