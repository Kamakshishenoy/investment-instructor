import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Subscribed successfully: ${email}`,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Unable to subscribe at the moment. Please try again.' },
      { status: 500 }
    );
  }
}
