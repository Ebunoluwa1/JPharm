'use client'

import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Trash2, Plus, Minus } from 'lucide-react'

const mockCartItems = [
  { id: 1, name: 'Vitamin D3 1000IU Supplement', price: 1200, quantity: 2, image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde0f?w=200&h=200&fit=crop' },
  { id: 2, name: 'Blood Pressure Monitor', price: 4500, quantity: 1, image: 'https://images.unsplash.com/photo-1576091160550-112173f7f869?w=200&h=200&fit=crop' },
]

export default function CartPage() {
  const subtotal = mockCartItems.reduce((sum, item) =>
    sum + item.price * item.quantity, 0)
  // const tax = subtotal * 0.1
  // const shipping = subtotal > 50 ? 0 : 9.99
  const total = subtotal
  // + tax + shipping

  return (
    <>
      <Header />
      <main className="min-h-screen">
        <div className="bg-primary/5 border-b border-border py-8">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold text-foreground">Shopping Cart</h1>
            <p className="text-muted-foreground mt-2">{mockCartItems.length} item{mockCartItems.length !== 1 ? 's' : ''} in cart</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {mockCartItems.length > 0 ? (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="space-y-4">
                  {mockCartItems.map(item => (
                    <div key={item.id} className="bg-card border border-border rounded-lg p-4 flex gap-4">
                      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                      <div className="flex-1">
                        <h3 className="font-bold text-foreground mb-1">{item.name}</h3>
                        <p className="text-primary font-semibold">₦{item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex flex-col items-end justify-between">
                        <button className="text-destructive hover:bg-destructive/10 p-2 rounded">
                          <Trash2 className="w-5 h-5" />
                        </button>
                        <div className="flex items-center border border-border rounded-lg">
                          <button className="px-3 py-1 hover:bg-muted">
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 py-1 border-l border-r">{item.quantity}</span>
                          <button className="px-3 py-1 hover:bg-muted">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full mt-8" asChild>
                  <Link href="/products">Continue Shopping</Link>
                </Button>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-card border border-border rounded-lg p-6 sticky top-4">
                  <h2 className="text-xl font-bold text-foreground mb-6">Order Summary</h2>
                  <div className="space-y-3 mb-6 pb-6 border-b border-border">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="text-foreground font-medium">₦{subtotal.toFixed(2)}</span>
                    </div>
                    {/* <div className="flex justify-between">
                      <span className="text-muted-foreground">Tax (10%)</span>
                      <span className="text-foreground font-medium">${tax.toFixed(2)}</span>
                    </div> */}
                    {/* <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-foreground font-medium">
                        {shipping === 0 ? <span className="text-secondary">FREE</span> : `$${shipping.toFixed(2)}`}
                      </span>
                    </div> */}
                  </div>
                  <div className="flex justify-between mb-6">
                    <span className="text-lg font-bold text-foreground">Total</span>
                    <span className="text-2xl font-bold text-primary">₦{total.toFixed(2)}</span>
                  </div>
                  {/* 
                  {shipping === 0 && (
                    <p className="text-sm text-secondary font-medium mb-6 p-3 bg-secondary/10 rounded">
                      Free shipping on orders over $50!
                    </p>
                  )} */}

                  <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground mb-3" asChild>
                    <Link href="/checkout">Proceed to Checkout</Link>
                  </Button>

                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>✓ Secure checkout</p>
                    <p>✓ Money-back guarantee</p>
                    <p>✓ 24/7 customer support</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-16">
              <h2 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground mb-6">Add some products to get started</p>
              <Button asChild className="bg-primary hover:bg-primary/90">
                <Link href="/products">Shop Products</Link>
              </Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
