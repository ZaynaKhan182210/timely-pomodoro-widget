# Timely

A small always-on-top Pomodoro timer for desktop, built with Electron.

## Features

- Focus and break timers with editable durations
- A starry pixel-art background and countdown ring
- A daily focus-session count saved on this computer
- A frameless widget that can be dragged by its top bar

## Run locally

1. Install [Node.js](https://nodejs.org/).
2. In this folder, install the dependencies:

   ```sh
   npm install
   ```

3. Start Timely:

   ```sh
   npm start
   ```

The default timers are 25 minutes for focus and 5 minutes for breaks. Use the gear button to change them.

## Project files

- `main.js` creates the Electron window.
- `index.html` contains the widget.
- `styles.css` styles the widget.
- `script.js` runs the timer and saves its settings.
- `pixel-art-starry-night.jpg` is the background artwork.
