import React from 'react';
import { View, Text, StyleSheet, Image,Pressable } from 'react-native';
import { UserCardProps } from '../../models/ui/userCardProps';
import { fullName } from '../../utils/functions';
import { useNavigation } from '@react-navigation/native';
import { UsersRoutes } from '../../utils/routes';

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  const navigation =useNavigation()
  return (
    <Pressable
    onPress={()=>navigation.navigate(UsersRoutes.USERDETAIL,{user:user})}
    style={styles.container}>
      <View style={{ flex: 1 }}>
        <Image source={{ uri: user.image }} style={styles.image} />
      </View>
      <View style={{ flex: 4 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View>
            <Text style={styles.name}>
              {fullName(user.name,user.surname)}
            </Text>
          </View>
          <View
            style={{
              borderWidth: 1,
              paddingHorizontal: 10,
              borderRadius: 100,
              paddingVertical: 3,
              backgroundColor:user.status?"#93BD57":"#4988C4"
            }}
          >
            <Text style={{color:"white",fontSize:12}}>{user.status ? 'Yünetici' : 'Kullanıcı'}</Text>
          </View>
        </View>
        <View>
          <Text style={styles.text}>{user.email}</Text>
          <Text style={styles.text}>{user.job}</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginVertical: 5,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#cccc',
    padding: 5,
    paddingVertical: 15,
    borderRadius: 5,
  },
  image: {
    width: 65,
    height: 65,
    resizeMode: 'cover',
    borderRadius: 100,
  },
  name:{
    fontSize:18,
    fontWeight:"600",
    color:"black"
  },
    text:{
    fontSize:16,
    color:"gray"
  }
});

export default UserCard;
