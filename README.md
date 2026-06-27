# 🎲 Baragasta

Baragasta is a strategic two-player board game inspired by traditional Indian board games and designed as a modern web application. The project combines an interactive game board, turn-based gameplay, and randomized coin ("Gavvalu") mechanics to recreate the traditional experience with a clean digital interface.

> 🚧 This project is currently under active development.

---

## Features Implemented

- Interactive landing page
- Two-player game layout
- 9×9 game board
- Custom board design with:
  - Highlighted center "plus"
  - Highlighted 7×7, 5×5, and 3×3 borders
  - Corner and center cross markers
- Player panels
- Eight pawns for each player
- Gavvalu (coin) rolling system
- Randomized coin flips (White / Black)
- Turn-based roll buttons
- Pawn selection system
- Basic pawn spawning onto the board

---

## Planned Features

- Complete Baragasta movement rules
- Full board traversal path
- Turn management
- Pawn capturing mechanics
- Safe squares
- Winning conditions
- Multiple rounds
- Move animations
- Sound effects
- Responsive design
- Online multiplayer support
- Save/Load game functionality

---

## Tech Stack

### Frontend
- React
- JavaScript
- CSS3
- React Router

### Backend (Planned)
- Java
- Spring Boot

### Version Control
- Git
- GitHub

---

## Project Structure

```text
src/
│
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   ├── Menu.jsx
│   ├── PawnStack.jsx
│   ├── RollArea.jsx
│   └── RollButton.jsx
│
├── pages/
│   ├── Home.jsx
│   └── GameBoard.jsx
│
├── styles/
│   ├── Header.css
│   ├── Footer.css
│   ├── HeroSection.css
│   ├── Menu.css
│   ├── Home.css
│   ├── GameBoard.css
│   └── App.css
│
├── App.jsx
└── main.jsx
```

---

## Getting Started

### Clone the Repository

```bash
git clone https://github.com/<your-username>/Baragasta.git
```

### Navigate to the Project

```bash
cd Baragasta
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:5173
```

---

## Current Gameplay

1. Launch the application.
2. Click **New Game**.
3. Each player has eight pawns.
4. Roll the Gavvalu using the player's roll button.
5. Select a pawn to place it onto the board.
6. Pawns move according to the number of white Gavvalu rolled.
7. Gameplay logic is currently being expanded.

---

## Screenshots

*(Screenshots will be added as development progresses.)*

---

## Future Goals

- Complete implementation of the official Baragasta rules.
- Add smooth animations for pawn movement.
- Improve board visuals and effects.
- Support online multiplayer using WebSockets.
- Deploy the application for public access.

---

## Author

**Bindu Bhargavi Palam**

Master's in Computer Science  
Aspiring Full-Stack Java Developer

LinkedIn: https://www.linkedin.com/in/palam-bindu-bhargavi-68503b229/

---

## License

This project is intended for educational and personal development purposes.
