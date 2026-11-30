import React, { useContext,useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { APPCOLORS } from '../../theme/colors';
import CustomIcon from './custonIcon';
import { AppContext } from '../../context/appProvider';

type Props = RouteType<'header'>;

const Header: React.FC<Props> = ({ navigation, route }) => {
  const {totalExpense,calculateTotalExpense,expenses}=useContext(AppContext)
  useEffect(() => {
    calculateTotalExpense()
  }, [expenses])
  
  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
        }}
      >
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        >
          <View
            style={{
              flexDirection: 'row',
              marginVertical: 5,
            }}
          >
            <CustomIcon
              source={require('../../assets/icons/income.png')}
              size={15}
            />
            <Text style={{ fontSize: 16 }}> Total Balance </Text>
          </View>
          <Text
            style={{ fontSize: 30, color: APPCOLORS.WHITE, fontWeight: '700' }}
          >
            $0
          </Text>
        </View>
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        >
          <View
            style={{
              flexDirection: 'row',
              marginVertical: 5,
            }}
          >
            <CustomIcon
              source={require('../../assets/icons/expense.png')}
              size={15}
            />
            <Text style={{ fontSize: 16 }}> Total Expense </Text>
          </View>
          <Text
            style={{ fontSize: 30, color: APPCOLORS.BLUE, fontWeight: '700' }}
          >
            -${totalExpense}
          </Text>
        </View>
      </View>
      <View>
        <View
          style={{
            backgroundColor: APPCOLORS.GREENBLACK,
            borderRadius: 100,
            marginHorizontal: 15,
            flexDirection: 'row',
            height: 40,
            marginVertical: 15,
          }}
        >
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              paddingLeft: 10,
              flex: 1,
            }}
          >
            <Text style={{ color: APPCOLORS.WHITE }}>30%</Text>
          </View>
          <View
            style={{
              backgroundColor: APPCOLORS.WHITE,
              width: '80%',
              borderRadius: 100,
              justifyContent: 'center',
              alignItems: 'flex-end',
              paddingHorizontal: 10,
            }}
          >
            <Text>$00,000.00</Text>
          </View>
        </View>
      </View>
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'row',
        }}
      >
        <CustomIcon
          source={require('../../assets/icons/check.png')}
          size={15}
        />
        <Text style={{ fontSize: 16, marginLeft: 10 }}>
          30% of your expenses, looks good.{' '}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: APPCOLORS.MAINGREEN,
    height: 220,
    paddingVertical: 30,
  },
});

export default Header;
