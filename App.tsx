import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/router/rootNavigator';
import AppProvider from './src/context/appProvider';

const App: React.FC = () => {
  return (
    <NavigationContainer>
      <AppProvider>
        <RootNavigator />
      </AppProvider>
    </NavigationContainer>
  );
};

export default App;
