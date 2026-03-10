# Typing Master - A Complete Typing Learning Application

A comprehensive Angular 16 application for learning and practicing touch typing. Built with TypeScript, TailwindCSS, and LocalStorage for progress tracking.

## Features

✨ **Complete Typing Learning System**
- 📚 **Lesson-Based Learning** - 10 structured lessons from beginner to advanced
- ⌨️ **Typing Tests** - Multiple test durations (30s, 60s, 3min, 5min)
- 📊 **Progress Tracking** - Dashboard showing WPM, accuracy, and improvement trends
- ⌚ **Real-time Metrics** - Live WPM calculation and accuracy tracking
- 🎮 **Virtual Keyboard** - On-screen keyboard with finger position guidance
- 💾 **LocalStorage Data** - All progress saved locally on your device

## Project Structure

```
src/app/
├── core/
│   ├── services/          # Business logic services
│   ├── models/            # TypeScript interfaces
│   └── utils/             # Utilities and data
├── features/
│   ├── dashboard/         # Main dashboard
│   ├── lessons/           # Lesson components
│   ├── typing-test/       # Test components
│   ├── practice/          # Practice mode
│   └── progress/          # Progress tracking
├── shared/
│   ├── components/        # Reusable components
│   ├── directives/        # Custom directives
│   └── pipes/             # Custom pipes
├── app.routes.ts          # Route configuration
├── app.component.ts       # Root component
└── styles.css             # Global styles with TailwindCSS
```

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Angular CLI 16

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Install TailwindCSS (if not already installed):**
```bash
npm install -D tailwindcss postcss autoprefixer
```

### Running the Application

1. **Start the development server:**
```bash
ng serve
# or
npm start
```

2. **Open your browser and navigate to:**
```
http://localhost:4200
```

3. **Or use a different port:**
```bash
ng serve --port 4300
```

## Usage Guide

### Dashboard
- View your typing statistics
- See your WPM and accuracy
- Track your practice streak
- View recent test results
- Quick access to lessons and tests

### Lessons
- **10 Progressive Lessons:**
  1. Home Row Keys (Beginner)
  2. Home Row - Typing Words (Beginner)
  3. Left Hand Keys (Beginner)
  4. Right Hand Keys (Beginner)
  5. Top Row Keys (Intermediate)
  6. Bottom Row Keys (Intermediate)
  7. Capital Letters (Intermediate)
  8. Numbers and Operations (Advanced)
  9. Punctuation and Symbols (Advanced)
  10. Paragraph Typing (Advanced)

- Lessons unlock sequentially
- 95% accuracy required to complete
- Track your best WPM and accuracy per lesson

### Typing Tests
- **Test Durations:** 30 seconds, 60 seconds, 3 minutes, 5 minutes
- **Content Types:** 
  - Random words
  - Famous quotes
  - Paragraphs
- Real-time WPM and accuracy tracking
- Detailed results with error analysis

## Building for Production

```bash
ng build --configuration production
```

Output will be in the `dist/hello` directory.

## Services

### ProgressService
Manages user progress and LocalStorage interactions
- Saves lesson and test results
- Calculates overall statistics
- Tracks practice streak

### LessonService  
Manages lesson data and unlocking
- Loads lesson content
- Handles lesson progression
- Tracks completion

### TypingEngineService
Core typing logic
- Real-time WPM calculation
- Accuracy tracking
- Character-by-character analysis

### TypingTestService
Test data management
- Loads test content
- Manages test variations

## Data Storage

All user data is stored in **LocalStorage** under the key `typing-master-progress`:

```json
{
  "userId": "user-1",
  "currentWpm": 45,
  "bestWpm": 78,
  "overallAccuracy": 92,
  "lessonsCompleted": 3,
  "practiceStreak": 5,
  "lessonsProgress": [...],
  "testResults": [...]
}
```

## WPM & Accuracy Formulas

**WPM (Words Per Minute):**
```
WPM = (correctCharacters / 5) / minutes
```

**Accuracy:**
```
Accuracy = (correctCharacters / totalTypedCharacters) * 100
```

## Components

### Standalone Components
All components are standalone Angular components (no NgModule needed):
- AppComponent
- DashboardComponent
- LessonsListComponent
- LessonDetailComponent
- TypingTestComponent
- TypingEngineComponent
- VirtualKeyboardComponent

## Technologies Used

- **Angular 16** - Frontend framework
- **TypeScript** - Programming language
- **TailwindCSS** - Utility-first CSS framework
- **RxJS** - Reactive programming library
- **LocalStorage** - Client-side data persistence

## Keyboard Layout

The virtual keyboard supports:
- Home row keys (A-S-D-F J-K-L-;)
- Top row keys (Q-W-E-R T-Y-U-I-O-P)
- Number row (1-0 and symbols)
- Bottom row (Z-X-C-V B-N-M)
- Space bar and special characters

Finger color coding:
- 🔴 Pinky
- 🟡 Ring
- 🟢 Middle  
- 🔵 Index

## Tips for Best Experience

1. **Perfect Your Typing:** Focus on accuracy before speed
2. **Consistent Practice:** Short daily sessions beat sporadic longer ones
3. **Follow Lessons:** Complete lessons in order to build foundation
4. **Test Regularly:** Take tests to measure improvement
5. **Proper Posture:** Keep good hand positioning

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari 14+
- Mobile browsers (responsive design)

## Troubleshooting

### Port Already in Use
```bash
# Use a different port
ng serve --port 4300
```

### Styles Not Loading
```bash
# Rebuild TailwindCSS
npm run build
```

### LocalStorage Not Working
- Check browser privacy settings
- Ensure cookies/storage is enabled
- Try a different browser

## Future Enhancements

- [ ] User authentication
- [ ] Cloud data sync
- [ ] Leaderboards
- [ ] Speech-to-text validation
- [ ] Customizable lessons
- [ ] Advanced analytics
- [ ] Mobile app version
- [ ] Multiplayer modes

## License

MIT License - feel free to use for learning and projects

## Support

For issues or questions, check the console for error messages and review the component console logs.

---

**Happy Typing! 🎯⌨️**
