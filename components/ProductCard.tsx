"use client";

import { Product } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import Image from "next/image";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useCart();

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
            <div className="relative w-full h-64 bg-gray-100 dark:bg-gray-700">
                <Image src={product.image} alt={product.name} fill className="object-cover" unoptimized />
            </div>
            <div className="p-4 flex flex-col flex-1">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 flex-1">{product.description}</p>
                <div className="flex items-center justify-between mt-auto">
                    <span className="text-xl font-bold text-gray-900 dark:text-white">{product.price.toLocaleString("ru-RU")} ₽</span>
                    <button
                        onClick={() => addToCart(product)}
                        className="px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-black rounded-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors font-medium cursor-pointer hover:scale-105 transition-all duration-300 active:scale-95"
                    >
                        В корзину
                    </button>
                </div>
            </div>
        </div>
    );
}
