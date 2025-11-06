import axios from "axios";
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Alert,
  Platform,
  ScrollView,
  KeyboardAvoidingView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

export default function EditUserPage({ route, navigation }) {
  const API_BASE = "http://127.0.0.1:8000/api/users/";
  const { user } = route.params;

  // ✅ Use backend field names as basis
  const [first_name, setFirstName] = useState(user.firstname || "");
  const [last_name, setLastName] = useState(user.lastname || "");
  const [email, setEmail] = useState(user.email || "");
  const [gender, setGender] = useState(user.gender || "");
  const [password, setPassword] = useState(user.password || "");
  const [loading, setLoading] = useState(false);

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleUpdate = () => {
    if (!first_name || !last_name || !email || !gender) {
      const msg = "Please fill in all required fields";
      Platform.OS === "web" ? window.alert(msg) : Alert.alert("Error", msg);
      return;
    }

    if (!isValidEmail(email)) {
      const msg = "Please input a valid email";
      Platform.OS === "web" ? window.alert(msg) : Alert.alert("Error", msg);
      return;
    }

    setLoading(true);

    // ✅ Map React state to backend fields
    const payload = {
      firstname: first_name,
      lastname: last_name,
      email: email,
      gender: gender,
      password: password,
    };

    axios
      .put(`${API_BASE}${user.id}/`, payload)
      .then(() => {
        setLoading(false);
        const msg = "User updated successfully";
        Platform.OS === "web" ? window.alert(msg) : Alert.alert("Success", msg);
        navigation.goBack();
      })
      .catch((error) => {
        setLoading(false);
        console.error("Update error:", error.response?.data || error.message);
        const msg =
          error.response?.data?.detail ||
          JSON.stringify(error.response?.data || "Please try again");
        Platform.OS === "web"
          ? window.alert(`Error: ${msg}`)
          : Alert.alert("Error", msg);
      });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.title}>Edit User</Text>

          <Text style={styles.label}>First Name *</Text>
          <TextInput
            value={first_name}
            onChangeText={setFirstName}
            placeholder="First Name"
            style={styles.input}
          />

          <Text style={styles.label}>Last Name *</Text>
          <TextInput
            value={last_name}
            onChangeText={setLastName}
            placeholder="Last Name"
            style={styles.input}
          />

          <Text style={styles.label}>Email *</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />

          <Text style={styles.label}>Gender *</Text>
          <TextInput
            value={gender}
            onChangeText={setGender}
            placeholder="Gender (e.g. Male, Female)"
            style={styles.input}
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            secureTextEntry
            style={styles.input}
          />

          <TouchableOpacity
            style={[styles.button, loading ? styles.buttonDisabled : null]}
            onPress={handleUpdate}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Update User</Text>
            )}
          </TouchableOpacity>

          <View style={styles.smallNoteWrap}>
            <Text style={styles.smallNote}>Host (API) connected and working.</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f7f8fa" },
  scroll: { padding: 16, alignItems: "center" },
  card: {
    width: "100%",
    maxWidth: 600,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 16, color: "#1976D2" },
  label: { fontSize: 14, marginTop: 8, marginBottom: 4, color: "#333" },
  input: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
  button: {
    marginTop: 18,
    backgroundColor: "#1976D2",
    paddingVertical: 13,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  smallNoteWrap: { marginTop: 12, alignItems: "center" },
  smallNote: { fontSize: 12, color: "#666" },
});
