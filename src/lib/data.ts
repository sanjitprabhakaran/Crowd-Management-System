export type SeatStatus = 'available' | 'booked' | 'blocked' | 'reserved'

export type Seat = {
  id: string
  status: SeatStatus
  boxId?: string
  boxName?: string
  bookedBy?: string
  bookedByName?: string
  bookingId?: string
}

export type SeatBox = {
  id: string
  name: string
  rows: number
  seatsPerRow: number
}

export type EventRecord = {
  id: string
  name: string
  description: string
  date: string
  time: string
  venue: string
  organizer: string
  capacity: number
  image: string
  registrationDeadline: string
  rows: number
  seatsPerRow: number
  seatBoxes?: SeatBox[]
  seats: Seat[]
  createdAt: string
}

export type BookingRecord = {
  id: string
  eventId: string
  eventName: string
  eventDate: string
  venue: string
  seatId: string
  studentId: string
  studentName: string
  studentEmail: string
  status: 'Confirmed'
  bookedAt: string
}

export type StudentProfile = {
  name: string
  username: string
  email: string
  department: string
  year: string
  picture?: string
}

export function createSeats(rows: number, seatsPerRow: number, box?: Pick<SeatBox, 'id' | 'name'>): Seat[] {
  return Array.from({ length: rows }, (_, rowIndex) => {
    const label = String.fromCharCode(65 + rowIndex)
    return Array.from({ length: seatsPerRow }, (_, seatIndex) => ({
      id: `${label}${String(seatIndex + 1).padStart(2, '0')}`,
      status: 'available' as SeatStatus,
      ...(box ? { boxId: box.id, boxName: box.name } : {}),
    }))
  }).flat()
}

export function createSeatsForBoxes(boxes: SeatBox[]): Seat[] {
  return boxes.flatMap((box) => createSeats(box.rows, box.seatsPerRow, box).map((seat) => ({ ...seat, id: `${box.id}-${seat.id}` })))
}

export function eventSeatBoxes(event: EventRecord): SeatBox[] {
  return event.seatBoxes?.length ? event.seatBoxes : [{ id: 'main', name: 'Main seating', rows: event.rows, seatsPerRow: event.seatsPerRow }]
}

export function isRegistrationOpen(event: EventRecord) {
  return new Date(`${event.registrationDeadline}T23:59:59`).getTime() >= Date.now()
}

export function availableSeats(event: EventRecord) {
  return event.seats.filter((seat) => seat.status === 'available').length
}

export function occupiedSeats(event: EventRecord) {
  return event.seats.filter((seat) => seat.status === 'booked').length
}

// Events are deliberately never re-seeded. This makes event removal persistent across refreshes
// while leaving destructive deletion to authenticated administrator actions.
export async function ensureSeedData() {
  const migrationKey = 'cms:migration:events-no-longer-seeded-2026-08-25'
  if (await window.genmb.kv.get(migrationKey)) return
  await window.genmb.kv.set(migrationKey, { completedAt: new Date().toISOString() })
}

export async function clearAllEvents() {
  const [events, bookings] = await Promise.all([
    window.genmb.kv.list('cms:event:'),
    window.genmb.kv.list('cms:booking:'),
  ])
  await Promise.all([
    ...events.data.map((entry) => window.genmb.kv.delete(entry.key)),
    ...bookings.data.map((entry) => window.genmb.kv.delete(entry.key)),
  ])
}

export async function loadEvents(): Promise<EventRecord[]> {
  const result = await window.genmb.kv.list('cms:event:')
  return result.data.map((entry) => entry.value as EventRecord).sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
}

export async function saveEvent(event: EventRecord) {
  await window.genmb.kv.set(`cms:event:${event.id}`, event)
}

export async function deleteEvent(eventId: string) {
  const bookings = await window.genmb.kv.list('cms:booking:')
  const eventBookings = bookings.data.filter((entry) => (entry.value as BookingRecord).eventId === eventId)
  await Promise.all([
    window.genmb.kv.delete(`cms:event:${eventId}`),
    ...eventBookings.map((entry) => window.genmb.kv.delete(entry.key)),
  ])
}

export async function loadBookings(userId: string): Promise<BookingRecord[]> {
  const result = await window.genmb.kv.list(`cms:booking:${userId}:`)
  return result.data.map((entry) => entry.value as BookingRecord).sort((a, b) => b.bookedAt.localeCompare(a.bookedAt))
}

export async function loadProfile(userId: string, fallback: StudentProfile): Promise<StudentProfile> {
  const saved = await window.genmb.kv.get(`cms:profile:${userId}`)
  return (saved as StudentProfile | null) ?? fallback
}

export async function saveProfile(userId: string, profile: StudentProfile) {
  await window.genmb.kv.set(`cms:profile:${userId}`, profile)
}
