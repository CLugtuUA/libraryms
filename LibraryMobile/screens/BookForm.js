import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from "react-native";    

const BookForm = ({ navigation }) => {
    const {formData, setFormData} = useState({
        title: '',
        author: '',
        isbn: '',
        publishedDate: '',
        genre: ''
    });

    const handleChange = (name, value) => {
        setFormData({ ...formData, [name]: value });
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <TextInput placeholder="Title" style={styles.input} onChangeText={(val) => handleChange('title', val)} />
            <TextInput placeholder="Author" style={styles.input} onChangeText={(val) => handleChange('author', val)} />
            <TextInput placeholder="ISBN" style={styles.input} onChangeText={(val) => handleChange('isbn', val)} />
            <TextInput placeholder="Published Date (YYYY-MM-DD)" style={styles.input} onChangeText={(val) => handleChange('publishedDate', val)} />
            <TextInput placeholder="Genre" style={styles.input} onChangeText={(val) => handleChange('genre', val)} />
            <Button title="Submit" onPress={() => navigation.navigate('ConfirmationScreen', { formData })} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { padding: 20 },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10 }
});

export default BookForm;