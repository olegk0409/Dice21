import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ImageBackground,
  KeyboardAvoidingView,
  StatusBar,
  TouchableOpacity,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Settings from "./components/Settings";
import HowToPlay from "./components/HowToPlay";


const Home = () => {
  const [isSettingsVisible, setIsSettingsVisible] = useState(false);
  const [isHTPVisible, setIsHTPVisible] = useState(false);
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
          source={require("../assets/images/Home.png")}
          style={styles.background}
        >
          <View style={styles.container}>
            <TouchableOpacity onPress={() => router.replace('/game')}>
              <Image
                source={require('@/assets/images/buttons/play.png')}
                style={{width: 200, height: 89}}
              />
            </TouchableOpacity>

            <View style={{position: 'absolute', bottom: '5%', left: '5%', flexDirection: 'row', gap: 14}}>
              <TouchableOpacity onPress={() => setIsSettingsVisible(true)}>
                <Image
                  source={require('@/assets/images/buttons/settings.png')}
                  style={{width: 55, height: 50}}
                />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setIsHTPVisible(true)}>
                <Image
                  source={require('@/assets/images/buttons/howtoplay.png')}
                  style={{width: 53, height: 53}}
                />
              </TouchableOpacity>
            </View>
          </View>

          {isSettingsVisible && (
            <Settings setIsVisible={setIsSettingsVisible}/>
          )}

          {isHTPVisible && (
            <HowToPlay setIsVisible={setIsHTPVisible}/>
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
    alignItems: "flex-end",
    justifyContent: 'center',
    width: "100%",
  }
});

export default Home;
