import React, { useContext } from 'react';
import { View, FlatList, Text } from 'react-native';
import UserCard from '../components/users/userCard';
import { UserState } from '../models/data/usersState';
import { defaultScreenStyle } from '../styles/defaultScreensStye';
import FloatActionButton from '../components/ui/floatActionButton';
import { UsersRoutes } from '../utils/routes';
import { AppContext } from '../context/appProvider';
import { APPCOLORS } from '../theme/colors';

const Users: React.FC = ({ navigation }) => {
  const appState = useContext(AppContext);
  return (
    <View style={defaultScreenStyle.container}>
      <FlatList
        ListEmptyComponent={
          <Text
            style={{
              fontSize: 16,
              color: APPCOLORS.GRAY,
              textAlign: 'center',
            }}
          >
            Henüz bir kullanıcı eklenmedi
          </Text>
        }
        data={appState.users}
        renderItem={({ item }) => <UserCard user={item} />}
      />
      <FloatActionButton
        onPress={() => navigation.navigate(UsersRoutes.ADDUSER)}
      />
    </View>
  );
};

export default Users;
