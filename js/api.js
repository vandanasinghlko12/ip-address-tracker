export async function getGeoLocation() {
  const url =
    "https://geo.ipify.org/api/v2/country?apiKey=at_yACRsu8DXPI0rvCWcOUGwsaY8yTqI&ipAddress=8.8.8.8";
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
     return data;
  } catch (error) {
    if (error) {
      console.log("Error: ", error.message);
    } else {
      console.log("Unknown Error");
    }
  }
}

getGeoLocation();
