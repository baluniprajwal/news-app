import { Linking, StyleSheet, Text, TouchableOpacity } from "react-native";

export default function NewsCard({ item }) {
  const handlePress = () => {
    if (item.url) {
      Linking.openURL(item.url);
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress}>
      <Text style={styles.cardTitle}>{item.title || "No title"}</Text>
      <Text style={styles.meta}>{item.author || "unknown"}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "#e5e5e5"
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6
  },
  meta: {
    fontSize: 12,
    color: "#666"
  }
});
