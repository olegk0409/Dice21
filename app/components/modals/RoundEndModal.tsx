import React, { useState } from "react";
import {
  Dimensions,
  StyleSheet,
  View,
  TouchableOpacity,
  Image,
  ImageBackground,
  Text
} from "react-native";
import { BlurView } from "expo-blur";
import ScoreIndicator from "../ScoreIndicator";


const { width: screenWidth, height: screenHeight } = Dimensions.get("window");
const cardAspectRatio = 92 / 108;
const leftButtonAspectRatio = 155 / 64;
const rightButtonAspectRatio = 151 / 64;

const RoundEndModal = ({ setIsVisible, score, setScore, cardFrontImage, cardValue, setDiceValue, setIsGameOver }) => {
  const [isDisabled, setIsDisabled]= useState(false);
  const [selected, setSelected] = useState(undefined);

  const onRollPress = () => {
    setDiceValue('?');
    setIsVisible(null);
  }

  const onCollectPress = () => {
    setIsVisible(null);
    setIsGameOver(true);
  }

  const onNumberPress = (num) => {
    setIsDisabled(true);
    setSelected(num);
    setScore(prev => prev + num);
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

        <ScoreIndicator score={score}/>

        <Image
          source={cardFrontImage}
          style={{width: screenWidth * 0.5, height: screenWidth * 0.5 / cardAspectRatio}}
        />

        {cardValue === 1 && (
          <View style={{flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around', paddingHorizontal: 20}}>
            {[1,2,3,4,5,6,7,8,9,10].map(val => (
              <TouchableOpacity key={val.toString() + val.toString() + val.toString()} onPress={() => onNumberPress(val)} disabled={isDisabled} style={[{marginVertical: 10}, selected === val ? styles.cardBorder : null]}>
                <ImageBackground
                  source={require('@/assets/images/plate.png')}
                  style={{width: screenWidth * 0.16, height: screenWidth * 0.16, alignItems: 'center', justifyContent: 'center'}}
                >
                  <Text style={[styles.text, styles.textShadow]}>{val}</Text>
                </ImageBackground>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={styles.bottomContainer}>
          <TouchableOpacity onPress={onRollPress}>
            <Image
              source={require('@/assets/images/buttons/roll-again.png')}
              style={{width: screenWidth * 0.4, height: screenWidth * 0.4 / leftButtonAspectRatio}}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={onCollectPress}>
            <Image
              source={require('@/assets/images/buttons/collect.png')}
              style={{width: screenWidth * 0.4, height: screenWidth * 0.4 / rightButtonAspectRatio}}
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
    paddingTop: 43,
    paddingBottom: '30%'
  },
  bottomContainer: {
    flexDirection: 'row',
    gap: 12
  },
  text: {
    fontFamily: 'Jaro',
    fontSize: 19,
    color: '#fff'
  },
  textShadow: {
    textShadowColor: "#FF9D00",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  cardBorder: {
    boxShadow: '0px 0px 5px 5px rgba(236, 144, 10, 0.9)',
  }
});

export default RoundEndModal;
