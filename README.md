# COSMOS: Space Dashboard

A responsive space dashboard built with vanilla JavaScript: NASA's picture of the day, upcoming rocket launches, and the planets of the solar system.

**Live demo:** [moustafa-kamel.github.io/assignment11](https://moustafa-kamel.github.io/assignment11/)

## Screenshots

| Upcoming Launches | Solar System & Planets |
| :---: | :---: |
| ![Upcoming Launches](docs/launches.png) | ![Solar System & Planets](docs/planets.png) |

## Features
- **Picture of the day:** NASA APOD, with a date picker to load any day. Images and videos are both supported.
- **Upcoming launches:** a featured launch with a countdown, plus a grid of the next 10 launches.
- **Solar system:** the 8 planets with details such as gravity, density, axial tilt, average temperature, orbit data and distances to the other planets.
- Responsive layout with loading states.

## Tech stack
JavaScript (ES6+), HTML5, CSS3.

## APIs
- [NASA APOD](https://api.nasa.gov/)
- [The Space Devs: Launch Library](https://thespacedevs.com/llapi)
- Solar System open data (through a small proxy API)

## Run locally
```bash
git clone https://github.com/Moustafa-Kamel/assignment11.git
cd assignment11
npx serve .
```
Then open the printed address. To use your own NASA API key, get a free one at https://api.nasa.gov and replace the key in `js/index.js`.

## Author
**Moustafa Kamel** · [LinkedIn](https://www.linkedin.com/in/moustafa-kamel-b9558a350/) · [GitHub](https://github.com/Moustafa-Kamel)
