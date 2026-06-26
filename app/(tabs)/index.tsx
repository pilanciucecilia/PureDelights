import { images } from "@/constants";
import useAuthStore from "@/store/auth.store";
import { router } from "expo-router";
import {
    ImageBackground,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
    const { user } = useAuthStore();

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#F7F8FA" }} edges={["top"]}>
            <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>

                <View style={{
                    marginHorizontal: 16,
                    marginTop: 16,
                    borderRadius: 28,
                    overflow: "hidden",
                    height: 480,
                }}>
                    <ImageBackground
                        source={images.homephoto}
                        style={{ flex: 1, justifyContent: "space-between" }}
                        resizeMode="cover"
                    >
                        <View style={{
                            position: "absolute",
                            bottom: 0, left: 0, right: 0,
                            height: "70%",
                            backgroundColor: "rgba(10, 30, 15, 0.62)",
                            borderBottomLeftRadius: 28,
                            borderBottomRightRadius: 28,
                        }} />

                        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 18 }}>
                            <View>
                                <Text style={{ color: "#1A1A2E", fontSize: 12, fontWeight: "600", letterSpacing: 1, textTransform: "uppercase" }}>
                                    Bun venit
                                </Text>
                                <Text style={{ color: "#1A1A2E", fontSize: 16, fontWeight: "700", marginTop: 2 }}>
                                    {user?.name ? `${user.name.split(" ")[0]}` : "PureDelights"}
                                </Text>
                            </View>
                        </View>

                        <View style={{ padding: 22, paddingBottom: 28 }}>
                            <View style={{
                                alignSelf: "flex-start",
                                backgroundColor: "#4CAF72",
                                paddingHorizontal: 12,
                                paddingVertical: 4,
                                borderRadius: 20,
                                marginBottom: 12,
                            }}>
                                <Text style={{ color: "#fff", fontSize: 12, fontWeight: "700", letterSpacing: 0.5 }}>
                                    PureDelights
                                </Text>
                            </View>

                            <Text style={{
                                color: "#fff",
                                fontSize: 34,
                                fontWeight: "800",
                                lineHeight: 40,
                                letterSpacing: -0.5,
                                marginBottom: 8,
                            }}>
                                Mâncare bună,{"\n"}făcută cu grijă.
                            </Text>

                            <Text style={{
                                color: "rgba(255,255,255,0.75)",
                                fontSize: 14,
                                lineHeight: 21,
                                marginBottom: 24,
                            }}>
                                Ingrediente locale, rețete sănătoase,{"\n"}livrate direct la tine.
                            </Text>

                            <TouchableOpacity
                                onPress={() => router.push("/(tabs)/search")}
                                style={{
                                    backgroundColor: "#4CAF72",
                                    paddingVertical: 15,
                                    borderRadius: 16,
                                    alignItems: "center",
                                    shadowColor: "#4CAF72",
                                    shadowOffset: { width: 0, height: 4 },
                                    shadowOpacity: 0.4,
                                    shadowRadius: 12,
                                    elevation: 5,
                                }}
                            >
                                <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700", letterSpacing: 0.2 }}>
                                    Comandă acum
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </ImageBackground>
                </View>

                <View style={{ marginHorizontal: 16, marginTop: 20 }}>
                    <Text style={{
                        fontSize: 13,
                        fontWeight: "700",
                        color: "#9BA5B4",
                        letterSpacing: 1,
                        textTransform: "uppercase",
                        marginBottom: 12,
                    }}>
                        De ce PureDelights?
                    </Text>

                    <View style={{ gap: 10 }}>
                        {[
                            { title: "Proaspăt zilnic", desc: "Preparăm în fiecare dimineață cu ingrediente de sezon." },
                            { title: "Local", desc: "Colaborăm cu producători locali din zona ta." },
                            { title: "Sănătos", desc: "Fără aditivi, fără conservanți - doar ce e bun pentru tine." },
                        ].map((item) => (
                            <View key={item.title} style={{
                                backgroundColor: "#FFFFFF",
                                borderRadius: 16,
                                padding: 16,
                                shadowColor: "#1A1A2E",
                                shadowOffset: { width: 0, height: 2 },
                                shadowOpacity: 0.05,
                                shadowRadius: 8,
                                elevation: 1,
                            }}>
                                <Text style={{ fontSize: 14, fontWeight: "700", color: "#1A1A2E", marginBottom: 4 }}>
                                    {item.title}
                                </Text>
                                <Text style={{ fontSize: 13, color: "#9BA5B4", lineHeight: 18 }}>
                                    {item.desc}
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>

                <View style={{
                    marginHorizontal: 16,
                    marginTop: 20,
                    backgroundColor: "#1A1A2E",
                    borderRadius: 20,
                    padding: 20,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}>
                    <View>
                        <Text style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: "600", letterSpacing: 0.5 }}>
                            PROGRAM LIVRARE
                        </Text>
                        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700", marginTop: 4 }}>
                            Lun - Dum
                        </Text>
                        <Text style={{ color: "#4CAF72", fontSize: 14, fontWeight: "600", marginTop: 2 }}>
                            10:00 - 22:00
                        </Text>
                    </View>
                    <View style={{ alignItems: "flex-end" }}>
                        <Text style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: "600", letterSpacing: 0.5 }}>
                            LIVRARE ÎN
                        </Text>
                        <Text style={{ color: "#fff", fontSize: 28, fontWeight: "800", marginTop: 2 }}>
                            30 min
                        </Text>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}