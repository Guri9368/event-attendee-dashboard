import { z } from 'zod'

export const createEventSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100),
  description: z.string().max(500).optional(),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Invalid date format',
  }),
  capacity: z.number().int().min(1, 'Capacity must be at least 1').max(10000),
})

export const registerAttendeeSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  eventId: z.string().cuid(),
})

export type CreateEventInput = z.infer<typeof createEventSchema>
export type RegisterAttendeeInput = z.infer<typeof registerAttendeeSchema>
