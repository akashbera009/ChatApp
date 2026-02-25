import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';

type EmailPasswordInputProps = {
    onSubmit: (email: string, password: string) => void;
    buttonText: string;
    isLaoding: boolean
};

const EmailPasswordInput: React.FC<EmailPasswordInputProps> = ({ onSubmit, buttonText, isLaoding }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Email"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />
            <TouchableOpacity
                style={styles.button}
                onPress={() => onSubmit(email, password)}
            >
                {isLaoding ?
                    <ActivityIndicator size='small' color="#ffffff" />
                    :
                    <Text style={styles.buttonText}>{buttonText}</Text>
                }
            </TouchableOpacity>
        </View>
    );
};

export default EmailPasswordInput;

const styles = StyleSheet.create({
    container: {
        width: '90%',
        marginVertical: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: 10,
        backgroundColor: '#fff',
        shadowColor: '#000000',
        shadowOpacity: .7,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
        elevation : 10 
    },
    button: {
        marginTop : 16, 
        backgroundColor: '#097d7f',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
});