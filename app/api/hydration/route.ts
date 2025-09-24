import { NextResponse } from "next/server";
export async function GET() { return NextResponse.json({ message: "+hydration+ list" }); }
export async function POST() { return NextResponse.json({ message: "+hydration+ create" }); }
