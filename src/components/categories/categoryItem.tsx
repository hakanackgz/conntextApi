import React, { useContext } from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import CustomIcon from '../ui/custonIcon';
import { APPCOLORS } from '../../theme/colors';
import { AppContext } from '../../context/appProvider';
import { useNavigation } from '@react-navigation/native';
import { ExpensesRoutes } from '../../utils/routes';

type Props = RouteType<'CategoryItem'>;

const CategoryItem: React.FC<Props> = ({ category }) => {
  const navigaton = useNavigation();
  const { handleModal } = useContext(AppContext);
  const handleNavigate = () => {
    if (category.title == 'More') handleModal(true);
    else navigaton.navigate(ExpensesRoutes.EXPENSES,{category:category});
  };
  return (
    <Pressable onPress={handleNavigate} style={styles.container}>
      <View
        style={{
          backgroundColor: APPCOLORS.LIGHTBLUE,
          width: 105,
          height: 105,
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: 20,
        }}
      >
        <CustomIcon source={category.source} size={50} />
      </View>
      <Text style={{ fontSize: 16, marginTop: 15 }}> {category.title} </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    margin: 15,
  },
});

export default CategoryItem;
