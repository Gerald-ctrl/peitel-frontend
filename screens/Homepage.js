import * as React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Homepage({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to my App</Text>

      <View style={styles.buttonWrapper}>
        <TouchableOpacity
          style={styles.buttonPrimary}
          onPress={() => navigation.navigate("Registration")}
        >
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.buttonPrimary, { backgroundColor: "#555" }]}
          onPress={() => navigation.navigate("UserList")}
        >
          <Text style={styles.buttonText}>View All Users</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f6f8",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1976D2",
    marginBottom: 40,
  },
  buttonWrapper: {
    width: "100%",
    maxWidth: 300,
    gap: 16,
  },
  buttonPrimary: {
    backgroundColor: "#1976D2",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
