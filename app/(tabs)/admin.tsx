// app/admin.tsx (ANTIGA explore.tsx, RENOMEADA E AJUSTADA)

import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, View, Text, TextInput, Button, ScrollView, Alert, Keyboard, TouchableOpacity } from 'react-native';
import { supabase } from '../../lib/supabase'; // Caminho ajustado para lib/supabase
import { router } from 'expo-router';

export default function ProductManagementScreen() {
    const [productId, setProductId] = useState('');
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');

    const clearForm = () => {
        setProductId('');
        setTitle('');
        setPrice('');
        setDescription('');
        setImage('');
        Keyboard.dismiss();
    };


    const handleAddProduct = async () => {
        try {
            if (!title || !price || !description || !image) {
                Alert.alert('Atenção', 'Preencha todos os campos para adicionar um produto.');
                return;
            }

            const parsedPrice = parseFloat(price);
            if (isNaN(parsedPrice)) {
                Alert.alert('Atenção', 'O campo Preço deve ser um número válido.');
                return;
            }

            // O nome da coluna no seu código original era 'title', não 'name'
            const { error } = await supabase.from('products').insert([
                { title, price: parsedPrice, description, category: 'app-add', image: image }
            ]);

            if (error) Alert.alert('Erro', error.message);
            else { Alert.alert('Sucesso', 'Produto adicionado!'); clearForm(); }
        } catch (e: any) {
            Alert.alert('Erro Inesperado', e.message || 'Ocorreu um erro ao adicionar o produto.');
        }
    }; 

    const handleUpdateProduct = async () => {
        try {
            if (!productId) { Alert.alert('Atenção', 'Insira o ID do produto para atualizar.'); return; }

            const updateObject: { title?: string; price?: number; description?: string; image?: string } = {};
            if (title) updateObject.title = title;
            
            if (price) {
                const parsedPrice = parseFloat(price);
                if (isNaN(parsedPrice)) {
                    Alert.alert('Atenção', 'O campo Preço deve ser um número válido para atualização.');
                    return;
                }
                updateObject.price = parsedPrice;
            }
            
            if (description) updateObject.description = description;
            if (image) updateObject.image = image;
            
            if (Object.keys(updateObject).length === 0) { Alert.alert('Atenção', 'Preencha pelo menos um campo (além do ID) para atualizar.'); return; }

            const { error } = await supabase.from('products').update(updateObject).eq('id', productId);

            if (error) Alert.alert('Erro', error.message);
            else { Alert.alert('Sucesso', 'Produto atualizado!'); clearForm(); }
        } catch (e: any) {
            Alert.alert('Erro Inesperado', e.message || 'Ocorreu um erro ao atualizar o produto.');
        }
    }; 

    const handleDeleteProduct = async () => {
        try {
            if (!productId) { Alert.alert('Atenção', 'Insira o ID do produto para deletar.'); return; }

            const { error } = await supabase.from('products').delete().eq('id', productId);

            if (error) Alert.alert('Erro', error.message);
            else { Alert.alert('Sucesso', 'Produto deletado!'); clearForm(); }
        } catch (e: any) {
            Alert.alert('Erro Inesperado', e.message || 'Ocorreu um erro ao deletar o produto.');
        }
    }; 

    // Função para sair da área admin (volta para o Login)
    function handleBack() {
        Alert.alert('Sessão encerrada', 'Você saiu da área administrativa.', [
            { text: 'OK', onPress: () => router.back() }
        ]);
    }

    return (
        <SafeAreaView style={styles.safeArea}> 
            <View style={styles.headerContainer}>
                <Text style={styles.mainHeader}>Gerenciamento de Estoque 🛠️</Text>
                <TouchableOpacity style={styles.logoutButton} onPress={handleBack}>
                    <Text style={styles.logoutButtonText}>Sair</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
                <Text style={styles.header}>CRUD de Produtos</Text>
                <TextInput style={styles.input} placeholder="ID do Produto (para Editar/Deletar)" value={productId} onChangeText={setProductId} keyboardType="numeric" />
                <TextInput style={styles.input} placeholder="Título do Produto" value={title} onChangeText={setTitle} />
                <TextInput style={styles.input} placeholder="Preço" value={price} onChangeText={setPrice} keyboardType="numeric" />
                <TextInput style={[styles.input, { height: 100, textAlignVertical: 'top' }]} placeholder="Descrição" value={description} onChangeText={setDescription} multiline />
                <TextInput style={styles.input} placeholder="URL da Imagem do Produto" value={image} onChangeText={setImage} keyboardType="url" autoCapitalize="none" />

                <View style={styles.buttonContainer}>
                    <Button title="Adicionar Produto (INSERT)" onPress={handleAddProduct} color="#28a745" />
                    <Button title="Atualizar Produto (UPDATE)" onPress={handleUpdateProduct} color="#ff8c00" />
                    <Button title="Deletar Produto (DELETE)" onPress={handleDeleteProduct} color="#dc3545" />
                    <Button title="Limpar Formulário" onPress={clearForm} color="#6c757d" /> 
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#f5f5f5' },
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
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    logoutButton: {
        paddingVertical: 8,
        paddingHorizontal: 15,
        backgroundColor: '#6c757d',
        borderRadius: 5,
    },
    logoutButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
    form: { padding: 20, flexGrow: 1 },
    header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
    input: { backgroundColor: '#fff', paddingHorizontal: 15, paddingVertical: 10, borderRadius: 5, marginBottom: 15, borderWidth: 1, borderColor: '#ddd' },
    buttonContainer: { marginTop: 10, gap: 10 },
});