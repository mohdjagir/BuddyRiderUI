import React from 'react';
import { Provider } from 'react-redux';
import { store, persistor } from './src/Redux/Store';
import { RootNavigator } from './src/Navigations/RootNavigator';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AuthProvider from './src/Utility/AuthProvider';
import { Provider as PaperProvider } from 'react-native-paper';
import { ToastProvider } from './src/Shared/CustomToast/ToastContext';
import { PersistGate } from 'redux-persist/integration/react';
const App = () => {
    return (
        <SafeAreaProvider>
            <PaperProvider>
                <Provider store={store}>
                    <PersistGate loading={null} persistor={persistor}>
                        <AuthProvider>
                            <ToastProvider>
                                <NavigationContainer>
                                    <RootNavigator />
                                </NavigationContainer>
                            </ToastProvider>
                        </AuthProvider>
                    </PersistGate>
                </Provider>
            </PaperProvider>
        </SafeAreaProvider>
    );
};

export default App; 