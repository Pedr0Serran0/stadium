import React from 'react';

const context = {
    setGamesCount: () => {},
    countTab: 0
};

export const TabContext = React.createContext(context)