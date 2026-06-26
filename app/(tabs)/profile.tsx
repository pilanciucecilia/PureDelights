import { createAddress, deleteAccount, deleteAddress, getAddresses, signOut, updateAddress } from "@/lib/appwrite";
import useAuthStore from "@/store/auth.store";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Image,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Address {
    id: string;
    label: string;
    street: string;
    number: string;
    floor?: string;
    apartment?: string;
    city: string;
    notes?: string;
    isDefault: boolean;
}

const EMPTY_FORM = {
    label: "",
    street: "",
    number: "",
    floor: "",
    apartment: "",
    city: "",
    notes: "",
};

const AddressCard = ({
    address,
    onEdit,
    onSetDefault,
    onDelete,
}: {
    address: Address;
    onEdit: (a: Address) => void;
    onSetDefault: (id: string) => void;
    onDelete: (id: string) => void;
}) => (
    <View
        style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            padding: 16,
            marginBottom: 12,
            borderLeftWidth: 4,
            borderLeftColor: address.isDefault ? "#4CAF72" : "#E8EDF2",
            shadowColor: "#1A1A2E",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 2,
        }}
    >
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 6 }}>
            <Text style={{ fontSize: 13, marginRight: 6 }}>📍</Text>
            <Text style={{ fontSize: 14, fontWeight: "700", color: "#1A1A2E", flex: 1 }}>
                {address.label || "Adresă"}
            </Text>
            {address.isDefault && (
                <View style={{ backgroundColor: "#E8F8EE", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 20 }}>
                    <Text style={{ color: "#4CAF72", fontSize: 11, fontWeight: "600" }}>Implicită</Text>
                </View>
            )}
        </View>

        <Text style={{ color: "#5A6475", fontSize: 13, lineHeight: 20 }}>
            {address.street} nr. {address.number}
            {address.floor ? `, et. ${address.floor}` : ""}
            {address.apartment ? `, ap. ${address.apartment}` : ""}
            {"\n"}{address.city}
        </Text>
        {address.notes ? (
            <Text style={{ color: "#9BA5B4", fontSize: 12, marginTop: 4 }}>💬 {address.notes}</Text>
        ) : null}

        <View style={{ flexDirection: "row", marginTop: 12, gap: 8 }}>
            {!address.isDefault && (
                <TouchableOpacity
                    onPress={() => onSetDefault(address.id)}
                    style={{ flex: 1, paddingVertical: 7, borderRadius: 10, borderWidth: 1, borderColor: "#4CAF72", alignItems: "center" }}
                >
                    <Text style={{ color: "#4CAF72", fontSize: 12, fontWeight: "600" }}>Setează implicită</Text>
                </TouchableOpacity>
            )}
            <TouchableOpacity
                onPress={() => onEdit(address)}
                style={{ flex: 1, paddingVertical: 7, borderRadius: 10, backgroundColor: "#F7F8FA", alignItems: "center" }}
            >
                <Text style={{ color: "#1A1A2E", fontSize: 12, fontWeight: "600" }}>Modifică</Text>
            </TouchableOpacity>
            <TouchableOpacity
                onPress={() =>
                    Alert.alert("Șterge adresa", "Ești sigur?", [
                        { text: "Anulează", style: "cancel" },
                        { text: "Șterge", style: "destructive", onPress: () => onDelete(address.id) },
                    ])
                }
                style={{ paddingVertical: 7, paddingHorizontal: 12, borderRadius: 10, backgroundColor: "#FFF0F0", alignItems: "center" }}
            >
                <Text style={{ color: "#E05252", fontSize: 12, fontWeight: "600" }}>🗑️</Text>
            </TouchableOpacity>
        </View>
    </View>
);

