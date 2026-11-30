import React, { useContext,useState } from 'react';
import { Text, StyleSheet, View, StatusBar, Image, Pressable } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { APPCOLORS } from '../../theme/colors';
import FinInput from '../../components/ui/finInput';
import FinButton from '../../components/ui/finButton';
import { AuthRoutes } from '../../utils/routes';
import { AppContext } from '../../context/appProvider';

type Props = RouteType<'logIn'>;

const LogIn: React.FC<Props> = ({ navigation, route }) => {
    const [email, setEmail] = useState('serhatustek@gmail.com');
    const [password, setPassword] = useState('123456');
  const {userSignIn} =useContext(AppContext)

  const onSubmit=()=>{
    const formValues={
      email:email,
      password:password
    }
     userSignIn(formValues)
  }
  return (
    <View style={styles.container}>
      <View
        style={{
          flex: 2,
          backgroundColor: APPCOLORS.MAINGREEN,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text style={{ fontSize: 30, fontWeight: 'semibold', marginTop: 20 }}>
          Welcome
        </Text>
      </View>
      <View
        style={{
          flex: 8,
          backgroundColor: APPCOLORS.GREENWHITE,
         borderTopLeftRadius:60,
         borderTopRightRadius:60
        }}
      >
        <View
          style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 10 }}
        >
          <FinInput
            value={email}
            onChangeText={text => setEmail(text)}
            label="Username or email"
            placeholder="example@example.com"
          />
          <FinInput
            value={password}
            onChangeText={text => setPassword(text)}
          label="Password" placeholder="Password" showIcon={true} />
        </View>
        <View style={{ flex: 2, paddingHorizontal: 40 }}>
          <FinButton title="Log In" onPress={onSubmit}/>
          <Text
            style={{
              fontSize: 14,
              fontWeight: '600',
              textAlign: 'center',
              marginVertical: 10,
              color: APPCOLORS.LETTERICONS,
            }}
          >
            Forgot Password?
          </Text>
          <FinButton title="Sign Up" color={APPCOLORS.LIGHTGREEN} onPress={()=>
            navigation.navigate(AuthRoutes.SIGNUP)
          } />
          <Text
            style={{
              fontSize: 14,
              fontWeight: '600',
              textAlign: 'center',
              marginVertical: 10,
              color: APPCOLORS.LETTERICONS,
            }}
          >
            Use <Text style={{ color: '#0068FF' }}>Fingerprint</Text> To Access
          </Text>
          <Text
            style={{
              fontSize: 12,
              textAlign: 'center',
              marginTop: 30,
              color: APPCOLORS.LETTERICONS,
            }}
          >
            or sign up with
          </Text>
          <View
            style={{
              flexDirection: 'row',
              alignSelf: 'center',
              marginVertical: 20,
            }}
          >
            <Image
              source={require('../../assets/icons/Facebook.png')}
              style={{
                width: 32,
                height: 32,
                resizeMode: 'contain',
                marginHorizontal: 10,
              }}
            />
            <Image
              source={require('../../assets/icons/Google.png')}
              style={{
                width: 32,
                height: 32,
                resizeMode: 'contain',
                marginHorizontal: 10,
              }}
            />
          </View>
          <Pressable onPress={()=>
            navigation.navigate(AuthRoutes.SIGNUP)
          }>
          <Text
            style={{
              fontSize: 14,
              fontWeight: '600',
              textAlign: 'center',
              marginVertical: 10,
              color: APPCOLORS.LETTERICONS,
            }}
          >
            Don’t have an account?
            <Text style={{ color: '#0068FF' }}> Sign Up</Text>
          </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: APPCOLORS.MAINGREEN,
  },
});

export default LogIn;
