import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { Notification, Notification1 } from 'iconsax-react-nativejs';
import { APPCOLORS } from '../../theme/colors';

type Props = RouteType<'headerRight'>;

const HeaderRight: React.FC<Props> = ({ navigation, route }) => {
  return (
    <View style={styles.container}>
      <Pressable
        style={{
          backgroundColor: APPCOLORS.WHITE,
          width: 35,
          height: 35,
          borderRadius: 100,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Notification size={24} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HeaderRight;
