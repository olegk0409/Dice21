import React, { useState } from "react";
import {
  Dimensions,
  ImageBackground,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
} from "react-native";
import { BlurView } from "expo-blur";
import Toggler from "./Toggler";
import WebView from 'react-native-webview';


const { width: screenWidth, height: screenHeight } = Dimensions.get("window");
const manholeAspectRatio = 286 / 336;

const Settings = ({ setIsVisible }) => {
  const [isWebViewVisible, setIsWebViewVisible] = useState(false);

  if (isWebViewVisible) {
    return (
      <View style={{ width: "100%", height: "100%", position: "relative" }}>
        <TouchableOpacity
          onPress={() => setIsWebViewVisible(false)}
          style={{
            position: "absolute",
            top: "2.5%",
            right: "6%",
            zIndex: 10,
            width: 60,
            height: 35,
            backgroundColor: "#1B1B1B",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 20,
          }}
        >
          <Text style={{ color: "white" }}>Close</Text>
        </TouchableOpacity>

        <View style={{ flex: 1, backgroundColor: "white", paddingTop: "5%" }}>
          <WebView
            source={{ uri: "https://propertysyncer.icu/dice21-policy" }}
            style={{ flex: 1 }}
          />
        </View>
      </View>
    );
  }

  return (
    <BlurView intensity={90} tint="dark" style={styles.fullView}>
      <View style={styles.container}>
        <ImageBackground
          source={require("@/assets/images/manhole.png")}
          style={styles.imageBg}
        >
          <Text style={[styles.title, styles.textShadow, styles.transformTop]}>
            Settings
          </Text>

          <View style={{ gap: 17, alignItems: "center" }}>
            <Text style={styles.togglerText}>Music</Text>
            <Toggler />
          </View>

          <View style={{ gap: 17, alignItems: "center" }}>
            <TouchableOpacity onPress={() => setIsWebViewVisible(true)}>
              <Text style={styles.buttonText}>Privacy Policy</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setIsWebViewVisible(true)}>
              <Text style={styles.buttonText}>Terms and Conditions</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>

        <TouchableOpacity onPress={() => setIsVisible(false)}>
          <Image
            source={require("@/assets/images/buttons/arrow-left.png")}
            style={{ width: 63, height: 52 }}
          />
        </TouchableOpacity>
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
    justifyContent: "center",
    gap: 70,
  },
  imageBg: {
    width: screenWidth * 0.8,
    height: (screenWidth * 0.8) / manholeAspectRatio,
    alignItems: "center",
    gap: "15%",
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
  transformTop: {
    transform: [{ translateY: "-30%" }],
  },
  buttonText: {
    fontFamily: "Jaro",
    color: "#F99B2D",
    fontSize: 16,
  },
  togglerText: {
    fontFamily: "Jaro",
    color: "#F99B2D",
    fontSize: 26,
  },
});

export default Settings;
