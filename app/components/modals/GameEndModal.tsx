import React from "react";
import {
  Dimensions,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  ImageBackground,
} from "react-native";
import { BlurView } from "expo-blur";


const { width: screenWidth, height: screenHeight } = Dimensions.get("window");
const titleAspectRatio = 382 / 173;
const buttonAspectRatio = 198 / 58;

const GameEndModal = ({ setIsVisible, score, setScore, setDiceValue }) => {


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
          source={require('@/assets/images/game-over.png')}
          style={{width: screenWidth, height: screenWidth / titleAspectRatio}}
        />

        <View style={{width: 210, height: 60, backgroundColor: '#FEC31C', padding: 4, borderRadius: 20}}>
          <View style={{width: '100%', height: '100%', backgroundColor: '#FF9D00', borderRadius: 20, padding: 4}}>
            <View style={{width: '100%', height: '100%', backgroundColor: '#FEC31C', padding: 4, borderRadius: 20, alignItems: 'center', justifyContent: 'center'}}>
              <Text style={{fontFamily: 'Jaro', color: '#fff', fontSize: 26}}>Score: {score}</Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomContainer}>
          <TouchableOpacity onPress={handleRestart}>
            <Image
              source={require('@/assets/images/buttons/try-again.png')}
              style={{width: screenWidth * 0.6, height: screenWidth * 0.6 / buttonAspectRatio}}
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
    paddingTop: '55%',
    paddingBottom: '30%'
  },
  bottomContainer: {
    flexDirection: 'row',
    gap: 12
  }
});

export default GameEndModal;
