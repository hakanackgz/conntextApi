import React, { createContext, useState } from 'react';
import { User, UserState } from '../models/data/usersState';
import { useNavigation } from '@react-navigation/native';
import { Account, AccountsSate } from '../models/data/accounstState';
import { Alert } from 'react-native';
import { AuthRoutes, TabRoutes } from '../utils/routes';
import { CategoriesState, Category } from '../models/data/categoriesState';
import { Expense } from '../models/data/expensesState';

type AppContextType = {
  users: User[];
  accounts: Account[];
  isLogin: boolean;
  categories: Category[];
  modalVisible: boolean;
  expenses: Expense[];
  totalExpense: number;
  selectedCategory: Category;
  addNewUser: (user: User) => void;
  deleteUser: (useId: number) => void;
  updateUser: (useId: number, userValues: User) => void;
  userSignUp: (account: Account) => void;
  userSignIn: (account: Account) => void;
  handleModal: (visible: boolean) => void;
  addNewCategory: (catagory: Category) => void;
  addNewExpense: (expense: Expense) => void;
  handleSelectCategory: (catagory: Category) => void;
  calculateTotalExpense:()=>void
};
export const AppContext = createContext<AppContextType | undefined>(undefined);
const AppProvider: React.FC<React.ReactNode> = ({ children }) => {
  const [isLogin, setIsLogin] = useState(false);
  const [users, setUsers] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [categories, setCategories] = useState([
    {
      id: 1,
      title: 'Food',
      source: require('../assets/icons/food.png'),
    },
    {
      id: 2,
      title: 'Transport',
      source: require('../assets/icons/transport.png'),
    },
    {
      id: 3,
      title: 'Medicine',
      source: require('../assets/icons/medicine.png'),
    },
    {
      id: 4,
      title: 'Groceries',
      source: require('../assets/icons/groceries.png'),
    },
    {
      id: 5,
      title: 'Rent',
      source: require('../assets/icons/rent.png'),
    },
    {
      id: 6,
      title: 'Gifts',
      source: require('../assets/icons/gifts.png'),
    },
    {
      id: 7,
      title: 'Savings',
      source: require('../assets/icons/savings.png'),
    },
    {
      id: 8,
      title: 'Entertainment',
      source: require('../assets/icons/entertainment.png'),
    },
    {
      id: 9,
      title: 'More',
      source: require('../assets/icons/more.png'),
    },
  ]);
  const [selectedCategory, setSelectedCategory] = useState({});
  const [expenses, setExpenses] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [totalExpense, setTotalExpense] = useState(0);

  const navigation = useNavigation();
  const addNewUser = (user: User) => {
    setUsers(prev => [...prev, user]);
  };
  const addNewCategory = (category: Category) => {
    setCategories(prev => [...prev, category]);
  };
  const addNewExpense = (expense: Expense) => {
    setExpenses(prev => [...prev, expense]);
  };
  const handleSelectCategory = (category: Category) => {
    setSelectedCategory(category);
  };
  const calculateTotalExpense=()=>{
    setTotalExpense(0)
    expenses.map((item)=>setTotalExpense(prev=>prev+Number(item.amount)))
  }
  const deleteUser = (userId: number) => {
    setUsers(prev => prev.filter(user => user.id != userId));
    navigation.goBack();
  };
  const updateUser = (userId: number, userValues: User) => {
    setUsers(prev =>
      prev.map(user =>
        user.id === userId ? { ...user, ...userValues } : user,
      ),
    );
    navigation.goBack();
  };
  const userSignUp = (account: Account) => {
    const control = accounts.find(item =>
      item.email === account.email ? true : false,
    );
    if (control) {
      Alert.alert(
        'İşlem Başarısız"',
        'Zaten bu email bilgisi ile bir kullanıcı eklendi.',
        [
          {
            text: 'Giriş Yap',
            onPress: () => navigation.navigate(AuthRoutes.LOGIN),
          },
          {
            text: 'Tekrar Dene',
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel',
          },
          {
            text: 'Vaçgeç',
            onPress: () => navigation.goBack(),
            style: 'cancel',
          },
        ],
      );
    } else {
      setAccounts(prev => [...prev, account]);
      Alert.alert(
        'İşlem Başarılı"',
        'Hesabınız başarılı bir şekilde eklenmiştir,Lütfen Giriş Yapınız.',
        [
          {
            text: 'Giriş Yap',
            onPress: () => navigation.navigate(AuthRoutes.LOGIN),
          },
          {
            text: 'Vaçgeç',
            onPress: () => console.log('Cancel Pressed', accounts),
            style: 'cancel',
          },
        ],
      );
    }
  };
  const userSignIn = (account: Account) => {
    const control = accounts.find(item => item.email === account.email);
    if (control) {
      if (
        (control.email == account.email) &
        (control.password == account.password)
      ) {
        setIsLogin(true);
      } else {
        Alert.alert('İşlem Başarısız"', 'Kullanıcı bilgileri hatalı.', [
          {
            text: 'Tekrar Dene',
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel',
          },
        ]);
      }
    } else {
      Alert.alert(
        'İşlem Başarısız"',
        'Hesap bulunamadı hesap oluşturarak devam edebilirsiniz.',
        [
          {
            text: 'Kayıt Ol',
            onPress: () => navigation.navigate(AuthRoutes.SIGNUP),
          },
          {
            text: 'Vaçgeç',
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel',
          },
        ],
      );
    }
  };
  const handleModal = (visible: boolean) => {
    setModalVisible(visible);
  };
  return (
    <AppContext.Provider
      value={{
        users,
        addNewUser,
        deleteUser,
        updateUser,
        accounts,
        userSignUp,
        userSignIn,
        isLogin,
        categories,
        modalVisible,
        handleModal,
        addNewCategory,
        expenses,
        addNewExpense,
        selectedCategory,
        handleSelectCategory,
        totalExpense,
        calculateTotalExpense
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;
