const searchInput =
document.getElementById("searchInput");

const brandFilter =
document.getElementById("brandFilter");

const fuelFilter =
document.getElementById("fuelFilter");

const transmissionFilter =
document.getElementById("transmissionFilter");

function filterCars() {

const search =
searchInput.value.toLowerCase();

const brand =
brandFilter.value;

const fuel =
fuelFilter.value;

const transmission =
transmissionFilter.value;

document
.querySelectorAll(".car-card")
.forEach(card=>{

const name =
card.querySelector("h3")
.innerText.toLowerCase();

const cardBrand =
card.dataset.brand;

const cardFuel =
card.dataset.fuel;

const cardTransmission =
card.dataset.transmission;

const show =
name.includes(search)
&& (!brand || cardBrand===brand)
&& (!fuel || cardFuel===fuel)
&& (!transmission || cardTransmission===transmission);

card.style.display =
show ? "block" : "none";

});
}

searchInput.addEventListener("keyup",filterCars);
brandFilter.addEventListener("change",filterCars);
fuelFilter.addEventListener("change",filterCars);
transmissionFilter.addEventListener("change",filterCars);
const cars = [
{
name:"BMW i4",
price:"$150/day",
fuel:"Electric",
seats:"5",
transmission:"Automatic",
image:"https://source.unsplash.com/600x400/?bmw"
},
{
name:"Audi A7",
price:"$130/day",
fuel:"Petrol",
seats:"5",
transmission:"Automatic",
image:"https://source.unsplash.com/600x400/?audi"
},
{
name:"Mercedes GLE",
price:"$140/day",
fuel:"Diesel",
seats:"7",
transmission:"Automatic",
image:"https://source.unsplash.com/600x400/?mercedes"
},
{
name:"Porsche 911",
price:"$180/day",
fuel:"Petrol",
seats:"2",
transmission:"Automatic",
image:"https://source.unsplash.com/600x400/?porsche"
},
{
name:"Tesla Model X",
price:"$200/day",
fuel:"Electric",
seats:"7",
transmission:"Automatic",
image:"https://source.unsplash.com/600x400/?tesla"
}
];

const container = document.getElementById("carsContainer");

cars.forEach(car=>{
container.innerHTML += `
<div class="car-card">
<img src="${car.image}">
<h3>${car.name}</h3>
<p>${car.price}</p>

<div class="details">
<span>${car.fuel}</span>
<span>${car.seats} Seats</span>
<span>${car.transmission}</span>
</div>

<button class="book-btn">
Book Now
</button>

</div>
`;
});
fetch('https://freetestapi.com/api/v1/cars')
.then(response => response.json())
.then(data => {

const container =
document.getElementById('carsContainer');

data.slice(0,12).forEach(car=>{

container.innerHTML += `
<div class="car-card">

<img src="${car.image}">

<h3>${car.make} ${car.model}</h3>

<p>$${car.price}/day</p>

<button class="book-btn">
Book Now
</button>

</div>
`;

});

});