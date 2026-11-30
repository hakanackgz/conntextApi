import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Modal,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { RouteType } from '../routes/RouteType';
import { ArrowDown, ArrowDown2 } from 'iconsax-react-nativejs';
import { APPCOLORS } from '../../theme/colors';
import { AppContext } from '../../context/appProvider';
import FinButton from './finButton';

type Props = RouteType<'categorySelectBox'>;

const CategorySelectBox: React.FC<Props> = ({ label, placeholder }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const { categories, handleSelectCategory, selectedCategory } =
    useContext(AppContext);
  return (
    <View>
      <Modal animationType="fade" transparent={true} visible={modalVisible}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>Select Category</Text>
            <View style={{ marginVertical: 5, flex: 1 }}>
              <FlatList
                data={categories}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    onPress={() => {
                      handleSelectCategory(item);
                      setModalVisible(false);
                    }}
                    style={{
                      backgroundColor: APPCOLORS.LIGHTBLUE,
                      padding: 10,
                      marginVertical: 5,
                      borderRadius: 100,
                    }}
                  >
                    <Text
                      style={{
                        color: APPCOLORS.WHITE,
                        fontSize: 16,
                        textAlign: 'center',
                      }}
                    >
                      {item.title}
                    </Text>
                  </TouchableOpacity>
                )}
              />
              <FinButton
                onPress={() => setModalVisible(false)}
                title="Cancel"
                color={APPCOLORS.LIGHTGREEN}
              />
            </View>
          </View>
        </View>
      </Modal>
      <Pressable onPress={() => setModalVisible(true)} style={styles.container}>
        <Text
          style={{
            marginVertical: 10,
            marginLeft: 10,
            color: APPCOLORS.LETTERICONS,
          }}
        >
          {label}
        </Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: APPCOLORS.LIGHTGREEN,
            borderRadius: 100,
            paddingHorizontal: 20,
          }}
        >
          <View
            style={{
              backgroundColor: APPCOLORS.LIGHTGREEN,
              paddingVertical: 15,
              borderRadius: 100,
              flex: 1,
            }}
          >
            {selectedCategory?.title ? (
              <Text style={{fontSize:14,
                fontWeight:"700",color:APPCOLORS.MAINGREEN


              }}>{selectedCategory.title}</Text>
            ) : (
              <Text style={{ color: APPCOLORS.GRAY }}>{placeholder}</Text>
            )}
          </View>
          <ArrowDown2 size={20} color={APPCOLORS.LETTERICONS} />
        </View>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    width: 400,
    height: 650,
    margin: 10,
    backgroundColor: APPCOLORS.WHITE,
    borderRadius: 20,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
  },
});

export default CategorySelectBox;
