import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Room from '@/models/Room';

// 1. FETCH ALL ROOMS
export async function GET() {
  try {
    await connectDB();
    const rooms = await Room.find().sort({ createdAt: -1 });
    return NextResponse.json({ rooms }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch rooms.' }, { status: 500 });
  }
}

// 2. ADD A NEW ROOM FROM ADMIN
export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();
    const { cat, name, price, beds, size, image, features } = body;

    if (!cat || !name || !price || !beds || !size || !image) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    const newRoom = await Room.create({
      cat,
      name,
      price: Number(price),
      beds,
      size,
      image,
      features: Array.isArray(features) ? features : features.split(',').map(f => f.trim()),
    });

    return NextResponse.json({ message: 'Room created successfully!', room: newRoom }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add room.' }, { status: 500 });
  }
} // 🚀 This brace now correctly closes the POST function

// 3. DELETE A ROOM BY ID
export async function DELETE(req) {
  try {
    await connectDB();
    const { id } = await req.json();
    
    if (!id) {
      return NextResponse.json({ error: 'Room ID is required.' }, { status: 400 });
    }

    await Room.findByIdAndDelete(id);
    return NextResponse.json({ message: 'Room removed from inventory.' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete room.' }, { status: 500 });
  }
}