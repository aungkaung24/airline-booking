import { NextRequest, NextResponse } from "next/server";
import { ensureSchedules } from "@/lib/ensureData";
import { getDB } from "@/lib/mongodb";

export async function GET(req: NextRequest) {
  try {
    await ensureSchedules();

    const db = await getDB();

    const sp = new URL(req.url).searchParams;

    const q: any = {};

    const orig = sp.get("orig") || sp.get("origin");
    const dest = sp.get("dest") || sp.get("destination");

    if (orig) q.origin = orig;
    if (dest) q.destination = dest;

    if (sp.get("date1") && sp.get("date2")) {
      const s = new Date(sp.get("date1")!);
      const e = new Date(sp.get("date2")!);

      e.setHours(23, 59, 59, 999);

      q.depart = {
        $gte: s.toISOString(),
        $lte: e.toISOString(),
      };
    }

    const schedules = await db
      .collection("schedules")
      .find(q)
      .sort({ depart: 1 })
      .toArray();

    const out = schedules.map((x: any) => {
      const active = (x.bookings || []).filter(
        (b: any) => !b.cancelled
      );

      const booked = active.reduce(
        (sum: number, b: any) => sum + Number(b.seats || 0),
        0
      );

      return {
        ...x,
        _id: x._id.toString(),
        seatsLeft: x.capacity - booked,
      };
    });

    return NextResponse.json({ schedules: out });
  } catch (error) {
    console.error("Schedule search error:", error);

    return NextResponse.json(
      { error: "Could not search schedules." },
      { status: 500 }
    );
  }
}