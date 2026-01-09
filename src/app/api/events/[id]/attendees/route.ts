import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { registerAttendeeSchema } from '@/lib/validators'

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await req.json()
    
    const validatedData = registerAttendeeSchema.parse(body)

    // Check if event exists
    const event = await db.event.findUnique({
      where: { id },
      include: {
        _count: {
          select: { attendees: true }
        }
      }
    })

    if (!event) {
      return NextResponse.json(
        { error: 'Event not found' },
        { status: 404 }
      )
    }

    // Check capacity
    if (event._count.attendees >= event.capacity) {
      return NextResponse.json(
        { error: 'Event is at full capacity' },
        { status: 400 }
      )
    }

    // Check if already registered
    const existingAttendee = await db.attendee.findFirst({
      where: {
        eventId: id,
        email: validatedData.email
      }
    })

    if (existingAttendee) {
      return NextResponse.json(
        { error: 'Already registered for this event' },
        { status: 400 }
      )
    }

    // Create attendee
    const attendee = await db.attendee.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        eventId: id
      }
    })

    return NextResponse.json(attendee, { status: 201 })
  } catch (error) {
    console.error('Failed to register attendee:', error)
    
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Invalid input data' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to register attendee' },
      { status: 500 }
    )
  }
}
