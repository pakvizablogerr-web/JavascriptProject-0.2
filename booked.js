let bookingsTbody = document.querySelector("#bookingsTbody");

fetch("https://hotelbooking.stepprojects.ge/api/Booking")
  .then((resp) => resp.json())
  .then((data) => {
    displayBookings(data);
  });

function displayBookings(arr) {
  bookingsTbody.innerHTML = "";

  if (arr.length === 0) {
    bookingsTbody.innerHTML = "<tr><td colspan='8'>No bookings found.</td></tr>";
    return;
  }

  arr.forEach((booking) => {
    let tr = document.createElement("tr");

    let checkIn  = booking.checkIn  ? booking.checkIn.split("T")[0]  : "—";
    let checkOut = booking.checkOut ? booking.checkOut.split("T")[0] : "—";

    tr.innerHTML = `
      <td><img class="hotel-thumb" src="" alt="hotel"/></td>
      <td><img class="room-thumb" src="" alt="room"/></td>
      <td>
        <div class="customer-info">
          Name: ${booking.guestName || "—"}
          <span>Phone: —</span>
        </div>
      </td>
      <td><span class="status-booked">Booked</span></td>
      <td>${checkIn}</td>
      <td>${checkOut}</td>
      <td>${booking.totalPrice ? booking.totalPrice + "€" : "0€"}</td>
    `;

    let cancelTd = document.createElement("td");
    let cancelBtn = document.createElement("button");
    cancelBtn.className = "btn-cancel";
    cancelBtn.textContent = "CANCEL BOOKING";

    cancelBtn.addEventListener("click", () => {
      fetch("https://hotelbooking.stepprojects.ge/api/Booking/" + booking.id, {
        method: "DELETE",
      }).then((resp) => {
        if (resp.ok) {
          tr.remove();
        } else {
          alert("Could not cancel booking.");
        }
      });
    });

    cancelTd.appendChild(cancelBtn);
    tr.appendChild(cancelTd);
    bookingsTbody.appendChild(tr);
  });
}