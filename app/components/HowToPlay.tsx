import React from "react";
import {
  Dimensions,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
} from "react-native";
import { BlurView } from "expo-blur";


const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

const HowToPlay = ({ setIsVisible }) => {

  return (
    <BlurView intensity={90} tint="dark" style={styles.fullView}>
      <View style={styles.container}>
        <View style={{width: '100%'}}>
          <TouchableOpacity onPress={() => setIsVisible(false)}>
            <Image
              source={require("@/assets/images/buttons/arrow-left.png")}
              style={{ width: 63, height: 52 }}
            />
          </TouchableOpacity>
        </View>

        <Text style={[styles.title, styles.textShadow]}>How To Play</Text>

        <Text style={styles.text}>
          Roll the Dice{'\n'}
          Tap the ROLL button to roll the dice. It will show a number from 1 to 6.{'\n\n'}
          Open a Card{'\n'}
          The card with the matching number will flip and reveal a reward — like an egg, chicken, or other collectible.{'\n\n'}
          Collect Points{'\n'}
          Each tile gives you a certain number of points. Your goal is to reach exactly 21 points.{'\n\n'}
          Choose: Stop or Risk{'\n'}
          After each roll, you can:{'\n'}
          COLLECT REWARD — claim your prize.{'\n'}
          ROLL AGAIN — take a risk and keep playing.{'\n\n'}
          Win or Burn{'\n'}
          If you reach exactly 21 — 🎉 You win!{'\n'}
          If you go over 21 — 🔥 Your chicken burns and the game ends!
        </Text>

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
    paddingHorizontal: 30,
    paddingTop: 67,
    paddingBottom: 48,
    gap: 20
  },
  textShadow: {
    textShadowColor: "#FF9D00",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  title: {
    fontFamily: "Jaro",
    fontSize: 54,
    color: "#fff",
  },
  text: {
    fontSize: 16,
    fontFamily: 'OS',
    color: '#fff'
  }
});

export default HowToPlay;
