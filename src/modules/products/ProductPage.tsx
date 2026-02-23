import * as React from 'react';
import { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    FlatList,
} from 'react-native';
import { Shimmer } from '../../utils/Shimmer';
import { serverLink } from '../../utils/common';

type Product = {
    id: string;
    name: string;
    price: string;
    description: string;
};

const PRODUCTS: Product[] = [
    {
        id: '101',
        name: 'Wireless Headphones',
        price: '$99',
        description: 'Noise cancelling over-ear headphones.',
    },
    {
        id: '102',
        name: 'Smart Watch',
        price: '$149',
        description: 'Track fitness and notifications easily.',
    },
    {
        id: '103',
        name: 'Gaming Mouse',
        price: '$59',
        description: 'High precision RGB gaming mouse.',
    },
    {
        id: '104',
        name: 'Mechanical Keyboard',
        price: '$129',
        description: 'Premium tactile mechanical keyboard.',
    },
];

const sendProductNotificaton = async() => {
    await fetch(`${serverLink}/send-product-notify`, {
        method: 'GET',
    })
}
export default function ProductPage({ navigation }: { navigation: any }) {
    const [isLoading, setIsLoading] = useState(true)
    const renderItem = ({ item }: { item: Product }) => {
        return (
            <TouchableOpacity
                onPress={() => {
                    navigation.navigate('ProductDetails', { productId: item.id })
                }}
                style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.productId}>ID: {item.id}</Text>
                    <Text style={styles.price}>{item.price}</Text>
                </View>

                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.description}>{item.description}</Text>
            </TouchableOpacity>
        );
    };
    const ListFooterItem = () => {
        const arr = new Array(4).fill(0)
        return (
            <>
                {arr.map((_, idx) =>
                    <View key={idx}
                        style={{
                            height: 100, width: '100%', marginVertical: 10, shadowColor: '#000',
                            shadowOpacity: 0.08,
                            shadowRadius: 8,
                            shadowOffset: { width: 0, height: 4 },
                            elevation: 3,
                        }}>
                        <Shimmer style={styles.cardShimmer} />
                    </View>
                )
                }
            </>
        )
    }
    return (
        <View style={{ flex: 1, backgroundColor: '#f4f6fa' }}>

            {/* PRODUCT LIST */}
            <FlatList
                data={PRODUCTS}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={{ padding: 16 }}
                showsVerticalScrollIndicator={false}
                ListFooterComponent={ListFooterItem}
            />

            <TouchableOpacity
                onPress={sendProductNotificaton}
                style={{ position: 'absolute', bottom: 10, left: 0, width: '100%', backgroundColor: '#5dec5d', padding: 16, borderRadius: 12 }}>
                <Text style={{ color: '#000', fontWeight: 'bold', textAlign: 'center', fontSize: 18 }}>Send Product Notification</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        height: 100,
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 30,
        paddingHorizontal: 20,
    },
    backBtn: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: 'bold',
        marginRight: 12,
    },
    headerTitle: {
        color: '#ffffff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 14,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
    },
    cardShimmer: {
        ...StyleSheet.absoluteFill,
        height: 100,
        width: '100%'
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    productId: {
        fontSize: 12,
        color: '#6b7280',
    },
    price: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2563eb',
    },
    name: {
        fontSize: 18,
        fontWeight: '700',
        marginTop: 6,
        color: '#111827',
    },
    description: {
        marginTop: 6,
        fontSize: 14,
        color: '#4b5563',
    },
});
