import mongoose from 'mongoose';

const RoomSchema = new mongoose.Schema(
  {
    cat: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    beds: { type: String, required: true },
    size: { type: String, required: true },
    image: { type: String, required: true }, // URL path or base64
    features: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.models.Room || mongoose.model('Room', RoomSchema);