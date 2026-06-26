import { images } from "@/constants";
import { useCartStore } from "@/store/cart.store";
import { router } from "expo-router";
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

const CartButton = () => {
    const { getTotalItems } = useCartStore();
    const totalItems = getTotalItems();

    return (
        <TouchableOpacity
            onPress={() => router.push('/cart')}
            style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: "#F7F8FA",
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 1,
                borderColor: "#E8EDF2",
            }}
        >
            <Image
                source={images.bag}
                style={{ width: 22, height: 22 }}
                resizeMode="contain"
                tintColor="#1A1A2E"
            />
            {totalItems > 0 && (
                <View style={{
                    position: "absolute",
                    top: -6,
                    right: -6,
                    backgroundColor: "#4CAF72",
                    borderRadius: 10,
                    minWidth: 18,
                    height: 18,
                    alignItems: "center",
                    justifyContent: "center",
                    paddingHorizontal: 4,
                }}>
                    <Text style={{ color: "#fff", fontSize: 11, fontWeight: "700" }}>
                        {totalItems}
                    </Text>
                </View>
            )}
        </TouchableOpacity>
    );
};

export default CartButton;