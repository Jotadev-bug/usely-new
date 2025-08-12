import React, { createContext, useContext, useState, useEffect } from 'react';

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [criteria, setCriteria] = useState({
    minScore: 20,
    sources: ['Reddit', 'Twitter', 'GitHub'],
    categories: ['Technology', 'Business', 'Health', 'Education']
  });

  useEffect(() => {
    const mockNotifications = [
      {
        id: 1,
        message: "New high-score problem detected: 'AI-powered content creation'",
        read: true,
        timestamp: new Date(),
        type: 'high-score'
      },
      {
        id: 2,
        message: "Trending problem in Technology category",
        read: true,
        timestamp: new Date(Date.now() - 3600000),
        type: 'trending'
      }
    ];
    setNotifications(mockNotifications);
  }, []);

  const markAsRead = (id) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const addNotification = (notification) => {
    setNotifications(prev => [notification, ...prev]);
  };

  const updateCriteria = (newCriteria) => {
    setCriteria(newCriteria);
  };

  return (
    <NotificationContext.Provider value={{ 
      notifications, 
      markAsRead, 
      addNotification, 
      criteria, 
      updateCriteria 
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

export { NotificationContext };

