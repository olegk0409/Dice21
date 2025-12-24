import React from "react";
import { ImageBackground, View, Text } from "react-native";

const ScoreIndicator = ({score}) => {
  return (
    <View>
      <ImageBackground
        source={require("@/assets/images/stats.png")}
        style={{
          width: 65,
          height: 76,
          alignItems: "center",
          justifyContent: "flex-end",
          paddingBottom: 4,
        }}
      >
        <Text style={{ fontFamily: "Jaro", color: "#fff", fontSize: 14 }}>
          {score} / 21
        </Text>
      </ImageBackground>
    </View>
  );
};

export default ScoreIndicator;
