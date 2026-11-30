import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Header from '../../components/ui/header';
import { AppContext } from '../../context/appProvider';
import ExpenseItem from '../../components/expenses/expenseItem';
import { APPCOLORS } from '../../theme/colors';
import FinButton from '../../components/ui/finButton';
import { ExpensesRoutes } from '../../utils/routes';

const Expenses: React.FC = ({ navigation, route }) => {
  const { expenses } = useContext(AppContext);
  return (
    <View style={styles.container}>
      <View style={{ flex: 1, backgroundColor: APPCOLORS.WHITE }}>
        <FlatList
          contentContainerStyle={{ backgroundColor: APPCOLORS.WHITE }}
          ListHeaderComponent={<Header />}
          ListEmptyComponent={
            <Text
              style={{
                textAlign: 'center',
                margin: 30,
                fontSize: 18,
                color: APPCOLORS.GRAY,
              }}
            >
              Henüz Harcama Yapıldı !
            </Text>
          }
          data={expenses}
          renderItem={({ item }) => <ExpenseItem expense={item} />}
          ListFooterComponent={
            <FinButton
              onPress={() => navigation.navigate(ExpensesRoutes.ADDEXPENSES)}
              title="Add Expense"
            />
          }
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: APPCOLORS.MAINGREEN,
  },
});

export default Expenses;
