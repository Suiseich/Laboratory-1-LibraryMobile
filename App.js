import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// --- Book Form Screen ---
function BookFormScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [publishedDate, setPublishedDate] = useState('');
  const [genre, setGenre] = useState('');

  const handleSubmit = () => {
    // Navigate to the Confirmation screen and pass the form data as params
    navigation.navigate('Confirmation', {
      title,
      author,
      isbn,
      publishedDate,
      genre,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.header}>Add a New Book</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Title"
          value={title}
          onChangeText={setTitle}
          placeholderTextColor="#9999"
        />
        <TextInput
          style={styles.input}
          placeholder="Author"
          value={author}
          onChangeText={setAuthor}
          placeholderTextColor="#9999"
        />
        <TextInput
          style={styles.input}
          placeholder="ISBN"
          value={isbn}
          onChangeText={setIsbn}
          keyboardType="numeric"
          placeholderTextColor="#9999"
        />
        <TextInput
          style={styles.input}
          placeholder="Published Date (YYYY-MM-DD)"
          value={publishedDate}
          onChangeText={setPublishedDate}
          placeholderTextColor="#9999"
        />
        <TextInput
          style={styles.input}
          placeholder="Genre"
          value={genre}
          onChangeText={setGenre}
          placeholderTextColor="#9999"
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// --- Confirmation Screen ---
function ConfirmationScreen({ route, navigation }) {
  // Get the params passed from the form screen
  const { title, author, isbn, publishedDate, genre } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.confirmationContent}>
        <Text style={styles.header}>Submission Successful!</Text>
        <Text style={styles.confirmText}>You've added the following book:</Text>
        <Text style={styles.detailText}>Title: {title}</Text>
        <Text style={styles.detailText}>Author: {author}</Text>
        <Text style={styles.detailText}>ISBN: {isbn}</Text>
        <Text style={styles.detailText}>Published: {publishedDate}</Text>
        <Text style={styles.detailText}>Genre: {genre}</Text>

        <TouchableOpacity
          style={[styles.button, styles.backButton]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#f8f8f8',
          },
          headerTintColor: '#333',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen name="BookForm" component={BookFormScreen} options={{ title: 'Library Form' }} />
        <Stack.Screen name="Confirmation" component={ConfirmationScreen} options={{ title: 'Confirmation' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  confirmationContent: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  confirmText: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
    color: '#555',
  },
  detailText: {
    fontSize: 16,
    marginBottom: 8,
    color: '#444',
  },
  backButton: {
    backgroundColor: '#195e9bff',
  },
});
