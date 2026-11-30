import React, { useContext } from 'react';
import { SafeAreaView, Text, StyleSheet, View, Image } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { defaultScreenStyle } from '../styles/defaultScreensStye';
import { fullName } from '../utils/functions';
import CustomButton from '../components/ui/customButton';
import { APPCOLORS } from '../theme/colors';
import { AppContext } from '../context/appProvider';
import { UsersRoutes } from '../utils/routes';

type Props = RouteType<'UserDetail'>;

const UserDetail: React.FC<Props> = ({ navigation, route }) => {
  const appState=useContext(AppContext)
  const userId = route.params.user.id;
const user=appState?.users.find(user=>user.id===userId)
  return (
    <SafeAreaView style={styles.container}>
      <View style={defaultScreenStyle.container}>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 20,
          }}
        >
          <Image style={styles.image} source={{ uri: user.image }} />
           <Text
            style={{
              fontSize: 18,
              fontWeight: 'bold',
              marginVertical:10
            }}
          >
            {fullName(user.name,user.surname)}
          </Text>
        </View>
        <View>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '500',
            }}
          >
            Name:{user.name}
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '500',
            }}
          >
            Surname:{user.surname}
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '500',
            }}
          >
            Email:{user.email}
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '500',
            }}
          >
            Job:{user.job}
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '500',
            }}
          >
            Age:{user.age}
          </Text>
        </View>
        <View style={{flex:1,justifyContent:"flex-end"}}>
            <CustomButton title="Sil" color={APPCOLORS.YELLOW} onPress={()=>
                appState?.deleteUser(user.id)
            }/>
            <CustomButton 
            onPress={()=>navigation.navigate(UsersRoutes.UPDATEUSER,{user:user})}
            title="Güncelle" 
            color={APPCOLORS.ORANGE}/>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 100,
  },
});

export default UserDetail;
