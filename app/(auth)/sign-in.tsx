import CustomButton from "@/components/CustomButton";
import CustomInput from "@/components/CustomInput";
import { signIn } from "@/lib/appwrite";
import useAuthStore from "@/store/auth.store";
import * as Sentry from '@sentry/react-native';
import { Link, router } from "expo-router";
import { useState } from "react";
import { Alert, Text, View } from 'react-native';

const SignIn = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [form, setForm] = useState({ email: '', password: '' });
    const { fetchAuthenticatedUser } = useAuthStore();

    const submit = async () => {
        const { email, password } = form;
        if (!email || !password) return Alert.alert('Eroare', 'Completează email-ul și parola.');
        setIsSubmitting(true);
        try {
            await signIn({ email, password });
            await fetchAuthenticatedUser();
            router.replace('/');
        } catch (error: any) {
            if (error.message?.includes("active session")) {
                await fetchAuthenticatedUser();
                router.replace('/');
            } else {
                Alert.alert('Eroare', error.message);
                Sentry.captureEvent(error);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <View style={{ flex: 1, paddingHorizontal: 24, paddingBottom: 40 }}>
            <View style={{
                backgroundColor: "rgba(255,255,255,0.92)",
                borderRadius: 24,
                padding: 24,
                gap: 16,
                shadowColor: "#1A1A2E",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.1,
                shadowRadius: 16,
                elevation: 4,
            }}>
                <View style={{ marginBottom: 8 }}>
                    <Text style={{ fontSize: 26, fontWeight: "800", color: "#1A1A2E", letterSpacing: -0.3 }}>
                        Bun venit! 
                    </Text>
                    <Text style={{ fontSize: 14, color: "#9BA5B4", marginTop: 4 }}>
                        Intră în contul tău PureDelights
                    </Text>
                </View>

                <CustomInput
                    placeholder="Adresa ta de email"
                    value={form.email}
                    onChangeText={(text) => setForm((prev) => ({ ...prev, email: text }))}
                    label="Email"
                    keyboardType="email-address"
                />
                <CustomInput
                    placeholder="Parola ta"
                    value={form.password}
                    onChangeText={(text) => setForm((prev) => ({ ...prev, password: text }))}
                    label="Parolă"
                    secureTextEntry={true}
                />

                <CustomButton
                    title="Intră în cont"
                    isLoading={isSubmitting}
                    onPress={submit}
                />

                <View style={{ flexDirection: "row", justifyContent: "center", gap: 6, marginTop: 4 }}>
                    <Text style={{ fontSize: 14, color: "#5A6475" }}>
                        Nu ai cont?
                    </Text>
                    <Link href="/sign-up" style={{ fontSize: 14, fontWeight: "700", color: "#4CAF72" }}>
                        Creează unul
                    </Link>
                </View>
            </View>
        </View>
    );
};

export default SignIn;