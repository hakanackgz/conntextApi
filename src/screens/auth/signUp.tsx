import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { APPCOLORS } from '../../theme/colors';
import FinInput from '../../components/ui/finInput';
import FinButton from '../../components/ui/finButton';
import { AppContext } from '../../context/appProvider';

type Props = RouteType<'signUp'>;

const SignUp: React.FC<Props> = ({ navigation, route }) => {
  const [fullName, setFullName] = useState('Serhat Üstek');
  const [email, setEmail] = useState('serhatustek@gmail.com');
  const [phone, setPhone] = useState('0507933333');
  const [birthDate, setBirthDate] = useState('10.01.1998');
  const [password, setPassword] = useState('123456');
  const [passwordComfirm, setPaswordConfirm] = useState('123456');
  const {userSignUp}=useContext(AppContext)
  const onSubmit = () => {
    const formValues = {
      fullName: fullName,
      email: email,
      phone: phone,
      birthDate: birthDate,
      password: password,
      passwordComfirm: passwordComfirm,
    };
    userSignUp(formValues)
  };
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
          Create Account
        </Text>
      </View>
      <View
        style={{
          flex: 8,
          backgroundColor: APPCOLORS.GREENWHITE,
          borderTopLeftRadius: 60,
          borderTopRightRadius: 60,
        }}
      >
        <View style={{ justifyContent: 'center', padding: 20 }}>
          <FinInput
            value={fullName}
            onChangeText={text => setFullName(text)}
            label="Full name"
            placeholder="Your name and surname"
          />
          <FinInput
            value={email}
            onChangeText={text => setEmail(text)}
            label="Email"
            placeholder="example@example.com"
          />
          <FinInput
            value={phone}
            onChangeText={text => setPhone(text)}
            label="Mobile Number"
            placeholder="+ 123 456 789"
          />
          <FinInput
            value={birthDate}
            onChangeText={text => setBirthDate(text)}
            label="Date of birth"
            placeholder="DD / MM /YYY"
          />
          <FinInput
            secureText
            value={password}
            onChangeText={text => setPassword(text)}
            label="Password"
            placeholder="Password"
            showIcon={true}
          />
          <FinInput
            secureText
            value={passwordComfirm}
            onChangeText={text => setPaswordConfirm(text)}
            label="Confirm Password"
            placeholder="Confirm Password"
            showIcon={true}
          />
        </View>
        <View
          style={{
            width: '75%',
            alignSelf: 'center',
          }}
        >
          <Text
            style={{
              fontSize: 14,
              textAlign: 'center',
              marginVertical: 10,
              color: APPCOLORS.LETTERICONS,
            }}
          >
            By continuing, you agree to{' '}
            <Text style={{ fontWeight: 'bold' }}> Terms of Use</Text> and
            <Text style={{ fontWeight: 'bold' }}> Privacy Policy.</Text>
          </Text>
          <FinButton title="Sign Up" onPress={onSubmit} />
          <Text
            style={{
              fontSize: 14,
              textAlign: 'center',
              marginVertical: 10,
              color: APPCOLORS.LETTERICONS,
            }}
          >
            Already have an account?
            <Text style={{ color: '#0068FF' }}> Log In</Text>
          </Text>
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

export default SignUp;
