import React from "react";
import {
  View,
  StyleSheet,
  ImageBackground,
  Text,
  KeyboardAvoidingView,
  StatusBar,
  TouchableOpacity,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const Onboarding = () => {
  const router = useRouter();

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
            <Text style={[styles.title, styles.textShadow]}>Welcome</Text>
            <Text style={styles.text}>
              Roll the Dice Tap the ROLL button to roll the dice. It will show a
              number from 1 to 6. Open a Card The card with the matching number
              will flip and reveal a reward — like an egg, chicken, or other
              collectible. Collect Points Each tile gives you a certain number
              of points. Your goal is to reach exactly 21 points.
            </Text>

            <TouchableOpacity
              style={{ position: "absolute", bottom: "5%", right: "5%" }}
              onPress={() => router.replace("/home")}
            >
              <Image
                source={require("@/assets/images/buttons/arrow-right.png")}
                style={{ width: 63, height: 52 }}
              />
            </TouchableOpacity>
          </View>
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
    alignItems: "center",
    paddingLeft: "10%",
    paddingRight: "20%",
    width: "100%",
  },
  title: {
    fontFamily: "Jaro",
    fontSize: 54,
    color: "#FFF",
    marginVertical: 70,
  },
  text: {
    fontFamily: "Jaro",
    fontSize: 26,
    color: "#FFF",
    textAlign: "center",
  },
  textShadow: {
    textShadowColor: "#FF9D00",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
});

export default Onboarding;
