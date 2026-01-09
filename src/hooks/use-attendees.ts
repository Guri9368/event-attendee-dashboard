import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { RegisterAttendeeInput } from '@/lib/validators'
import { useToast } from '@/components/ui/use-toast'

export function useEventDetails(eventId: string) {
  return useQuery({
    queryKey: ['event', eventId],
    queryFn: async () => {
      const res = await fetch(`/api/events/${eventId}`)
      if (!res.ok) throw new Error('Failed to fetch event')
      return res.json()
    },
    enabled: !!eventId,
  })
}

export function useRegisterAttendee() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: async (data: RegisterAttendeeInput) => {
      const res = await fetch(`/api/events/${data.eventId}/attendees`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Failed to register')
      }

      return res.json()
    },
    onMutate: async (newAttendee) => {
      const eventKey = ['event', newAttendee.eventId]
      await queryClient.cancelQueries({ queryKey: eventKey })
      
      const previous = queryClient.getQueryData(eventKey)
      
      queryClient.setQueryData<any>(eventKey, (old: any) => {
        if (!old) return old
        return {
          ...old,
          attendees: [
            {
              id: 'temp-' + Date.now(),
              ...newAttendee,
              createdAt: new Date().toISOString(),
            },
            ...old.attendees,
          ],
          _count: { attendees: old._count.attendees + 1 },
        }
      })

      return { previous, eventKey }
    },
    onError: (error, _, context) => {
      if (context?.eventKey) {
        queryClient.setQueryData(context.eventKey, context.previous)
      }
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      })
    },
    onSuccess: () => {
      toast({
        title: 'Registered!',
        description: 'Successfully registered for the event',
      })
    },
    onSettled: (_, __, variables) => {
      queryClient.invalidateQueries({ queryKey: ['event', variables.eventId] })
      queryClient.invalidateQueries({ queryKey: ['events'] })
    },
  })
}
