import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Contact from '@/models/Contact';

export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();
    const { fullName, email, phoneNumber, subject, message } = body;

    if (!fullName || !email || !phoneNumber || !subject || !message) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 });
    }

    await Contact.create({ fullName, email, phoneNumber, subject, message });
    return NextResponse.json({ message: 'Message sent successfully!' }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Server error. Please try again.' }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return NextResponse.json({ contacts }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch messages.' }, { status: 500 });
  }
}