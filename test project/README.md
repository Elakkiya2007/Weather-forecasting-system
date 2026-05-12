Pastel Weather — Demo Project

Overview
- Simple static front-end: `index.html`, `weather.html`, `tips.html`, `logout.html`.
- All styles are in `css/styles.css` (including transparent pastel bubble animation on the login page).
- Java backend demo classes in `src/` to illustrate authentication, weather model, tips model, and logout method.

How to view the front-end
- Open `index.html` in your browser (double-click or open via browser `File → Open`).
- The demo login form navigates to `weather.html` on submit. No real server is required for UI demo.

Compile and run Java backend (PowerShell on Windows)
- Open PowerShell and run:

```powershell
cd "C:\Users\HP\OneDrive\Documents\test project"
javac -d out -sourcepath src src\com\pastelweather\Main.java src\com\pastelweather\LoginService.java src\com\pastelweather\Weather.java src\com\pastelweather\Tips.java
java -cp out com.pastelweather.Main
```

Notes
- This is a demo: for a real web app you'd use a Java web framework (Spring Boot, Jakarta EE) to serve pages and handle authentication.
- The Java code intentionally keeps passwords in-memory and plain text for simplicity; do not do this in production.

Next steps
- Hook up the HTML forms to a Java servlet or Spring Boot backend if you want server-side authentication.
- Add dynamic weather fetching from an API and wire it into the `Weather` model.
 
OpenWeather integration
- This project now includes a client-side integration with OpenWeather. To use it:
	1. Create a free account at https://openweathermap.org/ and obtain an API key.
	2. Open `weather.html` in your browser.
	3. Enter your OpenWeather API key in the "OpenWeather API key" field and click "Save Key" (it is stored in localStorage).
	4. Use the search box to lookup any city worldwide or click "Detect Location" (the browser will prompt for geolocation permission) to show the weather for your current location.

Security note: The key is stored locally in your browser for demo convenience. For production, store API keys on a server and proxy requests to avoid exposing the key.
