// booking.js
//
// Handles the "Book a Room" form on booking.html.
// Use rooms.js as your reference for how to fetch data and build
// HTML with template strings.

async function populateRoomSelect() {
  const select = document.getElementById("room-select");

  // DONE:
  // 1. Call getRooms() from api.js
  // 2. For each room, create an <option value="ROOM_ID">ROOM_NAME</option>
  // 3. Append the options to `select`
  const rooms = await getRooms();

  rooms.forEach((room) => {
    const option = document.createElement("option");
    option.value = room.id;
    option.textContent = room.name;
    select.appendChild(option); // added after the "-- Select a room --" option
  });
}

async function handleBookingSubmit(event) {
  event.preventDefault(); // stop the page from reloading on submit

  const statusEl = document.getElementById("form-status");
  statusEl.className = "status-message";

  // DONE:
  // 1. Read the form values (roomId, clubName, date, startTime, endTime, purpose)
  //    Hint: use document.getElementById(...).value for each field
  // 2. Build a bookingData object matching the shape described in api.js
  const bookingData = {
    roomId: document.getElementById("room-select").value,
    clubName: document.getElementById("club-name").value.trim(),
    date: document.getElementById("date").value,
    startTime: document.getElementById("start-time").value,
    endTime: document.getElementById("end-time").value,
    purpose: document.getElementById("purpose").value.trim(),
  };

  // Extra check: "HH:MM" strings compare correctly as text
  if (bookingData.endTime <= bookingData.startTime) {
    statusEl.textContent = "End time must be after start time.";
    statusEl.classList.add("error");
    return;
  }

  try {
    // 3. Call createBooking(bookingData) from api.js
    await createBooking(bookingData);

    // 4. On success, show a message in statusEl (add class "success")
    //    and consider resetting the form with event.target.reset()
    statusEl.textContent = "Booking created!";
    statusEl.classList.add("success");
    event.target.reset();
  } catch (error) {
    // 5. On failure, show an error message in statusEl (add class "error")
    statusEl.textContent = error.message;
    statusEl.classList.add("error");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  populateRoomSelect();
  document
    .getElementById("booking-form")
    .addEventListener("submit", handleBookingSubmit);
});