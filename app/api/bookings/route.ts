import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { ensureSchedules } from "@/lib/ensureData";
import { getDB } from "@/lib/mongodb";

function makeBookingRef() {
  return "BK" + Math.floor(100000 + Math.random() * 900000);
}

export async function GET(req: NextRequest) {
  try {
    const db = await getDB();
    const { searchParams } = new URL(req.url);
    const bookingRef = searchParams.get("bookingRef");

    if (!bookingRef) {
      return NextResponse.json(
        { error: "Booking reference is required." },
        { status: 400 }
      );
    }

    const schedule = await db.collection("schedules").findOne({
      "bookings.bookingRef": bookingRef,
    });

    if (!schedule) {
      return NextResponse.json(
        { error: "Booking not found." },
        { status: 404 }
      );
    }

    const booking = (schedule.bookings || []).find(
      (b: any) => b.bookingRef === bookingRef
    );

    if (!booking || booking.cancelled === true) {
      return NextResponse.json(
        { error: "Booking not found or already cancelled." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      booking: {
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
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Could not find booking." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureSchedules();

    const body = await req.json();

    const { scheduleId, passengerName, passengerEmail, seats } = body;

    if (!scheduleId || !passengerName || !passengerEmail || !seats) {
      return NextResponse.json(
        { error: "Missing booking details." },
        { status: 400 }
      );
    }

    const seatCount = Number(seats);

    const db = await getDB();

    const schedule = await db.collection("schedules").findOne({
      _id: new ObjectId(scheduleId),
    });

    if (!schedule) {
      return NextResponse.json(
        { error: "Flight not found." },
        { status: 404 }
      );
    }

    const activeBookings = (schedule.bookings || []).filter(
      (b: any) => !b.cancelled
    );

    const bookedSeats = activeBookings.reduce(
      (sum: number, b: any) => sum + Number(b.seats || 0),
      0
    );

    const seatsLeft = schedule.capacity - bookedSeats;

    if (seatCount > seatsLeft) {
      return NextResponse.json(
        { error: "Not enough seats available." },
        { status: 400 }
      );
    }

    const bookingRef = makeBookingRef();

    const booking = {
      bookingRef,
      passengerName,
      passengerEmail: passengerEmail.toLowerCase(),
      seats: seatCount,
      createdAt: new Date().toISOString(),
      cancelled: false,
    };

    await db.collection("schedules").updateOne(
      { _id: new ObjectId(scheduleId) },
      { $push: { bookings: booking } } as any
    );

    return NextResponse.json({
      invoice: {
        bookingRef,
        passengerName,
        passengerEmail,
        flightNo: schedule.flightNo,
        origin: schedule.origin,
        destination: schedule.destination,
        seats: seatCount,
        total: seatCount * schedule.price,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Could not create booking." },
      { status: 500 }
    );
  }
}