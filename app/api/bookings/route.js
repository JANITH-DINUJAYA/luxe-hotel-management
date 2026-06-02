import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Booking from '@/models/Booking';

// 1. FETCH ALL BOOKINGS FOR ADMIN PANEL
export async function GET() {
  try {
    await connectDB();
    const bookings = await Booking.find().sort({ createdAt: -1 });
    return NextResponse.json({ bookings }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch bookings.' }, { status: 500 });
  }
}

// 2. BACKEND POST ROUTE (Saves from front-end)
export async function POST(req) {
  try {
    await connectDB();
    const { name, email, roomId, roomName, price } = await req.json();
    if (!name || !email || !roomId || !roomName || !price) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }
    const newBooking = await Booking.create({ name, email, roomId, roomName, price });
    return NextResponse.json({ message: 'Booking confirmed!', booking: newBooking }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save booking.' }, { status: 500 });
  }
}

// 3. ADMIN DELETE ROUTE
export async function DELETE(req) {
  try {
    await connectDB();
    const { id } = await req.json();
    if (!id) return NextResponse.json({ error: 'ID required.' }, { status: 400 });
    
    await Booking.findByIdAndDelete(id);
    return NextResponse.json({ message: 'Booking removed.' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete booking.' }, { status: 500 });
  }
}