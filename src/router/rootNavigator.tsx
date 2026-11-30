import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Users from '../example';
import {
  AuthRoutes,
  ExpensesRoutes,
  LaunchRoutes,
  TabRoutes,
  UsersRoutes,
} from '../utils/routes';
import AddNewUser from '../example/addNewUser';
import UserDetail from '../example/userDetail';
import UpdateUser from '../example/updateUser';
import Launch from '../screens/launch/launch';
import LogIn from '../screens/auth/logIn';
import SignUp from '../screens/auth/signUp';
import TabNavigator from './tabNavigator';
import { AppContext } from '../context/appProvider';
import Expenses from '../screens/expenses';
import AddExpenses from '../screens/expenses/addExpenses';
import { APPCOLORS } from '../theme/colors';
const RootNavigator: React.FC = () => {
  const Stack = createNativeStackNavigator();
  const { isLogin } = useContext(AppContext);
  return (
    <Stack.Navigator>
      {/* ÖRNEK */}
      {/* <Stack.Screen name={UsersRoutes.USERS} component={Users} />
      <Stack.Screen name={UsersRoutes.ADDUSER} component={AddNewUser} />
      <Stack.Screen name={UsersRoutes.USERDETAIL} component={UserDetail} />
      <Stack.Screen name={UsersRoutes.UPDATEUSER} component={UpdateUser} /> */}
      {/* PROJE */}
      {isLogin ? (
        <Stack.Group
          screenOptions={{
            headerShadowVisible:false,
            headerStyle: {
              backgroundColor: APPCOLORS.MAINGREEN,
            },
            headerBackTitle: 'Back',
            headerTintColor: APPCOLORS.GREENBLACK,
          }}
        >
          <Stack.Screen
            options={{
              headerShown: false,
            }}
            name={TabRoutes.TABNAVIGATOR}
            component={TabNavigator}
          />
          <Stack.Screen
            options={{}}
            name={ExpensesRoutes.EXPENSES}
            component={Expenses}
          />
          <Stack.Screen
            options={{}}
            name={ExpensesRoutes.ADDEXPENSES}
            component={AddExpenses}
          />
        </Stack.Group>
      ) : (
        <Stack.Group>
          <Stack.Screen
            options={{
              headerShown: false,
            }}
            name={LaunchRoutes.LAUNCH}
            component={Launch}
          />
          <Stack.Screen
            options={{
              headerShown: false,
            }}
            name={AuthRoutes.LOGIN}
            component={LogIn}
          />
          <Stack.Screen
            options={{
              headerShown: false,
            }}
            name={AuthRoutes.SIGNUP}
            component={SignUp}
          />
        </Stack.Group>
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;
