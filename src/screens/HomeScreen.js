import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Image,
} from "react-native";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";

const API_KEY = "9d3695ec6e5a401eb9b60752252309";

export default function HomeScreen() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchWeather = async () => {
    try {
      const res = await axios.get(
        `http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=Jakarta&aqi=no`
      );
      setWeather(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching weather:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" color="#fff" style={{ flex: 1 }} />;
  }

  return (
    <LinearGradient
      colors={["#4facfe", "#00f2fe"]}
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.city}>{weather.location.name}</Text>
        <Image
          source={{ uri: "https:" + weather.current.condition.icon }}
          style={{ width: 100, height: 100 }}
        />
        <Text style={styles.temp}>{weather.current.temp_c}°C</Text>
        <Text style={styles.desc}>{weather.current.condition.text}</Text>

        {/* Info tambahan */}
        <View style={styles.details}>
          <Text style={styles.detailText}>💧 {weather.current.humidity}%</Text>
          <Text style={styles.detailText}>
            🌡️ Feels like {weather.current.feelslike_c}°C
          </Text>
          <Text style={styles.detailText}>
            🌬️ {weather.current.wind_kph} km/h
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  city: { fontSize: 32, fontWeight: "bold", color: "#fff" },
  temp: { fontSize: 60, fontWeight: "bold", color: "#fff", marginVertical: 10 },
  desc: { fontSize: 22, fontStyle: "italic", color: "#fff" },
  details: {
    marginTop: 15,
    alignItems: "center",
  },
  detailText: { fontSize: 18, color: "#fff", marginVertical: 2 },
});
