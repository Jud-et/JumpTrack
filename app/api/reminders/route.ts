import { NextResponse } from "next/server";
export async function GET() { return NextResponse.json({ message: "+reminders+ list" }); }
export async function POST() { return NextResponse.json({ message: "+reminders+ create" }); }
