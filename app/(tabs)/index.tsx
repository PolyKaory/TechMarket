// app/index.tsx (Atualizado para Login de Funcionário)
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, View, Text, TextInput, Alert, TouchableOpacity, Keyboard, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../../lib/supabase'; // Importe o supabase

// Senha fallback/email do MVP
const ADMIN_EMAIL = 'gerente@techmarket.com'; 
const ADMIN_PASSWORD_MVP = '1234'; 

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleClientAccess = () => {
        // Feedback visual ao entrar como cliente
        Alert.alert('Bem-vindo', 'Entrando como cliente (vitrine).');
        router.push('/client-view');
    };

    const handleEmployeeLogin = async () => {
        Keyboard.dismiss();
        setLoading(true);

        try {
            // Buscando o funcionário pela combinação de e-mail e senha (simples)
            // Em produção, você faria login com a função auth.signInWithPassword ou validaria o hash.
            const { data, error } = await supabase
                .from('employees')
                .select('email, password_hash')
                .eq('email', email)
                .eq('password_hash', password) // Comparação da senha (para o MVP '1234')
                .single();

            if (error || !data) {
                // Fallback para senha fixa (se você não criou a tabela)
                if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD_MVP) {
                    Alert.alert('Login bem-sucedido', 'Bem-vindo(a), gerente!');
                    router.push('/admin');
                } else {
                    Alert.alert('Acesso Negado 🛑', 'E-mail ou senha incorretos.');
                }
            } else {
                // Funcionário encontrado com sucesso
                Alert.alert('Login bem-sucedido', 'Bem-vindo(a), gerente!');
                router.push('/admin');
            }
            setPassword('');
        } catch (_e) {
            Alert.alert('Erro', 'Ocorreu um erro na autenticação.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <Text style={styles.header}>TechMarket Kiosk</Text>
                <Text style={styles.subHeader}>Controle de Acesso</Text>

                {/* Botão de Acesso Cliente (Vitrine) */}
                <TouchableOpacity style={[styles.button, styles.clientButton]} onPress={handleClientAccess} disabled={loading}>
                    <Text style={styles.buttonText}>Entrar como Cliente (Vitrine)</Text>
                </TouchableOpacity>

                <View style={styles.separator} />
                
                {/* Área Administrativa */}
                <Text style={styles.adminTitle}>Login do Funcionário</Text>
                <TextInput
                    style={styles.input}
                    placeholder="E-mail"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    editable={!loading}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Senha"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    editable={!loading}
                    onSubmitEditing={handleEmployeeLogin}
                />
                <TouchableOpacity style={[styles.button, styles.adminButton]} onPress={handleEmployeeLogin} disabled={loading}>
                    {loading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text style={styles.buttonText}>Entrar como Gerente</Text>
                    )}
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

// ... (Estilos permanecem os mesmos, adicione o ActivityIndicator)
const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#f5f5f5' },
    container: { flex: 1, padding: 30, justifyContent: 'center', },
    header: { fontSize: 32, fontWeight: '900', color: '#007AFF', textAlign: 'center', marginBottom: 5, },
    subHeader: { fontSize: 18, color: '#333', textAlign: 'center', marginBottom: 40, },
    input: { backgroundColor: '#fff', paddingHorizontal: 15, paddingVertical: 12, borderRadius: 8, marginBottom: 20, borderWidth: 1, borderColor: '#ddd', fontSize: 16, },
    button: { padding: 15, borderRadius: 8, alignItems: 'center', marginBottom: 10, },
    clientButton: { backgroundColor: '#28a745', },
    adminButton: { backgroundColor: '#007AFF', },
    buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold', },
    separator: { height: 1, backgroundColor: '#ccc', marginVertical: 40, },
    adminTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 10, textAlign: 'center' }
});