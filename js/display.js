const ipAddressField = document.getElementById("ipAddress");
const locationField = document.getElementById("location");
const timezoneField = document.getElementById("timezone");
const ispField = document.getElementById("isp");

// function for display the data
export function displayGeoLocation(data) {
  ipAddressField.textContent = data.ip;
  locationField.textContent = `${data.location.country},${data.location.region}`;
  timezoneField.textContent = data.location.timezone;
  ispField.textContent = data.isp;
}
