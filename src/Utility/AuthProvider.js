import React, {createContext, useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {TOKEN, USERDATA} from './AsyncStorage';
import Loader from '../Componets/Loader';

export const AuthContext = createContext();

const AuthProvider = ({children}) => {
  const [isLoading, setLoading] = useState(true);
  const [isLoaggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
     isAuthuser();
    return () => {};
  }, []);

  const isAuthuser = async () => {
    const token = await AsyncStorage.getItem(TOKEN);
    console.log(token, '<==token provider');
    if (!token) {
      setIsLoggedIn(false);
      setLoading(false);
    } else {
      setIsLoggedIn(true);
      setLoading(false);
    }
  };

  const onLogin = async data => {
    const {token, ...o} = data;
    console.log(o, '<======oooother data');
    // await AsyncStorage.setItem(USERDATA, JSON.stringify(o));
    await AsyncStorage.setItem(TOKEN, JSON.stringify(token));
    setIsLoggedIn(true);
  };

  const onLogOut = async () => {
    await AsyncStorage.removeItem(USERDATA);
    await AsyncStorage.removeItem(TOKEN);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{isLoading, isLoaggedIn, onLogin, onLogOut}}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

const styles = StyleSheet.create({});
