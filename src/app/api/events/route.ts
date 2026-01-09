import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { createEventSchema } from '@/lib/validators'
import { z } from 'zod'

export async function GET() {
  try {
    const events = await db.event.findMany({
      include: {
        _count: {
          select: { attendees: true }
        }
      },
      orderBy: { date: 'asc' }
    })

    return NextResponse.json(events)
  } catch (error) {
    console.error('Failed to fetch events:', error)
    return NextResponse.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const validated = createEventSchema.parse(body)

    const event = await db.event.create({
      data: {
        title: validated.title,
        description: validated.description,
        date: new Date(validated.date),
        capacity: validated.capacity,
      },
      include: {
        _count: {
          select: { attendees: true }
        }
      }
    })

    return NextResponse.json(event, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Failed to create event:', error)
    return NextResponse.json(
      { error: 'Failed to create event' },
      { status: 500 }
    )
  }
}
