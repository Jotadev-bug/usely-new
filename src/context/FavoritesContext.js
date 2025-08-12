import React, { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('usely-favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('usely-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (problem) => {
    setFavorites(prev => {
      if (!prev.find(fav => fav.id === problem.id)) {
        return [...prev, { ...problem, favoritedAt: new Date().toISOString() }];
      }
      return prev;
    });
  };

  const removeFromFavorites = (problemId) => {
    setFavorites(prev => prev.filter(fav => fav.id !== problemId));
  };

  const isFavorite = (problemId) => {
    return favorites.some(fav => fav.id === problemId);
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  return (
    <FavoritesContext.Provider value={{
      favorites,
      addToFavorites,
      removeFromFavorites,
      isFavorite,
      clearFavorites
    }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export { FavoritesContext };

