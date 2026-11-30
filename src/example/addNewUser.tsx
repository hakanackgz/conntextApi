import React, { useContext, useState } from 'react';
import { Text, StyleSheet, ScrollView, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import CustomInput from '../components/ui/customInput';
import { defaultScreenStyle } from '../styles/defaultScreensStye';
import CustomButton from '../components/ui/customButton';
import { AppContext } from '../context/appProvider';

type Props = RouteType<'AddNewUser'>;

const AddNewUser: React.FC<Props> = ({ navigation, route }) => {
  const [name, setName] = useState<string>('');
  const [surname, setSurname] = useState<string>('');
  const [age, setAge] = useState<number | unknown>("");
  const [email, setEmail] = useState<string>('');
  const [job, setJob] = useState<string>('');
const {addNewUser}=useContext(AppContext)
  const handleSaveUser = () => {
    let formValues = {
    id:Date.now(),
      name: name,
      surname:surname,
      age:age,
      email:email,
      job:job,
      status: false,
        image:
        'https://pbs.twimg.com/profile_images/1946258074014261249/RypyG_Ue.jpg',
    };
    console.log(formValues);
    addNewUser(formValues)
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

export default AddNewUser;
