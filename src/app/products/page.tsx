'use client'

import { useState } from 'react'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ChevronDown } from 'lucide-react'

const allProducts = [
  {
    id: 1,
    name: 'Vitamin D3 1000IU',
    price: 1200,
    originalPrice: 1900,
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde0f?w=400&h=400&fit=crop',
    rating: 4.8,
    reviewCount: 342,
    category: 'Vitamins',
    requiresPrescription: false,
  },
  // Add more products...
]

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [priceRange, setPriceRange] = useState([0, 13000])

  const filteredProducts = allProducts.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
    return matchesCategory && matchesSearch && matchesPrice
  })

  const categories = ['All Products', 'Vitamins', 'Pain Relief', 'Cold & Flu', 'Devices', 'Wellness']

  return (
    <>
      <Header />
      <main className="min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Our Products</h1>
            <p className="text-muted-foreground">Browse our wide selection of health and wellness products</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Sidebar - Filters */}
            <div className="md:col-span-1">
              <div className="bg-card border border-border rounded-lg p-6">
                {/* Search */}
                <div className="mb-6">
                  <label className="block text-sm font-bold mb-2">Search</label>
                  <Input
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <h3 className="font-bold mb-3">Categories</h3>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat === 'All Products' ? 'all' : cat)}
                        className={`block w-full text-left px-3 py-2 rounded ${(cat === 'All Products' && selectedCategory === 'all') ||
                          selectedCategory === cat
                          ? 'bg-primary text-white'
                          : 'hover:bg-muted'
                          }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h3 className="font-bold mb-3">Price Range</h3>
                  <div className="space-y-2">
                    <label className="text-sm">₦0 - ₦{priceRange[1]}</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="md:col-span-3">
              <div className="flex justify-between items-center mb-6">
                <p className="text-muted-foreground">
                  Showing {filteredProducts.length} products
                </p>
                <select className="bg-card border border-border rounded px-3 py-2">
                  <option>Newest</option>
                  <option>Best Sellers</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} {...product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">No products found</p>
                  <Button onClick={() => { setSearchQuery(''); setSelectedCategory('all') }}>
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}