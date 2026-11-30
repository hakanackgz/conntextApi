import React, { useContext, useState } from 'react';
import { Text, StyleSheet, ScrollView, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import CustomInput from '../components/ui/customInput';
import { defaultScreenStyle } from '../styles/defaultScreensStye';
import CustomButton from '../components/ui/customButton';
import { AppContext } from '../context/appProvider';

type Props = RouteType<'UpdateUser'>;

const UpdateUser: React.FC<Props> = ({ navigation, route }) => {
    const user=route.params.user
  const [name, setName] = useState<string>(user.name);
  const [surname, setSurname] = useState<string>(user.surname);
  const [age, setAge] = useState<number | unknown>(user.age);
  const [email, setEmail] = useState<string>(user.email);
  const [job, setJob] = useState<string>(user.job);
const {updateUser}=useContext(AppContext)
  const handleSaveUser = () => {
    let formValues = {
      name: name,
      surname:surname,
      age:age,
      email:email,
      job:job,
    };
    console.log(formValues);
    updateUser(user.id,formValues)
  };
  return (
    <View style={defaultScreenStyle.container}>
      <ScrollView style={styles.container}>
        <CustomInput
          onChangeText={(text: string) => setName(text)}
          value={name}
          placeholder="Kullanıcı adını giriniz"
          label="Kullanıcı Adı"
        />
        <CustomInput
          value={surname}
          onChangeText={(text: string) => setSurname(text)}
          placeholder="Kullanıcı soyadını giriniz"
          label="Kulllanıcı Soyadı"
        />
        <CustomInput
          value={String(age)}
          onChangeText={(text: string) => setAge(Number(text))}
          placeholder="Kullanıcı yaşı giriniz"
          label="Kulllanıcı Yaşı"
        />
        <CustomInput
          value={job}
          onChangeText={(text: string) => setJob(text)}
          placeholder="Kullanıcı mesleği giriniz"
          label="Kulllanıcı Mesleği"
        />
        <CustomInput
          value={email}
          onChangeText={(text: string) => setEmail(text)}
          placeholder="Kullanıcı email giriniz"
          label="Kulllanıcı Email"
        />
        <CustomButton onPress={handleSaveUser} title="Kaydet" />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default UpdateUser;
