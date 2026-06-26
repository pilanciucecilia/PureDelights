import { CreateUserParams, GetMenuParams, SignInParams } from "@/type";
import { Account, Avatars, Client, Databases, ID, Query, Storage } from "react-native-appwrite";

export const appwriteConfig = {
    endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!,
    projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!,
    platform: "com.StickyBites.stickybites",
    databaseId: '697c7d7d002038508a88',
    bucketId: '697f9d35003a59770bd0',
    userTableId: 'user',
    categoriesTableId: 'categories',
    menuTableId: 'menu',
    addressesTableId: 'addresses',
    ordersTableId: 'orders'
}

export const client = new Client();

client
    .setEndpoint(appwriteConfig.endpoint)
    .setProject(appwriteConfig.projectId)
    .setPlatform(appwriteConfig.platform)

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
const avatars = new Avatars(client);

export const createUser = async ({ email, password, name }: CreateUserParams) => {
    try {
        const newAccount = await account.create(ID.unique(), email, password, name)
        if(!newAccount) throw Error;

        await signIn({ email, password });

        const avatarUrl = avatars.getInitialsURL(name);

        return await databases.createDocument(
            appwriteConfig.databaseId,
            appwriteConfig.userTableId,
            newAccount.$id,
            { email, name, accountId: newAccount.$id, avatar: avatarUrl }
        ); 
    } catch (e) {
        throw new Error(e as string);
    }
}

export const signIn = async ({ email, password }: SignInParams) => {
    try {
        const session = await account.createEmailPasswordSession(email, password);
    } catch (e) {
        throw new Error(e as string);
    }
}

export const getCurrentUser = async () => {
    try {
        const currentAccount = await account.get();
        if(!currentAccount) return null;

        const currentUser = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.userTableId,
            [Query.equal('accountId', currentAccount.$id)]
        )

            if(currentUser.total == 0) return null;

            return currentUser.documents[0];
    } catch (e) {
        return null;
    }
}

export const getMenu = async ({ category, query }: GetMenuParams) => {
    try {
        const queries: string[] = [];

        if(category) queries.push(Query.equal('categories', category));
        if(query) queries.push(Query.search('name', query));

        const menus = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.menuTableId,
            queries,
        )
        return menus.documents;
    } catch (e) {
        throw new Error(e as string);
    }
} 

export const getCategories = async () => {
    try {
        const categories = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.categoriesTableId,
        )

        return categories.documents;
    } catch (e) {
        throw new Error(e as string);
    }
}

export const getAddresses = async (userId: string) => {
    try {
        const result = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.addressesTableId,
            [Query.equal('userId', userId)]
        );
        return result.documents;
    } catch (e) {
        throw new Error(e as string);
    }
}

export const createAddress = async (userId: string, data: {
    label: string;
    street: string;
    number: string;
    floor?: string;
    apartment?: string;
    city: string;
    notes?: string;
    isDefault: boolean;
}) => {
    try {
        if (data.isDefault) {
            await clearDefaultAddress(userId);
        }
        return await databases.createDocument(
            appwriteConfig.databaseId,
            appwriteConfig.addressesTableId,
            ID.unique(),
            { ...data, userId }
        );
    } catch (e) {
        throw new Error(e as string);
    }
}

export const updateAddress = async (addressId: string, userId: string, data: {
    label?: string;
    street?: string;
    number?: string;
    floor?: string;
    apartment?: string;
    city?: string;
    notes?: string;
    isDefault?: boolean;
}) => {
    try {
        if (data.isDefault) {
            await clearDefaultAddress(userId);
        }
        return await databases.updateDocument(
            appwriteConfig.databaseId,
            appwriteConfig.addressesTableId,
            addressId,
            data
        );
    } catch (e) {
        throw new Error(e as string);
    }
}

export const deleteAddress = async (addressId: string) => {
    try {
        await databases.deleteDocument(
            appwriteConfig.databaseId,
            appwriteConfig.addressesTableId,
            addressId
        );
    } catch (e) {
        throw new Error(e as string);
    }
}

const clearDefaultAddress = async (userId: string) => {
    try {
        const existing = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.addressesTableId,
            [Query.equal('userId', userId), Query.equal('isDefault', true)]
        );
        await Promise.all(
            existing.documents.map((doc) =>
                databases.updateDocument(
                    appwriteConfig.databaseId,
                    appwriteConfig.addressesTableId,
                    doc.$id,
                    { isDefault: false }
                )
            )
        );
    } catch (e) {
    }
}

export const signOut = async () => {
    try {
        await account.deleteSession('current');
    } catch (e) {
        throw new Error(e as string);
    }
}

export const deleteAccount = async (userId: string) => {
    try {
        const addresses = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.addressesTableId,
            [Query.equal('userId', userId)]
        );
        await Promise.all(
            addresses.documents.map((doc) =>
                databases.deleteDocument(
                    appwriteConfig.databaseId,
                    appwriteConfig.addressesTableId,
                    doc.$id
                )
            )
        );
        await databases.deleteDocument(
            appwriteConfig.databaseId,
            appwriteConfig.userTableId,
            userId
        );
        await account.deleteSession('current');
    } catch (e) {
        throw new Error(e as string);
    }
}
