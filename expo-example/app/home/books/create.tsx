import { router, Stack } from "expo-router";
import { Alert, StyleSheet, Text, View } from "react-native";

import CreateUpdate from "@/components/CreateUpdate";
import HeaderRight from "../../../components/HeaderRight";
import useCollection from "../../../firebase/hooks/useCollection";
import globalStyles from "../../../styles/globalStyles";
import Book from "../../../types/Book";

export default function Create() {

    const { create, loading } =
        useCollection<Book>("books");

    const handleCreate = async (
        title: string,
        author: string,
        pages: string
    ) => {
        try {
            await create({
                title: title,
                author: author,
                pages: parseInt(pages, 10),
            });

            if (router.canDismiss()) {
                router.dismiss()
            }

            router.replace("/home")
        } catch (error: any) {
            Alert.alert("Create Book error", error.toString());
        }
    };

    return (
        <View style={globalStyles.altContainer}>
            <Stack.Screen
                options={{
                    title: "Create book",
                    headerRight: () => <HeaderRight />,
                }}
            />
            <Text style={globalStyles.title}>Create a book</Text>
            <CreateUpdate onSubmit={handleCreate} />
        </View>)
}