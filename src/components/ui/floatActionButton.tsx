import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { Add } from 'iconsax-react-nativejs';
import { APPCOLORS } from '../../theme/colors';

type Props = RouteType<'FloatActionButton'>;

const FloatActionButton: React.FC<Props> = (props) => {
  return (
    <TouchableOpacity {...props} style={styles.container}>
      <Add size="50" color={APPCOLORS.WHITE} variant="Outline" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:APPCOLORS.GREEN,
    width:90,
    height:90,
    borderRadius:100,
    position:"absolute",
    bottom:30,
    right:10
  },
});

export default FloatActionButton;
