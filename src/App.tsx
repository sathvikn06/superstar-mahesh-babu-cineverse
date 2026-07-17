import React from 'react';
import { AnimatePresence } from 'motion/react';
import { ThemeProvider, useThemeContext } from './context/ThemeContext';
import { HomeView } from './components/HomeView';
import { MovieDetailView } from './components/MovieDetailView';

function AppContent() {
  const { activeMovie } = useThemeContext();

  return (
    <div className="bg-black mix-blend-normal">
      <AnimatePresence mode="wait">
        {activeMovie ? (
          <MovieDetailView key="detail" />
        ) : (
          <HomeView key="home" />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
