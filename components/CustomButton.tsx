import { CustomButtonProps } from "@/type";
import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';

const CustomButton = ({
    onPress,
    title = "Click Me",
    style,
    textStyle,
    leftIcon,
    isLoading = false
}: CustomButtonProps) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={{
                backgroundColor: "#4CAF72",
                paddingVertical: 15,
                borderRadius: 16,
                alignItems: "center",
                justifyContent: "center",
                shadowColor: "#4CAF72",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 10,
                elevation: 4,
            }}
        >
            {leftIcon}
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center" }}>
                {isLoading ? (
                    <ActivityIndicator size="small" color="white" />
                ) : (
                    <Text style={{ color: "#fff", fontSize: 15, fontWeight: "700", letterSpacing: 0.2 }}>
                        {title}
                    </Text>
                )}
            </View>
        </TouchableOpacity>
    );
};

export default CustomButton;