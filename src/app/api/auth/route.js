import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('id');

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    const apiUrl = `${process.env.NEXT_PUBLIC_AUTH_API}/?id=${encodeURIComponent(userId)}`;
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error(`External API returned ${response.status}`);
    }
    
    const userData = await response.json();
    
    if (!userData) {
      return NextResponse.json({ error: 'User ID not found' }, { status: 404 });
    }
    
    return NextResponse.json(userData);
  } catch (error) {
    console.error('API Route Error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      details: error.message 
    }, { status: 500 });
  }
}