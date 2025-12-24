import React, { useEffect, useRef, useState } from "react";
import {
  View,
  StyleSheet,
  ImageBackground,
  Text,
  KeyboardAvoidingView,
  StatusBar,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import LottieView from "lottie-react-native";
import { cardImages, diceImages, generateRandomId } from "@/utils/vars";
import ScoreIndicator from "./components/ScoreIndicator";
import RoundEndModal from "./components/modals/RoundEndModal";
import GameEndModal from "./components/modals/GameEndModal";
import GameWinModal from "./components/modals/GameWinModal";
import useMusic from "./hooks/useMusic";
import useClickSound from "./hooks/useClickSound";

const manholeAspectRatio = 286 / 336;
const { width: screenWidth, height: screenHeight } = Dimensions.get("window");


const Game = () => {
  const [score, setScore] = useState(0);
  const [diceValue, setDiceValue] = useState<number | string>('?');
  const [isAnimationFinished, setIsAnimationFinished] = useState(true);
  const [cardFront, setCardFront] = useState(null);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isGameWon, setIsGameWon] = useState(false);
  const router = useRouter();
  const animationRef = useRef<LottieView>(null);
  useMusic();
  const playSound = useClickSound();

  useEffect(() => {
    if (score === 21) {
      setTimeout(() => {
        setCardFront(null);
        setIsGameWon(true);
      }, 1000)
    }
    if (score > 21) {
      setTimeout(() => {
        setCardFront(null);
        setIsGameOver(true);
      }, 1000)
    }
  }, [score])

  const generateValueInScope = (numb) => {
    return Math.floor(Math.random() * numb + 1);
  }

  const handlePress = () => {
    playSound();
    setIsAnimationFinished(false);
    setTimeout(() => animationRef.current?.play(), 100)
  };

  const handleFinishAnimation = () => {
    setDiceValue(generateValueInScope(6));
    setIsAnimationFinished(true);
  }

  const handleCardPress = () => {
    const cardId = generateValueInScope(11);
    setCardFront({value: cardId, uri: cardImages[cardId]});
    setScore(prev => prev + (cardId === 1 ? 0 : cardId))
  }

  return (
    <SafeAreaView style={styles.safeContainer}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={"padding"}
        keyboardVerticalOffset={0}
      >
        <StatusBar
          hidden={true}
          backgroundColor="#000"
          barStyle="light-content"
        />
        <ImageBackground
          source={require("../assets/images/Onboarding.png")}
          style={styles.background}
        >
          <View style={styles.container}>
            <View style={styles.topContainer}>
              <TouchableOpacity onPress={() => router.replace('/home')}>
                <Image
                  source={require('@/assets/images/buttons/arrow-left.png')}
                  style={{width: 63, height: 52}}
                />
              </TouchableOpacity>

              <ScoreIndicator score={score}/>
            </View>

            <View style={styles.itemsContainer}>
              {[1,2,3,4,5,6].map(number => (
                <TouchableOpacity key={number.toString() + number.toString() + number.toString()} style={[diceValue === number && styles.cardShining]} disabled={diceValue !== number} onPress={handleCardPress}>
                  <ImageBackground
                    source={require('@/assets/images/manhole.png')}
                    style={{width: screenWidth * 0.25, height: screenWidth * 0.25 / manholeAspectRatio, alignItems: 'center', justifyContent: 'center'}}
                  >
                    <Text style={styles.numbers}>{number}</Text>
                  </ImageBackground>
                </TouchableOpacity>
              ))}
            </View>

            <View style={{ alignItems: 'center', justifyContent: 'center', width: 140, height: 140 }}>
                {isAnimationFinished ? (
                  <Image
                    source={diceImages[diceValue]}
                    style={{ width: 80, height: 80 }}
                  />
                ) : (
                  <LottieView
                    ref={animationRef}
                    source={require('@/assets/animations/Animation-dice.json')}
                    style={{ width: 140, height: 140 }}
                    loop={false}
                    autoPlay={false}
                    onAnimationFinish={handleFinishAnimation}
                  />
                )}
            </View>

            <TouchableOpacity onPress={handlePress}>
              <Image
                source={require('@/assets/images/buttons/roll.png')}
                style={{width: 137, height: 66}}
              />
            </TouchableOpacity>

          </View>

          {!!cardFront && (
            <RoundEndModal setIsVisible={setCardFront} score={score} setScore={setScore} cardFrontImage={cardFront.uri} cardValue={cardFront.value} setDiceValue={setDiceValue} setIsGameOver={setIsGameOver}/>
          )}

          {isGameOver && (
            <GameEndModal setIsVisible={setIsGameOver} score={score} setScore={setScore} setDiceValue={setDiceValue}/>
          )}

          {isGameWon && (
            <GameWinModal setIsVisible={setIsGameWon} setScore={setScore} setDiceValue={setDiceValue} />
          )}
        </ImageBackground>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: "#000",
  },
  keyboardContainer: {
    flex: 1,
  },
  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    width: '100%',
    alignItems: "center",
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 46
  },
  topContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 14,
  },
  numbers: {
    fontFamily: 'Jaro',
    fontSize: 20,
    color: '#fff'
  },
  cardShining: {
    boxShadow: '0px 0px 30px 10px rgba(255, 215, 0, 0.5)',
    borderRadius: 30
  }
});

export default Game;
