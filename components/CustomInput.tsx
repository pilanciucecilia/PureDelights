import { CustomInputProps } from "@/type";
import { useState } from "react";
import { Text, TextInput, View } from 'react-native';

const CustomInput = ({
    placeholder = 'Enter text',
    value,
    onChangeText,
    label,
    secureTextEntry = false,
    keyboardType = "default"
}: CustomInputProps) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View style={{ width: "100%" }}>
            <Text style={{
                fontSize: 12,
                fontWeight: "600",
                color: "#5A6475",
                marginBottom: 6,
                textTransform: "uppercase",
                letterSpacing: 0.5,
            }}>
                {label}
            </Text>
            <TextInput
                autoCapitalize="none"
                autoCorrect={false}
                value={value}
                onChangeText={onChangeText}
                secureTextEntry={secureTextEntry}
                keyboardType={keyboardType}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder={placeholder}
                placeholderTextColor="#C4CBD6"
                style={{
                    backgroundColor: "#F7F8FA",
                    borderRadius: 12,
                    paddingHorizontal: 14,
                    paddingVertical: 12,
                    fontSize: 14,
                    color: "#1A1A2E",
                    borderWidth: 1.5,
                    borderColor: isFocused ? "#4CAF72" : "#E8EDF2",
                }}
            />
        </View>
    );
};

export default CustomInput;