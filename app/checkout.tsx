import { appwriteConfig, databases, getAddresses } from "@/lib/appwrite";
import useAuthStore from "@/store/auth.store";
import { useCartStore } from "@/store/cart.store";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { ID } from "react-native-appwrite";
import { SafeAreaView } from "react-native-safe-area-context";

interface Address {
    id: string;
    label: string;
    street: string;
    number: string;
    floor?: string;
    apartment?: string;
    city: string;
    notes?: string;
    isDefault: boolean;
}

const CardField = ({
    label,
    value,
    onChangeText,
    placeholder,
    keyboardType,
    maxLength,
    half,
}: {
    label: string;
    value: string;
    onChangeText: (t: string) => void;
    placeholder?: string;
    keyboardType?: any;
    maxLength?: number;
    half?: boolean;
}) => (
    <View style={{ width: half ? "48%" : "100%", marginBottom: 14 }}>
        <Text style={{
            fontSize: 12, fontWeight: "600", color: "#5A6475",
            marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5,
        }}>
            {label}
        </Text>
        <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor="#C4CBD6"
            keyboardType={keyboardType}
            maxLength={maxLength}
            style={{
                backgroundColor: "#F7F8FA",
                borderRadius: 12,
                paddingHorizontal: 14,
                paddingVertical: 11,
                fontSize: 14,
                color: "#1A1A2E",
                borderWidth: 1.5,
                borderColor: "#E8EDF2",
            }}
        />
    </View>
);

