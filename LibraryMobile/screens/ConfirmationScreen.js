import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const ConfirmationScreen = ({ route, navigation }) => {
  const { formData } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Submission Successful!</Text>
      <Text>Title: {formData.title}</Text>
      <Text>Author: {formData.author}</Text>
      <Text>ISBN: {formData.isbn}</Text>
      <Text>Published: {formData.published_date}</Text>
      <Text>Genre: {formData.genre}</Text>
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 }
});

export default ConfirmationScreen;

