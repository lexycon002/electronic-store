"use client"

import { ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import CustomButton from './CustomButton'
import { useRouter } from 'next/navigation'
import { useCart } from '@/context/CartContext'
import { toast } from 'react-toastify'

type ApiProduct = {
    id: string | number;
    name: string;
    image: string;
    price: string;
};

function ShopByCategory() {
    const [products, setProducts] = useState<ApiProduct[]>([]);
    const router = useRouter();
    const { addToCart } = useCart();

    useEffect(() => {
        let mounted = true;
        const fetchProducts = async () => {
            try {
                const res = await fetch('/api/products');
                if (!res.ok) return;
                const data = await res.json();
                if (mounted && Array.isArray(data)) setProducts(data);
            } catch (e) {
                console.error('Failed to fetch products for ShopByCategory', e);
            }
        };
        fetchProducts();
        return () => { mounted = false };
    }, []);

    const shortName = (name: string, max = 36) => {
        if (!name) return '';
        return name.length > max ? name.slice(0, max).trimEnd() + '...' : name;
    };

    const displayProducts = products.slice(0, 8);

    const handleShopNow = (product?: ApiProduct) => {
        if (product) router.push(`/product/${product.id}`);
    };

    const handleQuickAdd = (product?: ApiProduct) => {
        if (!product) return;
        addToCart({ id: product.id, name: product.name, image: product.image, price: product.price, quantity: 1 });
        try {
            toast.success(`${shortName(product.name, 50)} added to cart`);
        } catch (err) {
            console.warn('Toast show failed', err);
        }
    };

    return (
        <div className="bg-white shadow-2xl p-8 my-8">
            <h1 className="text-black font-bold flex justify-center text-3xl">Shop By Category</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                {displayProducts.map((product) => (
                    <div key={String(product.id)} className="bg-white rounded-lg shadow-md overflow-hidden">
                        <div className="relative w-full h-48 bg-gray-50">
                            <Image
                                src={product.image}
                                alt={product.name}
                                className="w-full h-48 object-cover"
                                fill
                                sizes="(max-width: 768px) 100vw, 300px"
                                unoptimized
                            />
                        </div>
                        <div className="p-4">
                            <h2 className="text-lg font-semibold">{shortName(product.name)}</h2>
                        </div>
                        <div className="gap-4 p-4 flex items-center justify-between">
                            <CustomButton
                                onClick={() => handleShopNow(product)}
                                label="Shop Now"
                                className="flex items-center justify-center w-60"
                            />

                            <CustomButton
                                onClick={() => handleQuickAdd(product)}
                                label={<ShoppingCart size={20} />}
                                className="w-20 p-4 flex items-center justify-center"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ShopByCategory