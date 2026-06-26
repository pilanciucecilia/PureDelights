import { router } from "expo-router";
import { useEffect, useRef } from "react";
import {
    Animated,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OrderSuccess() {
    const scaleAnim = useRef(new Animated.Value(0)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.spring(scaleAnim, {
                toValue: 1,
                tension: 50,
                friction: 5,
                useNativeDriver: true,
            }),
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 400,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#F7F8FA" }}>
            <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: "center", alignItems: "center" }}>

                <Animated.View style={{
                    transform: [{ scale: scaleAnim }],
                    marginBottom: 32,
                }}>
                    <View style={{
                        width: 120,
                        height: 120,
                        borderRadius: 60,
                        backgroundColor: "#E8F8EE",
                        alignItems: "center",
                        justifyContent: "center",
                        borderWidth: 3,
                        borderColor: "#4CAF72",
                    }}>
                        <Text style={{ fontSize: 56 }}>✓</Text>
                    </View>
                </Animated.View>

                <Animated.View style={{ opacity: fadeAnim, alignItems: "center" }}>
                    <Text style={{
                        fontSize: 28,
                        fontWeight: "800",
                        color: "#1A1A2E",
                        letterSpacing: -0.3,
                        textAlign: "center",
                        marginBottom: 12,
                    }}>
                        Comandă plasată!
                    </Text>

                    <Text style={{
                        fontSize: 14,
                        color: "#9BA5B4",
                        textAlign: "center",
                        lineHeight: 22,
                        marginBottom: 36,
                    }}>
                        Comanda ta a fost primită și este în curs de pregătire. Te vom anunța când pleacă spre tine.
                    </Text>

                    <View style={{
                        backgroundColor: "#FFFFFF",
                        borderRadius: 24,
                        padding: 24,
                        width: "100%",
                        shadowColor: "#1A1A2E",
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.07,
                        shadowRadius: 16,
                        elevation: 3,
                        marginBottom: 32,
                    }}>
                        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                            <View>
                                <Text style={{ fontSize: 12, fontWeight: "600", color: "#9BA5B4", letterSpacing: 0.5, textTransform: "uppercase" }}>
                                    Timp estimat
                                </Text>
                                <Text style={{ fontSize: 36, fontWeight: "800", color: "#1A1A2E", marginTop: 4 }}>
                                    30 min
                                </Text>
                            </View>
                            <View style={{
                                width: 64,
                                height: 64,
                                borderRadius: 20,
                                backgroundColor: "#E8F8EE",
                                alignItems: "center",
                                justifyContent: "center",
                            }}>
                                <Text style={{ fontSize: 32 }}>🛵</Text>
                            </View>
                        </View>

                        {[
                            { label: "Comandă primită", done: true },
                            { label: "În pregătire", done: true },
                            { label: "Pe drum", done: false },
                            { label: "Livrat", done: false },
                        ].map((step, index) => (
                            <View key={step.label} style={{
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 12,
                                marginBottom: index < 3 ? 12 : 0,
                            }}>
                                <View style={{
                                    width: 24,
                                    height: 24,
                                    borderRadius: 12,
                                    backgroundColor: step.done ? "#4CAF72" : "#F0F2F5",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}>
                                    <Text style={{ fontSize: 12, color: step.done ? "#fff" : "#9BA5B4", fontWeight: "700" }}>
                                        {step.done ? "✓" : ""}
                                    </Text>
                                </View>
                                <Text style={{
                                    fontSize: 14,
                                    fontWeight: step.done ? "700" : "400",
                                    color: step.done ? "#1A1A2E" : "#9BA5B4",
                                }}>
                                    {step.label}
                                </Text>
                            </View>
                        ))}
                    </View>

                    <TouchableOpacity
                        onPress={() => router.replace("/")}
                        style={{
                            backgroundColor: "#4CAF72",
                            paddingVertical: 16,
                            borderRadius: 16,
                            alignItems: "center",
                            width: "100%",
                            shadowColor: "#4CAF72",
                            shadowOffset: { width: 0, height: 4 },
                            shadowOpacity: 0.3,
                            shadowRadius: 10,
                            elevation: 4,
                            marginBottom: 12,
                        }}
                    >
                        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700" }}>
                            Înapoi acasă
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => router.replace("/(tabs)/search")}
                        style={{
                            paddingVertical: 16,
                            borderRadius: 16,
                            alignItems: "center",
                            width: "100%",
                            borderWidth: 1.5,
                            borderColor: "#E8EDF2",
                        }}
                    >
                        <Text style={{ color: "#1A1A2E", fontSize: 16, fontWeight: "600" }}>
                            Comandă din nou
                        </Text>
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </SafeAreaView>
    );
}