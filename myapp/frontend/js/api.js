// api.js
//
// This file is the ONLY place that talks to the backend.
// rooms.js / booking.js / my-bookings.js all call the functions below -
// they never use fetch() directly. This keeps things organized and
// makes Stage 3 (integration) simple: you only edit this one file.
//
// STAGE 1 (Frontend only, no backend yet):
//   Leave this file as-is. The functions below return hardcoded
//   "mock" data so you can build and style your pages first.
//
// STAGE 3 (Integration):
//   Replace the body of each function with a real fetch() call to
//   your Express server, started with "npm start" at http://localhost:3000.
//   Examples are shown in the comments below each function.
//
// NOTE: This version is the finished Stage 3 version. Every function
// below now uses fetch() against the Express API.

// ---------- Mock data used only in Stage 1 ----------
// (No longer used now that Stage 3 is done - kept for reference.)
const MOCK_ROOMS = [
  {
    id: "r1",
    name: "Bayou City Room",
    capacity: 12,
    equipment: ["Projector", "Whiteboard", "Conference Phone"],
    foodAllowed: true,
  },
  {
    id: "r2",
    name: "Cullen Room",
    capacity: 8,
    equipment: ["TV Screen", "Whiteboard"],
    foodAllowed: false,
  },
];

let MOCK_BOOKINGS = [];

// ---------- Rooms ----------

async function getRooms() {
  // STAGE 3 (done): ask the server for all rooms
  const response = await fetch("/api/rooms");
  return await response.json();
}

async function getRoomById(id) {
  // STAGE 3 (done): ask the server for one room by id
  const response = await fetch(`/api/rooms/${id}`);
  return await response.json();
}

// ---------- Bookings ----------

async function getBookings() {
  // DONE (Stage 3): fetch("/api/bookings") and return the parsed JSON
  const response = await fetch("/api/bookings");
  return await response.json();
}

async function createBooking(bookingData) {
  // bookingData looks like:
  // { roomId, clubName, date, startTime, endTime, purpose }

  // DONE (Stage 3): POST the booking to the server as JSON
  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingData),
  });
  const data = await response.json();
  // If the server says something is wrong (400, etc.), throw so the form can show it
  if (!response.ok) throw new Error(data.error || "Could not create booking");
  return data;
}

async function deleteBooking(id) {
  // DONE (Stage 3): fetch(`/api/bookings/${id}`, { method: "DELETE" }).
  const response = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Could not cancel booking");
  return data;
}