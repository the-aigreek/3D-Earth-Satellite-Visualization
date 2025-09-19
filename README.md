# 🌍 3D Earth Satellite Visualization

This project visualizes satellites revolving around Earth in real-time using **CesiumJS** for 3D globe rendering and **satellite.js** for orbital calculations.

---

## 🚀 About the Project

* Displays live satellite positions in orbit around Earth.
* Fetches **TLE (Two-Line Element) data** from [CelesTrak](https://celestrak.org/NORAD/elements/).
* Converts TLE into geodetic positions using **satellite.js**.
* Updates satellite positions every second and refreshes TLE data every 5 minutes.
* Visualizes satellites and their orbit paths on a 3D globe powered by **CesiumJS**.

---

## 🔧 Workflow / Architecture

1. **TLE Data Source** → Fetch TLEs from [CelesTrak](https://celestrak.org/NORAD/elements/).
2. **satellite.js** → Parse TLEs and propagate orbits.
3. **CesiumJS Viewer** → Render Earth globe and satellites.
4. **Orbit Paths** → Draw polylines to represent predicted trajectories.

---

## 🛠️ Tech Stack

* **CesiumJS** → Interactive 3D Earth globe visualization
* **satellite.js** → JavaScript library to compute satellite positions from TLE data
* **CelesTrak** → Live TLE data provider
* **JavaScript / HTML / CSS** → Frontend

---

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/3d-earth-satellites.git
cd 3d-earth-satellites
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm start
```

The project will run locally (default: [http://localhost:8080](http://localhost:8080)).

---

## 🔑 Configuration

### Cesium Ion Access Token

This project requires a Cesium Ion token for 3D globe rendering.

1. Sign up or log in at [Cesium Ion](https://ion.cesium.com/).
2. Go to [Token Management](https://ion.cesium.com/tokens).
3. Create a new token.
4. Replace the token inside `main.js`:

```javascript
Cesium.Ion.defaultAccessToken = "YOUR_ACCESS_TOKEN";
```

---

## 📡 Data Sources

* **TLE Data** → [CelesTrak](https://celestrak.org/NORAD/elements/)
* **CesiumJS Docs** → [https://cesium.com/platform/cesiumjs/](https://cesium.com/platform/cesiumjs/)
* **satellite.js** → [https://github.com/shashwatak/satellite-js](https://github.com/shashwatak/satellite-js)

---

## ✨ Features

* Real-time satellite tracking
* Orbit path prediction (up to 90 minutes ahead)
* Live TLE fetching and updates
* Interactive 3D globe navigation

---

## 🚀 Future Improvements

* Filter satellites by country, purpose, or operator
* Add satellite info panel with metadata
* Improve UI with controls for time simulation

---

## 📜 License

This project is licensed under the ISC License.
