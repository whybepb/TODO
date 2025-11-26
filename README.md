# Todo App

A modern React Native todo application built with Expo, featuring dark mode, local persistence, and task management.

## Features

- Add, edit, and delete tasks
- Mark tasks as complete/incomplete
- Dark mode support with system theme detection
- Local data persistence using AsyncStorage
- Clear all tasks with confirmation
- Clean, responsive UI with Tailwind CSS (NativeWind)
- Safe area handling for notch devices

## Tech Stack

- React Native with Expo
- TypeScript
- NativeWind (Tailwind CSS for React Native)
- AsyncStorage for local persistence
- React Navigation

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (optional, but recommended)

## Installation

1. Clone or navigate to the project directory:

```bash
cd my-todo-app
```

2. Install dependencies:

```bash
npm install
```

## Running the App

Start the development server:

```bash
npm start
```

This will start the Expo Metro bundler. You'll see options to:

- Press `i` to open iOS simulator
- Press `a` to open Android emulator
- Press `w` to open web version
- Scan the QR code with Expo Go app on your phone

## Project Structure

```
/src
  /components
    TaskItem.tsx         # Reusable task item component
  /screens
    Home.tsx            # Main home screen with task logic
/app
  index.tsx             # Entry point
  _layout.tsx           # Root layout configuration
App.tsx                 # App wrapper with CSS import
```

## Key Dependencies

- expo: ^54.0.25
- react-native: ^0.81.5
- react-navigation: ^7.1.8
- nativewind: ^4.2.1
- @react-native-async-storage/async-storage: ^1.23.1
- react-native-safe-area-context: ^5.4.0

## Usage

1. **Add Task**: Type in the input field and press the plus button or hit Enter
2. **Complete Task**: Tap the task to toggle completion status
3. **Edit Task**: Click the edit icon to modify task text
4. **Delete Task**: Click the delete icon to remove a task
5. **Clear All**: Click the delete-sweep button in the header to clear all tasks
6. **Dark Mode**: Toggle between light and dark themes using the sun/moon icon

## Data Persistence

All tasks are automatically saved to the device using AsyncStorage. When you close and reopen the app, your tasks will be restored.

## Development

### Hot Reload

Changes to files are automatically reflected in the app without full reload.

### Debug

Press `j` in the terminal to open the debugger.

## Building for Production

For iOS:

```bash
expo build:ios
```

For Android:

```bash
expo build:android
```

## License

MIT
