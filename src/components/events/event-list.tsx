'use client'

import { useEvents } from '@/hooks/use-events'
import { EventCard } from './event-card'
import { Skeleton } from '@/components/ui/skeleton'
import { Calendar, AlertTriangle } from 'lucide-react'

type EventListProps = {
  onViewDetails: (event: any) => void
}

export function EventList({ onViewDetails }: EventListProps) {
  const { data: events, isLoading, isError, error } = useEvents()

  /* Loading state */
  if (isLoading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-gray-100 p-6 space-y-4"
          >
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-2 w-full rounded-full" />
            <Skeleton className="h-9 w-full rounded-md" />
          </div>
        ))}
      </div>
    )
  }

  /* Error state */
  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <AlertTriangle className="h-10 w-10 text-red-500" />
        <h3 className="mt-4 text-lg font-semibold text-gray-900">
          Failed to load events
        </h3>
        <p className="mt-2 text-sm text-gray-500 max-w-sm">
          {error?.message ?? 'Something went wrong while fetching events.'}
        </p>
      </div>
    )
  }

  /* Empty state */
  if (!events || events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed rounded-2xl bg-gray-50">
        <Calendar className="h-12 w-12 text-gray-400" />
        <h3 className="mt-4 text-lg font-semibold text-gray-900">
          No events yet
        </h3>
        <p className="mt-2 text-sm text-gray-500 max-w-sm">
          Create your first event to start managing registrations and attendees.
        </p>
      </div>
    )
  }

  /* Success state */
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  )
}
