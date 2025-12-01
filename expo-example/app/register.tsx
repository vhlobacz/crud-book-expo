import { View, Text, TextInput, Alert } from 'react-native'
import React, { useState } from 'react'
import globalStyles from '@/styles/globalStyles'
import StyledButton from '@/components/StyledButton';
import useAuth from '@/firebase/hooks/useAuth';
import { router } from 'expo-router';



export default function register() {

    const { registerUser } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <View style={globalStyles.container}>

            <Text style={globalStyles.title}>
                Create your account
            </Text>
            <TextInput style={globalStyles.input}
                placeholder='email'
                onChangeText={setEmail}
            />
            <TextInput style={globalStyles.input}
                placeholder='password'
                onChangeText={setPassword}
            />
            <StyledButton
                title="Register"
                style={{ marginTop: 12 }}
                onPress={async () => {
                    try {
                        await registerUser(email, password);
                        router.push("/");
                    } catch (error: any) {
                        Alert.alert("Register error: ", error.toString());
                    }
                }}
            />
        </View>
    )
}