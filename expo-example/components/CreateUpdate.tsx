import { View, Text, TextInput, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import globalStyles from '@/styles/globalStyles'
import StyledButton from './StyledButton';
import useDocument from '@/firebase/hooks/useDocument';
import Book from '@/types/Book';
import useCollection from '@/firebase/hooks/useCollection';
import { useGlobalSearchParams } from 'expo-router';

interface FormProps {
    onSubmit: (title: string, author: string, pages: string) => void;
}

export default function CreateUpdate({ onSubmit }: FormProps) {

    const { id } = useGlobalSearchParams();

    const [title, setTitle] = useState('')
    const [author, setAuthor] = useState('')
    const [pages, setPages] = useState('')
    return (
        <View>
            <TextInput style={globalStyles.input} placeholder={'Title'} onChangeText={setTitle} />
            <TextInput style={globalStyles.input} placeholder={'Author'} onChangeText={setAuthor} />
            <TextInput style={globalStyles.input} placeholder={'Pages'} onChangeText={setPages} />
            <StyledButton
                title='Submit'
                onPress={() => onSubmit(title, author, pages)} />
        </View>
    )
}

