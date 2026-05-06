import React, { useState } from "react";
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Image,
} from "react-native";
import { Text, ProgressBar } from "react-native-paper";
import { useForm } from "react-hook-form";

import InputField from "../../Componets/InputField";
import AppButton from "../../Componets/AppButton";
import * as colorCode from "../../Utility/Color";
import * as fontFamilies from "../../Utility/FontFamilies";
import * as TextContent from "../../Utility/TextContent";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../Redux/AuthSlice/Register";
import { CommonActions } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useToast } from "../../Shared/CustomToast/ToastContext";
import { SafeAreaView } from "react-native-safe-area-context";

const illustration = require("../../Assets/SplashImages/splash.png");

const SignUp = ({ navigation }) => {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const loaderState = useSelector(state => state.loaderState);
  const { control, handleSubmit, trigger } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
  });

  // 🔥 STEP VALIDATION ONLY
  const handleNext = async () => {
    let fields = [];

    if (step === 0) fields = ["firstName", "lastName"];
    if (step === 1) fields = ["email", "password"];

    const valid = await trigger(fields, { shouldFocus: true });
    if (!valid) return;

    setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  // 🔥 FINAL SUBMIT (ALL DATA WILL COME)
  const onSubmit = data => {
    console.log(data, "<==final form data");
    try {
      setLoading(true);
      dispatch(registerUser(data)).then(res => {
        console.log(res, "<==register response");
        if (!res.payload.includes("token")) {
          showToast(res.payload, "error");
          return;
        }
      });
      showToast("You have successfully registered", "success");
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Home' }],
        })
      );
    } catch (error) {
      setLoading(false);
      console.error("Error creating account:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/*Go back to login screen*/}
      
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          <Image source={illustration} style={styles.banner} resizeMode="contain" />

          <Text variant="titleLarge" style={styles.title}>
            {step === 0 && TextContent.CREATENEWACCOUNT}
            {step === 1 && TextContent.SECUREYOURACCOUNT}
          </Text>

          <ProgressBar
            progress={(step + 1) / 2}
            color="#00053c"
            style={styles.progress}
          />

          {/* 🔥 STEP 0 (KEPT MOUNTED) */}
          <View style={{ display: step === 0 ? "flex" : "none" }}>
            <InputField
              control={control}
              name="firstName"
              label={TextContent.FIRSTNAME}
              icon="account"
              rules={{ required: "First Name is required" }}
            />

            <InputField
              control={control}
              name="lastName"
              label={TextContent.LASTNAME}
              icon="account"
              rules={{ required: "Last Name is required" }}
            />
          </View>

          {/* 🔥 STEP 1 (KEPT MOUNTED) */}
          <View style={{ display: step === 1 ? "flex" : "none" }}>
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

            <InputField
              control={control}
              name="password"
              label="Password"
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
          </View>

          {/* BUTTONS */}
          <View style={styles.row}>
            {/* 🔥 STEP 0 */}
            {step === 0 && (
              <AppButton
                label={"Back To Login"}
                onPress={() => navigation.goBack()}
                // loading={loading}
                style={[styles.btn, styles.outlined]}
                labelStyle={{ color: "#00053c" }}
              />
            )}
            {step > 0 && (
              <AppButton
                label="Back"
                onPress={handleBack}
                loading={loading}
                style={[styles.btn, styles.outlined]}
                labelStyle={{ color: "#00053c" }}
              />
            )}

            {step < 1 && (
              <AppButton
                label="Next"
                onPress={handleNext}
                loading={loading}
                style={[styles.btn, styles.filled]}
              />
            )}

            {step === 1 && (
              <AppButton
                label="Submit"
                loading={loading}
                onPress={handleSubmit(onSubmit)}
                style={[styles.btn, styles.filled]}
              />
            )}
          </View>
        </View>
      </TouchableWithoutFeedback>

    </KeyboardAvoidingView>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colorCode.WHITE, }, inner: { flex: 1, padding: 24, justifyContent: "center", }, banner: { width: "100%", height: 300, marginBottom: 50, alignSelf: "center", }, title: { fontFamily: fontFamilies.BOLD, color: colorCode.PRIMARY_COLOR, marginBottom: 24, }, progress: { height: 8, borderRadius: 4, backgroundColor: colorCode.LIGHTGREY, marginBottom: 32, },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 16, },
  btn: { flex: 1, }, outlined: { marginRight: 8, backgroundColor: "transparent", borderWidth: 1, borderColor: colorCode.PRIMARY_COLOR, }, filled: { marginLeft: 8, },
});