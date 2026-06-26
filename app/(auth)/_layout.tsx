import { images } from '@/constants';
import useAuthStore from '@/store/auth.store';
import { Redirect, Slot } from 'expo-router';
import { Image, ImageBackground, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';

export default function AuthLayout() {
    const { isAuthenticated } = useAuthStore();
    if (isAuthenticated) return <Redirect href="/" />

    return (
        <ImageBackground
            source={images.background}
            style={{ flex: 1, width: "100%", height: "100%" }}
            resizeMode="cover"
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View style={{
                        alignItems: "flex-end",
                        paddingTop: 60,
                        paddingRight: 24,
                        marginBottom: 20,
                    }}>
                        <Image
                            source={images.logo}
                            style={{ width: 80, height: 80 }}
                            resizeMode="contain"
                        />
                    </View>

                    <Slot />
                </ScrollView>
            </KeyboardAvoidingView>
        </ImageBackground>
    );
}