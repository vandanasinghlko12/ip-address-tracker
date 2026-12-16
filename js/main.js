import { LeafletMap, TileLayer, Marker } from "leaflet";
import { getGeoLocation } from "./api.js";
const map = new LeafletMap("map").setView([51.505, -0.09], 13);
new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);
const marker = new Marker([51.5, -0.09]).addTo(map);
marker.bindPopup("<b>Hello world!</b><br>I am a popup.").openPopup();

async function main() {

  const geolocation=await getGeoLocation();
  console.log(geolocation);
  
}

main();