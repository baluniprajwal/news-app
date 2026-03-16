import { FlatList, StyleSheet } from "react-native";
import NewsCard from "./NewsCard";

export default function NewsList({ news }) {
  return (
    <FlatList
      data={news}
      keyExtractor={(item) => String(item.objectID)}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => <NewsCard item={item} />}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 12,
    gap: 10
  }
});
