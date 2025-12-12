// lib/supabase.ts

import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

//substitua pelas credenciais do seu projeto Supabase (encontradas nas configurações -> API).
const supabaseUrl = 'https://tqduapowegpclohgjvkv.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRxZHVhcG93ZWdwY2xvaGdqdmt2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4MTYyOTYsImV4cCI6MjA4MDM5MjI5Nn0.gXL_0C03Zvu7iJFm36JnxgbzrB4KxlDCpF7aH6Dt8ec';

//aqui criamos e exportamos uma instância única (singleton) do cliente Supabase.
//isso permite que importemos 'supabase' em qualquer parte do nosso app para interagir com o banco.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);