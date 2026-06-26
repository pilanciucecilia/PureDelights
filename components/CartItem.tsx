import { images } from "@/constants";
import { useCartStore } from "@/store/cart.store";
import { CartItemType } from "@/type";
import { Image, Text, TouchableOpacity, View } from "react-native";

const CartItem = ({ item }: { item: CartItemType }) => {
    const { increaseQty, decreaseQty, removeItem } = useCartStore();
    const initials = item.name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();

    return (
        <View style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            padding: 14,
            marginBottom: 12,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            shadowColor: "#1A1A2E",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 2,
        }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12, flex: 1 }}>
                <View style={{
                    width: 72,
                    height: 72,
                    borderRadius: 14,
                    backgroundColor: "#F7F8FA",
                    alignItems: "center",
                    justifyContent: "center",
                    borderWidth: 1,
                    borderColor: "#E8EDF2",
                }}>
                    <Text style={{ fontSize: 20, fontWeight: "800", color: "#4CAF72" }}>
                        {initials}
                    </Text>
                </View>

                <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 14, fontWeight: "700", color: "#1A1A2E" }} numberOfLines={1}>
                        {item.name}
                    </Text>
                    <Text style={{ fontSize: 14, fontWeight: "700", color: "#4CAF72", marginTop: 2 }}>
                        {item.price} lei
                    </Text>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginTop: 8 }}>
                        <TouchableOpacity
                            onPress={() => decreaseQty(item.id)}
                            style={{
                                width: 28, height: 28, borderRadius: 8,
                                backgroundColor: "#F7F8FA",
                                alignItems: "center", justifyContent: "center",
                                borderWidth: 1, borderColor: "#E8EDF2",
                            }}
                        >
                            <Image source={images.minus} style={{ width: 12, height: 12 }} resizeMode="contain" tintColor="#4CAF72" />
                        </TouchableOpacity>

                        <Text style={{ fontSize: 14, fontWeight: "700", color: "#1A1A2E", minWidth: 16, textAlign: "center" }}>
                            {item.quantity}
                        </Text>

                        <TouchableOpacity
                            onPress={() => increaseQty(item.id)}
                            style={{
                                width: 28, height: 28, borderRadius: 8,
                                backgroundColor: "#4CAF72",
                                alignItems: "center", justifyContent: "center",
                            }}
                        >
                            <Image source={images.plus} style={{ width: 12, height: 12 }} resizeMode="contain" tintColor="#fff" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            <TouchableOpacity
                onPress={() => removeItem(item.id)}
                style={{
                    width: 36, height: 36, borderRadius: 10,
                    backgroundColor: "#FFF0F0",
                    alignItems: "center", justifyContent: "center",
                    marginLeft: 8,
                }}
            >
                <Image source={images.trash} style={{ width: 16, height: 16 }} resizeMode="contain" tintColor="#E05252" />
            </TouchableOpacity>
        </View>
    );
};

export default CartItem;