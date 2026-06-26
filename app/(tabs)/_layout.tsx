import { images } from '@/constants';
import useAuthStore from '@/store/auth.store';
import { TabBarIconProps } from '@/type';
import { Redirect, Tabs } from 'expo-router';
import { Image, View } from 'react-native';

const TabBarIcon = ({ focused, icon }: TabBarIconProps) => (
    <View style={{ alignItems: "center", justifyContent: "center" }}>
        <Image
            source={icon}
            style={{ width: 26, height: 26 }}
            resizeMode="contain"
            tintColor={focused ? '#4CAF72' : '#5D5F6D'}
        />
    </View>
);

export default function TabLayout() {
    const { isAuthenticated } = useAuthStore();
    if (!isAuthenticated) return <Redirect href="/(auth)/sign-in" />

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: true,
                tabBarLabelStyle: {
                    fontSize: 15,
                    fontWeight: "700",
                },
                tabBarActiveTintColor: '#4CAF72',
                tabBarInactiveTintColor: '#5D5F6D',
                tabBarStyle: {
                    borderTopLeftRadius: 50,
                    borderTopRightRadius: 50,
                    borderBottomLeftRadius: 50,
                    borderBottomRightRadius: 50,
                    marginHorizontal: 10,
                    height: 60,
                    position: 'absolute',
                    bottom: 40,
                    backgroundColor: 'white',
                    shadowColor: '#1a1a1a',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 5,
                }
            }}
        >
            <Tabs.Screen
                name='index'
                options={{
                    title: 'Acasă',
                    tabBarIcon: ({ focused }) => <TabBarIcon icon={images.home} focused={focused} title="Acasă" />
                }}
            />
            <Tabs.Screen
                name='search'
                options={{
                    title: 'Meniu',
                    tabBarIcon: ({ focused }) => <TabBarIcon icon={images.search} focused={focused} title="Meniu" />
                }}
            />
            <Tabs.Screen
                name='cart'
                options={{
                    title: 'Coș',
                    tabBarIcon: ({ focused }) => <TabBarIcon icon={images.bag} focused={focused} title="Coș" />
                }}
            />
            <Tabs.Screen
                name='profile'
                options={{
                    title: 'Profil',
                    tabBarIcon: ({ focused }) => <TabBarIcon icon={images.person} focused={focused} title="Profil" />
                }}
            />
        </Tabs>
    );
}