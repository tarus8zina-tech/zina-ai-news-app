import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { getNews } from "../services/news";

type NewsItem = {
  title: string;
  source?: {
    name?: string;
  };
  publishedAt?: string;
  description?: string;
};

export default function HomeScreen() {
  const router = useRouter();
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNews = async () => {
      try {
        const data = await getNews();
        setNews(data || []);
      } catch (error) {
        console.error("Fehler beim Laden der News:", error);
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, []);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>Zina AI News</Text>
        <Text style={styles.title}>Dein tägliches KI-Briefing</Text>
        <Text style={styles.subtitle}>
          Relevante Entwicklungen aus der KI-Welt. Klar gefiltert, modern
          aufbereitet und ohne News-Chaos.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Live KI-News</Text>

        {loading ? (
          <View style={styles.loaderBox}>
            <ActivityIndicator size="large" color="#ffffff" />
            <Text style={styles.loaderText}>News werden geladen...</Text>
          </View>
        ) : news.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Keine News gefunden</Text>
            <Text style={styles.emptyText}>
              Prüfe deinen API-Key oder starte Expo einmal neu mit --clear.
            </Text>
          </View>
        ) : (
          news.map((item, index) => (
            <Pressable
              key={index}
              style={styles.newsCard}
              onPress={() =>
                router.push({
                  pathname: "/article",
                  params: {
                    title: item.title,
                    source: item.source?.name || "Unbekannte Quelle",
                    date: item.publishedAt
                      ? new Date(item.publishedAt).toLocaleDateString("de-DE")
                      : "Heute",
                    description:
                      item.description || "Keine Beschreibung verfügbar.",
                  },
                })
              }
            >
              <View style={styles.cardTopRow}>
                <Text style={styles.cardCategory}>AI News</Text>
                <Text style={styles.cardDate}>
                  {item.publishedAt
                    ? new Date(item.publishedAt).toLocaleDateString("de-DE")
                    : "Heute"}
                </Text>
              </View>

              <Text style={styles.cardTitle}>{item.title}</Text>

              <Text style={styles.cardSource}>
                {item.source?.name || "Unbekannte Quelle"}
              </Text>

              <Text style={styles.cardSummary}>
                {item.description || "Keine Beschreibung verfügbar."}
              </Text>
            </Pressable>
          ))
        )}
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
    paddingTop: 28,
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  header: {
    marginBottom: 28,
  },
  eyebrow: {
    color: "#7C8DB5",
    fontSize: 14,
    marginBottom: 8,
    fontWeight: "600",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 10,
  },
  subtitle: {
    color: "#94A3B8",
    fontSize: 16,
    lineHeight: 24,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 14,
  },
  loaderBox: {
    paddingVertical: 40,
    alignItems: "center",
  },
  loaderText: {
    color: "#AAB6CF",
    marginTop: 12,
    fontSize: 14,
  },
  emptyBox: {
    backgroundColor: "#0B1224",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#182235",
  },
  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  emptyText: {
    color: "#AAB6CF",
    fontSize: 14,
    lineHeight: 22,
  },
  newsCard: {
    backgroundColor: "#0B1224",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#182235",
    marginBottom: 14,
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  cardCategory: {
    color: "#8EA3C7",
    fontSize: 12,
    fontWeight: "600",
  },
  cardDate: {
    color: "#66758F",
    fontSize: 12,
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 28,
    marginBottom: 8,
  },
  cardSource: {
    color: "#7C8DB5",
    fontSize: 13,
    marginBottom: 10,
  },
  cardSummary: {
    color: "#AAB6CF",
    fontSize: 14,
    lineHeight: 22,
  },
});