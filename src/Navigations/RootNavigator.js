import React,{useContext} from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { View, Image, Text, TouchableOpacity } from 'react-native';
import { NAVIGATION_NAME } from '../AppData/NavigationName';
import Home from '../Layout/Home/Home';
import Splash from '../Layout/Splash/Splash';
import Login from '../Layout/Login/Login';
import SignUp from '../Layout/SignUp/SignUp';
import Otp from '../Layout/Otp/Otp';
import ForgetPassword from '../Layout/ForgetPassword/ForgetPassword';
import ChangePassword from '../Layout/ChangePassword/ChangePassword';
import Loader from '../Componets/Loader';
import Welcome from '../Layout/Welcome/Welcome';
import Onboarding from '../Layout/Onboarding/Onboarding';
import Explore from '../Layout/Explore/Explore';
import Setting from '../Layout/Setting/Setting';
import Chat from '../Layout/Chat/Chat';
import GroupRide from '../Layout/GroupRide/GroupRide';
import { AuthContext } from '../Utility/AuthProvider';
import Icon from 'react-native-vector-icons/FontAwesome';
import Profile from '../Layout/Profile/Profile';
import Helpsupport from '../Helpsupport/Helpsupport';
import { useSelector } from 'react-redux';
const { Screen, Navigator } = createNativeStackNavigator();

const Tab = createBottomTabNavigator();


const CustomTabBar = ({ state, descriptors, navigation }) => {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -5 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 10,
        backgroundColor: "#fff",
      }}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel || route.name;
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const iconSource = () => {
          switch (label) {
             case "Home":
              return isFocused
                ? require("../Assets/footer-icon/home-dark.png")
                : require("../Assets/footer-icon/home-white.png");
            case "Explore":
              return isFocused
                ? require("../Assets/footer-icon/explore-dark.png")
                : require("../Assets/footer-icon/explore-white.png");
            case "GroupRide":
              return isFocused
                ? require("../Assets/footer-icon/bike-dark.png")
                : require("../Assets/footer-icon/bike-white.png");
            case "Chat":
              return isFocused
                ? require("../Assets/footer-icon/chart-dark.png")
                : require("../Assets/footer-icon/chat-white.png");
            case "Settings":
              return isFocused
                ? require("../Assets/footer-icon/setting-dark.png")
                : require("../Assets/footer-icon/setting-dark.png");
            default:
              return null;
          }
        };

        const isMiddle = label === "GroupRide";

        return (
          <TouchableOpacity
            key={label}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={onPress}
            style={{
              alignItems: "center",
              justifyContent: "center",
              flex: 1,
              top: isMiddle ? -18 : 0,
            }}
          >
            <View
              style={{
                backgroundColor: isMiddle ? "#007BFF" : "transparent",
                padding: isMiddle ? 16 : 0,
                borderRadius: isMiddle ? 40 : 0,
              }}
            >
            {/* <Icon name={iconSource()} size={25} color="#000" />; */}
            <Image
                source={iconSource()}
                style={{
                  width: isMiddle ? 28 : 22,
                  height: isMiddle ? 28 : 22,
                  tintColor: isMiddle
                    ? "#fff"
                    : isFocused
                    ? "#007BFF"
                    : "#6C6C6C",
                }}
              />
              {/* <Image
                source={iconSource()}
                style={{
                  width: isMiddle ? 28 : 22,
                  height: isMiddle ? 28 : 22,
                  tintColor: isMiddle ? "#fff" : isFocused ? "#007BFF" : "#6C6C6C",
                }}
              /> */}
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};


const MainNavigator = () => (
  <Navigator initialRouteName={NAVIGATION_NAME.MENU}>
    <Screen
      name={NAVIGATION_NAME.SETTING}
      component={Setting}
      options={{ headerShown: false }}
    />
    <Screen
      name={NAVIGATION_NAME.PROFILE}
      component={Profile}
      options={{ headerShown: false }}
    />
    <Screen
      name={NAVIGATION_NAME.HELPSUPPORT}
      component={Helpsupport}
      options={{ headerShown: false }}
    />
  </Navigator>
);

const TabNavigator = () => {
  return (
 <Tab.Navigator
    screenOptions={{ headerShown: false }}
    initialRouteName={NAVIGATION_NAME.HOME}
    tabBar={(props) => <CustomTabBar {...props} />}
  >
    <Tab.Screen name="Home" component={Home} />
    <Tab.Screen name="Explore" component={Explore} />
    <Tab.Screen name="GroupRide" component={GroupRide} />
    <Tab.Screen name="Chat" component={Chat} />
    <Tab.Screen name="Settings" component={MainNavigator} />
    
  </Tab.Navigator>

  )
 
}

const AuthNavigator = () => (
  <Navigator initialRouteName={NAVIGATION_NAME.SPLASH}>
    <Screen
      name={NAVIGATION_NAME.SPLASH}
      component={Splash}
      options={{ headerShown: false }}
    />
    <Screen
      name={NAVIGATION_NAME.ONBOARDING}
      component={Onboarding}
      options={{ headerShown: false }}
    />
    <Screen
      name={NAVIGATION_NAME.WELCOME}
      component={Welcome}
      options={{ headerShown: false }}
    />

    <Screen
      name={NAVIGATION_NAME.LOGIN}
      component={Login}
      options={{ headerShown: false }}
    />
    <Screen
      name={NAVIGATION_NAME.SIGNUP}
      component={SignUp}
      options={{ headerShown: false }}
    />
    <Screen
      name={NAVIGATION_NAME.OTP}
      component={Otp}
      options={{ headerShown: false }}
    />
    <Screen
      name={NAVIGATION_NAME.FORGOTPASSWORD}
      component={ForgetPassword}
      options={{ headerShown: false }}
    />

    <Screen
      name={NAVIGATION_NAME.CHANGEPASSWORD}
      component={ChangePassword}
      options={{ headerShown: false }}
    />
    <Screen
      name={NAVIGATION_NAME.HOME}
      component={Home}
      options={{ headerShown: false }}
    />
     <Screen
      name={NAVIGATION_NAME.PROFILE}
      component={Profile}
      options={{ headerShown: false }}
    />
     
  </Navigator>
);

export const RootNavigator = () => {
  const isLoaggedIn= useSelector(state=>state.auth.isLoggedIn);
  console.log(isLoaggedIn,"<==isLoaggedIn in RootNavigator");

  if (isLoaggedIn) {
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignContent: 'center',
        alignItems: 'center',
        backgroundColor: 'red',
      }}>
      <Loader check={false} />
    </View>;
  }

  return isLoaggedIn ? <TabNavigator /> : <AuthNavigator />;
};
