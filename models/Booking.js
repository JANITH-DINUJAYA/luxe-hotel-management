import mongoose from 'mongoose';

const BookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    roomId: { type: String, required: true },
    roomName: { type: String, required: true },
    price: { type: Number, required: true },
  },
  { timestamps: true }
);

// Prevent Mongoose from creating the model multiple times during hot-reloads
export default mongoose.models.Booking || mongoose.model('Booking', BookingSchema);