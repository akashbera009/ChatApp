import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../utils/types';

type Props = NativeStackScreenProps<
    RootStackParamList,
    'ProductDetails'
>;

type Product = {
    id: string;
    name: string;
    price: string;
    description: string;
};

const products: Product[] = [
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

export default function ProductDetails({ route, navigation }: Props) {
    const { productId } = route.params;
    const product = products.find(p => p.id === productId);
    return (
        <View style={styles.container}>
            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.pop()}>
                    <Text style={styles.backBtn}>🔙</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Product Details</Text>
            </View>

            {/* CONTENT */}
            <View style={styles.content}>
                <View style={styles.card}>
                    <Text style={styles.id}>Product ID: {product?.id}</Text>

                    <Text style={styles.name}>{product?.name}</Text>

                    <Text style={styles.price}>{product?.price}</Text>

                    <Text style={styles.description}>
                        {product?.description}
                    </Text>
                </View>

                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Add To Cart</Text>
                </TouchableOpacity>
            </View>
            <View style={{ position: 'absolute', bottom: 10, left: 0, width: '100%' }}>
                <TouchableOpacity style={[styles.button, { backgroundColor: '#ff9b21' }]}
                    onPress={() => navigation.pop()}>
                    <Text style={styles.buttonText}>go back </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f6fa',
    },
    header: {
        height: 80,
        backgroundColor: '#1e203a',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    backBtn: {
        color: '#fff',
        fontSize: 18,
        marginRight: 12,
    },
    headerTitle: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    content: {
        padding: 20,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 10,
        marginBottom: 20,
    },
    id: {
        fontSize: 13,
        color: '#6b7280',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        marginVertical: 10,
        color: '#111827',
    },
    price: {
        fontSize: 20,
        fontWeight: '600',
        color: '#2563eb',
        marginBottom: 10,
    },
    description: {
        fontSize: 15,
        color: '#4b5563',
        lineHeight: 22,
    },
    button: {
        backgroundColor: '#2563eb',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
