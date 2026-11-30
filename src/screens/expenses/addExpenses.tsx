import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { APPCOLORS } from '../../theme/colors';
import FinInput from '../../components/ui/finInput';
import FinButton from '../../components/ui/finButton';
import CategorySelectBox from '../../components/ui/categorySelectBox';
import { AppContext } from '../../context/appProvider';

type Props = RouteType<'addExpenses'>;

const AddExpenses: React.FC<Props> = ({ navigation, route }) => {
  const { selectedCategory,addNewExpense } = useContext(AppContext);
  const [date, setDate] = useState('20 Ocak 2024');
  const [amount, setAmaount] = useState('300');
  const [title, setTitle] = useState('Harcama');
  const [message, setMessage] = useState('harcama yapıldı');
  const handleSaveExpense = () => {
    const formValues = {
      date: date,
      amount: amount,
      message: message,
      title: title,
      category: selectedCategory,
    };
    addNewExpense(formValues);
  };
  return (
    <View style={styles.container}>
      <FinInput
        value={date}
        onChangeText={text => setDate(text)}
        label="Date"
        placeholder="April 30 ,2024"
      />
      <CategorySelectBox label="Category" placeholder="Select the category" />
      <FinInput
        value={amount}
        onChangeText={text => setAmaount(text)}
        label="Amount"
        placeholder="$26,00"
      />
      <FinInput
        value={title}
        onChangeText={text => setTitle(text)}
        label="Expense Title"
        placeholder="Dinner"
      />
      <FinInput
        value={message}
        onChangeText={text => setMessage(text)}
        label="Message"
        placeholder="Enter Message"
      />
      <View
        style={{
          marginVertical: 50,
        }}
      >
        <FinButton onPress={handleSaveExpense} title="Save" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: APPCOLORS.GREENWHITE,
    paddingHorizontal: 20,
  },
});

export default AddExpenses;
