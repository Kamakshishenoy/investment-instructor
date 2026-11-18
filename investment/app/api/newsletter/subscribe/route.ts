import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);

    if (!body || typeof body.email !== "string") {
      return NextResponse.json(
        {
          success: false,
          error: "Email is required. Please provide an email address.",
        },
        { status: 400 }
      );
    }

    const email = body.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid email format. Please provide a valid email address (e.g., investor@example.com).",
        },
        { status: 400 }
      );
    }

    // Simulated successful subscription response
    return NextResponse.json(
      {
        success: true,
        message: "Thank you for subscribing! You will receive our latest financial literacy newsletter and investment guides directly to your inbox.",
        email,
        subscribedAt: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while processing your subscription. Please try again later.",
      },
      { status: 500 }
    );
  }
}
