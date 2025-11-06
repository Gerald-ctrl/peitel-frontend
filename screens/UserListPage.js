import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  View,
  Text,
  FlatList,
  Button,
  Alert,
  ActivityIndicator,
  Platform,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function UserListPage({ navigation }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_BASE = 'http://127.0.0.1:8000/api/users/';

  const fetchUsers = () => {
    setLoading(true);
    axios
      .get(API_BASE)
      .then((response) => setUsers(response.data))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const confirmDeleteWeb = async (id) => {
    const ok =
      typeof window !== 'undefined'
        ? window.confirm('Are you sure you want to delete this user?')
        : true;
    if (!ok) return;
    try {
      await axios.delete(`${API_BASE}${id}/`);
      if (Platform.OS === 'web') {
        window.alert('User deleted successfully');
      } else {
        Alert.alert('User deleted successfully');
      }
      fetchUsers();
    } catch (error) {
      console.error(error);
      if (Platform.OS === 'web') {
        if (error.response) {
          window.alert(
            `Failed to delete user: ${error.response.status} ${error.response.statusText}`
          );
        } else if (error.request) {
          window.alert(
            'Failed to delete user: Network error or CORS issue. Check backend CORS settings.'
          );
        } else {
          window.alert(`Failed to delete user: ${error.message}`);
        }
      } else {
        Alert.alert('Failed to delete user');
      }
    }
  };

  const handleDelete = (id) => {
    if (Platform.OS === 'web') {
      confirmDeleteWeb(id);
      return;
    }

    Alert.alert('Confirm Deletion', 'Are you sure you want to delete this user?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => confirmDeleteWeb(id) },
    ]);
  };

  const handleEdit = (user) => {
    navigation.navigate('EditUser', { user });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2b17a5" />
        <Text style={styles.loadingText}>Loading users...</Text>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.nameText}>
        {item.last_name} {item.first_name}
      </Text>
      <Text style={styles.detail}>📧 {item.email}</Text>
      <Text style={styles.detail}>⚧ {item.gender}</Text>
      <Text style={styles.detail}>🔒 {item.password}</Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, styles.editButton]}
          onPress={() => handleEdit(item)}>
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={() => handleDelete(item.id)}>
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👥 User List</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#eef1f8',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
    color: '#1a1a1a',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eef1f8',
  },
  loadingText: {
    marginTop: 8,
    fontSize: 16,
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  nameText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2b17a5',
  },
  detail: {
    fontSize: 14,
    color: '#555',
    marginTop: 2,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  editButton: {
    backgroundColor: '#4CAF50',
  },
  deleteButton: {
    backgroundColor: '#e53935',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
