'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Star, Heart, ShoppingCart, Check, AlertCircle } from 'lucide-react'

// Mock product data
const productData: { [key: number]: any } = {
    1: {
        id: 1,
        name: 'Vitamin D3 1000IU Supplement',
        price: 1200,
        originalPrice: 1900,
        image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde0f?w=800&h=800&fit=crop',
        rating: 4.8,
        reviewCount: 342,
        category: 'Vitamins',
        stock: 145,
        sku: 'VIT-D3-1000',
        description: 'High-potency Vitamin D3 supplement to support bone health, immune function, and calcium absorption. Made with premium ingredients.',
        features: [
            'Supports bone and tooth health',
            'Enhances calcium absorption',
            'Strengthens immune system',
            'Easy-to-swallow capsules',
            'Non-GMO and gluten-free',
            'Third-party tested'
        ],
        dosage: '1 capsule daily with food',
        servings: 120,
        manufacturer: 'HealthCare Plus',
        reviews: [
            { author: 'John D.', rating: 5, comment: 'Great quality vitamin D supplement. I feel much better since taking it.' },
            { author: 'Sarah M.', rating: 5, comment: 'Very effective and affordable. Highly recommended!' },
            { author: 'Mike T.', rating: 4, comment: 'Good product. Works as advertised.' },
        ]
    },
    2: {
        id: 2,
        name: 'Blood Pressure Monitor',
        price: 4500,
        image: 'https://images.unsplash.com/photo-1576091160550-112173f7f869?w=800&h=800&fit=crop',
        rating: 4.6,
        reviewCount: 156,
        category: 'Devices',
        stock: 87,
        sku: 'BP-MONITOR-01',
        description: 'Accurate and easy-to-use digital blood pressure monitor with automatic inflation. Perfect for home health monitoring.',
        features: [
            'Large LCD display',
            'One-button operation',
            'Automatic inflation',
            'Stores up to 60 readings',
            'ARM cuff included',
            'Portable and lightweight'
        ],
        dosage: 'For monitoring purposes only',
        servings: 'N/A',
        manufacturer: 'MedDevice Corp',
        reviews: [
            { author: 'James W.', rating: 5, comment: 'Accurate readings and very easy to use.' },
            { author: 'Linda G.', rating: 5, comment: 'Perfect for monitoring at home. Doctor approved!' },
            { author: 'Robert P.', rating: 4, comment: 'Good quality device, though battery life could be longer.' },
        ]
    }
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
    const productId = parseInt(params.id)
    const product = productData[productId] || productData[1]
    const [quantity, setQuantity] = useState(1)
    const [isFavorite, setIsFavorite] = useState(false)
    const [activeTab, setActiveTab] = useState('description')

    const handleAddToCart = () => {
        alert(`Added ${quantity} of ${product.name} to cart`)
    }

    return (
        <>
            <Header />
            <main className="min-h-screen">
                {/* Breadcrumb */}
                <div className="max-w-7xl mx-auto px-4 py-4 text-sm text-muted-foreground">
                    <Link href="/" className="hover:text-primary">Home</Link>
                    <span className="mx-2">/</span>
                    <Link href="/products" className="hover:text-primary">Products</Link>
                    <span className="mx-2">/</span>
                    <span className="text-foreground">{product.name}</span>
                </div>

                <div className="max-w-7xl mx-auto px-4 py-8">
                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        {/* Product Image */}
                        <div className="flex items-center justify-center bg-muted rounded-lg aspect-square overflow-hidden">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Product Info */}
                        <div className="flex flex-col gap-6">
                            {/* Header */}
                            <div>
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <span className="inline-block bg-secondary text-secondary-foreground text-xs px-2 py-1 rounded-full font-medium mb-3">
                                            {product.category}
                                        </span>
                                        <h1 className="text-3xl md:text-4xl font-bold text-foreground">{product.name}</h1>
                                    </div>
                                    <button
                                        onClick={() => setIsFavorite(!isFavorite)}
                                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                                    >
                                        <Heart
                                            className="w-6 h-6"
                                            fill={isFavorite ? 'currentColor' : 'none'}
                                            color={isFavorite ? '#16A34A' : 'currentColor'}
                                        />
                                    </button>
                                </div>

                                {/* Rating */}
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="flex">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-accent text-accent' : 'text-muted'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <span className="text-sm text-muted-foreground">
                                        {product.rating} ({product.reviewCount} reviews)
                                    </span>
                                </div>
                            </div>

                            {/* Price */}
                            <div className="border-b border-border pb-4">
                                <div className="flex items-baseline gap-3 mb-2">
                                    <span className="text-3xl font-bold text-primary">₦{product.price.toFixed(2)}</span>
                                    {product.originalPrice && (
                                        <span className="text-lg line-through text-muted-foreground">
                                            ₦{product.originalPrice.toFixed(2)}
                                        </span>
                                    )}
                                </div>
                                <p className="text-sm text-muted-foreground">Inclusive of all taxes</p>
                            </div>

                            {/* Stock */}
                            <div className="flex items-center gap-2">
                                {product.stock > 10 ? (
                                    <>
                                        <Check className="w-5 h-5 text-secondary" />
                                        <span className="text-green-600 font-medium">In Stock ({product.stock} available)</span>
                                    </>
                                ) : (
                                    <>
                                        <AlertCircle className="w-5 h-5 text-yellow-600" />
                                        <span className="text-yellow-600 font-medium">Low Stock ({product.stock} left)</span>
                                    </>
                                )}
                            </div>

                            {/* Quantity Selector */}
                            <div className="flex items-center gap-4">
                                <span className="text-foreground font-medium">Quantity:</span>
                                <div className="flex items-center border border-border rounded-lg">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="px-4 py-2 hover:bg-muted"
                                    >
                                        −
                                    </button>
                                    <span className="px-6 py-2 border-l border-r border-border">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                        className="px-4 py-2 hover:bg-muted"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="space-y-3">
                                <Button
                                    size="lg"
                                    className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                                    onClick={handleAddToCart}
                                >
                                    <ShoppingCart className="w-5 h-5 mr-2" />
                                    Add to Cart
                                </Button>
                                <Button size="lg" variant="outline" className="w-full">
                                    Buy Now
                                </Button>
                            </div>

                            {/* Trust Badges */}
                            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                                <div className="text-center">
                                    <div className="text-2xl mb-1">✓</div>
                                    <p className="text-xs text-muted-foreground">Genuine Products</p>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl mb-1">🚚</div>
                                    <p className="text-xs text-muted-foreground">Fast Delivery</p>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl mb-1">↩️</div>
                                    <p className="text-xs text-muted-foreground">Easy Returns</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs Section */}
                    <div className="border-t border-border">
                        <div className="flex gap-8 border-b border-border mb-8">
                            {['description', 'features', 'reviews'].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`py-4 font-medium transition-colors capitalize ${activeTab === tab
                                        ? 'text-primary border-b-2 border-primary -mb-0.5'
                                        : 'text-muted-foreground hover:text-foreground'
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {/* Tab Content */}
                        <div className="pb-12">
                            {activeTab === 'description' && (
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-foreground">Product Description</h3>
                                    <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                                    <div className="grid grid-cols-2 gap-4 mt-6 bg-muted p-4 rounded-lg">
                                        <div>
                                            <p className="text-sm text-muted-foreground">SKU</p>
                                            <p className="font-medium text-foreground">{product.sku}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Category</p>
                                            <p className="font-medium text-foreground">{product.category}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Manufacturer</p>
                                            <p className="font-medium text-foreground">{product.manufacturer}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Stock Available</p>
                                            <p className="font-medium text-foreground">{product.stock} units</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'features' && (
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-foreground">Key Features</h3>
                                    <div className="space-y-3">
                                        {product.features.map((feature: string, idx: number) => (
                                            <div key={idx} className="flex items-start gap-3">
                                                <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                                                <span className="text-foreground">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'reviews' && (
                                <div className="space-y-6">
                                    <h3 className="text-xl font-bold text-foreground">Customer Reviews</h3>
                                    {product.reviews.map((review: any, idx: number) => (
                                        <div key={idx} className="border border-border rounded-lg p-6">
                                            <div className="flex items-center justify-between mb-3">
                                                <div>
                                                    <p className="font-bold text-foreground">{review.author}</p>
                                                    <div className="flex gap-1">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star
                                                                key={i}
                                                                className={`w-4 h-4 ${i < review.rating ? 'fill-accent text-accent' : 'text-muted'
                                                                    }`}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                            <p className="text-muted-foreground">{review.comment}</p>
                                        </div>
                                    ))}
                                    <Button variant="outline" className="w-full">
                                        Write a Review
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
