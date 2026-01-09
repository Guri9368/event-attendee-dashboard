'use client'

import { format } from 'date-fns'
import { Calendar, Users } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

type EventCardProps = {
  event: {
    id: string
    title: string
    description: string | null
    date: string
    capacity: number
    _count: { attendees: number }
  }
  onViewDetails: (event: EventCardProps['event']) => void
}

export function EventCard({ event, onViewDetails }: EventCardProps) {
  const isFull = event._count.attendees >= event.capacity
  const spotsLeft = event.capacity - event._count.attendees
  const percentageFilled = Math.min(
    (event._count.attendees / event.capacity) * 100,
    100
  )

  return (
    <Card className="rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-6 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {event.title}
            </h3>

            <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
              <Calendar className="h-4 w-4" />
              {format(new Date(event.date), 'PPp')}
            </div>
          </div>

          {isFull && (
            <Badge variant="destructive" className="shrink-0">
              Full
            </Badge>
          )}
        </div>

        {/* Description */}
        {event.description && (
          <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
            {event.description}
          </p>
        )}

        {/* Capacity */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-gray-700">
              <Users className="h-4 w-4" />
              <span className="font-medium">
                {event._count.attendees} / {event.capacity} attendees
              </span>
            </div>

            {!isFull && (
              <span className="text-xs text-gray-500">
                {spotsLeft} spot{spotsLeft !== 1 ? 's' : ''} left
              </span>
            )}
          </div>

          {/* Progress */}
          <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                isFull
                  ? 'bg-red-500'
                  : 'bg-gradient-to-r from-blue-500 to-purple-500'
              }`}
              style={{ width: `${percentageFilled}%` }}
            />
          </div>
        </div>

        {/* Action */}
        <Button
          variant="outline"
          className="w-full font-medium"
          onClick={() => onViewDetails(event)}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  )
}
