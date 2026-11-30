import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RouteType } from '../routes/RouteType';
import CustomIcon from '../ui/custonIcon';
import { APPCOLORS } from '../../theme/colors';

type Props = RouteType<'expenseItem'>;

const ExpenseItem: React.FC<Props> = ({ expense }) => {
  console.log(expense);
  return (
    <View style={styles.container}>
      <View>
        <View
          style={{
            backgroundColor: APPCOLORS.LIGHTBLUE,
            width: 65,
            height: 65,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 10,
          }}
        >
          <CustomIcon source={expense?.category?.source} size={30} />
        </View>
      </View>
      <View style={{flex:1,justifyContent:"space-between",paddingVertical:5,marginLeft:10}}>
        <Text style={{ fontSize: 18,fontWeight:"700" }}> {expense.title} </Text>
        <Text style={{fontSize: 14,color:APPCOLORS.BLUE  }}> {expense.date} </Text>
      </View>
      <View style={{justifyContent:"center"}}>
        <Text style={{ fontSize: 16,color:APPCOLORS.BLUE,fontWeight:"600" }}> -${expense.amount} </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    margin: 5,
    marginVertical:20
  },
});

export default ExpenseItem;
