import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Image, Dimensions, Text, TouchableOpacity } from 'react-native';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';
import AppButton from '../../Componets/AppButton';
import * as colorCode from '../../Utility/Color';
import * as fontFamilies from '../../Utility/FontFamilies'
import * as TextContent from '../../Utility/TextContent';
import { getItem, setItem } from '../../Utility/AsyncStorage';
const { width, height } = Dimensions.get('window');

const slides = [
  {
    image: require('../../Assets/SplashImages/splash.png'),
    title: TextContent.ONBOARDINGTITLE,
    subtitle: TextContent.ONBOARDINGSUBTITLE,
  },
  {
    image: require('../../Assets/SplashImages/splash.png'),
    title: TextContent.ONBOARDINGTITLE2,
    subtitle: TextContent.ONBOARDINGSUBTITLE2,
  },
  {
    image: require('../../Assets/SplashImages/splash.png'),
    title: TextContent.ONBOARDINGTITLE3,
    subtitle: TextContent.ONBOARDINGSUBTITLE3,
  },
];

export default function Onboarding({ navigation }) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  //check if user has onboarded before
  useEffect(() => {
    const checkOnboardingStatus = async () => {
      const hasOnboarded = await getItem('hasOnboarded');
      if (hasOnboarded) {
        navigation.replace('Welcome');
      }
    };
    checkOnboardingStatus();
  }, []);


  // Handle Next button press
  const next = () => {
    if (index < slides.length - 1) {
      setIndex(index + 1);
    } else {
      setItem('hasOnboarded', true);
      navigation.replace('Welcome');
    }
  };

  const skip = () => {
    setItem('hasOnboarded', true);
    navigation.replace('Welcome');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={skip} style={styles.skip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <Animated.View key={index} entering={FadeInRight} exiting={FadeOutLeft} style={styles.content}>
        <Image source={slide.image} style={styles.image} />

        <View style={styles.box}>
          <Text style={styles.title}>{slide.title}</Text>
          <Text style={styles.subtitle}>{slide.subtitle}</Text>

          <AppButton label="Next" onPress={next} style={styles.button} />

          <View style={styles.dots}>
            {slides.map((_, i) => (
              <View key={i} style={[styles.dot, index === i && styles.activeDot]} />
            ))}
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colorCode.WHITE,
    position: 'relative',
    paddingTop: 40,
  },
  skip: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 1,
  },
  skipText: {
    fontFamily: fontFamilies.REGULAR,
    fontSize: 14,
    color: colorCode.PRIMARY_COLOR,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: 1,
  },
  image: {
    width: width * 1,
    height: height * 0.60,
    resizeMode: 'contain',
  },
  box: {
    width: '100%',
    backgroundColor: colorCode.PRIMARY_COLOR,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
    marginTop: 20,
  },
  title: {
    fontFamily: fontFamilies.BOLD,
    fontSize: 20,
    color: colorCode.WHITE,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontFamily: fontFamilies.REGULAR,
    fontSize: 14,
    color: '#e0e0e0',
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    width: '70%',
    marginBottom: 24,
    backgroundColor: colorCode.SKYDARKBLUE,
    color: 'white'
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colorCode.DARKGREY,
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: colorCode.WHITE,
  },
});
