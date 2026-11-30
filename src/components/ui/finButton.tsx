import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { APPCOLORS } from '../../theme/colors';

type Props = RouteType<'finButton'>;

const FinButton: React.FC<Props> = props => {
  const { title, color=APPCOLORS.MAINGREEN } = props;
  return (
    <TouchableOpacity
      {...props}
      style={[styles.container, { backgroundColor: color }]}
    >
      <Text style={{ fontSize: 24 }}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius:100,
    paddingHorizontal:80,
    paddingVertical:10,
    margin:5,
    marginVertical:10
  },
});

export default FinButton;
