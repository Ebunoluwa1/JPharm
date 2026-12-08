'use client'

import Link from 'next/link'
import { Heart, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

interface ProductCardProps {
    id: number
    name: string
    price: number
    originalPrice?: number
    image: string
    rating: number
    reviewCount: number
    category: string
    requiresPrescription?: boolean
}


export function ProductCard({
    id,
    name,
    price,
    originalPrice,
    image,
    rating,
    reviewCount,
    category,
    requiresPrescription,
}: ProductCardProps) {
    const [isWishlisted, setIsWishlisted] = useState(false)
    const discount = originalPrice ? Math.round((1 - price / originalPrice) * 100) : 0

    return (
        <div className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow">
            {/* Image */}
            <div className="relative h-48 bg-muted overflow-hidden">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
                {discount > 0 && (
                    <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                        -{discount}%
                    </div>
                )}
                {requiresPrescription && (
                    <div className="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 rounded text-xs font-bold">
                        Rx
                    </div>
                )}
            </div>
            {/* Content */}
            <div className="p-4">
                <p className="text-xs text-muted-foreground mb-2">{category}</p>
                <Link href={`/products/${id}`}>
                    <h3 className="font-semibold line-clamp-2 hover:text-primary transition mb-2">
                        {name}
                    </h3>
                </Link>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-3">
                    <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                                key={i}
                                className={`w-3 h-3 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted'
                                    }`}
                            />
                        ))}
                    </div>
                    <span className="text-xs text-muted-foreground">({reviewCount})</span>
                </div>
                {/* Price */}
                <div className="flex items-center gap-2 mb-4">
                    <span className="font-bold text-lg">₦{price}</span>
                    {originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                            ₦{originalPrice}
                        </span>
                    )}
                </div>
                {/* Actions */}
                <div className="flex gap-2">
                    <Button
                        className="flex-1 bg-primary hover:bg-primary/90"
                        asChild
                    >
                        <Link href={`/products/${id}`}>View</Link>
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setIsWishlisted(!isWishlisted)}
                    >
                        <Heart
                            className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''
                                }`}
                        />
                    </Button>
                </div>
            </div>
        </div>
    )
}
