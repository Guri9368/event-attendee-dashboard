'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'

import { EventForm } from '@/components/events/event-form'
import { EventList } from '@/components/events/event-list'
import { AttendeeDialog } from '@/components/attendees/attendee-dialog'

import { Button } from '@/components/ui/button'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'

/* -----------------------------
   Dialog State Types
--------------------------------*/
type ActiveDialog =
  | { type: 'create' }
  | { type: 'attendees'; event: any }
  | null

export default function Home() {
  const [activeDialog, setActiveDialog] = useState<ActiveDialog>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Events Dashboard
          </h1>
          <p className="text-xl text-gray-600">
            Manage your events and track attendees with ease
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Create Event Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md border p-8 sticky top-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <Plus className="h-6 w-6 text-blue-500 mr-2" />
                Create New Event
              </h2>

              <Button
                className="w-full h-12 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold"
                onClick={() => setActiveDialog({ type: 'create' })}
              >
                <Plus className="mr-2 h-5 w-5" />
                New Event
              </Button>
            </div>
          </div>

          {/* Events List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-md border p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold">Your Events</h2>
                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  Live Data
                </span>
              </div>

              <EventList
                onViewDetails={(event) =>
                  setActiveDialog({ type: 'attendees', event })
                }
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 text-center text-sm text-gray-500">
          Powered by Next.js • Prisma • Tailwind CSS
        </div>
      </div>

      {/* ✅ SINGLE GLOBAL DIALOG */}
      <Dialog
        open={activeDialog !== null}
        onOpenChange={() => setActiveDialog(null)}
      >
        <DialogContent className="max-w-lg p-0 rounded-2xl">
          {/* Create Event */}
          {activeDialog?.type === 'create' && (
            <>
              <DialogHeader className="p-6 border-b">
                <DialogTitle>Create New Event</DialogTitle>
                <DialogDescription>
                  Fill in the details below to create a new event
                </DialogDescription>
              </DialogHeader>

              <div className="p-6">
                <EventForm />
              </div>
            </>
          )}

          {/* Attendees */}
          {activeDialog?.type === 'attendees' && (
            <>
              <DialogHeader className="p-6 border-b">
                <DialogTitle>{activeDialog.event.title}</DialogTitle>
                <DialogDescription>
                  Manage attendees for this event
                </DialogDescription>
              </DialogHeader>

              <div className="p-6">
                <AttendeeDialog event={activeDialog.event} />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
