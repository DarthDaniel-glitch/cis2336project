// my-bookings.js
//
// Renders the list of bookings on my-bookings.html and lets the
// user cancel a booking. Use rooms.js as your reference.

// Club names and purposes come from users, so escape them before
// putting them into HTML.
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Builds the HTML for one booking, with a Cancel button that stores
// the booking's id in a data-id attribute.
function bookingToHtml(booking, roomNames) {
  const roomName = roomNames[booking.roomId] || booking.roomId;
  return `
    <div class="booking-item">
      <div>
        <strong>${escapeHtml(roomName)}</strong> - ${escapeHtml(booking.clubName)}<br />
        ${escapeHtml(booking.date)}, ${escapeHtml(booking.startTime)} - ${escapeHtml(booking.endTime)}<br />
        ${escapeHtml(booking.purpose || "")}
      </div>
      <button class="cancel-btn" data-id="${escapeHtml(booking.id)}">Cancel</button>
    </div>
  `;
}

async function renderBookings() {
  const container = document.getElementById("bookings-list");

  // DONE:
  // 1. Call getBookings() from api.js
  //    (also get the rooms so we can show room names instead of ids)
  const [bookings, rooms] = await Promise.all([getBookings(), getRooms()]);

  // 2. If there are no bookings, show a friendly message
  if (!bookings || bookings.length === 0) {
    container.innerHTML = "<p>No bookings yet. Book a room to get started!</p>";
    return;
  }

  // Look up room names by id: { r1: "Bayou City Room", ... }
  const roomNames = {};
  rooms.forEach((room) => {
    roomNames[room.id] = room.name;
  });

  // 3. Otherwise, build one .booking-item div per booking, each with:
  //    - room name / id, club name, date, start-end time, purpose
  //    - a "Cancel" button with a data-id attribute set to the booking's id
  // 4. Set container.innerHTML to the joined HTML
  container.innerHTML = bookings
    .map((booking) => bookingToHtml(booking, roomNames))
    .join("");

  // 5. Attach click listeners to each "Cancel" button that call
  //    handleCancelClick(bookingId)
  container.querySelectorAll(".cancel-btn").forEach((button) => {
    button.addEventListener("click", () => handleCancelClick(button.dataset.id));
  });
}

async function handleCancelClick(bookingId) {
  // DONE:
  // 1. Call deleteBooking(bookingId) from api.js
  try {
    await deleteBooking(bookingId);
  } catch (error) {
    alert(error.message);
  }
  // 2. Re-render the bookings list (call renderBookings() again)
  await renderBookings();
}

document.addEventListener("DOMContentLoaded", renderBookings);