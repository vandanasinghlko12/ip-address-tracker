## Author

Vandana Singh

## Live Demo
https://vandanasinghlko12.github.io/ip-address-tracker/

## How to Run the Project

1. Clone this repository:

   ```bash
   git clone https://github.com/vandanasinghlko12/ip-address-tracker.git
   ```

2. Navigate to the project directory:

   ```bash
   cd ip-address-tracker-master
   ```

3. Open the project in Visual Studio Code:

   ```bash
   code .
   ```

4. Install the **Live Server** extension in VS Code.

5. Right-click on `index.html` and select **Open with Live Server**.

6. The application will open in your default browser.

## Project Overview

The IP Address Tracker is a web application that allows users to search for an IP address and view its geographical information. It displays details such as IP address, location, country, region, and timezone. It also shows the corresponding location on an interactive map using Leaflet.

The application uses the IPify API to retrieve IP address and geolocation data dynamically based on user input.

## Features

- Search for an IP address to retrieve its geolocation information.
- Display IP address details, including country, region, and timezone.
- Show the geographical location on an interactive map using Leaflet.
- Update location details and map marker dynamically based on user input.
- Responsive design for desktop and mobile devices.
- Input validation to handle invalid IP addresses.

## Technologies Used

- **HTML5** – Used to structure the application.
- **CSS3** – Used for styling and responsive layout.
- **JavaScript (ES6+)** – Used to implement application logic, API integration, and dynamic content updates.
- **IPify API** – Used to retrieve IP address and geolocation information.
- **Leaflet.js** – Used to display the geographical location on an interactive map.
- **Git & GitHub** – Used for version control and project hosting.

## Screenshots

### Desktop View

![IP Address Tracker Desktop View](./design/desktop-design.jpg)

### Mobile View

![IP Address Tracker Mobile View](./design/mobile-design.jpg)

# Reflection Questions

## Write a 200-300 word reflection discussing your development process, challenges faced, solutions implemented, and potential improvements.

Project Reflection
Developing the IP Address Tracker was a valuable learning experience that helped me improve my skills in HTML, CSS, and JavaScript. I used HTML to structure the application, CSS to create a responsive and user-friendly design, and JavaScript to implement the functionality. I used the IPify API to fetch IP address and geolocation information and Leaflet to display the location on an interactive map.

To keep my code organized and maintainable, I created separate JavaScript files for different functionalities, such as API handling, displaying information, and map integration. I then imported and combined these modules in my main.js file and linked the main file to my HTML.

During development, I faced two major challenges. First, my API subscription had expired, which prevented me from fetching data. I resolved this issue by creating a new account to obtain a working API key. Second, I was getting fixed data instead of dynamically updated information because some values were hardcoded in my code. After a lot of debugging and research, I identified the issue and corrected the implementation to display dynamic data based on user input.

Overall, this project strengthened my understanding of API integration, JavaScript modules, asynchronous programming, and debugging. In the future, I would like to improve the application by adding better error handling and further enhancing its responsiveness and accessibility.
