import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const { data, error } = await supabase
      .from('contacts')
      .insert([{
        name: body.name,
        email: body.email,
        phone: body.phone,
        message: body.message,
        created_at: new Date().toISOString(),
      }])
      .select()

    if (error) throw error

    return NextResponse.json({ 
      success: true, 
      data 
    }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to submit contact form' },
      { status: 500 }
    )
  }
}
