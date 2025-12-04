# Monster Movie & TV Show Database

A modern, full-featured web application for discovering and exploring movies and TV shows. Built with Next.js, React, and Tailwind CSS, this application provides a seamless experience for browsing entertainment content with powerful search, filtering, and personalization features.

## 🌟 Features

### Core Features

- **Movie & TV Show Discovery** - Browse trending, top-rated, and newly released content
- **Advanced Search** - Search across movies and TV shows with real-time results
- **Detailed Information** - View comprehensive metadata, ratings, and descriptions
- **TV Series Navigation** - Explore series by season and episode with seamless navigation
- **Genre Filtering** - Filter content by genres and categories
- **Watchlist Management** - Save favorite movies and series for later viewing
- **Responsive Design** - Fully responsive interface optimized for desktop, tablet, and mobile

### Smart Features

- **AI-Powered Suggestions** - Get intelligent movie and show recommendations using Google's GenAI
- **Playback Resume** - Resume watching from where you left off
- **Video Player** - Integrated media player for watching content
- **Performance Logging** - Activity tracking and analytics logging

## 🛠️ Tech Stack

### Frontend

- **Next.js 16** - React framework with App Router
- **React 19** - UI component library
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **Radix UI** - Headless UI components

### Backend & APIs

- **Next.js API Routes** - Server-side API endpoints
- **TMDB API** - Movie and TV show data source
- **Google GenAI** - AI-powered recommendations
- **Redis** - Caching layer
- **SWR** - Data fetching and caching

### Development Tools

- **ESLint** - Code linting
- **TypeScript** - Type checking
- **PostCSS** - CSS processing
- **Webpack** - Module bundler

## 📋 Prerequisites

Before running this project, ensure you have:

