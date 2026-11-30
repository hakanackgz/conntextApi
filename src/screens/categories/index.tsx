import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { RouteType } from '../routes/RouteType';
import Header from '../../components/ui/header';
import { AppContext } from '../../context/appProvider';
import CategoryItem from '../../components/categories/categoryItem';
import CustomModal from '../../components/ui/customModal';

type Props = RouteType<'Categories'>;

const Categories: React.FC<Props> = ({ navigation, route }) => {
  const { categories } = useContext(AppContext);
  return (
    <View style={styles.container}>
        <CustomModal/>
      <FlatList
      ListHeaderComponent={ <Header />}
      numColumns={3}
        data={categories}
        renderItem={({item} ) => <CategoryItem category={item}/>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default Categories;
