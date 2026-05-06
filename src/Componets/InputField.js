import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { TextInput } from 'react-native-paper';
import { REGULAR } from '../Utility/FontFamilies';
import { Controller } from 'react-hook-form';

const InputField = ({
  label,
  icon,
  control,
  name,
  rules = {},
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  style,
}) => {
  const [hidePassword, setHidePassword] = useState(secureTextEntry);

  return (
    <View style={styles.inputWrapper}>
      <Controller
        control={control}
        name={name}
        rules={rules}
        shouldUnregister={false}
        render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
          <>
            <TextInput
              mode="outlined"
              label={label}
              placeholder={placeholder}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              secureTextEntry={hidePassword}
              keyboardType={keyboardType}
              style={[styles.input, style]}
              outlineColor="#ccc"
              activeOutlineColor="#00053c"
              left={icon ? <TextInput.Icon icon={icon} color="#00053c" /> : null}
              right={
                secureTextEntry ? (
                  <TextInput.Icon
                    icon={hidePassword ? 'eye-off' : 'eye'}
                    color="#00053c"
                    onPress={() => setHidePassword(!hidePassword)}
                  />
                ) : null
              }
            />

            {error && (
              <Text style={styles.errorText}>
                {error.message}
              </Text>
            )}
          </>
        )}
      />
    </View>
  );
};

export default InputField;
const styles = StyleSheet.create({
  inputWrapper: {
    marginBottom: 16,
    width: '100%',
  },
  input: {
    backgroundColor: '#fff',
    fontFamily: REGULAR,
  },
  errorText: {
    color: 'red',
    marginTop: 4,
    fontSize: 12,
  },
});
