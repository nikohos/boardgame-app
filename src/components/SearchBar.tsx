import { View, TextInput, Button, StyleSheet } from "react-native";
import { useState } from "react";

interface Props {
  onSearch: (text: string) => void;
}

export default function SearchBar({ onSearch }: Props) {
  const [text, setText] = useState("");

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search board games"
        value={text}
        onChangeText={setText}
        style={styles.input}
      />
      <Button title="Search" onPress={() => onSearch(text)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginBottom: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    padding: 8,
    marginRight: 8,
  },
});
