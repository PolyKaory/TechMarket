// types/product.ts

export interface Product {
    id: number;
    title: string;
    name?: string; // Mantido por segurança, caso a coluna 'name' tenha sido usada antes
    price: number;
    description: string;
    image: string;
    category: string; // Incluído
}