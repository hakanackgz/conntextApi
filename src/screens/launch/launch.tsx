import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { APPCOLORS } from '../../theme/colors';
import FinButton from '../../components/ui/finButton';
import { AuthRoutes } from '../../utils/routes';
const Launch: React.FC = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/icons/appIcon.png')}
        style={styles.icon}
      />
      <Text style={styles.appName}>FinWise</Text>
      <Text style={styles.desc}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.
      </Text>
      <View style={{
        marginVertical:10,
        marginTop:50
      }}>
        <FinButton onPress={()=>navigation.navigate(AuthRoutes.LOGIN)} title="Log In" />
        <FinButton onPress={()=>navigation.navigate(AuthRoutes.SIGNUP)} title="Sign Up" color={APPCOLORS.LIGHTGREEN}/>
          <Text style={styles.forgotPass}>
        Forgot Password?
      </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: APPCOLORS.GREENWHITE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  appName: {
    fontSize: 52,
    color: APPCOLORS.MAINGREEN,
    fontWeight: '600',
    lineHeight: 58,
    marginTop: 10,
  },
  desc: {
    textAlign: 'center',
    color: APPCOLORS.GREENBLACK,
    lineHeight: 20,
    fontSize: 14,
    marginVertical:10,
    width:"75%"
  },
  forgotPass:{
    textAlign:"center",
    fontWeight:"700",
    fontSize:14
  }
});

export default Launch;
