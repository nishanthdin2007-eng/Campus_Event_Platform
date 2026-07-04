# Campus Event Platform

A simple full-stack web application for managing campus events. Users can add, view, edit, and delete events through a browser-based interface backed by a Node.js/Express API and MongoDB.

## Features

- Create new campus events
- View a list of upcoming events
- Edit existing events
- Delete events
- Store event data in MongoDB

## Project Structure

- backend/ - Express.js API and MongoDB integration
  - server.js - Starts the backend server
  - routes/eventRoutes.js - CRUD routes for events
  - models/Event.js - Mongoose event model
- frontend/ - HTML, CSS, and JavaScript client
  - index.html - Main UI
  - script.js - Frontend logic for interacting with the API
  - style.css - Styling for the UI

## Prerequisites

- Node.js installed
- MongoDB running locally or a reachable MongoDB URI

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend server:
   ```bash
   npm start
   ```
4. Open the app in your browser:
   - Visit `http://localhost:5000`

