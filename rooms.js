let filterBtns     = document.querySelector("#filterBtns");
let roomsGrid      = document.querySelector("#roomsGrid");
let roomTypeSelect = document.querySelector("#roomTypeSelect");
let priceFrom      = document.querySelector("#priceFrom");
let priceTo        = document.querySelector("#priceTo");
let priceFromVal   = document.querySelector("#priceFromVal");
let priceToVal     = document.querySelector("#priceToVal");
let checkIn        = document.querySelector("#checkIn");
let checkOut       = document.querySelector("#checkOut");
let guests         = document.querySelector("#guests");
let applyBtn       = document.querySelector("#applyBtn");
let resetBtn       = document.querySelector("#resetBtn");
let btnAll         = document.querySelector("#btnAll");

let rangeTrack = document.querySelector("#rangeTrack");

function updateSlider() {
  let min = parseInt(priceFrom.value);
  let max = parseInt(priceTo.value);

  if (min > max) priceFrom.value = max;
  if (max < min) priceTo.value = min;

  priceFromVal.value = priceFrom.value;
  priceToVal.value   = priceTo.value;

  let leftPercent  = (priceFrom.value / 1000) * 100;
  let rightPercent = (priceTo.value / 1000) * 100;
  rangeTrack.style.left  = leftPercent + "%";
  rangeTrack.style.width = (rightPercent - leftPercent) + "%";
}

priceFromVal.addEventListener("input", () => {
  priceFrom.value = priceFromVal.value;
  updateSlider();
});

priceToVal.addEventListener("input", () => {
  priceTo.value = priceToVal.value;
  updateSlider();
});

priceFrom.addEventListener("input", updateSlider);
priceTo.addEventListener("input", updateSlider);

updateSlider();

fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetRoomTypes")
  .then((resp) => resp.json())
  .then((data) => {
    data.forEach((type) => {

      let btn = document.createElement("button");
      btn.className = "filter-btn";
      btn.textContent = type.name;
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        filterByType(type.id);
      });
      filterBtns.appendChild(btn);

      let option = document.createElement("option");
      option.value = type.id;
      option.textContent = type.name;
      roomTypeSelect.appendChild(option);
    });
  });

fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
  .then((resp) => resp.json())
  .then((data) => {
    displayRooms(data);
  });

btnAll.addEventListener("click", () => {
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btnAll.classList.add("active");

  fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
    .then((resp) => resp.json())
    .then((data) => {
      displayRooms(data);
    });
});


applyBtn.addEventListener("click", () => {
  let selectedType   = parseInt(roomTypeSelect.value) || 0;
  let selectedFrom   = parseInt(priceFromVal.value)   || 0;
  let selectedTo     = parseInt(priceToVal.value)     || 1000;
  let selectedGuests = parseInt(guests.value)         || 0;

  fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
    .then((resp) => resp.json())
    .then((allRooms) => {
      let filtered = allRooms.filter((room) => {
        let priceOk = room.pricePerNight >= selectedFrom && room.pricePerNight <= selectedTo;
        let typeOk  = selectedType === 0 || room.roomTypeId === selectedType;
        let guestOk = selectedGuests === 0 || room.maximumGuests >= selectedGuests;
        return priceOk && typeOk && guestOk;
      });
      displayRooms(filtered);
    });
});

resetBtn.addEventListener("click", () => {
  priceFrom.value = 0;
  priceTo.value = 1000;
  updateSlider();
  roomTypeSelect.value = "0";
  checkIn.value = "";
  checkOut.value = "";
  guests.value = 1;

  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btnAll.classList.add("active");

  fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
    .then((resp) => resp.json())
    .then((data) => {
      displayRooms(data);
    });
});

function filterByType(typeId) {
  fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetFiltered", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      roomTypeId: typeId,
      priceFrom: 0,
      priceTo: 1000,
      maximumGuests: 0,
      checkIn: "",
      checkOut: "",
    }),
  })
    .then((resp) => resp.json())
    .then((data) => {
      displayRooms(data);
    });
}

function displayRooms(arr) {
  roomsGrid.innerHTML = "";

  if (arr.length === 0) {
    roomsGrid.innerHTML = "<p style='padding:20px;color:#888;'>No rooms found.</p>";
    return;
  }

  arr.forEach((room) => {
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