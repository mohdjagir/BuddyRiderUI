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
export default function Login({ navigation }) {
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const { loading, error } = useSelector(state => state.auth);
  const [remember, setRemember] = useState(false);
  const { onLogin } = useContext(AuthContext);
  const [requestPayload, setRequestPayload] = useState({
    email: '',
    password: '',
  });

  const { control, handleSubmit } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });


  const onSubmit = data => {
    console.log(data, '<==form data');
    try {
      dispatch(loginUser(data)).then(res => {

        if (!res.payload.includes('token')) {
          showToast(res.payload, 'error');
          return
        }
        showToast("You have successfully registered", "success");
        setTimeout(() => {

          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: 'Home' }],
            })
          );

        }, 1000);


        // onLogin(res.payload);
      });
    } catch (err) {
      console.log(err, '<==login error');
      showToast('Login Failed. Please try again.', 'error');
    }
  }


  return (
    <KeyboardAvoidingView
      style={styles.wrapper}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Image
          source={require('../../Assets/SplashImages/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.logoText}>{TextContent.LOGOTEXT}</Text>

        {/* ✅ Reusable InputField used here */}
        <InputField
          control={control}
          name="email"
          label="Email"
          icon="email"
          keyboardType="email-address"
          rules={{
            required: 'Email is required',
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: 'Invalid email address',
            },
          }}

        />

        <InputField
          control={control}
          name="password"
          label="Password"
          icon="lock"
          secureTextEntry
          rules={{
            required: 'Password is required',
            minLength: {
              value: 6,
              message: 'Minimum 6 characters',
            },
          }}
        />
        {/* <InputField
          label={TextContent.LOGINPASSWORD}
          value={password}
          onChangeText={onChangeHandler}
          icon="lock"
          secureTextEntry={true}
        /> */}

        <View style={styles.row}>

          <TouchableOpacity style={{ marginLeft: 'auto' }}>
            <Text style={styles.forgotText} onPress={() => navigation.navigate('ForgetPassword')}>{TextContent.FORGOTPASSWORD}</Text>
          </TouchableOpacity>
        </View>

        {/* <View style={styles.socialRow}>
          <Button
            mode="outlined"
            icon={() => <Icon name="google" size={18} color="#00053c" />}
            style={styles.socialButton}
            labelStyle={styles.socialLabel}
          >
            {TextContent.GOOGLE}
          </Button>

          <Button
            mode="outlined"
            icon={() => <Icon name="facebook" size={18} color="#1877F2" />}
            style={styles.socialButton}
            labelStyle={styles.socialLabel}
          >
            {TextContent.FACEBOOK}
          </Button>
        </View> */}



      
        <AppButton 
          label={TextContent.SIGNIN}
          style={styles.signInBtn}
          labelStyle={styles.signInLabel}
          onPress={handleSubmit(onSubmit)}
          loading={loading}
          loadingText="Signing In..."
        />
        <AppButton
          label={TextContent.CREATEACCOUNT}
          style={styles.createBtn}
          labelStyle={styles.createLabel}
          onPress={() => navigation.navigate('SignUp')}
          buttonBackgroundColor={{ backgroundColor: colorCode.WHITE, borderRadius: 10,borderColor:colorCode.PRIMARY_COLOR, borderWidth: 0.5 }}
          outlined={true}
        />
       
      </ScrollView>
      {/* <LogoLoader /> */}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: colorCode.WHITE,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    // paddingVertical: 36,
  },
  logo: {
    width: 200,
    height: 150,
    alignSelf: 'center',
    marginBottom: 8,
  },
  logoText: {
    fontSize: 24,
    textAlign: 'center',
    fontFamily: fontFamilies.BOLD,
    color: colorCode.PRIMARY_COLOR,
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  rememberText: {
    fontFamily: fontFamilies.REGULAR,
    // color: colorCode.PRIMARY_COLOR,
  },
  forgotText: {
    // color: colorCode.PRIMARY_COLOR,
    fontFamily: fontFamilies.REGULAR,
    textDecorationLine: 'underline',
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  socialButton: {
    flex: 0.48,
    // borderColor: colorCode.PRIMARY_COLOR,
    borderRadius: 30,
  },
  socialLabel: {
    fontFamily: fontFamilies.BOLD,
    color: colorCode.PRIMARY_COLOR,
  },
  createBtn: {
    borderColor: colorCode.PRIMARY_COLOR,
    borderRadius: 6,

  },
  createLabel: {
    color: colorCode.PRIMARY_COLOR,
    fontFamily: fontFamilies.BOLD,
  },
  signInBtn: {
    backgroundColor: colorCode.PRIMARY_COLOR,
    borderRadius: 6,
    marginBottom: 16,
  },
  signInLabel: {
    color: colorCode.WHITE,
    fontFamily: fontFamilies.BOLD,
  },
});