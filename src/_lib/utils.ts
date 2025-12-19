// Product type for filtering/sorting
export type Product = {
    title: string;
    [key: string]: unknown;
};

/**
 * @param products Array of product objects (must have 'title' field)
 * @param options { category?: string, sort?: 'asc'|'desc' }
 * @returns Filtered and sorted array
 */
export function filterAndSortProducts(products: Product[], options: { category?: string, sort?: 'asc'|'desc' } = {}) {
    let filtered = products;
    if (options.category) {
        const cat = options.category.toLowerCase();
        filtered = filtered.filter(p =>
            typeof p.title === 'string' && p.title.toLowerCase().includes(cat)
        );
    }
    if (options.sort) {
        filtered = filtered.slice().sort((a, b) => {
            const nameA = (a.title || '').toLowerCase();
            const nameB = (b.title || '').toLowerCase();
            if (nameA < nameB) return options.sort === 'asc' ? -1 : 1;
            if (nameA > nameB) return options.sort === 'asc' ? 1 : -1;
            return 0;
        });
    }
    return filtered;
}
export const images = [
  {
    src: "/images/background.png",
    title: "Smart Curved Desktop Monitor - 49 Inches",
    description:
      "Experience immersive visuals with our 49-inch curved desktop monitor, perfect for work and play.",
  },
  {
    src: "/images/blending-machine.jpg",
    title: "High-Speed Blender - 1500W",
    description:
      "Blend your favorite smoothies and soups effortlessly with our powerful 1500W high-speed blender.",
  },
  {
    src: "/images/smart-tv-3.jpg",
    title: "4K Ultra HD Smart TV - 55 Inches",
    description:
      "Enjoy stunning 4K visuals and smart features with our 55-inch Ultra HD Smart TV.",
  },
];

export const categories = [
    {
        name: "Smartphones",    
        prod_quantity: 6,
        button: "Shop Now",
    },
    {
        name: "PC & Laptops",    
        prod_quantity: 4,
        button: "Shop Now",
    },
    {
        name: "Washing Machines",    
        image: "/images/washing-machine.jpg",   
        prod_quantity: 5,
        button: "Shop Now",
    },
    { 
        name: "Cameras",    
        // image: "/images/camera.png",
        prod_quantity: 3,
        button: "Shop Now",
    },
    {
        name: "Sound Systems",    
        // image: "/images/sound-system-1.png",
        prod_quantity: 9,
        button: "Shop Now",
    },
    {
        name: "Air Conditioners",    
        // image: "/images/air-conditioners.png",
        prod_quantity: 7,
        button: "Shop Now",
    },
    {
        name: "Bedroom Furniture",
        // image: "/images/bedroom-furniture.png",
        prod_quantity: 8,
        button: "Shop Now",
    },
    {
        name: "Smart Watches",    
        image: "/images/smart-watches.png",
        prod_quantity: 4,
        button: "Shop Now",
    }
]

export const promoBanners = [
    {
        src: "/images/headphone.png",
        title: "The only case you need.",
        button: "Shop Now", 
    },
    {
        src: "/images/Airpod.png",
        title: "Get 30% OFF",
        button: "Shop Now",
    }

]

/**
 * Converts USD price to Naira and formats it properly
 * @param usdPrice Price in USD (can be string with $ or number)
 * @returns Formatted price in Naira
 */
