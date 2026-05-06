import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Image,
  SafeAreaView
} from 'react-native';
import { Text, TouchableRipple } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import InputField from '../../Componets/InputField';
import AppButton from '../../Componets/AppButton';
import * as colorCode from '../../Utility/Color';
import * as fontFamilies from '../../Utility/FontFamilies';
import * as TextContent from '../../Utility/TextContent';
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from 'react-redux';
import { forgetPassword } from '../../Redux/AuthSlice/ForgotPassword';
import { useToast } from '../../Shared/CustomToast/ToastContext';
import { resetPassword } from '../../Redux/AuthSlice/ResetPassword';
const resetIllustration = require("../../Assets/forgotpassword/forgot.jpg");

/**
 * Forgot Password Flow (separate screen)
 * Step‑0: Ask user for email ➜ Continue
 * Step‑1: Show illustration + let user set new & confirm password ➜ Submit
 */
const ForgetPassword = ({ navigation }) => {
  const [step, setStep] = useState(0);
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const forgetPasswordReducer = useSelector(state => state.forgetPassword);
  const resetPasswordReducer = useSelector(state => state.resetPassword);

  // react hook form setup (not fully utilized here but can be expanded)
  const { control, handleSubmit, trigger, watch, getValues } = useForm({
    defaultValues: {
      password: "",
      confirmPassword: "",
      email: "",
    },
    shouldUnregister: false,
  });

  const password = watch("password");
  const email = watch("email");

  const handleContinue = async () => {
    let fields = [];

    if (step === 0) fields = ["email"];

    const valid = await trigger(fields, { shouldFocus: true });
    if (!valid) return;
    console.log("OTP verified for email:", email);
    handleForgotPassword();
    // setStep(step + 1);
  };

  //continue after otp validation
  const handleNext = async () => {
    let fields = [];
    if (step === 1) fields = ["otp"];

    const valid = await trigger(fields, { shouldFocus: true });
    if (!valid) return;

    setStep(step + 1);
    //get values and verify otp with backend here

  };

  //

  const handleForgotPassword = async () => {
    //dispatch forget password action
    try {
      dispatch(forgetPassword({ email })).then(res => {
        if (res.payload.statusCode === 200) {
          console.log(res.payload.message, "<==forgot password success message")
          // setStep(1); //move to next step
          showToast(res.payload.message, 'success');
          setStep(step + 1);
        } else {
          showToast(res.payload.message, 'error');
        }
      });

    } catch (err) {
      showToast('Forgot Password Failed. Please try again.', 'error');
      console.log(err, "<==forgot password error");
    }
  };


  //handle back button press
  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  //final submit handler
  const handleFinalSubmit = (data) => {
    const formData = getValues()
    console.log(formData, "<==final form data");
    try {
      //dispatch reset password action here
      dispatch(resetPassword({ email: email, newPassword: formData.password, otp: formData.otp })).then(res => {
        console.log(res.payload, "<==reset password response");
        if (res.payload.statusCode === 200) {
          showToast(res.payload.message, 'success');
          navigation.navigate("Login");
        } else {
          showToast(res.payload.message, 'error');
        }
      });
      // navigate to login screen
      // navigation.navigate("Login");
      // TODO: call backend & navigate away
    } catch (err) {
      showToast('Reset Password Failed. Please try again.', 'error');
      console.log(err, "<==reset password error");
    }
  };
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <SafeAreaView onPress={() => navigation.goBack()} style={styles.backButton}>
        <Icon name="arrow-left" size={24} color="black" />
      </SafeAreaView>

      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>

          <View style={step == 0 ? { display: 'block' } : { display: 'none' }}>
            <Image
              source={resetIllustration}
              style={styles.banner}
              resizeMode="contain"
            />
            <Text style={styles.subtitle}>{TextContent.ENTERYOUREMAIL}</Text>
            <Text style={styles.title}>{TextContent.FORGOTPASSWORD}</Text>
            <InputField
              control={control}
              name="email"
              label="Email"
              icon="email"
              keyboardType="email-address"
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Invalid email address",
                },
              }}
            />
            <View style={styles.row}>
              <AppButton
                label="Back to Login"
                onPress={() => navigation.goBack()}
                // loading={forgetPasswordReducer.loading}
                style={[styles.btn, styles.outlined]}
                labelStyle={{ color: colorCode.PRIMARY_COLOR }}
              />
              <AppButton
                label="Continue"
                onPress={handleContinue}
                style={[styles.btn, styles.filled]}
                // loading={forgetPasswordReducer.loading}
              />
            </View>

            {/* <AppButton label="Continue" onPress={handleContinue} /> */}
          </View>
          <View style={step == 1 ? { display: 'block' } : { display: 'none' }}>
            <Image
              source={resetIllustration}
              style={styles.banner}
              resizeMode="contain"
            />
            <Text style={styles.subtitle}>{TextContent.OTP}</Text>
            <InputField
              control={control}
              name="otp"
              label="OTP"
              icon="lock"
              keyboardType="number-pad"
              rules={{
                required: "OTP is required",
                minLength: {
                  value: 6,
                  message: "OTP must be 6 digits",
                },
                maxLength: {
                  value: 6,
                  message: "OTP must be 6 digits",
                },
              }}
            />
            <View style={styles.row}>

              {step < 2 && (
                <AppButton
                  label="Validate OTP"
                  onPress={handleNext}
                  // loading={loading}
                  style={[styles.btn, styles.filled]}
                />
              )}
            </View>

          </View>


          <View style={step == 2 ? { display: 'block' } : { display: 'none' }}>
            {/* Illustration on top for create-new-password screen */}
            <Image
              source={resetIllustration}
              style={styles.banner}
              resizeMode="contain"
            />
            <Text style={styles.caption}>{TextContent.FORGOTPASSWORD}</Text>
            <Text style={styles.title}>{TextContent.CREATENEWPASSWORD}</Text>

            <InputField
              control={control}
              name="password"
              label={TextContent.NEWPASSWORD}
              icon="lock"
              secureTextEntry
              rules={{
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters",
                },
              }}
            />
            <InputField
              control={control}
              name="confirmPassword"
              label={TextContent.CONFIRMPASSWORD}
              icon="lock"
              secureTextEntry
              rules={{
                required: "Confirm password is required",
                validate: value =>
                  value === password || "Passwords do not match",
              }}
            />

            <AppButton
              label={TextContent.SUBMIT}
              onPress={handleSubmit(handleFinalSubmit)}
              // style={[styles.btn, styles.filled]}
              loading={resetPasswordReducer.loading}
            // labelStyle={{ color: "#00053c" }}
            />
          </View>

        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colorCode.WHITE,
  },
  btn: { flex: 1, },
  outlined: { marginRight: 8, backgroundColor: "transparent", borderWidth: 1, borderColor: colorCode.PRIMARY_COLOR },
  filled: { marginLeft: 8 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 16, },
  inner: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  banner: {
    width: "100%",
    height: 200,
    marginBottom: 24,
    alignSelf: "center",
  },
  title: {
    fontFamily: fontFamilies.BOLD,
    fontSize: 24,
    color: colorCode.PRIMARY_COLOR,
    marginBottom: 20,
  },
  subtitle: {
    fontFamily: fontFamilies.BOLD,
    fontSize: 18,
    color: colorCode.PRIMARY_COLOR,
    marginBottom: 16,
  },
  caption: {
    fontFamily: fontFamilies.REGULAR,
    fontSize: 16,
    color: colorCode.PRIMARY_COLOR,
    marginBottom: 8,
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    padding: 8,
    zIndex: 1,
  },
});

export default ForgetPassword;