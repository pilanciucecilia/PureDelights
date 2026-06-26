import CartItem from '@/components/CartItem';
import { useCartStore } from '@/store/cart.store';
import { router } from 'expo-router';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PaymentRow = ({ label, value, bold, green }: {
    label: string;
    value: string;
    bold?: boolean;
    green?: boolean;
}) => (
    <View style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 4 }}>
        <Text style={{
            fontSize: bold ? 15 : 13,
            fontWeight: bold ? "700" : "400",
            color: "#5A6475",
        }}>
            {label}
        </Text>
        <Text style={{
            fontSize: bold ? 15 : 13,
            fontWeight: bold ? "700" : "600",
            color: green ? "#4CAF72" : bold ? "#1A1A2E" : "#1A1A2E",
        }}>
            {value}
        </Text>
    </View>
);

const EmptyCart = () => (
    <View style={{
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 60,
        paddingHorizontal: 32,
    }}>
        <Text style={{ fontSize: 64, marginBottom: 16 }}>🥗</Text>
        <Text style={{
            fontSize: 20,
            fontWeight: "800",
            color: "#1A1A2E",
            marginBottom: 8,
            letterSpacing: -0.3,
        }}>
            Coșul tău este gol
        </Text>
        <Text style={{
            fontSize: 14,
            color: "#9BA5B4",
            textAlign: "center",
            lineHeight: 21,
        }}>
            Adaugă produse sănătoase din meniu și pregătește-ți comanda.
        </Text>
    </View>
);

const Cart = () => {
    const { items, getTotalItems, getTotalPrice } = useCartStore();
    const totalItems = getTotalItems();
    const totalPrice = getTotalPrice();

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#F7F8FA" }}>
            <FlatList
                data={items}
                renderItem={({ item }) => <CartItem item={item} />}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingBottom: 40, paddingHorizontal: 20, paddingTop: 8 }}
                ListHeaderComponent={() => (
                    <View style={{ paddingVertical: 16, alignItems: "center" }}>
                        <Text style={{ fontSize: 16, fontWeight: "700", color: "#1A1A2E" }}>
                            Coșul meu
                        </Text>
                    </View>
                )}
                ListEmptyComponent={<EmptyCart />}
                ListFooterComponent={() => totalItems > 0 ? (
                    <View style={{ gap: 16, marginTop: 8 }}>
                        <View style={{
                            backgroundColor: "#FFFFFF",
                            borderRadius: 20,
                            padding: 20,
                            shadowColor: "#1A1A2E",
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.06,
                            shadowRadius: 8,
                            elevation: 2,
                        }}>
                            <Text style={{
                                fontSize: 16,
                                fontWeight: "800",
                                color: "#1A1A2E",
                                marginBottom: 14,
                                letterSpacing: -0.2,
                            }}>
                                Sumar comandă
                            </Text>

                            <PaymentRow label={`Produse (${totalItems})`} value={`${totalPrice.toFixed(2)} lei`} />
                            <PaymentRow label="Livrare" value="10.00 lei" />

                            <View style={{ borderTopWidth: 1, borderTopColor: "#F0F2F5", marginVertical: 10 }} />

                            <PaymentRow
                                label="Total"
                                value={`${(totalPrice + 10).toFixed(2)} lei`}
                                bold
                            />
                        </View>

                        <TouchableOpacity
                            onPress={() => router.push("/checkout")}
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
                            }}>
                            <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700", letterSpacing: 0.2 }}>
                                Plasează comanda
                            </Text>
                        </TouchableOpacity>
                    </View>
                ) : null}
            />
        </SafeAreaView>
    );
};

export default Cart;