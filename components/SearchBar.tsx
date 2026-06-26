import { images } from '@/constants';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Image, TextInput, TouchableOpacity, View } from 'react-native';

const SearchBar = () => {
    const params = useLocalSearchParams<{ query?: string }>();
    const [query, setQuery] = useState(params.query);

    const handleSearch = (text: string) => {
        setQuery(text);
        if (!text) router.setParams({ query: undefined });
    };

    const handleSubmit = () => {
        if (query?.trim()) router.setParams({ query });
    };

    return (
        <View style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            borderWidth: 1.5,
            borderColor: "#E8EDF2",
            paddingHorizontal: 14,
            shadowColor: "#1A1A2E",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 2,
        }}>
            <Image
                source={images.search}
                style={{ width: 18, height: 18, marginRight: 10 }}
                resizeMode="contain"
                tintColor="#9BA5B4"
            />
            <TextInput
                style={{ flex: 1, paddingVertical: 14, fontSize: 14, color: "#1A1A2E" }}
                placeholder="Caută salate, smoothies, bowls..."
                value={query}
                onChangeText={handleSearch}
                onSubmitEditing={handleSubmit}
                placeholderTextColor="#C4CBD6"
                returnKeyType="search"
            />
            <TouchableOpacity onPress={() => router.setParams({ query })}>
                <View style={{
                    backgroundColor: "#4CAF72",
                    borderRadius: 10,
                    padding: 8,
                }}>
                    <Image
                        source={images.search}
                        style={{ width: 16, height: 16 }}
                        resizeMode="contain"
                        tintColor="#fff"
                    />
                </View>
            </TouchableOpacity>
        </View>
    );
};

export default SearchBar;