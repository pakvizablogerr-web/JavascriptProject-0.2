let cityBtns   = document.querySelector("#cityBtns");
let hotelsGrid = document.querySelector("#hotelsGrid");
let btnAll     = document.querySelector("#btnAll");

fetch("https://hotelbooking.stepprojects.ge/api/Hotels/GetAll")
  .then((resp) => resp.json())
  .then((data) => {
    displayHotels(data);
  });

fetch("https://hotelbooking.stepprojects.ge/api/Hotels/GetCities")
  .then((resp) => resp.json())
  .then((data) => {
    data.forEach((city) => {
      let btn = document.createElement("button");
      btn.className = "filter-btn";
      btn.textContent = city;

      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        fetch("https://hotelbooking.stepprojects.ge/api/Hotels/GetHotels?city=" + city)
          .then((resp) => resp.json())
          .then((data) => {
            displayHotels(data);
          });
      });

      cityBtns.appendChild(btn);
    });
  });

btnAll.addEventListener("click", () => {
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btnAll.classList.add("active");

  fetch("https://hotelbooking.stepprojects.ge/api/Hotels/GetAll")
    .then((resp) => resp.json())
    .then((data) => {
      displayHotels(data);
    });
});

function displayHotels(arr) {
  hotelsGrid.innerHTML = "";

  arr.forEach((hotel) => {
    let card = document.createElement("div");
    card.className = "hotel-card";

    card.innerHTML = `
      <img src="${hotel.featuredImage}" alt="${hotel.name}"
        onerror="this.src='https://placehold.co/250x180/eee/999?text=Hotel'"/>
      <div class="hotel-card-name">${hotel.name}</div>
    `;

    card.addEventListener("click", () => {
      window.location.href = "hotelDetail.html?id=" + hotel.id;
    });

    hotelsGrid.appendChild(card);
  });
}