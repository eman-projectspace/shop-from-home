export const products = [
  // Fashion & Clothing
  {
    id: 1,
    name: "Elegant Summer Dress",
    price: 2500,
    originalPrice: 3500,
    category: "Fashion",
    subcategory: "Dresses",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop&crop=entropy"
    ],
    description: "A beautiful summer dress perfect for any occasion. Made with high-quality cotton blend for maximum comfort.",
    features: ["100% Cotton Blend", "Machine Washable", "Breathable Fabric", "Adjustable Waist"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Blue", "Pink", "White"],
    rating: 4.5,
    reviews: 128,
    inStock: true,
    discount: 29,
    tags: ["summer", "casual", "elegant"]
  },
  {
    id: 2,
    name: "Casual Cotton Kurti",
    price: 1800,
    originalPrice: 2500,
    category: "Fashion",
    subcategory: "Kurtis",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop&crop=entropy"
    ],
    description: "Comfortable and stylish kurti perfect for daily wear. Features traditional embroidery and modern design.",
    features: ["Pure Cotton", "Hand Embroidered", "Comfortable Fit", "Traditional Design"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Green", "Red", "Yellow"],
    rating: 4.3,
    reviews: 95,
    inStock: true,
    discount: 28,
    tags: ["traditional", "comfortable", "daily-wear"]
  },
  {
    id: 3,
    name: "Designer Frock",
    price: 3500,
    originalPrice: 4500,
    category: "Fashion",
    subcategory: "Frocks",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop&crop=entropy"
    ],
    description: "Elegant designer frock with intricate details and premium fabric. Perfect for special occasions.",
    features: ["Premium Fabric", "Designer Collection", "Perfect Fit", "Special Occasion"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Purple", "Blue", "Pink"],
    rating: 4.7,
    reviews: 67,
    inStock: true,
    discount: 22,
    tags: ["designer", "elegant", "special-occasion"]
  },

  // Electronics
  {
    id: 4,
    name: "Wireless Bluetooth Headphones",
    price: 4500,
    originalPrice: 6500,
    category: "Electronics",
    subcategory: "Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=500&fit=crop",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=500&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=500&fit=crop&crop=entropy"
    ],
    description: "High-quality wireless headphones with noise cancellation and long battery life.",
    features: ["Noise Cancellation", "40hr Battery Life", "Bluetooth 5.0", "Built-in Mic"],
    sizes: ["One Size"],
    colors: ["Black", "White", "Blue"],
    rating: 4.6,
    reviews: 234,
    inStock: true,
    discount: 31,
    tags: ["wireless", "bluetooth", "noise-cancellation"]
  },
  {
    id: 5,
    name: "Smart Fitness Watch",
    price: 8500,
    originalPrice: 12000,
    category: "Electronics",
    subcategory: "Wearables",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop&crop=entropy"
    ],
    description: "Advanced fitness tracking smartwatch with heart rate monitoring and GPS.",
    features: ["Heart Rate Monitor", "GPS Tracking", "Water Resistant", "7-day Battery"],
    sizes: ["Small", "Medium", "Large"],
    colors: ["Black", "Silver", "Rose Gold"],
    rating: 4.4,
    reviews: 156,
    inStock: true,
    discount: 29,
    tags: ["fitness", "smartwatch", "health-tracking"]
  },

  // Home & Living
  {
    id: 6,
    name: "Modern Coffee Table",
    price: 25000,
    originalPrice: 35000,
    category: "Home",
    subcategory: "Furniture",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=500&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=500&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=500&fit=crop&crop=entropy"
    ],
    description: "Elegant modern coffee table with storage shelf. Perfect for living room decoration.",
    features: ["Solid Wood", "Storage Shelf", "Modern Design", "Easy Assembly"],
    sizes: ["120cm x 60cm x 45cm"],
    colors: ["Walnut", "Oak", "White"],
    rating: 4.8,
    reviews: 89,
    inStock: true,
    discount: 29,
    tags: ["furniture", "modern", "storage"]
  },
  {
    id: 7,
    name: "Smart LED Bulb Set",
    price: 2800,
    originalPrice: 4000,
    category: "Home",
    subcategory: "Lighting",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=500&fit=crop",
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=500&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=500&fit=crop&crop=entropy"
    ],
    description: "Smart LED bulbs with WiFi connectivity. Control colors and brightness from your phone.",
    features: ["WiFi Connected", "16 Million Colors", "Voice Control", "Energy Efficient"],
    sizes: ["E27 Base"],
    colors: ["White", "Warm White", "Cool White"],
    rating: 4.2,
    reviews: 203,
    inStock: true,
    discount: 30,
    tags: ["smart-home", "led", "wifi"]
  },

  // Beauty & Personal Care
  {
    id: 8,
    name: "Organic Face Cream",
    price: 1200,
    originalPrice: 1800,
    category: "Beauty",
    subcategory: "Skincare",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=500&fit=crop",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=500&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=500&fit=crop&crop=entropy"
    ],
    description: "Natural organic face cream with aloe vera and vitamin E. Suitable for all skin types.",
    features: ["100% Organic", "Aloe Vera", "Vitamin E", "All Skin Types"],
    sizes: ["50ml", "100ml"],
    colors: ["Natural"],
    rating: 4.6,
    reviews: 342,
    inStock: true,
    discount: 33,
    tags: ["organic", "skincare", "natural"]
  },
  {
    id: 9,
    name: "Professional Makeup Brush Set",
    price: 3200,
    originalPrice: 4500,
    category: "Beauty",
    subcategory: "Makeup",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=500&fit=crop",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=500&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=500&fit=crop&crop=entropy"
    ],
    description: "Complete professional makeup brush set with synthetic bristles and ergonomic handles.",
    features: ["Synthetic Bristles", "Professional Quality", "12 Brushes", "Travel Case"],
    sizes: ["Standard"],
    colors: ["Black", "Pink"],
    rating: 4.7,
    reviews: 178,
    inStock: true,
    discount: 29,
    tags: ["makeup", "professional", "brushes"]
  },

  // Books & Stationery
  {
    id: 10,
    name: "Best Seller Novel Collection",
    price: 1500,
    originalPrice: 2200,
    category: "Books",
    subcategory: "Fiction",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=500&fit=crop",
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=500&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=500&fit=crop&crop=entropy"
    ],
    description: "Collection of 5 best-selling novels in hardcover. Perfect for book lovers.",
    features: ["Hardcover", "5 Books", "Best Sellers", "Gift Quality"],
    sizes: ["Standard"],
    colors: ["Mixed"],
    rating: 4.9,
    reviews: 267,
    inStock: true,
    discount: 32,
    tags: ["books", "fiction", "collection"]
  }
];

export const categories = [
  { id: "all", name: "All Products", icon: "🛍️" },
  { id: "Fashion", name: "Fashion & Clothing", icon: "👗" },
  { id: "Electronics", name: "Electronics", icon: "📱" },
  { id: "Home", name: "Home & Living", icon: "🏠" },
  { id: "Beauty", name: "Beauty & Personal Care", icon: "💄" },
  { id: "Books", name: "Books & Stationery", icon: "📚" }
];

export const getProductsByCategory = (category) => {
  if (category === "all") return products;
  return products.filter(product => product.category === category);
};

export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id));
};

export const searchProducts = (query) => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product =>
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery) ||
    product.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};
