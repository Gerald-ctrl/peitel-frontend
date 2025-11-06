import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  Platform,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import axios from "axios";

export default function ReviewPage({ route, navigation }) {
  const { formData } = route.params;
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const payload = {
        firstname: formData.first_name,
        lastname: formData.last_name,
        email: formData.email,
        password: formData.password,
        gender: formData.gender,
      };

      console.log("Sending to backend:", payload);

      const response = await axios.post(
        "http://127.0.0.1:8000/api/register/",
        payload
      );

      setLoading(false);
      console.log("Response:", response.data);

      if (Platform.OS === "web") {
        window.alert("Registration successful!");
      } else {
        Alert.alert("Success", "Registration successful!");
      }

      navigation.navigate("UserList");
    } catch (error) {
      setLoading(false);
      console.error(error.response?.data || error.message);

      let errorMsg = "Something went wrong";
      if (error.response?.data) {
        const errors = Object.entries(error.response.data)
          .map(([field, msg]) => `${field}: ${msg}`)
          .join("\n");
        errorMsg = errors || errorMsg;
      }

      if (Platform.OS === "web") {
        window.alert(errorMsg);
      } else {
        Alert.alert("Error", errorMsg);
      }
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Review Information</Text>

        <View style={styles.reviewBox}>
          {[
            { label: "First Name", value: formData.first_name },
            { label: "Last Name", value: formData.last_name },
            { label: "Email", value: formData.email },
            { label: "Gender", value: formData.gender },
            { label: "Password", value: formData.password },
          ].map((item, index) => (
            <View
              key={index}
              style={[
                styles.reviewRow,
                index === 4 ? { borderBottomWidth: 0 } : null,
              ]}
            >
              <Text style={styles.reviewLabel}>{item.label}</Text>
              <Text style={styles.reviewValue}>{item.value}</Text>
            </View>
          ))}
        </View>

        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#757575" }]}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.buttonText}>Go Back to Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, loading ? styles.buttonDisabled : null]}
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Submit</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#eef3f8",
    padding: 20,
    alignItems: "center",
  },
  card: {
    width: "100%",
    maxWidth: 600,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1565C0",
    marginBottom: 16,
    textAlign: "center",
  },
  reviewBox: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 10,
    marginBottom: 24,
  },
  reviewRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  reviewLabel: { fontWeight: "600", color: "#333" },
  reviewValue: {
    color: "#444",
    flexShrink: 1,
    textAlign: "right",
    fontWeight: "500",
  },
  buttonGroup: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  button: {
    flex: 1,
    backgroundColor: "#1976D2",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: "#fff", fontWeight: "600" },
});
