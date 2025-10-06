import { StyleSheet, Text, View } from "react-native";
import Title from "../components/Title";

function GameSceen() {
  return (
    <View style={styles.screen}>
      <Title>Opponent's Guess</Title>
      {/* GUESS */}
      <View>
        <Text>Higher or Lower?</Text>
        {/* + - */}
      </View>
      <View>LOG ROUNDS</View>
    </View>
  );
}

export default GameSceen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 24,
  },
});