export default function Checkout() {
    const { user } = useAuthStore();
    const { items, getTotalPrice, clearCart } = useCartStore();
    const totalPrice = getTotalPrice();

    const [defaultAddress, setDefaultAddress] = useState<Address | null>(null);
    const [paymentMethod, setPaymentMethod] = useState<"card" | "cash">("cash");
    const [loading, setLoading] = useState(true);
    const [placing, setPlacing] = useState(false);
    const [cardModalVisible, setCardModalVisible] = useState(false);

    const [cardNumber, setCardNumber] = useState("");
    const [cardName, setCardName] = useState("");
    const [cardExpiry, setCardExpiry] = useState("");
    const [cardCvv, setCardCvv] = useState("");

    useEffect(() => {
        if (!user?.$id) return;
        getAddresses(user.$id)
            .then((docs) => {
                const def = docs.find((d) => d.isDefault);
                if (def) {
                    setDefaultAddress({
                        id: def.$id,
                        label: def.label ?? "",
                        street: def.street,
                        number: def.number,
                        floor: def.floor ?? "",
                        apartment: def.apartment ?? "",
                        city: def.city,
                        notes: def.notes ?? "",
                        isDefault: def.isDefault,
                    });
                }
            })
            .finally(() => setLoading(false));
    }, [user?.$id]);

    const formatCardNumber = (text: string) => {
        const cleaned = text.replace(/\s/g, "");
        const chunks = cleaned.match(/.{1,4}/g);
        return chunks ? chunks.join(" ") : cleaned;
    };

    const formatExpiry = (text: string) => {
        const cleaned = text.replace("/", "");
        if (cleaned.length >= 2) {
            return cleaned.slice(0, 2) + "/" + cleaned.slice(2);
        }
        return cleaned;
    };

    const placeOrder = async (method: "card" | "cash") => {
        if (!defaultAddress) {
            Alert.alert("Adresă lipsă", "Adaugă o adresă de livrare din profilul tău.");
            return;
        }

        setPlacing(true);
        try {
            const addressText = `${defaultAddress.street} nr. ${defaultAddress.number}${defaultAddress.floor ? `, et. ${defaultAddress.floor}` : ""}${defaultAddress.apartment ? `, ap. ${defaultAddress.apartment}` : ""}, ${defaultAddress.city}`;

            await databases.createDocument(
                appwriteConfig.databaseId,
                appwriteConfig.ordersTableId,
                ID.unique(),
                {
                    userId: user!.$id,
                    items: JSON.stringify(items),
                    total: totalPrice + 15,
                    address: addressText,
                    paymentMethod: method,
                    status: "pending",
                    createdAt: new Date().toISOString(),
                }
            );

            clearCart();
            setCardModalVisible(false);
            router.replace("/order-success");
        } catch (e) {
            Alert.alert("Eroare", "Nu am putut plasa comanda. Încearcă din nou.");
        } finally {
            setPlacing(false);
        }
    };

    const handleConfirm = () => {
        if (paymentMethod === "card") {
            setCardModalVisible(true);
        } else {
            placeOrder("cash");
        }
    };

    const handleCardPayment = () => {
        if (!cardNumber || !cardName || !cardExpiry || !cardCvv) {
            Alert.alert("Câmpuri obligatorii", "Completează toate datele cardului.");
            return;
        }
        placeOrder("card");
    };

    if (loading) {
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: "#F7F8FA", justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" color="#4CAF72" />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#F7F8FA" }} edges={["top"]}>
            <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>

                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", paddingVertical: 16, paddingHorizontal: 20 }}>
                    <TouchableOpacity
                        onPress={() => router.back()}
                        style={{
                            position: "absolute", left: 20,
                            width: 36, height: 36, borderRadius: 10,
                            backgroundColor: "#FFFFFF",
                            alignItems: "center", justifyContent: "center",
                            borderWidth: 1, borderColor: "#E8EDF2",
                        }}
                    >
                        <Text style={{ fontSize: 16 }}>←</Text>
                    </TouchableOpacity>
                    <Text style={{ fontSize: 16, fontWeight: "700", color: "#1A1A2E" }}>Finalizare comandă</Text>
                </View>

                <View style={{ marginHorizontal: 20, marginTop: 8 }}>
                    <Text style={{ fontSize: 13, fontWeight: "700", color: "#9BA5B4", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>
                        Adresă de livrare
                    </Text>
                    {defaultAddress ? (
                        <View style={{
                            backgroundColor: "#FFFFFF",
                            borderRadius: 16,
                            padding: 16,
                            borderLeftWidth: 4,
                            borderLeftColor: "#4CAF72",
                            shadowColor: "#1A1A2E",
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.06,
                            shadowRadius: 8,
                            elevation: 2,
                        }}>
                            <Text style={{ fontSize: 14, fontWeight: "700", color: "#1A1A2E", marginBottom: 4 }}>
                                {defaultAddress.label || "Adresă implicită"}
                            </Text>
                            <Text style={{ fontSize: 13, color: "#5A6475", lineHeight: 20 }}>
                                {defaultAddress.street} nr. {defaultAddress.number}
                                {defaultAddress.floor ? `, et. ${defaultAddress.floor}` : ""}
                                {defaultAddress.apartment ? `, ap. ${defaultAddress.apartment}` : ""}
                                {"\n"}{defaultAddress.city}
                            </Text>
                            {defaultAddress.notes ? (
                                <Text style={{ fontSize: 12, color: "#9BA5B4", marginTop: 4 }}>
                                    💬 {defaultAddress.notes}
                                </Text>
                            ) : null}
                        </View>
                    ) : (
                        <TouchableOpacity
                            onPress={() => router.push("/(tabs)/profile")}
                            style={{
                                backgroundColor: "#FFFFFF",
                                borderRadius: 16,
                                padding: 20,
                                alignItems: "center",
                                borderWidth: 1.5,
                                borderColor: "#E8EDF2",
                                borderStyle: "dashed",
                            }}
                        >
                            <Text style={{ fontSize: 14, fontWeight: "600", color: "#4CAF72" }}>
                                + Adaugă adresă de livrare
                            </Text>
                        </TouchableOpacity>
                    )}
                </View>

                <View style={{ marginHorizontal: 20, marginTop: 24 }}>
                    <Text style={{ fontSize: 13, fontWeight: "700", color: "#9BA5B4", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>
                        Produse
                    </Text>
                    <View style={{
                        backgroundColor: "#FFFFFF",
                        borderRadius: 16,
                        padding: 16,
                        shadowColor: "#1A1A2E",
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.06,
                        shadowRadius: 8,
                        elevation: 2,
                    }}>
                        {items.map((item, index) => (
                            <View key={item.id} style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                paddingVertical: 8,
                                borderBottomWidth: index < items.length - 1 ? 1 : 0,
                                borderBottomColor: "#F0F2F5",
                            }}>
                                <Text style={{ fontSize: 14, color: "#1A1A2E", flex: 1 }} numberOfLines={1}>
                                    {item.name} x{item.quantity}
                                </Text>
                                <Text style={{ fontSize: 14, fontWeight: "600", color: "#4CAF72" }}>
                                    {(item.price * item.quantity).toFixed(2)} lei
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>

                <View style={{ marginHorizontal: 20, marginTop: 24 }}>
                    <Text style={{ fontSize: 13, fontWeight: "700", color: "#9BA5B4", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>
                        Metodă de plată
                    </Text>
                    <View style={{ gap: 10 }}>
                        {[
                            { key: "cash", label: "Cash la livrare", emoji: "💵" },
                            { key: "card", label: "Plată cu cardul", emoji: "💳" },
                        ].map((method) => (
                            <TouchableOpacity
                                key={method.key}
                                onPress={() => setPaymentMethod(method.key as "card" | "cash")}
                                style={{
                                    backgroundColor: "#FFFFFF",
                                    borderRadius: 16,
                                    padding: 16,
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: 12,
                                    borderWidth: 1.5,
                                    borderColor: paymentMethod === method.key ? "#4CAF72" : "#E8EDF2",
                                    shadowColor: "#1A1A2E",
                                    shadowOffset: { width: 0, height: 2 },
                                    shadowOpacity: 0.05,
                                    shadowRadius: 8,
                                    elevation: 1,
                                }}
                            >
                                <Text style={{ fontSize: 22 }}>{method.emoji}</Text>
                                <Text style={{ fontSize: 14, fontWeight: "600", color: "#1A1A2E", flex: 1 }}>
                                    {method.label}
                                </Text>
                                <View style={{
                                    width: 20, height: 20, borderRadius: 10,
                                    borderWidth: 2,
                                    borderColor: paymentMethod === method.key ? "#4CAF72" : "#E8EDF2",
                                    backgroundColor: paymentMethod === method.key ? "#4CAF72" : "transparent",
                                    alignItems: "center", justifyContent: "center",
                                }}>
                                    {paymentMethod === method.key && (
                                        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#fff" }} />
                                    )}
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <View style={{ marginHorizontal: 20, marginTop: 24 }}>
                    <Text style={{ fontSize: 13, fontWeight: "700", color: "#9BA5B4", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>
                        Sumar
                    </Text>
                    <View style={{
                        backgroundColor: "#FFFFFF",
                        borderRadius: 16,
                        padding: 16,
                        shadowColor: "#1A1A2E",
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.06,
                        shadowRadius: 8,
                        elevation: 2,
                    }}>
                        <View style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 4 }}>
                            <Text style={{ fontSize: 13, color: "#5A6475" }}>Produse</Text>
                            <Text style={{ fontSize: 13, fontWeight: "600", color: "#1A1A2E" }}>{totalPrice.toFixed(2)} lei</Text>
                        </View>
                        <View style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 4 }}>
                            <Text style={{ fontSize: 13, color: "#5A6475" }}>Livrare</Text>
                            <Text style={{ fontSize: 13, fontWeight: "600", color: "#1A1A2E" }}>15.00 lei</Text>
                        </View>
                        <View style={{ borderTopWidth: 1, borderTopColor: "#F0F2F5", marginVertical: 8 }} />
                        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                            <Text style={{ fontSize: 15, fontWeight: "700", color: "#1A1A2E" }}>Total</Text>
                            <Text style={{ fontSize: 15, fontWeight: "700", color: "#4CAF72" }}>{(totalPrice + 15).toFixed(2)} lei</Text>
                        </View>
                    </View>
                </View>

            </ScrollView>

            <View style={{
                position: "absolute",
                bottom: 0, left: 0, right: 0,
                backgroundColor: "#F7F8FA",
                paddingHorizontal: 20,
                paddingVertical: 16,
                paddingBottom: 32,
                borderTopWidth: 1,
                borderTopColor: "#E8EDF2",
            }}>
                <TouchableOpacity
                    onPress={handleConfirm}
                    disabled={placing}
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
                        opacity: placing ? 0.7 : 1,
                    }}
                >
                    {placing ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700" }}>
                            {paymentMethod === "card" ? "Plătește cu cardul 💳" : "Confirmă comanda"}
                        </Text>
                    )}
                </TouchableOpacity>
            </View>

            <Modal
                visible={cardModalVisible}
                animationType="slide"
                transparent
                onRequestClose={() => setCardModalVisible(false)}
            >
                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    style={{ flex: 1 }}
                >
                    <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(26,26,46,0.4)" }}>
                        <View style={{
                            backgroundColor: "#FFFFFF",
                            borderTopLeftRadius: 28,
                            borderTopRightRadius: 28,
                            padding: 24,
                            paddingBottom: 40,
                        }}>
                            <View style={{ width: 40, height: 4, backgroundColor: "#E8EDF2", borderRadius: 99, alignSelf: "center", marginBottom: 20 }} />

                            <Text style={{ fontSize: 18, fontWeight: "800", color: "#1A1A2E", marginBottom: 4, letterSpacing: -0.2 }}>
                                Detalii card 💳
                            </Text>
                            <Text style={{ fontSize: 13, color: "#9BA5B4", marginBottom: 20 }}>
                                Datele sunt procesate în siguranță
                            </Text>

                            <View style={{
                                backgroundColor: "#1A1A2E",
                                borderRadius: 16,
                                padding: 20,
                                marginBottom: 20,
                            }}>
                                <Text style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 1, marginBottom: 12 }}>
                                    NUMĂR CARD
                                </Text>
                                <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700", letterSpacing: 2, marginBottom: 16 }}>
                                    {cardNumber || "•••• •••• •••• ••••"}
                                </Text>
                                <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                                    <View>
                                        <Text style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 1 }}>TITULAR</Text>
                                        <Text style={{ color: "#fff", fontSize: 14, fontWeight: "600", marginTop: 2 }}>
                                            {cardName || "NUME PRENUME"}
                                        </Text>
                                    </View>
                                    <View>
                                        <Text style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 1 }}>EXPIRĂ</Text>
                                        <Text style={{ color: "#fff", fontSize: 14, fontWeight: "600", marginTop: 2 }}>
                                            {cardExpiry || "MM/YY"}
                                        </Text>
                                    </View>
                                </View>
                            </View>

                            <CardField
                                label="Număr card"
                                value={cardNumber}
                                onChangeText={(t) => setCardNumber(formatCardNumber(t))}
                                placeholder="1234 5678 9012 3456"
                                keyboardType="numeric"
                                maxLength={19}
                            />
                            <CardField
                                label="Titular card"
                                value={cardName}
                                onChangeText={(t) => setCardName(t.toUpperCase())}
                                placeholder="NUME PRENUME"
                            />
                            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                                <View style={{ width: "48%" }}>
                                    <CardField
                                        label="Expiră"
                                        value={cardExpiry}
                                        onChangeText={(t) => setCardExpiry(formatExpiry(t))}
                                        placeholder="MM/YY"
                                        keyboardType="numeric"
                                        maxLength={5}
                                    />
                                </View>
                                <View style={{ width: "48%" }}>
                                    <CardField
                                        label="CVV"
                                        value={cardCvv}
                                        onChangeText={setCardCvv}
                                        placeholder="•••"
                                        keyboardType="numeric"
                                        maxLength={3}
                                    />
                                </View>
                            </View>

                            <TouchableOpacity
                                onPress={handleCardPayment}
                                disabled={placing}
                                style={{
                                    backgroundColor: "#4CAF72",
                                    paddingVertical: 16,
                                    borderRadius: 16,
                                    alignItems: "center",
                                    marginTop: 4,
                                    shadowColor: "#4CAF72",
                                    shadowOffset: { width: 0, height: 4 },
                                    shadowOpacity: 0.3,
                                    shadowRadius: 10,
                                    elevation: 4,
                                    opacity: placing ? 0.7 : 1,
                                }}
                            >
                                {placing ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700" }}>
                                        Plătește {(totalPrice + 15).toFixed(2)} lei
                                    </Text>
                                )}
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={() => setCardModalVisible(false)}
                                style={{ alignItems: "center", marginTop: 14 }}
                            >
                                <Text style={{ color: "#9BA5B4", fontSize: 14, fontWeight: "500" }}>Anulează</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
        </SafeAreaView>
    );
}