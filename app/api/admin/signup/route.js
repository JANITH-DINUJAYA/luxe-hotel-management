import connectDB from "@/lib/mongodb";
import Admin from "@/models/Admin";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return Response.json(
        { message: "Email and password required" },
        { status: 400 }
      );
    }

    const existingAdmin = await Admin.findOne();

    if (existingAdmin) {
      return Response.json(
        { message: "Admin already exists" },
        { status: 403 }
      );
    }

    const exists = await Admin.findOne({ email });

    if (exists) {
      return Response.json(
        { message: "Email already exists" },
        { status: 400 }
      );
    }

    await Admin.create({ email, password });

    return Response.json(
      { message: "Admin created successfully" },
      { status: 201 }
    );
  } catch (err) {
    console.error("Signup error:", err);

    return Response.json(
      { message: "Server error", error: err.message },
      { status: 500 }
    );
  }
}