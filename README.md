# GitHub Profile App

A modern, responsive React application for exploring GitHub profiles with a beautiful UI, dark mode support, and smooth animations. Built with Redux Toolkit, RTK Query, TailwindCSS, and Framer Motion.

## ✨ Features

- 🔍 **Dynamic Search**: Search for any GitHub username with real-time results
- 🎨 **Modern UI/UX**: Beautiful, responsive design with attractive cards and layouts
- 🌙 **Dark Mode**: Toggle between light and dark themes with persistent preference
- 📱 **Responsive Design**: Fully compatible with mobile, tablet, and desktop devices
- ⚡ **RTK Query Integration**: Efficient data fetching with caching and automatic refetching
- 🎭 **Smooth Animations**: Subtle animations powered by Framer Motion
- 📊 **Profile Details**: Comprehensive display of user information including:
  - Avatar and bio
  - Followers, following, and repository counts
  - Location, company, blog, and social links
  - Recent repositories with stars and forks
- 🔄 **Loading States**: Beautiful loading indicators during data fetching
- ⚠️ **Error Handling**: User-friendly error messages with retry functionality

## 🛠️ Tech Stack

- **React 19** - UI library
- **Redux Toolkit** - State management
- **RTK Query** - Data fetching and caching
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Vite** - Build tool and dev server

## 📁 Project Structure

```
src/
├── app/
│   └── store.js              # Redux store configuration
├── components/                # Reusable UI components
│   ├── ErrorMessage.jsx      # Error display component
│   ├── LoadingSpinner.jsx    # Loading indicator
│   ├── ProfileCard.jsx       # User profile card
│   ├── SearchBar.jsx         # Search input component
│   └── ThemeToggle.jsx       # Dark mode toggle button
├── contexts/
│   └── ThemeContext.jsx      # Theme context provider
├── features/
│   └── userSlice.js          # Redux slice (Redux Thunk example)
├── services/
│   └── githubApi.js          # RTK Query API service
├── App.jsx                    # Main application component
├── main.jsx                   # Application entry point
└── index.css                 # Global styles with TailwindCSS
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd github-profile-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎯 Usage

1. Enter a GitHub username in the search bar (e.g., "octocat", "gaearon", "sindresorhus")
2. Click "Search" or press Enter
3. View the user's profile information, statistics, and recent repositories
4. Toggle dark mode using the button in the top-right corner
5. Click on repository cards or the "View on GitHub" button to visit the user's GitHub profile

## 🎨 Features in Detail

### Search Functionality
- Real-time username search
- Input validation
- Loading states during fetch
- Error handling for invalid usernames

### Profile Display
- Large avatar with hover effects
- User bio and location
- Social links (blog, Twitter)
- Statistics cards (followers, following, repos)
- Recent repositories with details

### Dark Mode
- System preference detection
- Manual toggle
- Persistent storage
- Smooth theme transitions

### Animations
- Fade-in effects on page load
- Slide-up animations for cards
- Hover effects on interactive elements
- Smooth transitions between states

## 📝 Code Comments

All components and functions include comprehensive JSDoc comments explaining:
- Component purpose and props
- Function parameters and return values
- Usage examples where applicable

## 🔧 Configuration

### TailwindCSS
Configuration is in `tailwind.config.js`. Custom colors, animations, and utilities can be added here.

### Redux Store
Store configuration is in `src/app/store.js`. Additional reducers and middleware can be added here.

### GitHub API
API endpoints are configured in `src/services/githubApi.js`. Additional endpoints can be added following the same pattern.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- GitHub API for providing user data
- TailwindCSS for the utility-first CSS framework
- Framer Motion for smooth animations
- Redux Toolkit team for excellent state management tools
