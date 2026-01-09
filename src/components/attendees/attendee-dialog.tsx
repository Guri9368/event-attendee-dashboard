'use client'

import { useEventDetails, useRegisterAttendee } from '@/hooks/use-attendees'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  registerAttendeeSchema,
  RegisterAttendeeInput,
} from '@/lib/validators'

import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { ScrollArea } from '@/components/ui/scroll-area'

import { Users, UserPlus } from 'lucide-react'

type AttendeeDialogProps = {
  event: {
    id: string
    title: string
    capacity: number
    _count: { attendees: number }
  }
}

export function AttendeeDialog({ event }: AttendeeDialogProps) {
  const { data: eventDetails, isLoading } = useEventDetails(event.id)
  const registerAttendee = useRegisterAttendee()

  const form = useForm<Omit<RegisterAttendeeInput, 'eventId'>>({
    resolver: zodResolver(registerAttendeeSchema.omit({ eventId: true })),
    defaultValues: {
      name: '',
      email: '',
    },
  })

  const isFull = event._count.attendees >= event.capacity

  const onSubmit = (data: Omit<RegisterAttendeeInput, 'eventId'>) => {
    registerAttendee.mutate(
      { ...data, eventId: event.id },
      {
        onSuccess: () => {
          form.reset()
        },
      }
    )
  }

  return (
    <div className="space-y-8">
      {/* Header info */}
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <Users className="h-4 w-4" />
        {event._count.attendees} / {event.capacity} attendees registered
      </div>

      {/* Registration */}
      {!isFull && (
        <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">
            Register for this event
          </h3>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="john@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                disabled={registerAttendee.isPending}
                className="w-full"
              >
                {registerAttendee.isPending
                  ? 'Registering...'
                  : 'Register'}
              </Button>
            </form>
          </Form>
        </div>
      )}

      {/* Attendees List */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">
          Attendees
        </h3>

        {isLoading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-12 w-full rounded-md" />
            ))}
          </div>
        ) : eventDetails?.attendees.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 border-2 border-dashed rounded-2xl">
            <UserPlus className="h-8 w-8 text-gray-400" />
            <p className="mt-2 text-sm text-gray-500">
              No attendees yet
            </p>
          </div>
        ) : (
          <ScrollArea className="h-[220px] rounded-2xl border border-gray-100">
            <div className="divide-y">
              {eventDetails.attendees.map((attendee: any) => (
                <div
                  key={attendee.id}
                  className="px-4 py-3 hover:bg-gray-50 transition"
                >
                  <p className="font-medium text-gray-900">
                    {attendee.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {attendee.email}
                  </p>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </div>
    </div>
  )
}
