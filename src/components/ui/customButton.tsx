import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { APPCOLORS } from '../../theme/colors';
import { CustomButtonProps } from '../../models/ui/customButtonProps';

const CustomButton: React.FC<CustomButtonProps> = props => {
  const { title, color = APPCOLORS.GREEN } = props;
  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: color }]}
      {...props}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 10,
    marginVertical: 10,
  },
  text: { fontSize: 24, color: APPCOLORS.WHITE },
});

export default CustomButton;
