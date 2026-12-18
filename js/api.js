// fetching the data from API by ipify
export async function getGeoLocation(ipAddress) {
  const url = `https://geo.ipify.org/api/v2/country,city?apiKey=at_yACRsu8DXPI0rvCWcOUGwsaY8yTqI&ipAddress=${ipAddress}`;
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

export async function getPublicIp() {
  const response = await fetch("https://api.ipify.org?format=json");
  const data = await response.json();

  return data.ip;
}
