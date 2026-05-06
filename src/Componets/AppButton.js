import React from 'react';
import { Button, ActivityIndicator, Text } from 'react-native-paper';
import { StyleSheet, View } from 'react-native';
import * as colorCode from '../Utility/Color';
import * as fontFamilies from '../Utility/FontFamilies';

const AppButton = ({
  label,
  onPress,
  style,
  labelStyle,
  loading = false,
  loadingText = 'Please wait...', // ✅ default message
  loaderColor = '#fff',
  outlined = false,
  buttonBackgroundColor=null,
}) => {
  return (
    <Button
      mode="contained"
      onPress={onPress}
      style={[buttonBackgroundColor?buttonBackgroundColor:styles.button, style]}
      disabled={loading}
      contentStyle={styles.content}
      outlined={outlined}
    >
      {loading ? (
        <View style={styles.loaderRow}>
          <ActivityIndicator size="small" color={loaderColor} />
          <Text style={styles.loadingText}>{loadingText}</Text>
        </View>
      ) : (
        <Text style={[styles.label, labelStyle]}>{label}</Text>
      )}
    </Button>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: colorCode.PRIMARY_COLOR,
    borderRadius: 10,
  },
  content: {
    height: 40, // keeps height stable
  },
  loaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    fontFamily: fontFamilies.BOLD,
    fontSize: 16,
    color: '#fff',
  },
  loadingText: {
    marginLeft: 8,
    fontFamily: fontFamilies.BOLD,
    fontSize: 14,
    color: '#fff',
  },
});
