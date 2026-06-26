import CartButton from '@/components/CartButton';
import Filter from '@/components/Filter';
import MenuCard from '@/components/MenuCard';
import SearchBar from '@/components/SearchBar';
import { getCategories, getMenu } from '@/lib/appwrite';
import useAppwrite from '@/lib/useAppwrite';
import { useCartStore } from '@/store/cart.store';
import { MenuItem } from '@/type';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Modal,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Search = () => {
    const { category, query } = useLocalSearchParams<{ query: string; category: string }>();
    const { data, refetch, loading } = useAppwrite<any[], any>({ fn: getMenu, params: { category, query, limit: 6 } });
    const { data: categories } = useAppwrite({ fn: getCategories });
    const { addItem } = useCartStore();

    const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

    useEffect(() => {
        refetch({ category, query, limit: 6 });
    }, [category, query]);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#F7F8FA" }} edges={["top"]}>
            <FlatList
                data={data}
                renderItem={({ item, index }) => {
                    const isLeft = index % 2 === 0;
                    return (
                        <View style={{ flex: 1, maxWidth: "48%", marginTop: isLeft ? 0 : 20 }}>
                            <MenuCard item={item as MenuItem} onPress={() => setSelectedItem(item as MenuItem)} />
                        </View>
                    );
                }}
                keyExtractor={item => item.$id}
                numColumns={2}
                columnWrapperStyle={{ gap: 16 }}
                contentContainerStyle={{ gap: 16, paddingHorizontal: 20, paddingBottom: 120 }}
                ListHeaderComponent={() => (
                    <View style={{ marginVertical: 20, gap: 14 }}>
                        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                            <View>
                                <Text style={{ fontSize: 12, fontWeight: "700", color: "#4CAF72", letterSpacing: 1, textTransform: "uppercase" }}>
                                    Meniu
                                </Text>
                                <Text style={{ fontSize: 22, fontWeight: "800", color: "#1A1A2E", letterSpacing: -0.3, marginTop: 2 }}>
                                    Ce îți dorești azi?
                                </Text>
                            </View>
                            <CartButton />
                        </View>
                        <SearchBar />
                        <Filter categories={categories as any} />
                    </View>
                )}
                ListEmptyComponent={() => !loading ? (
                    <View style={{ alignItems: "center", paddingVertical: 60 }}>
                        <Text style={{ fontSize: 16, fontWeight: "700", color: "#1A1A2E", marginBottom: 6 }}>Niciun rezultat</Text>
                        <Text style={{ fontSize: 13, color: "#9BA5B4", textAlign: "center" }}>Încearcă o altă căutare sau categorie.</Text>
                    </View>
                ) : (
                    <ActivityIndicator size="large" color="#4CAF72" style={{ marginTop: 40 }} />
                )}
            />

            <Modal
                visible={!!selectedItem}
                animationType="slide"
                transparent
                onRequestClose={() => setSelectedItem(null)}
            >
                <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(26,26,46,0.4)" }}>
                    <View style={{
                        backgroundColor: "#FFFFFF",
                        borderTopLeftRadius: 28,
                        borderTopRightRadius: 28,
                        paddingBottom: 40,
                        maxHeight: "85%",
                    }}>
                        <View style={{ width: 40, height: 4, backgroundColor: "#E8EDF2", borderRadius: 99, alignSelf: "center", marginTop: 12, marginBottom: 8 }} />

                        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 24 }}>
                            <Text style={{ fontSize: 24, fontWeight: "800", color: "#1A1A2E", letterSpacing: -0.3, marginBottom: 4 }}>
                                {selectedItem?.name}
                            </Text>
                            <Text style={{ fontSize: 22, fontWeight: "700", color: "#4CAF72", marginBottom: 14 }}>
                                {selectedItem?.price} lei
                            </Text>
                            <Text style={{ fontSize: 14, color: "#5A6475", lineHeight: 22, marginBottom: 20 }}>
                                {selectedItem?.description}
                            </Text>

                            <Text style={{ fontSize: 13, fontWeight: "700", color: "#9BA5B4", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>
                                Valori nutriționale
                            </Text>
                            <View style={{ flexDirection: "row", gap: 10, marginBottom: 24 }}>
                                {[
                                    { label: "Calorii", value: `${selectedItem?.calories} kcal` },
                                    { label: "Proteine", value: `${selectedItem?.protein} g` },
                                    { label: "Rating", value: `${selectedItem?.rating} ⭐` },
                                ].map((stat) => (
                                    <View key={stat.label} style={{
                                        flex: 1,
                                        backgroundColor: "#F7F8FA",
                                        borderRadius: 16,
                                        padding: 14,
                                        alignItems: "center",
                                        borderWidth: 1,
                                        borderColor: "#E8EDF2",
                                    }}>
                                        <Text style={{ fontSize: 14, fontWeight: "700", color: "#1A1A2E" }}>{stat.value}</Text>
                                        <Text style={{ fontSize: 11, color: "#9BA5B4", marginTop: 2 }}>{stat.label}</Text>
                                    </View>
                                ))}
                            </View>

                            <TouchableOpacity
                                onPress={() => {
                                    if (selectedItem) {
                                        addItem({
                                            id: selectedItem.$id,
                                            name: selectedItem.name,
                                            price: selectedItem.price,
                                            image_url: "",
                                            type: selectedItem.type,
                                            customizations: [],
                                        });
                                    }
                                    setSelectedItem(null);
                                }}
                                style={{
                                    backgroundColor: "#4CAF72",
                                    paddingVertical: 16,
                                    borderRadius: 16,
                                    alignItems: "center",
                                    shadowColor: "#4CAF72",
                                    shadowOffset: { width: 0, height: 4 },
                                    shadowOpacity: 0.3,
                                    shadowRadius: 10,
                                    elevation: 4,
                                    marginBottom: 12,
                                }}
                            >
                                <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700" }}>
                                    + Adaugă în coș
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={() => setSelectedItem(null)}
                                style={{ alignItems: "center" }}
                            >
                                <Text style={{ color: "#9BA5B4", fontSize: 14, fontWeight: "500" }}>Închide</Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

export default Search;