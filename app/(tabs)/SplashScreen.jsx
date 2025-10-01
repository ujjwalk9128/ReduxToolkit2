import React from 'react';
import { Image, View, Text, StyleSheet, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomButton from './CustomButton';

const SplashScreen = () => {
  const navigation = useNavigation();

  const handlePress = () => {
    navigation.navigate('CreatePost');
  };

  return (
    <ImageBackground
      source={require('./backgroundImage.png')}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.container}>
        {/* Logo and text section */}
        <View style={styles.childContainer}>
          <Image source={require('./DmoLogo.png')} style={styles.logo} />
          <Text style={styles.text}>Hire Smarter, Faster...</Text>
           <Text style={styles.text}>Lets Explore How we Use Redux ToolKit</Text>
            <Text style={styles.text}> ACCESS DATA FROM API </Text>

        </View>

        {/* Button section */}
        <View style={styles.buttonContainer}>
          <CustomButton title="NEXT" onPress={handlePress} />
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 2,
    justifyContent: 'space-between', // Pushes button to bottom
    alignItems: 'center',
  },
  childContainer: {
    marginTop: 100,
    alignItems: 'center',
  },
  logo: {
    width: 300,
    height: 140,
    resizeMode: 'contain',
  },
  text: {
    fontSize: 20,
    fontWeight: '800',
    color: 'white',
   // marginTop: 2,
  },
  buttonContainer: {
    width: '100%',
    paddingBottom: 20,
  },
});

export default SplashScreen;
