export async function getNews() {
  try {
    const apiKey = process.env.EXPO_PUBLIC_GNEWS_API_KEY;

    const query = encodeURIComponent(
      "OpenAI OR ChatGPT OR Anthropic OR Gemini OR Google AI"
    );

    const url = `https://gnews.io/api/v4/search?q=${query}&lang=en&max=10&apikey=${apiKey}`;

    console.log("API KEY vorhanden:", !!apiKey);
    console.log("Request URL:", url);

    const res = await fetch(url);
    const data = await res.json();

    console.log("GNews Response:", data);

    if (!res.ok) {
      console.error("GNews Fehler:", data);
      return [];
    }

    return data.articles || [];
  } catch (error) {
    console.error("Fehler beim Laden der News:", error);
    return [];
  }
}