const Field = ({
    label,
    value,
    onChangeText,
    placeholder,
}: {
    label: string;
    value: string;
    onChangeText: (t: string) => void;
    placeholder?: string;
}) => (
    <View style={{ marginBottom: 14 }}>
        <Text style={{ fontSize: 12, fontWeight: "600", color: "#5A6475", marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>
            {label}
        </Text>
        <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor="#C4CBD6"
            style={{ backgroundColor: "#F7F8FA", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 11, fontSize: 14, color: "#1A1A2E", borderWidth: 1, borderColor: "#E8EDF2" }}
        />
    </View>
);

const Profile = () => {
    const { user, setUser, setIsAuthenticated } = useAuthStore();
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingAddress, setEditingAddress] = useState<Address | null>(null);
    const [form, setForm] = useState(EMPTY_FORM);

    useEffect(() => {
        if (!user?.$id) return;
        getAddresses(user.$id)
            .then((docs) => {
                setAddresses(docs.map((d) => ({
                    id: d.$id,
                    label: d.label ?? "",
                    street: d.street,
                    number: d.number,
                    floor: d.floor ?? "",
                    apartment: d.apartment ?? "",
                    city: d.city,
                    notes: d.notes ?? "",
                    isDefault: d.isDefault,
                })));
            })
            .catch(() => Alert.alert("Eroare", "Nu am putut încărca adresele."))
            .finally(() => setLoading(false));
    }, [user?.$id]);

    const openAddModal = () => {
        setEditingAddress(null);
        setForm(EMPTY_FORM);
        setModalVisible(true);
    };

    const openEditModal = (address: Address) => {
        setEditingAddress(address);
        setForm({
            label: address.label,
            street: address.street,
            number: address.number,
            floor: address.floor ?? "",
            apartment: address.apartment ?? "",
            city: address.city,
            notes: address.notes ?? "",
        });
        setModalVisible(true);
    };

    const saveAddress = async () => {
        if (!form.street || !form.number || !form.city) {
            Alert.alert("Câmpuri obligatorii", "Completează strada, numărul și orașul.");
            return;
        }
        setSaving(true);
        try {
            if (editingAddress) {
                await updateAddress(editingAddress.id, user!.$id, {
                    ...form,
                    isDefault: editingAddress.isDefault,
                });
                setAddresses((prev) =>
                    prev.map((a) => a.id === editingAddress.id ? { ...a, ...form } : a)
                );
            } else {
                const isFirst = addresses.length === 0;
                const created = await createAddress(user!.$id, { ...form, isDefault: isFirst });
                setAddresses((prev) => [
                    ...prev,
                    { id: created.$id, ...form, isDefault: isFirst }
                ]);
            }
            setModalVisible(false);
        } catch {
            Alert.alert("Eroare", "Nu am putut salva adresa.");
        } finally {
            setSaving(false);
        }
    };

    const setDefault = async (id: string) => {
        try {
            await updateAddress(id, user!.$id, { isDefault: true });
            setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
        } catch {
            Alert.alert("Eroare", "Nu am putut actualiza adresa.");
        }
    };

    const handleDeleteAddress = async (id: string) => {
        try {
            await deleteAddress(id);
            setAddresses((prev) => {
                const remaining = prev.filter((a) => a.id !== id);
                if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
                    remaining[0].isDefault = true;
                    updateAddress(remaining[0].id, user!.$id, { isDefault: true });
                }
                return remaining;
            });
        } catch {
            Alert.alert("Eroare", "Nu am putut șterge adresa.");
        }
    };

    const handleSignOut = async () => {
        try {
            await signOut();
            setUser(null);
            setIsAuthenticated(false);
            router.replace("/(auth)/sign-in");
        } catch {
            Alert.alert("Eroare", "Nu am putut deconecta contul.");
        }
    };

    const handleDeleteAccount = () => {
        Alert.alert(
            "Șterge contul",
            "Ești sigur? Această acțiune este ireversibilă și toate datele tale vor fi șterse.",
            [
                { text: "Anulează", style: "cancel" },
                {
                    text: "Șterge contul",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await deleteAccount(user!.$id);
                            setUser(null);
                            router.replace("/(auth)/sign-up");
                        } catch {
                            Alert.alert("Eroare", "Nu am putut șterge contul.");
                        }
                    },
                },
            ]
        );
    };

    if (loading) {
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: "#F7F8FA", justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" color="#4CAF72" />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#F7F8FA" }}>
            <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>

                <View style={{ backgroundColor: "#FFFFFF", marginHorizontal: 20, marginTop: 20, borderRadius: 24, padding: 24, alignItems: "center", shadowColor: "#1A1A2E", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.07, shadowRadius: 16, elevation: 3 }}>
                    <View style={{ padding: 3, borderRadius: 999, borderWidth: 2.5, borderColor: "#4CAF72", marginBottom: 14 }}>
                        <Image source={{ uri: user?.avatar }} style={{ width: 88, height: 88, borderRadius: 999 }} />
                    </View>
                    <Text style={{ fontSize: 22, fontWeight: "800", color: "#1A1A2E", letterSpacing: -0.3 }}>{user?.name}</Text>
                    <Text style={{ fontSize: 14, color: "#9BA5B4", marginTop: 4 }}>{user?.email}</Text>
                    {addresses.length > 0 && (
                        <View style={{ marginTop: 14, backgroundColor: "#E8F8EE", paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, flexDirection: "row", alignItems: "center", gap: 6 }}>
                            <Text style={{ fontSize: 13, color: "#4CAF72", fontWeight: "600" }}>
                                {addresses.find((a) => a.isDefault)?.city ?? ""} · livrare activă
                            </Text>
                        </View>
                    )}
                </View>

                <View style={{ marginHorizontal: 20, marginTop: 28 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                        <Text style={{ fontSize: 17, fontWeight: "800", color: "#1A1A2E", letterSpacing: -0.2 }}>Adresele mele</Text>
                        <TouchableOpacity
                            onPress={openAddModal}
                            style={{ flexDirection: "row", alignItems: "center", backgroundColor: "#4CAF72", paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, gap: 5 }}
                        >
                            <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700", lineHeight: 18 }}>+</Text>
                            <Text style={{ color: "#fff", fontSize: 13, fontWeight: "600" }}>Adaugă</Text>
                        </TouchableOpacity>
                    </View>

                    {addresses.length === 0 ? (
                        <View style={{ backgroundColor: "#FFFFFF", borderRadius: 16, padding: 28, alignItems: "center", borderWidth: 1.5, borderColor: "#E8EDF2", borderStyle: "dashed" }}>
                            <Text style={{ fontSize: 32, marginBottom: 10 }}>🗺️</Text>
                            <Text style={{ fontSize: 15, fontWeight: "700", color: "#1A1A2E", marginBottom: 4 }}>Nicio adresă salvată</Text>
                            <Text style={{ fontSize: 13, color: "#9BA5B4", textAlign: "center", lineHeight: 19 }}>
                                Adaugă o adresă de livrare{"\n"}pentru comenzi mai rapide.
                            </Text>
                        </View>
                    ) : (
                        addresses.map((a) => (
                            <AddressCard key={a.id} address={a} onEdit={openEditModal} onSetDefault={setDefault} onDelete={handleDeleteAddress} />
                        ))
                    )}
                </View>

                <View style={{ marginHorizontal: 20, marginTop: 32, gap: 12 }}>
                    <TouchableOpacity
                        onPress={handleSignOut}
                        style={{ backgroundColor: "#FFFFFF", paddingVertical: 16, borderRadius: 16, alignItems: "center", flexDirection: "row", justifyContent: "center", gap: 8, shadowColor: "#1A1A2E", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 }}
                    >
                        <Text style={{ color: "#1A1A2E", fontSize: 15, fontWeight: "600" }}>Deconectare</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handleDeleteAccount}
                        style={{ backgroundColor: "#FFF0F0", paddingVertical: 16, borderRadius: 16, alignItems: "center", flexDirection: "row", justifyContent: "center", gap: 8 }}
                    >
                        <Text style={{ color: "#E05252", fontSize: 15, fontWeight: "600" }}>Șterge contul</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>

            <Modal visible={modalVisible} animationType="slide" transparent onRequestClose={() => setModalVisible(false)}>
                <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
                    <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(26,26,46,0.35)" }}>
                        <View style={{ backgroundColor: "#FFFFFF", borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, paddingBottom: 36 }}>
                            <View style={{ width: 40, height: 4, backgroundColor: "#E8EDF2", borderRadius: 99, alignSelf: "center", marginBottom: 20 }} />
                            <Text style={{ fontSize: 18, fontWeight: "800", color: "#1A1A2E", marginBottom: 20, letterSpacing: -0.2 }}>
                                {editingAddress ? "Modifică adresa" : "Adresă nouă"}
                            </Text>

                            <Field label="Etichetă (ex: Acasă, Birou)" value={form.label} onChangeText={(t) => setForm({ ...form, label: t })} placeholder="Acasă" />

                            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                                <View style={{ width: "63%" }}>
                                    <Field label="Stradă *" value={form.street} onChangeText={(t) => setForm({ ...form, street: t })} placeholder="Str. Florilor" />
                                </View>
                                <View style={{ width: "33%" }}>
                                    <Field label="Număr *" value={form.number} onChangeText={(t) => setForm({ ...form, number: t })} placeholder="12A" />
                                </View>
                            </View>

                            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                                <View style={{ width: "48%" }}>
                                    <Field label="Etaj" value={form.floor} onChangeText={(t) => setForm({ ...form, floor: t })} placeholder="2" />
                                </View>
                                <View style={{ width: "48%" }}>
                                    <Field label="Apartament" value={form.apartment} onChangeText={(t) => setForm({ ...form, apartment: t })} placeholder="8" />
                                </View>
                            </View>

                            <Field label="Oraș *" value={form.city} onChangeText={(t) => setForm({ ...form, city: t })} placeholder="Cluj-Napoca" />
                            <Field label="Instrucțiuni livrare" value={form.notes} onChangeText={(t) => setForm({ ...form, notes: t })} placeholder="Ex: Interfon defect, sunați la telefon" />

                            <TouchableOpacity
                                onPress={saveAddress}
                                disabled={saving}
                                style={{ backgroundColor: "#4CAF72", paddingVertical: 16, borderRadius: 16, alignItems: "center", marginTop: 4, shadowColor: "#4CAF72", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 4, opacity: saving ? 0.7 : 1 }}
                            >
                                {saving ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700", letterSpacing: 0.2 }}>
                                        {editingAddress ? "Salvează modificările" : "Adaugă adresa"}
                                    </Text>
                                )}
                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => setModalVisible(false)} style={{ alignItems: "center", marginTop: 14 }}>
                                <Text style={{ color: "#9BA5B4", fontSize: 14, fontWeight: "500" }}>Anulează</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
        </SafeAreaView>
    );
};

export default Profile;