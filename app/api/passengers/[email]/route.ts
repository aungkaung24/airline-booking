import { NextRequest, NextResponse } from "next/server";
import { getDB } from "@/lib/mongodb";
import { ensureSchedules } from "@/lib/ensureData";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ email: string }> }
) {
  try {
    await ensureSchedules();

    const { email } = await context.params;
    const passengerEmail = decodeURIComponent(email).toLowerCase();

    const db = await getDB();

    const schedules = await db
      .collection("schedules")
      .find({ "bookings.passengerEmail": passengerEmail })
      .sort({ depart: 1 })
      .toArray();

    const bookings: any[] = [];

    for (const schedule of schedules as any[]) {
      for (const booking of schedule.bookings || []) {
        if (
          booking.passengerEmail === passengerEmail &&
          booking.cancelled !== true
        ) {
          bookings.push({
            bookingRef: booking.bookingRef,
            passengerName: booking.passengerName,
            passengerEmail: booking.passengerEmail,
            seats: booking.seats,
            flightNo: schedule.flightNo,
            originName: schedule.originName,
            destinationName: schedule.destinationName,
            depart: schedule.depart,
            arrive: schedule.arrive,
            total: booking.seats * schedule.price,
          });
        }
      }
    }

    return NextResponse.json({ bookings });
  } catch (error) {
    console.log("Passenger lookup error:", error);

    return NextResponse.json(
      { error: "Could not find passenger bookings." },
      { status: 500 }
    );
  }
}