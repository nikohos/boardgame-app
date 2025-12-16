import { View, Text, StyleSheet } from "react-native";
import { Game } from "../types/Game";

interface Props {
  game: Game;
}

export default function GameItem({ game }: Props) {
  return (
    <View style={styles.item}>
      <Text style={styles.title}>{game.name}</Text>
      {game.year && <Text>Year: {game.year}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 10,
    borderBottomWidth: 1,
  },
  title: {
    fontWeight: "bold",
  },
});
