import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CreateEventInput } from '@/lib/validators'
import { useToast } from '@/components/ui/use-toast'

type Event = {
  id: string
  title: string
  description: string | null
  date: string
  capacity: number
  _count: { attendees: number }
}

export function useEvents() {
  return useQuery({
    queryKey: ['events'],
    queryFn: async (): Promise<Event[]> => {
      const res = await fetch('/api/events')
      if (!res.ok) throw new Error('Failed to fetch events')
      return res.json()
    },
  })
}

export function useCreateEvent() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: async (data: CreateEventInput) => {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Failed to create event')
      }

      return res.json()
    },
    //optimistic update 
    onMutate: async (newEvent) => {
      await queryClient.cancelQueries({ queryKey: ['events'] })
      
      const previous = queryClient.getQueryData(['events'])
      
      queryClient.setQueryData<Event[]>(['events'], (old = []) => [
        ...old,
        {
          id: 'temp-' + Date.now(),
          ...newEvent,
          date: newEvent.date,
          _count: { attendees: 0 },
        } as Event,
      ])

      return { previous }
    },
    onError: (error, _, context) => {
      queryClient.setQueryData(['events'], context?.previous)
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      })
    },
    onSuccess: () => {
      toast({
        title: 'Success',
        description: 'Event created successfully',
      })
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] })
    },
  })
}
