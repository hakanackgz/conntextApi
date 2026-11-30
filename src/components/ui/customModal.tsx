import React, { useContext, useState } from 'react';
import {Modal, StyleSheet, Text,View } from 'react-native';
import { AppContext } from '../../context/appProvider';
import { APPCOLORS } from '../../theme/colors';
import FinInput from './finInput';
import FinButton from './finButton';

const CustomModal = () => {
  const { modalVisible, handleModal,addNewCategory } = useContext(AppContext);
  const [category,setCategory]=useState("")

  const saveCategory=()=>{
    const formValues={
        id:Date.now(),
        title:category,
        source:require("../../assets/icons/others.png")
    }
    addNewCategory(formValues)
    handleModal(false)
    setCategory("")
  }
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        handleModal(!modalVisible);
      }}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalText}>New Category</Text>
         <View style={{marginVertical:20}}>
             <FinInput value={category} placeholder="write" 
             onChangeText={(text:string)=>setCategory(text)}
             />
         </View>
          <FinButton onPress={saveCategory} title="Save" color={APPCOLORS.MAINGREEN} />
          <FinButton onPress={()=>handleModal(false)} title="Cancel" color={APPCOLORS.LIGHTGREEN} />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    width: 350,
    height: 400,
    margin: 20,
    backgroundColor: APPCOLORS.WHITE,
    borderRadius: 20,
    padding: 35,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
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

export default CustomModal;
