import { NextResponse } from "next/server";
export async function GET() { return NextResponse.json({ message: "+goals+ list" }); }
export async function POST() { return NextResponse.json({ message: "+goals+ create" }); }
