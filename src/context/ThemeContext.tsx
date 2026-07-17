import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Movie } from '../types';

interface ThemeContextType {
  activeMovie: Movie | null;
  setActiveMovie: (movie: Movie | null) => void;
  cinemaMode: boolean;
  setCinemaMode: (mode: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [activeMovie, setActiveMovie] = useState<Movie | null>(null);
  const [cinemaMode, setCinemaMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <ThemeContext.Provider
      value={{
        activeMovie,
        setActiveMovie,
        cinemaMode,
        setCinemaMode,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeContext() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within a ThemeProvider');
  }
  return context;
}
