import CustomButton from "@/components/CustomButton";
import CustomInput from "@/components/CustomInput";
import { createUser } from "@/lib/appwrite";
import * as Sentry from '@sentry/react-native';
import { Link, router } from "expo-router";
import { useState } from "react";
import { Alert, Text, View } from 'react-native';

const SignUp = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', password: '' });

    const submit = async () => {
        const { name, email, password } = form;
        if (!name || !email || !password) return Alert.alert('Eroare', 'Completează toate câmpurile.');
        setIsSubmitting(true);
        try {
            await createUser({ email, password, name });
            router.replace('/');
        } catch (error: any) {
            Alert.alert('Eroare', error.message);
            Sentry.captureEvent(error);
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
                        Cont nou 
                    </Text>
                    <Text style={{ fontSize: 14, color: "#9BA5B4", marginTop: 4 }}>
                        Alătură-te comunității PureDelights
                    </Text>
                </View>

                <CustomInput
                    placeholder="Numele tău complet"
                    value={form.name}
                    onChangeText={(text) => setForm((prev) => ({ ...prev, name: text }))}
                    label="Nume complet"
                />
                <CustomInput
                    placeholder="Adresa ta de email"
                    value={form.email}
                    onChangeText={(text) => setForm((prev) => ({ ...prev, email: text }))}
                    label="Email"
                    keyboardType="email-address"
                />
                <CustomInput
                    placeholder="Alege o parolă"
                    value={form.password}
                    onChangeText={(text) => setForm((prev) => ({ ...prev, password: text }))}
                    label="Parolă"
                    secureTextEntry={true}
                />

                <CustomButton
                    title="Creează cont"
                    isLoading={isSubmitting}
                    onPress={submit}
                />

                <View style={{ flexDirection: "row", justifyContent: "center", gap: 6, marginTop: 4 }}>
                    <Text style={{ fontSize: 14, color: "#5A6475" }}>
                        Ai deja cont?
                    </Text>
                    <Link href="/sign-in" style={{ fontSize: 14, fontWeight: "700", color: "#4CAF72" }}>
                        Intră în cont
                    </Link>
                </View>
            </View>
        </View>
    );
};

export default SignUp;