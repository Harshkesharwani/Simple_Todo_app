import React from "react";

import { View, Text, StyleSheet, StatusBar } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F7FB" />

      <Text style={styles.title}>Welcome to My Todo App!</Text>

      <Text style={styles.subtitle}>Manage your daily tasks easily.</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Your first step starts here!</Text>

        <Text style={styles.cardDescription}>
          We are building a complete To-Do application using React Native.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    padding: 24,
    justifyContent: "center",
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 16,
    color: "#666666",
    marginBottom: 30,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 16,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#a81212",
  },

  cardDescription: {
    fontSize: 14,
    color: "#666666",
    lineHeight: 22,
  },
});
