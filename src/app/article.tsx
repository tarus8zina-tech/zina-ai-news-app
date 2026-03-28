import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function ArticleScreen() {
  const params = useLocalSearchParams();

  const title = typeof params.title === "string" ? params.title : "Kein Titel";
  const source =
    typeof params.source === "string" ? params.source : "Unbekannte Quelle";
  const date = typeof params.date === "string" ? params.date : "Kein Datum";
  const description =
    typeof params.description === "string"
      ? params.description
      : "Keine Beschreibung verfügbar.";

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.badge}>Artikelansicht</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.meta}>
        {source} • {date}
      </Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Zusammenfassung</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Warum ist das wichtig?</Text>
        <Text style={styles.description}>
          Dieser Bereich wird als Nächstes mit einer intelligenteren Bewertung
          und später mit KI-Zusammenfassungen ausgebaut.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#050B18",
  },
  content: {
    padding: 20,
    paddingBottom: 60,
  },
  badge: {
    color: "#7C8DB5",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 10,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "700",
    lineHeight: 40,
    marginBottom: 12,
  },
  meta: {
    color: "#8FA0BE",
    fontSize: 14,
    marginBottom: 24,
  },
  card: {
    backgroundColor: "#0B1224",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#182235",
    marginBottom: 16,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },
  description: {
    color: "#AAB6CF",
    fontSize: 15,
    lineHeight: 24,
  },
});