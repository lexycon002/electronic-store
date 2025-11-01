import { ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import { categories } from '@/_lib/utils'
import CustomButton from './CustomButton'

function ShopByCategory() {

  return (
    <div className="bg-white shadow-2xl p-8 my-8">
        <h1 className="text-black font-bold flex justify-center text-3xl">Shop by Category</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            {categories.map((category, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                    <Image 
                        src={category.image} 
                        alt={category.name}
                        className="w-full h-48 object-cover"
                        width={400}
                        height={300}
                    />
                    <div className="p-4">
                        <h2 className="text-lg font-semibold uppercase">{category.name}</h2>
                        <p className="text-gray-600">{category.prod_quantity} Products</p>
                    </div>
                    <div className="gap-4 p-4 flex items-center justify-between">
                    <CustomButton label={category.button} className="flex items-center justify-center w-60"/>
                    <CustomButton label={<ShoppingCart size={27}/>} className="w-20 p-4 flex items-center justify-center"/>
                    </div>
                </div>                
            ))}
    </div>
    </div>
  )
}

export default ShopByCategory