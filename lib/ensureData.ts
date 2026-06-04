import { getDB } from "./mongodb";
import { generateSchedules } from "./flightData";
export async function ensureSchedules() {
  const db = await getDB();
  if (await db.collection("schedules").countDocuments() === 0) await db.collection("schedules").insertMany(generateSchedules());
}
