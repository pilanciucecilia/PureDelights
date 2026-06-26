import { Category } from '@/type';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { FlatList, Text, TouchableOpacity } from 'react-native';

const Filter = ({ categories }: { categories: Category[] }) => {
    const searchParams = useLocalSearchParams();
    const [active, setActive] = useState(searchParams.category || 'all');

    const handlePress = (id: string) => {
        setActive(id);
        if (id === 'all') router.setParams({ category: undefined });
        else router.setParams({ category: id });
    };

    const filterData: (Category | { $id: string; name: string })[] = categories
        ? [{ $id: 'all', name: 'Toate' }, ...categories]
        : [{ $id: 'all', name: 'Toate' }];

    return (
        <FlatList
            data={filterData}
            keyExtractor={(item) => item.$id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8, paddingBottom: 4 }}
            renderItem={({ item }) => (
                <TouchableOpacity
                    onPress={() => handlePress(item.$id)}
                    style={{
                        paddingHorizontal: 18,
                        paddingVertical: 9,
                        borderRadius: 20,
                        backgroundColor: active === item.$id ? "#4CAF72" : "#FFFFFF",
                        borderWidth: 1.5,
                        borderColor: active === item.$id ? "#4CAF72" : "#E8EDF2",
                        shadowColor: "#1A1A2E",
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.05,
                        shadowRadius: 6,
                        elevation: 2,
                    }}
                >
                    <Text style={{
                        fontSize: 13,
                        fontWeight: "600",
                        color: active === item.$id ? "#fff" : "#5A6475",
                    }}>
                        {item.name}
                    </Text>
                </TouchableOpacity>
            )}
        />
    );
};

export default Filter;