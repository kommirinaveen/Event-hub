class Event {
  constructor(id, name, category, date, seats, price) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.date = date;
    this.totalSeats = seats;
    this.availableSeats = seats;
    this.price = price;
  }

  bookSeats(count) {
    if (count > this.availableSeats) throw "Not enough seats!";
    this.availableSeats -= count;
  }

  cancelSeats(count) {
    this.availableSeats += count;
  }
}

let events = [
  new Event(1, "Music Night", "Music", "2026-04-01", 100, 500),
  new Event(2, "Tech Conference", "Tech", "2026-04-10", 50, 1000),
  new Event(3, "Food Festival", "Food", "2026-04-15", 80, 300),
  new Event(4, "Startup Meetup", "Business", "2026-04-20", 60, 700)
];

let bookings = [];

// Render Events with booking inside card
function renderEvents(list = events) {
  let container = document.getElementById("events");
  container.innerHTML = "";

  list.forEach(e => {
    container.innerHTML += `
      <div class="event-card">
        <h3>${e.name}</h3>
        <p>${e.category}</p>
        <p>📅 ${e.date}</p>
        <p>Seats: ${e.availableSeats}</p>
        <p>₹${e.price}</p>

        <input type="text" placeholder="Your Name" id="name-${e.id}">
        <input type="number" placeholder="Seats" id="seats-${e.id}">
        <button onclick="bookTicket(${e.id})">Book Ticket</button>
      </div>
    `;
  });
}

// Booking function per event
function bookTicket(eventId) {
  try {
    let name = document.getElementById(`name-${eventId}`).value;
    let seats = Number(document.getElementById(`seats-${eventId}`).value);

    if (!name) throw "Enter your name";
    if (seats <= 0) throw "Invalid seats";

    let event = events.find(e => e.id == eventId);
    event.bookSeats(seats);

    bookings.push({
      id: Date.now(),
      name,
      eventId,
      seats
    });

    renderEvents();
    renderBookings();
    updateDashboard();

  } catch (err) {
    alert(err);
  }
}

// Cancel booking
function cancelBooking(id) {
  let booking = bookings.find(b => b.id === id);
  let event = events.find(e => e.id == booking.eventId);

  event.cancelSeats(booking.seats);
  bookings = bookings.filter(b => b.id !== id);

  renderEvents();
  renderBookings();
  updateDashboard();
}

// Render bookings
function renderBookings() {
  let list = document.getElementById("bookingList");
  list.innerHTML = "";

  bookings.forEach(b => {
    let event = events.find(e => e.id == b.eventId);

    list.innerHTML += `
      <li>
        ${b.name} booked ${b.seats} seats for ${event.name}
        <button onclick="cancelBooking(${b.id})">Cancel</button>
      </li>
    `;
  });
}

// Dashboard
function updateDashboard() {
  document.getElementById("totalEvents").innerText = events.length;
  document.getElementById("totalBookings").innerText = bookings.length;

  let totalSeats = bookings.reduce((sum, b) => sum + b.seats, 0);
  document.getElementById("totalSeats").innerText = totalSeats;

  let revenue = bookings.reduce((sum, b) => {
    let event = events.find(e => e.id == b.eventId);
    return sum + b.seats * event.price;
  }, 0);

  document.getElementById("revenue").innerText = revenue;
}

// Search
document.getElementById("search").addEventListener("input", function () {
  let value = this.value.toLowerCase();
  let filtered = events.filter(e =>
    e.name.toLowerCase().includes(value)
  );
  renderEvents(filtered);
});

// Init
renderEvents();
renderBookings();
updateDashboard();