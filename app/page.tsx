import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black flex flex-col">
            <Header />
            <main className="container mx-auto px-4 py-8 flex-1">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Каталог товаров</h2>
                    <p className="text-gray-600 dark:text-gray-400">Выберите товары, которые вам понравились</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
}
