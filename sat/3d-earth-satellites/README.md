# 3D Earth Satellites Visualization

This project provides a 3D visualization of Earth with satellites orbiting around it. It utilizes the CesiumJS library for rendering the globe and satellite positions based on Two-Line Element (TLE) data.

## Project Structure

```
3d-earth-satellites
├── src
│   ├── index.html        # Main HTML document for the visualization
│   ├── main.js           # JavaScript code for initializing the Cesium viewer and handling satellite data
│   └── styles.css        # CSS styles for the project
├── package.json          # npm configuration file with project dependencies
└── README.md             # Project documentation
```

## Technologies Used

- **CesiumJS**: A powerful JavaScript library for 3D mapping and visualization.
- **Satellite.js**: A library for satellite orbit calculations and TLE parsing.

## Getting Started

### Prerequisites

- Node.js and npm installed on your machine.

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd 3d-earth-satellites
   ```

2. Install the dependencies:
   ```
   npm install
   ```

### Running the Project

1. Open `src/index.html` in a web browser to view the 3D Earth visualization.
2. Ensure you have an internet connection to load the CesiumJS library and satellite data.

### Usage

- The application will automatically fetch satellite TLE data and display the satellites in real-time on the globe.
- You can interact with the globe using mouse controls to rotate and zoom.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.