import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../screens/home';
import Profile from '../screens/profile';
import { TabRoutes } from '../utils/routes';
import Analysis from '../screens/analysis';
import Transaction from '../screens/transaction';
import Categories from '../screens/categories';
import { Text } from 'react-native';
import TabbarIcon from '../components/router/tabbarIcon';
import { APPCOLORS } from '../theme/colors';
import HeaderRight from '../components/router/headerRight';

const TabNavigator: React.FC = () => {
  const Tab = createBottomTabNavigator();
  return (
    <Tab.Navigator
      screenOptions={({ navigation, route }) => ({
        headerStyle: {
          backgroundColor: APPCOLORS.MAINGREEN,
        },
        headerShadowVisible:false,
        tabBarShowLabel: false,
        tabBarIcon: ({ size, focused, color }) => (
          <TabbarIcon
            name={route.name}
            size={size}
            focused={focused}
            color={color}
          />
        ),
        headerRight: () => <HeaderRight />,
        tabBarActiveTintColor: APPCOLORS.MAINGREEN,
        tabBarInactiveTintColor: APPCOLORS.LIGHTGREEN,
        tabBarItemStyle: {
          justifyContent: 'center',
          alignItems: 'center',
          top: 15,
        },
        tabBarStyle: {
          backgroundColor: APPCOLORS.LIGHTGREEN,
          borderRadius: 100,
          margin: 10,
        },
      })}
    >
      <Tab.Screen name={TabRoutes.HOME} component={Home} />
      <Tab.Screen name={TabRoutes.ANALYSIS} component={Analysis} />
      <Tab.Screen name={TabRoutes.TRANSACTION} component={Transaction} />
      <Tab.Screen name={TabRoutes.CATEGIRIES} component={Categories} />
      <Tab.Screen name={TabRoutes.PROFILE} component={Profile} />
    </Tab.Navigator>
  );
};

export default TabNavigator;
