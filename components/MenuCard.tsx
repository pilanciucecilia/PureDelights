import { useCartStore } from '@/store/cart.store';
import { MenuItem } from '@/type';
import { Text, TouchableOpacity, View } from 'react-native';

const MenuCard = ({ item: { $id, name, price, type }, onPress }: { item: MenuItem; onPress: () => void }) => {
    const { addItem } = useCartStore();

    return (
        <TouchableOpacity
            onPress={onPress}
            style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 20,
                overflow: "hidden",
                shadowColor: "#1A1A2E",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.08,
                shadowRadius: 12,
                elevation: 4,
            }}
        >
            <View style={{
                height: 50,
                alignItems: "center",
                justifyContent: "center",
                padding: 8,
                borderBottomWidth: 1,
                borderBottomColor: "#F0F2F5",
            }}>
                <Text style={{
                    fontSize: 12,
                    fontWeight: "700",
                    color: "#1A1A2E",
                    textAlign: "center",
                }} numberOfLines={2}>
                    {name}
                </Text>
            </View>

            <View style={{ padding: 12 }}>
                <Text style={{
                    fontSize: 14,
                    fontWeight: "700",
                    color: "#4CAF72",
                    textAlign: "center",
                    marginBottom: 10,
                }}>
                    {price} lei
                </Text>

                <TouchableOpacity
                    onPress={(e) => {
                        e.stopPropagation();
                        addItem({ id: $id, name, price, image_url: "", type, customizations: [] });
                    }}
                    style={{
                        backgroundColor: "#4CAF72",
                        borderRadius: 12,
                        paddingVertical: 8,
                        alignItems: "center",
                    }}
                >
                    <Text style={{ color: "#fff", fontSize: 13, fontWeight: "700" }}>
                        + Adaugă
                    </Text>
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
};

export default MenuCard;