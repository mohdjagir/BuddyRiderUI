import { StyleSheet } from 'react-native';

const toastStyles = StyleSheet.create({
  toast: {
    position: 'absolute',
    bottom: 50,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: '70%',
    alignItems: 'center',
    elevation: 5,
    zIndex: 999,
  },
  text: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
  },
  success: {
    backgroundColor: '#2ecc71',
  },
  error: {
    backgroundColor: '#e74c3c',
  },
  warning: {
    backgroundColor: '#f39c12',
  },
});

export default toastStyles;
