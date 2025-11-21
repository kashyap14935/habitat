# Habitat App Development TODO

## Project Setup
- [ ] Update package.json with additional dependencies (e.g., @expo/vector-icons, react-native-chart-kit, @react-native-async-storage/async-storage, expo-notifications)
- [ ] Create project folder structure (screens/, components/, services/, types/, utils/)

## Authentication
- [ ] Set up Firebase Auth service (services/firebase/auth.ts)
- [ ] Create Login screen (screens/Login.tsx)
- [ ] Create Signup screen (screens/Signup.tsx)
- [ ] Update App.tsx with navigation setup and auth flow

## Habit Management
- [ ] Define TypeScript types for habits and tasks (types/index.ts)
- [ ] Set up Firestore service for habits (services/firebase/firestore.ts)
- [ ] Create Habit selection/creation screen (screens/Habits.tsx)
- [ ] Create components for habit list and habit form (components/HabitList.tsx, HabitForm.tsx)

## Daily Tasks
- [ ] Implement task assignment logic (utils/taskGenerator.ts)
- [ ] Create Home/Dashboard screen with daily tasks (screens/Home.tsx)
- [ ] Create TaskCard component (components/TaskCard.tsx)
- [ ] Add task completion functionality

## Progress Tracking
- [ ] Create Progress screen (screens/Progress.tsx)
- [ ] Implement streak calculation (utils/streakCalculator.ts)
- [ ] Add chart components for progress visualization (components/ProgressChart.tsx)
- [ ] Update Firestore with progress data

## Notifications
- [ ] Integrate Expo Notifications (services/notifications.ts)
- [ ] Add notification scheduling for daily tasks
- [ ] Create settings for notification preferences

## UI/UX Polish
- [ ] Design consistent styling and themes (styles/)
- [ ] Add icons and basic animations
- [ ] Implement onboarding flow (screens/Onboarding.tsx)
- [ ] Add loading states and error handling

## Testing and Deployment
- [ ] Test authentication flow
- [ ] Test habit creation and task assignment
- [ ] Test progress tracking
- [ ] Polish UI and fix any issues
- [ ] Deploy to Expo for testing
