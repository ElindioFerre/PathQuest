# PathQuest - Gamified Pedometer

PathQuest is a modern, gamified pedometer app that turns your daily walks into an adventure. Built with React Native and Expo.

## 🚀 Features
- **Real-time Step Counting**: Uses device sensors for precise tracking.
- **Gamification**: Level up, earn badges, and reach massive goals (up to 1,000,000 steps!).
- **Virtual Real Map**: Based on your walked distance, see where you would have arrived in the real world.
- **Smart Analytics**: Calories, distance, and exercise time calculations.
- **Modern UI**: Dark mode, vibrant colors, and smooth animations.

## 🛠️ Tech Stack
- **Framework**: React Native (Expo)
- **Icons**: Lucide Icons & Expo Vector Icons
- **Animation**: React Native Reanimated
- **Charts**: Custom SVG or simple bar components
- **Navigation**: React Navigation (Bottom Tabs)

## 📦 Installation
1. Ensure you have [Node.js](https://nodejs.org/) installed.
2. Clone or download this project.
3. Open a terminal in the project folder and run:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npx expo start
   ```
5. Use the [Expo Go](https://expo.dev/expo-go) app on your Android/iOS device to scan the QR code and run the app.

## 📂 Project Structure
- `src/components`: UI components (Progress bars, cards, icons).
- `src/screens`: Main screens (Dashboard, Map, Rewards, History).
- `src/logic`: Sensor handling, math formulas, and gamification rules.
- `src/theme`: Color palette and global styles.
