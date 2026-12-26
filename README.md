# Dvd Screensaver

This application displays a bouncing logo animation inside a container with wall collision detection and color changes.

## Features

- Smooth logo movement
- Wall collision counter
- Dynamic color shifts
- Pause and resume controls

## How it works

The application uses requestAnimationFrame to update the pixel coordinates of the logo element on every frame. When the element bounding box intersects the container edges, velocity reverses and the background color updates.

## Run

Open `index.html` in a browser. No install or build step.

## Files

- `index.html`: Main markup structure and layout
- `style.css`: Styles using theme variables
- `script.js`: Animation loop and collision logic
