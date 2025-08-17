import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, getProductsByCategory, searchProducts } from '../data/products';
import ProductCard from '../components/ProductCard';
import SearchAndFilter from '../components/SearchAndFilter';

function Products1() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [currentCategory, setCurrentCategory] = useState('all');

  // Get category from URL params
  useEffect(() => {
    const category = searchParams.get('category') || 'all';
    setCurrentCategory(category);
    if (category !== 'all') {
      setFilteredProducts(getProductsByCategory(category));
    } else {
      setFilteredProducts(products);
    }
  }, [searchParams]);

  const handleSearch = (query) => {
    if (query.trim()) {
      const searchResults = searchProducts(query);
      setFilteredProducts(searchResults);
    } else {
      setFilteredProducts(getProductsByCategory(currentCategory));
    }
  };

  const handleCategoryFilter = (category) => {
    setCurrentCategory(category);
    setSearchParams({ category });
    if (category === 'all') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(getProductsByCategory(category));
    }
  };

  const handlePriceFilter = (range) => {
    let filtered = currentCategory === 'all' ? products : getProductsByCategory(currentCategory);

    if (range.min && range.max) {
      filtered = filtered.filter(product =>
        product.price >= parseInt(range.min) && product.price <= parseInt(range.max)
      );
    } else if (range.min) {
      filtered = filtered.filter(product => product.price >= parseInt(range.min));
    } else if (range.max) {
      filtered = filtered.filter(product => product.price <= parseInt(range.max));
    }

    setFilteredProducts(filtered);
  };

  const handleClearFilters = () => {
    setCurrentCategory('all');
    setSearchParams({});
    setFilteredProducts(products);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search and Filter */}
      <SearchAndFilter
        onSearch={handleSearch}
        onCategoryFilter={handleCategoryFilter}
        onPriceFilter={handlePriceFilter}
        onClearFilters={handleClearFilters}
      />

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {currentCategory === 'all' ? 'All Products' : `${currentCategory} Products`}
          </h1>
          <p className="text-gray-600">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">No products found</h2>
            <p className="text-gray-600 mb-6">
              Try adjusting your search or filter criteria
            </p>
            <button
              onClick={handleClearFilters}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Products1;