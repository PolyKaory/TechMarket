// app/client-view.tsx (ANTIGA index.tsx, RENOMEADA E AJUSTADA)

import React, { useCallback, useState } from 'react';
import { StyleSheet, View, Text, FlatList, ActivityIndicator, Image, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { supabase } from '../../lib/supabase';
// Certifique-se de que a interface Product está correta em seu projeto
import { Product } from '../../types/product'; 

export default function ProductListScreen() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const { data, error: dbError } = await supabase
                .from('products')
                .select('*')
                .order('id', { ascending: true });

            if (dbError) throw dbError;
            setProducts(data || []);
            setError(null);
        } catch (err: any) {
            setError('Ocorreu um erro ao buscar os produtos.');
            console.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchProducts();
        }, [])
    );

    function formatPrice(price: number): string {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        }).format(price);
    }
    
    // Função de Sair/Voltar para a tela de Login
    function handleLogout() {
        // Mostra um alerta de confirmação simples e volta para a tela de login
        Alert.alert('Saindo', 'Você saiu com sucesso.', [
            { text: 'OK', onPress: () => router.back() }
        ]);
    }

    if (loading) {
        return <View style={styles.center}><ActivityIndicator size="large" color="#007AFF" /></View>;
    }

    if (error) {
        return <View style={styles.center}><Text style={styles.errorText}>{error}</Text></View>
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.headerContainer}>
                <Text style={styles.mainHeader}>Vitrine de Produtos</Text>
                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Text style={styles.logoutButtonText}>Sair</Text>
                </TouchableOpacity>
            </View>
            
            <FlatList
                data={products}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.productContainer}>
                        <Image 
                            source={{ uri: item.image }} 
                            style={styles.productImage} 
                            // Propriedade title não existe no seu type, usando 'title' ou 'name' conforme seu código original
                            defaultSource={require('../../assets/images/placeholder.png')} // Opcional: imagem de placeholder local
                        /> 
                        <View style={styles.infoContainer}>
                            {/* Corrigindo a propriedade para 'title' ou a que estiver correta em seu Product type */}
                            <Text style={styles.productTitle} numberOfLines={2}>({item.id}) {item.title || item.name}</Text>
                            <Text style={styles.productPrice}>{formatPrice(item.price)}</Text>
                        </View>
                    </View>
                )}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#f8f8f8' },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    mainHeader: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
    },
    logoutButton: {
        paddingVertical: 8,
        paddingHorizontal: 15,
        backgroundColor: '#dc3545',
        borderRadius: 5,
    },
    logoutButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    errorText: { color: 'red', fontSize: 16 },
    productContainer: { 
        flexDirection: 'row', padding: 10, marginVertical: 8, marginHorizontal: 16, 
        backgroundColor: '#ffffff', borderRadius: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, 
        shadowOpacity: 0.22, shadowRadius: 2.22, elevation: 3 
    },
    productImage: { width: 100, height: 100, resizeMode: 'contain', marginRight: 10 },
    infoContainer: { flex: 1, justifyContent: 'center' },
    productTitle: { fontSize: 16, fontWeight: 'bold' },
    productPrice: { fontSize: 18, color: '#2e8b57', marginTop: 8 },
});