- Node.js 18+ installed
- npm or yarn package manager
- API keys for:
  - **TMDB API** (The Movie Database) - Get it from [themoviedb.org](https://www.themoviedb.org/settings/api)
  - **Google Generative AI** - Get it from [Google AI Studio](https://makersuite.google.com/app/apikey)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Moster-Movie
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# TMDB API Configuration (choose one)
TMDB_ACCESS_TOKEN=your_tmdb_access_token_here
# OR
API_KEY=your_tmdb_api_key_here

# Google Generative AI
GOOGLE_API_KEY=your_google_genai_api_key_here

# Optional: Redis Configuration (if using caching)
REDIS_URL=redis://localhost:6379
```

### 4. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 📦 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint

# Clean build artifacts
npm run clean

# Fresh install with dependencies
npm run fresh
```

## 📁 Project Structure

```
├── app/                          # Next.js App Router
│   ├── page.tsx                 # Home page
│   ├── layout.tsx               # Root layout
│   ├── api/                     # API routes
│   │   └── genres/              # Genre endpoint
│   ├── movie/                   # Movie pages
│   ├── series/                  # TV series pages
│   ├── search/                  # Search page
│   └── watchlist/               # Watchlist page
│
├── components/                   # React components
│   ├── display/                 # Media display components
│   │   ├── ImageCard.tsx
│   │   ├── MediaCard.tsx
│   │   ├── MediaPlayer.tsx
│   │   └── MediaPoster.tsx
│   ├── filter/                  # Filtering components
│   ├── hero/                    # Hero section
│   ├── info/                    # Information sections
│   ├── movie/                   # Movie-specific components
│   ├── series/                  # Series-specific components
│   ├── navbar/                  # Navigation components
│   ├── search/                  # Search components
│   ├── suggestions/             # AI suggestion modal
│   ├── watchlist/               # Watchlist components
│   ├── loading/                 # Loading states
│   ├── pagination/              # Pagination components
│   ├── layout/                  # Layout components
│   └── ui/                      # Reusable UI components
│
├── lib/                          # Utility functions and hooks
│   ├── api.ts                   # TMDB API client
│   ├── types.ts                 # TypeScript type definitions
│   ├── hooks.ts                 # Custom React hooks
│   ├── useAIFacts.ts            # AI facts hook
│   ├── useWatchlist.ts          # Watchlist management
│   ├── useResume.ts             # Resume watching feature
│   ├── utils.ts                 # General utilities
│   └── logger.ts                # Logging utility
│
├── package.json                  # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── next.config.js               # Next.js configuration
└── README.md                     # This file
```

## 🎯 Key Pages

| Page           | Route                                   | Description                                           |
| -------------- | --------------------------------------- | ----------------------------------------------------- |
| Home           | `/`                                     | Main landing page with trending and top-rated content |
| Movies         | `/movie`                                | Browse and filter movies by category                  |
| Movie Detail   | `/movie/[id]`                           | View detailed information about a movie               |
| TV Series      | `/series`                               | Browse and filter TV series                           |
| Series Detail  | `/series/[id]`                          | View series information and seasons                   |
| Season Detail  | `/series/[id]/season/[seasonid]`        | View episodes in a season                             |
| Episode Detail | `/series/[id]/season/[seasonid]/[epid]` | View episode information                              |
| Search         | `/search`                               | Search for movies and shows                           |
| Watchlist      | `/watchlist`                            | View saved movies and shows                           |

## 🔌 API Endpoints

### Internal API Routes

- `GET /api/genres` - Get available genres

### External APIs

- **TMDB API** - Used for all movie and TV show data

  - Base URL: `https://api.themoviedb.org/3`
  - Requires: Access token or API key
  - Data includes: Movies, TV shows, ratings, genres, episodes, etc.

- **Google GenAI API** - Used for AI-powered suggestions
  - Requires: Google API key
  - Features: Intelligent recommendations based on user preferences

## 🎨 Features In Detail

### Movie & Series Management

- **Browsing** - View movies and series by popularity, rating, and release date
- **Filtering** - Filter by genre, year, and rating
- **Detailed Views** - Complete information including cast, crew, ratings, and reviews

### Search Functionality

- Real-time search across movies and TV shows
- Advanced filtering options
- Search result pagination

### Watchlist System

- Add/remove movies and shows from watchlist
- Persistent storage of saved items
- Quick access to watched content

### AI Recommendations

- AI-powered suggestion modal
- Personalized recommendations based on viewing history
- "Did You Know" facts about movies and shows

### Media Player

- Integrated video player for watching content
- Playback controls
- Adaptive streaming support

## ⚙️ Configuration

### Environment Variables

```env
# Authentication
TMDB_ACCESS_TOKEN=              # TMDB API access token
API_KEY=                        # Alternative TMDB API key
GOOGLE_API_KEY=                 # Google Generative AI key

# Optional
REDIS_URL=                      # Redis connection URL
NODE_ENV=development            # development | production
```

### Tailwind Configuration

Custom theme and component configuration is available in `tailwind.config.ts`

### TypeScript Configuration

Type definitions and compiler options are in `tsconfig.json`

## 🚨 Error Handling

The application includes:

- Comprehensive error pages (404, not found states)
- Loading states for async operations
- Error logging with file-based logging system
- User-friendly error messages

## 📱 Responsive Design

The application is fully responsive with:

- Mobile-first approach
- Tailwind CSS responsive utilities
- Mobile menu for navigation
- Adaptive layouts for different screen sizes

## 🔄 Caching & Performance

- **SWR** - Stale-while-revalidate data fetching
- **Redis** - Optional caching layer
- **Next.js Image Optimization** - Automatic image optimization
- **Code Splitting** - Automatic by Next.js

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Environment Setup for Production

Ensure all required environment variables are set in your production environment before deploying.

## 📝 Development Workflow

### Code Style

- ESLint configuration enforces code quality
- TypeScript for type safety
- Tailwind CSS for consistent styling

### Running Lint

```bash
npm run lint
```

### Clean Installation

If you encounter issues:

```bash
npm run fresh
```

## 🐛 Troubleshooting

### API Key Issues

- Verify TMDB API key or access token is valid
- Check Google API key is enabled for Generative AI
- Ensure environment variables are loaded correctly

### Build Issues

```bash
# Clear cache and reinstall
npm run clean
npm install
npm run dev
```

### Performance Issues

- Check Redis connection if using caching
- Monitor API rate limits from TMDB
- Check browser console for JavaScript errors

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TMDB API Documentation](https://developer.themoviedb.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

To contribute to this project:

1. Create a new branch for your feature
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

This project is private and proprietary. All rights reserved.

## 👨‍💻 Author

**Hasan Isufov**

## 📧 Support

For issues or questions, please contact the project maintainer.

---

**Last Updated:** December 2025
