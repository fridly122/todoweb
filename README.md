# To-Do List App

A beautiful to-do list application with MongoDB database.

## Features

- ✅ Add, edit, and delete tasks
- 📅 Due date tracking
- 🔴🟡🟢 Priority levels (High, Medium, Low)
- 📝 Description for each task
- 💾 Data stored in MongoDB
- 🎨 Beautiful glassmorphism UI
- 🖼️ Custom background image

## Prerequisites

- Node.js (installed)
- MongoDB (installed and running)
- npm (comes with Node.js)

## Installation

### 1. Install MongoDB (macOS)

```bash
brew tap mongodb/brew
brew install mongodb-community
```

### 2. Start MongoDB

```bash
brew services start mongodb/brew/mongodb-community
```

### 3. Install Project Dependencies

```bash
cd /Users/mac/todoweb
npm install
```

## Running the App

### Start the Backend Server

```bash
npm start
```

You should see:
```
Connected to MongoDB
Server running on http://localhost:3000
```

### Open the Web App

**Option 1: Double-click**
- Open `index.html` file in your browser

**Option 2: Using Python HTTP Server**
```bash
python3 -m http.server 8080
# Then open: http://localhost:8080
```

## How to Use

1. **Add a Task:**
   - Enter task name
   - (Optional) Add description
   - Select priority level
   - Choose due date
   - Click "Add Task"

2. **Complete a Task:**
   - Click the checkbox next to the task

3. **Delete a Task:**
   - Hover over the task
   - Click "Delete" button

4. **Clear Completed:**
   - Click "Clear Completed" button to remove all finished tasks

## Project Structure

```
todoweb/
├── index.html          # Frontend HTML
├── style.css           # Styles
├── script.js           # Frontend logic
├── server.js           # Backend API server
├── package.json        # Dependencies
├── background.jpg      # Background image
└── README.md           # This file
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create new todo |
| PUT | `/api/todos/:id` | Update todo |
| DELETE | `/api/todos/:id` | Delete todo |
| DELETE | `/api/todos/completed/clear` | Clear completed |

## MongoDB Database

- **Database:** `todoapp`
- **Collection:** `todos`

### View Data with MongoDB Compass

1. Open MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. Browse to `todoapp` → `todos`

## Stopping the App

### Stop MongoDB
```bash
brew services stop mongodb/brew/mongodb-community
```

### Stop Server
- Press `Ctrl+C` in the terminal where server is running
- Or run: `pkill -f "node server.js"`

## Troubleshooting

### Server won't start
- Check if MongoDB is running: `brew services list`
- Make sure port 3000 is not in use

### Can't connect to database
- Verify MongoDB is running: `brew services list`
- Check connection string in `server.js`

### Data not saving
- Check server console for errors
- Verify MongoDB connection

## Technologies Used

- **Frontend:** HTML, CSS, Vanilla JavaScript
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
