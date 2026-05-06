import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, Divider, TouchableRipple } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import * as colorCode from '../../Utility/Color';
import * as fontFamilies from '../../Utility/FontFamilies'
import * as TextContent from '../../Utility/TextContent';
export default function Welcome({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Back Button */}
      {/* <TouchableRipple onPress={() => navigation.goBack()} style={styles.backButton}>
        <Icon name="arrow-left" size={24} color="white" />
      </TouchableRipple> */}

      {/* Centered Content */}
      <View style={styles.inner}>
        <Text style={styles.title}>{TextContent.WELCOMERIDER}</Text>

        <Button
          mode="outlined"
          icon={() => <Icon name="facebook" size={20} color={colorCode.SKYBLUE} />}
          style={styles.socialButton}
          labelStyle={styles.socialLabel}
          onPress={() => console.log('Facebook Login')}
        >
         {TextContent.CONTINUEWITHFACEBOOK}
        </Button>

        <Button
          mode="outlined"
          icon={() => <Icon name="google" size={20} color={colorCode.RED} />}
          style={styles.socialButton}
          labelStyle={styles.socialLabel}
          onPress={() => console.log('Google Login')}
        >
          {TextContent.CONTINUEWITHGOOGLE}
        </Button>

        <View style={styles.dividerRow}>
          <Divider style={styles.divider} />
          <Text style={styles.orText}>{TextContent.OR}</Text>
          <Divider style={styles.divider} />
        </View>

        <Button
          mode="outlined"
          style={styles.passwordButton}
          labelStyle={styles.passwordLabel}
          onPress={() => navigation.navigate('Login')}
        >
          {TextContent.SIGNINWITHPASSWORD}
        </Button>

        <View style={styles.signupRow}>
          <Text style={styles.signupText}>{TextContent.DONTHAVEACCOUNT} </Text>
          <TouchableRipple onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.signupLink}>{TextContent.SIGNUP}</Text>
          </TouchableRipple>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colorCode.PRIMARY_COLOR,
    paddingHorizontal: 24,
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    padding: 8,
    zIndex: 1,
  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontFamily: fontFamilies.BOLD,
    color: colorCode.WHITE,
    marginBottom: 36,
  },
  socialButton: {
    borderColor: colorCode.YELLOW,
    borderWidth: 1,
    borderRadius: 12,
    width: '100%',
    marginBottom: 12,
  },
  socialLabel: {
    fontSize: 14,
    color: colorCode.WHITE,
    fontFamily: fontFamilies.REGULAR,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 30,
    width: '100%',
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colorCode.YELLOW,
  },
  orText: {
    marginHorizontal: 12,
    color: '#ffffffcc',
    fontFamily: fontFamilies.REGULAR,
    fontSize: 13,
  },
  passwordButton: {
    borderColor: colorCode.WHITE,
    borderWidth: 1,
    borderRadius: 50,
    width: '100%',
  },
  passwordLabel: {
    fontSize: 14,
    fontFamily: fontFamilies.BOLD,
    color: colorCode.WHITE,
  },
  signupRow: {
    flexDirection: 'row',
    marginTop: 24,
    alignItems: 'center',
  },
  signupText: {
    color: colorCode.LIGHTYELLOW,
    fontSize: 13,
    fontFamily: fontFamilies.REGULAR,
  },
  signupLink: {
    color: colorCode.WHITE,
    fontSize: 13,
    fontFamily: fontFamilies.BOLD,
    textDecorationLine: 'underline',
    marginLeft: 4,
  },
});
