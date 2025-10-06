// app/api/oneService/[id]/route.js
import connectDB from "@/dataBace/DB/DB";
import { Service } from "@/dataBace/model/serviceModel";
import { NextResponse } from "next/server";


export async function GET(request, { params }) {
  const id = params.id; // no destructuring from object
  try {
    await connectDB();
    const service = await Service.findById(id);
    if (!service) {
      return NextResponse.json({ message: "Service not found" }, { status: 404 });
    }
    return NextResponse.json(service, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching service", error: error.message },
      { status: 500 }
    );
  }
}
