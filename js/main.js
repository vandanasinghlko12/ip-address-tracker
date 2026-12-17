import { LeafletMap, TileLayer, Marker } from "leaflet";
import { getGeoLocation } from "./api.js";
import { displayGeoLocation } from "./display.js";
import { validateIp } from "./validation.js";

//  Displaying the map on page
const map = new LeafletMap("map").setView([51.505, -0.09], 13);
new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);
const marker = new Marker([51.5, -0.09]).addTo(map);
marker.bindPopup("<b>Hii </b><br>I am here.").openPopup();

async function main() {
  const inputField = document.getElementById("inp");
  const buttonField = document.getElementById("btn");

  // Add a click event listener to the button to handle the search after the user enters an IP address.
  buttonField.addEventListener("click", async () => {
    // Validating the user input
    if (!validateIp(inputField)) {
      return;
    }

    const inputValue = inputField.value;
    // calling getGeoLocation async function
    const geolocation = await getGeoLocation(inputValue);
    inputField.value = ""; 
    displayGeoLocation(geolocation);
    const latitude = geolocation.location.lat;
    const longitude = geolocation.location.lng;
    map.setView([latitude, longitude], 13);
    marker.setLatLng([latitude, longitude]);
  });

  // const geolocation=await getGeoLocation();
  // console.log(geolocation);
}

main();
