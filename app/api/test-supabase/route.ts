import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    const { error } = await supabase
      .from('leads')
      .select('*')
      .limit(1)

    return NextResponse.json({
      success: true,
      connected: true,
      error: error?.message ?? null
    })
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        connected: false,
        error: error.message
      },
      { status: 500 }
    )
  }
}