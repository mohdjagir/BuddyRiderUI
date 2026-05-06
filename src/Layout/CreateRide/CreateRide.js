import React, { useState, useContext } from 'react';
import { View, StyleSheet, Image, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, } from 'react-native';
import { Text, Button, Checkbox } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import InputField from '../../Componets/InputField';
import * as colorCode from '../../Utility/Color';
import * as fontFamilies from '../../Utility/FontFamilies';
import * as TextContent from '../../Utility/TextContent';
import { AuthContext } from '../../Utility/AuthProvider';
import { set, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { setItem } from '../../Utility/AsyncStorage';
import { loginUser } from '../../Redux/AuthSlice/AuthSlice';
import { useToast } from '../../Shared/CustomToast/ToastContext';
import LogoLoader from '../../Shared/Loader/Loader';
import AppButton from '../../Componets/AppButton';
export default function CreateRide({navigation}) {
    const actions = [
        {
            key: 'createRide',
            icon: 'motorbike',
            label: 'Create Ride',
            onPress: () => navigation.navigate('CreateRide'),
        },
        {
            key: 'joinRide',
            icon: 'account-group',
            label: 'Join Ride',
            onPress: () => navigation.navigate('ExploreRides'),
        },
    ];
    return (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <Text>CreateRide</Text>
            <CommonMultiFAB actions={actions} />
        </View>
    );
}

const styles = StyleSheet.create({});