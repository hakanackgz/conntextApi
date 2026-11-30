import React from 'react';
import { Text, StyleSheet, View, TextInput } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { APPCOLORS } from '../../theme/colors';

type Props = RouteType<'customInput'>;

const CustomInput: React.FC<Props> = (props) => {
    const {label}=props
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input}  {...props}/>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 5,
  },
  input: {
    backgroundColor: APPCOLORS.INPUTCOLOR,
    padding: 10,
    borderRadius: 5,
    paddingVertical: 20,
    fontSize: 16,
    fontWeight: '500',
    marginVertical: 5,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
  },
});

export default CustomInput;
