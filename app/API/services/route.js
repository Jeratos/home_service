import connectDB from "@/dataBace/DB/DB";
import { Service } from "@/dataBace/model/serviceModel";
import { NextResponse } from "next/server";

// export async function getService(){
//     try {
//         await connectDB();
//         let serviceData= await Service.find();
//         if (!serviceData || serviceData.length === 0) {
//             return [];
//         }
//         return serviceData.map((item) => ({
//             coverImage: item.coverImage,
//             img: item.img,
//             serviceName: item.serviceName,
//             desc: item.desc,
//             detailedDesc: item.detailedDesc,
//         }));
//     } catch (error) {
//         throw new Error("Failed to fetch services");
//     }
// } 


export async function GET() {
  try {
    await connectDB();
    const services = await Service.find();
    return NextResponse.json(services, { status: 200 });
  } catch (error) {
    console.error("Error fetching services:", error);
    return NextResponse.json(
      { message: "Failed to fetch services", error: error.message },
      { status: 500 }
    );
  }
}