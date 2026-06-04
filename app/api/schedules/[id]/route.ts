import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongodb";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const db = await getDB();

    const schedule = await db.collection("schedules").findOne({
      _id: new ObjectId(id),
    });

    if (!schedule) {
      return NextResponse.json(
        { error: "Schedule not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      schedule: {
        ...schedule,
        _id: schedule._id.toString(),
      },
    });
  } catch (e) {
    console.log("Schedule fetch error:", e);

    return NextResponse.json(
      { error: "Could not load schedule." },
      { status: 500 }
    );
  }
}