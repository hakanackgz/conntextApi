import React from 'react';
import { SafeAreaView, Text, StyleSheet, Image, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { TabRoutes } from '../../utils/routes';

type Props = RouteType<'tabbarIcon'>;

const TabbarIcon: React.FC<Props> = ({ name, size, color, focused }) => {
  switch (name) {
    case TabRoutes.HOME:
      return (
            <View style={[styles.iconContainer,{backgroundColor:color}]}>
                    <Image
          style={styles.icon}
          source={require('../../assets/icons/Home.png')}
        />
          </View>
      );
    case TabRoutes.ANALYSIS:
      return (
            <View style={[styles.iconContainer,{backgroundColor:color}]}>
                    <Image
          style={styles.icon}
          source={require('../../assets/icons/Analysis.png')}
        />
          </View>

      );
    case TabRoutes.TRANSACTION:
      return (
            <View style={[styles.iconContainer,{backgroundColor:color}]}>
                <Image
          style={styles.icon}
          source={require('../../assets/icons/Transactions.png')}
        />  
          </View>
  
      );
    case TabRoutes.CATEGIRIES:
      return (
          <View style={[styles.iconContainer,{backgroundColor:color}]}>
                <Image
          style={styles.icon}
          source={require('../../assets/icons/Category.png')}
        />
          </View>
    
      );
    case TabRoutes.PROFILE:
      return (
      <View style={[styles.iconContainer,{backgroundColor:color}]}>
          <Image
          style={styles.icon}
          source={require('../../assets/icons/Profile.png')}
        />
      </View>
      );
  }
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  icon: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  iconContainer:{
width:60,height:60,
justifyContent:"center",
alignItems:"center",
borderRadius:25
  }
});

export default TabbarIcon;
