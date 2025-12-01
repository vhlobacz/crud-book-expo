import CreateUpdate from '@/components/CreateUpdate';
import Loading from '@/components/Loading';
import useDocument from '@/firebase/hooks/useDocument';
import globalStyles from '@/styles/globalStyles';
import Book from '@/types/Book';
import { router, useGlobalSearchParams } from 'expo-router';
import React from 'react';
import { Alert, Text, View } from 'react-native';

export default function edit() {
    const { id } = useGlobalSearchParams();

    const {
        data: book,
        loading,
        upsert,
    } = useDocument<Book>("books", id as string, true);

    if (loading || !book) return <Loading />;
    const handleEdit = async (
        title: string,
        author: string,
        pages: string
    ) => {
        try {
            await upsert({
                ...book, // repeating the existing book object
                title: title || book.title,
                author: author || book.author,
                pages: parseInt(pages) || book.pages,
            });

            if (router.canDismiss()) {
                router.dismiss()
            }

            router.replace("/home")

        } catch (error: any) {
            Alert.alert("Update Book error", error.toString());
        }
    }

    return (
        <View style={globalStyles.altContainer}>
            <Text style={globalStyles.title}>
                Edit book
            </Text>
            <CreateUpdate onSubmit={handleEdit} />
        </View>
    )
}