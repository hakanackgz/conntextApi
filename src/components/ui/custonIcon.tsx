import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { RouteType } from '../routes/RouteType';

type Props = RouteType<'custonIcon'>;

const CustomIcon: React.FC<Props> = ({ source, size }) => {
  return (
    <View style={styles.container}>
      <Image
        source={source}
        style={{
          width: size,
          height: size,
          resizeMode:"contain"
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CustomIcon;