export function formatToNaira(usdPrice: string | number): string {
  // Remove $ and commas if present
  const cleanPrice = typeof usdPrice === 'string' 
    ? usdPrice.replace('$', '').replace(',', '') 
    : usdPrice.toString();

  // Convert to number and multiply by exchange rate.
  // Use NEXT_PUBLIC_USD_TO_NGN env var when available (client-side and server-side),
  // otherwise fall back to 800.
  let rate = 800;
  try {
    const env = typeof process !== 'undefined' ? (process.env.NEXT_PUBLIC_USD_TO_NGN || process.env.NEXT_PUBLIC_USD_TO_NGN) : undefined;
    const parsed = env ? Number(env) : NaN;
    if (Number.isFinite(parsed) && parsed > 0) rate = parsed;
  } catch {
    // ignore and use fallback
  }

  const nairaAmount = parseFloat(cleanPrice) * rate;

  // Format with thousand separators (no decimals)
  return (
    '₦' + nairaAmount.toLocaleString('en-NG', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
  );
}

export const category = [
  // --- Universal ---
  { label: 'All', keywords: [] },

  // --- Electronics & Audio ---
  { 
    label: 'Audio', 
    keywords: [
      'speaker', 'soundbar', 'sound bar', 'woofer', 'subwoofer', 'home theater', 
      'sound system', 'audio system', 'stereo', 'bluetooth speaker', 'wireless speaker',
      'smart speaker', 'headphone', 'earbud', 'earphone', 'microphone', 'amplifier', 'audio'
    ]
  },
  { 
    label: 'TV & Video', 
    keywords: [
      'tv', 'television', 'projector', 'smart tv', 'led tv', 'oled', '4k', 
      'cinema', 'display', 'screen', 'monitor', 'home theater projector', 'video player'
    ]
  },

  // --- Computers & Accessories ---
  { 
    label: 'Computers & Accessories', 
    keywords: [
      'laptop', 'notebook', 'computer', 'desktop', 'pc', 'keyboard', 'mouse', 
      'monitor', 'webcam', 'ssd', 'hard drive', 'usb', 'router', 'modem', 
      'cable', 'charger', 'adapter', 'printer'
    ]
  },

  // --- Smart Devices ---
  { 
    label: 'Smart Devices', 
    keywords: [
      'smartwatch', 'smart band', 'fitness tracker', 'wearable', 'smart home', 
      'smart plug', 'wifi camera', 'security camera', 'smart bulb', 'ai speaker', 
      'voice control', 'google assistant', 'alexa', 'home automation'
    ]
  },

  // --- Gaming ---
  { 
    label: 'Gaming', 
    keywords: [
      'gaming', 'gamepad', 'controller', 'console', 'xbox', 'playstation', 
      'joystick', 'gaming headset', 'gaming speaker', 'rgb', 'gaming mouse', 'keyboard'
    ]
  },

  // --- Phones & Tablets ---
  { 
    label: 'Phones & Tablets', 
    keywords: [
      'phone', 'smartphone', 'android', 'iphone', 'ios', 'tablet', 
      'charger', 'power bank', 'usb-c', 'earbuds', 'case', 'mobile accessory'
    ]
  },

  // --- Home & Kitchen ---
  { 
    label: 'Kitchen Appliances', 
    keywords: [
      'blender', 'juicer', 'coffee maker', 'toaster', 'microwave', 'kettle', 
      'rice cooker', 'air fryer', 'oven', 'food processor', 'kitchen machine', 'mixer'
    ]
  },
  { 
    label: 'Home Appliances', 
    keywords: [
      'fan', 'iron', 'vacuum', 'washing machine', 'dryer', 'heater', 
      'air conditioner', 'humidifier', 'electric cooker', 'water dispenser'
    ]
  },
  { 
    label: 'Lighting & Decor', 
    keywords: [
      'lamp', 'light', 'bulb', 'led', 'night light', 'chandelier', 
      'wall light', 'smart light', 'table lamp', 'ceiling light', 'strip light', 'decor'
    ]
  },

  // --- Cameras & Photography ---
  { 
    label: 'Cameras & Photography', 
    keywords: [
      'camera', 'dslr', 'action camera', 'security camera', 'surveillance', 
      'cctv', 'camcorder', 'webcam', 'tripod', 'lens', 'gopro'
    ]
  },

  // --- Wearables & Personal Tech ---
  { 
    label: 'Wearables', 
    keywords: [
      'smartwatch', 'fitness band', 'wearable', 'health tracker', 
      'heart rate', 'digital watch', 'activity tracker'
    ]
  },

  // --- Tools & Hardware ---
  { 
    label: 'Tools & Equipment', 
    keywords: [
      'tool', 'drill', 'screwdriver', 'grinder', 'saw', 'machine', 
      'electric tool', 'power tool', 'measuring', 'welding', 'tool kit'
    ]
  },

  // --- Fashion & Lifestyle ---
  { 
    label: 'Fashion & Accessories', 
    keywords: [
      'bag', 'shoe', 'sneaker', 'watch', 'cap', 'belt', 
      't-shirt', 'clothing', 'dress', 'jeans', 'jewelry', 'fashion'
    ]
  },
  { 
    label: 'Beauty & Personal Care', 
    keywords: [
      'hair', 'trimmer', 'clipper', 'dryer', 'straightener', 'makeup', 
      'perfume', 'cream', 'skincare', 'shaver', 'massager', 'beauty device', 'grooming'
    ]
  },

  // --- Sports & Fitness ---
  { 
    label: 'Sports & Fitness', 
    keywords: [
      'gym', 'fitness', 'dumbbell', 'treadmill', 'exercise', 'yoga', 
      'training', 'sportswear', 'workout', 'resistance band', 'boxing gloves'
    ]
  },

  // --- Furniture & Home Living ---
  { 
    label: 'Furniture & Home Living', 
    keywords: [
      'sofa', 'chair', 'table', 'desk', 'bed', 'mattress', 'wardrobe', 
      'shelf', 'drawer', 'cabinet', 'stool', 'furniture'
    ]
  },

  // --- Cleaning & Maintenance ---
  { 
    label: 'Cleaning & Maintenance', 
    keywords: [
      'broom', 'mop', 'vacuum', 'cleaner', 'bucket', 'detergent', 
      'scrubber', 'brush', 'washing', 'cleaning', 'sponge'
    ]
  },

  // --- Automotive ---
  { 
    label: 'Automotive', 
    keywords: [
      'car', 'automobile', 'vehicle', 'motorcycle', 'bike', 'car charger', 
      'car vacuum', 'dash cam', 'car accessory', 'tire inflator', 'gps'
    ]
  },

  // --- Pets ---
  { 
    label: 'Pet Supplies', 
    keywords: [
      'pet', 'dog', 'cat', 'leash', 'collar', 'pet bed', 'dog food', 
      'cat food', 'aquarium', 'feeder', 'pet toy'
    ]
  },

  // --- Kids & Entertainment ---
  { 
    label: 'Toys & Kids', 
    keywords: [
      'toy', 'kids', 'baby', 'children', 'educational toy', 'lego', 
      'puzzle', 'doll', 'game', 'play set', 'child'
    ]
  },

  // --- Outdoor & Travel ---
  { 
    label: 'Outdoor & Travel', 
    keywords: [
      'tent', 'camping', 'backpack', 'travel bag', 'luggage', 'hiking', 
      'sleeping bag', 'outdoor chair', 'umbrella', 'torch', 'camp light'
    ]
  },
];
