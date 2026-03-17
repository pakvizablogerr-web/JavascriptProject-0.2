let roomsGrid = document.querySelector("#roomsGrid");

fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAvailableRooms")
  .then((resp) => resp.json())
  .then((data) => {
    displayRooms(data);
  });

function displayRooms(arr) {
  roomsGrid.innerHTML = "";

  let firstSix = arr.slice(0, 6);

  firstSix.forEach((room) => {
    let img = room.images && room.images[0] ? room.images[0].source : "https://images.trvl-media.com/lodging/16000000/15840000/15835100/15835033/78e5bc5d.jpg?impolicy=fcrop&w=1200&h=800&p=1&q=medium";

    let card = document.createElement("div");
    card.className = "room-card";

    card.innerHTML = `
      <img src="${img}" alt="${room.name}" onerror="this.src='https://images.trvl-media.com/lodging/16000000/15840000/15835100/15835033/78e5bc5d.jpg?impolicy=fcrop&w=1200&h=800&p=1&q=medium'"/>
      <div class="room-card-body">
        <h4>${room.name}</h4>
        <div class="room-card-price">
          <span>€ ${room.pricePerNight}</span>
          <small>a night</small>
        </div>
      </div>
      <div class="room-overlay">
        <div class="room-overlay-body">
          <h4>${room.name}</h4>
          <div class="room-overlay-price">
            <span>€ ${room.pricePerNight}</span>
            <small>a night</small>
          </div>
          <button class="btn-book-now">BOOK NOW</button>
        </div>
      </div>
    `;

    card.querySelector(".btn-book-now").addEventListener("click", () => {
      window.location.href = "roomDetail.html?id=" + room.id;
    });

    roomsGrid.appendChild(card);
  });
}