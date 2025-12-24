import React from "react";
import {
  Dimensions,
  StyleSheet,
  View,
  TouchableOpacity,
  Image,
  ImageBackground,
} from "react-native";
import { BlurView } from "expo-blur";


const { width: screenWidth, height: screenHeight } = Dimensions.get("window");
const titleAspectRatio = 360 / 449;
const buttonAspectRatio = 198 / 58;

const GameWinModal = ({ setIsVisible, setScore, setDiceValue }) => {


  const handleRestart = () => {
    setDiceValue('?');
    setIsVisible(false);
    setScore(0);
  }
  
  return (
    <BlurView intensity={90} tint="dark" style={styles.fullView}>
      <View style={styles.container}>
        <ImageBackground
          source={require('@/assets/images/shining.png')}
          style={{width: screenWidth * 3, height: screenHeight, position: 'absolute'}}
          resizeMode="cover"
        >
        </ImageBackground>

        <Image
          source={require('@/assets/images/you-win.png')}
          style={{width: screenWidth, height: screenWidth / titleAspectRatio}}
        />

        <View style={styles.bottomContainer}>
          <TouchableOpacity onPress={handleRestart}>
            <Image
              source={require('@/assets/images/buttons/try-again.png')}
              style={{width: screenWidth * 0.5, height: screenWidth * 0.5 / buttonAspectRatio}}
            />
          </TouchableOpacity>
        </View>
      </View>
    </BlurView>
  );
};

const styles = StyleSheet.create({
  fullView: {
    position: "absolute",
    top: 0,
    left: 0,
    width: screenWidth,
    height: screenHeight,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: 'space-between',
    paddingTop: '20%',
    paddingBottom: '30%'
  },
  bottomContainer: {
    flexDirection: 'row',
    gap: 12
  }
});

export default GameWinModal;
