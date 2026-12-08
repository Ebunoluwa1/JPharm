'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

const steps = ['Shipping', 'Payment', 'Review', 'Confirmation']

export default function CheckoutPage() {
    const [currentStep, setCurrentStep] = useState(0)

    return (
        <>
            <Header />
            <main className="min-h-screen">
                <div className="bg-primary/5 border-b border-border py-8">
                    <div className="max-w-7xl mx-auto px-4">
                        <h1 className="text-4xl font-bold text-foreground">Checkout</h1>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 py-8">
                    {/* Progress Steps */}
                    <div className="mb-12">
                        <div className="flex items-center justify-between">
                            {steps.map((step, idx) => (
                                <div key={idx} className="flex items-center flex-1">
                                    <div
                                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${idx < currentStep
                                            ? 'bg-secondary text-secondary-foreground'
                                            : idx === currentStep
                                                ? 'bg-primary text-primary-foreground'
                                                : 'bg-muted text-muted-foreground'
                                            }`}
                                    >
                                        {idx < currentStep ? <Check className="w-5 h-5" /> : idx + 1}
                                    </div>
                                    <p className={`ml-3 font-medium ${idx === currentStep ? 'text-foreground' : 'text-muted-foreground'}`}>
                                        {step}
                                    </p>
                                    {idx < steps.length - 1 && (
                                        <div
                                            className={`flex-1 h-1 mx-4 rounded transition-all ${idx < currentStep ? 'bg-secondary' : 'bg-border'
                                                }`}
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Form */}
                        <div className="lg:col-span-2">
                            {/* shipping address */}
                            {currentStep === 0 && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold text-foreground">Shipping Address</h2>
                                    <form className="space-y-4">
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
                                                <input type="text" className="w-full px-4 py-2 border border-border rounded-lg outline-none focus:border-primary" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
                                                <input type="text" className="w-full px-4 py-2 border border-border rounded-lg outline-none focus:border-primary" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                                            <input type="email" className="w-full px-4 py-2 border border-border rounded-lg outline-none focus:border-primary" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                                            <input type="tel" className="w-full px-4 py-2 border border-border rounded-lg outline-none focus:border-primary" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">Address</label>
                                            <input type="text" className="w-full px-4 py-2 border border-border rounded-lg outline-none focus:border-primary" />
                                        </div>
                                        <div className="grid md:grid-cols-3 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-foreground mb-2">City</label>
                                                <input type="text" className="w-full px-4 py-2 border border-border rounded-lg outline-none focus:border-primary" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-foreground mb-2">State</label>
                                                <input type="text" className="w-full px-4 py-2 border border-border rounded-lg outline-none focus:border-primary" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-foreground mb-2">Zip Code</label>
                                                <input type="text" className="w-full px-4 py-2 border border-border rounded-lg outline-none focus:border-primary" />
                                            </div>
                                        </div>

                                        <div className="pt-4 space-y-3">
                                            <Button className="w-full bg-primary hover:bg-primary/90" onClick={() => setCurrentStep(1)}>
                                                Continue to Payment
                                            </Button>
                                            <Button variant="outline" className="w-full" asChild>
                                                <Link href="/cart">Back to Cart</Link>
                                            </Button>
                                        </div>
                                    </form>
                                </div>
                            )}
                            {/* pamentt mtd */}
                            {currentStep === 1 && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold text-foreground">Payment Method</h2>
                                    <div className="space-y-3">
                                        {[
                                            { id: 'card', label: 'Credit/Debit Card', icon: '💳' },
                                            { id: 'paystack', label: 'Paystack', icon: '🔐' },
                                            { id: 'bank', label: 'Bank Transfer', icon: '🏦' },
                                            { id: 'cod', label: 'Cash on Delivery', icon: '💵' },
                                        ].map(method => (
                                            <label key={method.id} className="flex items-center p-4 border-2 border-border rounded-lg cursor-pointer hover:border-primary transition-colors">
                                                <input type="radio" name="payment" defaultChecked={method.id === 'card'} className="w-4 h-4" />
                                                <span className="ml-3 text-lg">{method.icon}</span>
                                                <span className="ml-3 font-medium text-foreground">{method.label}</span>
                                            </label>
                                        ))}
                                    </div>

                                    <div className="pt-4 space-y-3">
                                        <Button className="w-full bg-primary hover:bg-primary/90" onClick={() => setCurrentStep(2)}>
                                            Continue to Review
                                        </Button>
                                        <Button variant="outline" className="w-full" onClick={() => setCurrentStep(0)}>
                                            Back
                                        </Button>
                                    </div>
                                </div>
                            )}
                            {/* Review order */}
                            {currentStep === 2 && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold text-foreground">Review Order</h2>
                                    <div className="bg-card border border-border rounded-lg p-6 space-y-4">
                                        <div className="border-b border-border pb-4">
                                            <h3 className="font-bold text-foreground mb-2">Shipping Address</h3>
                                            <p className="text-muted-foreground">123 Main Street<br />New York, NY 10001<br />USA</p>
                                        </div>
                                        <div className="border-b border-border pb-4">
                                            <h3 className="font-bold text-foreground mb-2">Payment Method</h3>
                                            <p className="text-muted-foreground">Credit/Debit Card</p>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-foreground mb-3">Items</h3>
                                            <div className="space-y-2">
                                                <div className="flex justify-between text-muted-foreground">
                                                    <span>Vitamin D3 x2</span>
                                                    <span>$25.98</span>
                                                </div>
                                                <div className="flex justify-between text-muted-foreground">
                                                    <span>Blood Pressure Monitor x1</span>
                                                    <span>$45.99</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4 space-y-3">
                                        <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground" onClick={() => setCurrentStep(3)}>
                                            Place Order
                                        </Button>
                                        <Button variant="outline" className="w-full" onClick={() => setCurrentStep(1)}>
                                            Back
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {currentStep === 3 && (
                                <div className="text-center space-y-6">
                                    <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto">
                                        <Check className="w-8 h-8 text-secondary-foreground" />
                                    </div>
                                    <h2 className="text-3xl font-bold text-foreground">Order Confirmed!</h2>
                                    <p className="text-muted-foreground max-w-md mx-auto">
                                        Thank you for your order. You will receive an email confirmation shortly. Your order number is <span className="font-bold text-foreground">#ORD-12345</span>
                                    </p>
                                    <div className="bg-muted p-4 rounded-lg">
                                        <p className="text-sm text-muted-foreground">Estimated Delivery: 2-3 business days</p>
                                    </div>
                                    <div className="space-y-3 pt-4">
                                        <Button className="w-full bg-primary hover:bg-primary/90" asChild>
                                            <Link href="/">Return to Home</Link>
                                        </Button>
                                        <Button variant="outline" className="w-full" asChild>
                                            <Link href="/account">Track Order</Link>
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Order Summary Sidebar */}
                        <div>
                            <div className="bg-card border border-border rounded-lg p-6 sticky top-4">
                                <h3 className="font-bold text-foreground mb-4">Order Summary</h3>
                                <div className="space-y-2 mb-4 pb-4 border-b border-border">
                                    <div className="flex justify-between text-muted-foreground">
                                        <span>Subtotal</span>
                                        <span>$71.97</span>
                                    </div>
                                    {/* <div className="flex justify-between text-muted-foreground">
                                        <span>Tax (10%)</span>
                                        <span>$7.20</span>
                                    </div> */}
                                    {/* <div className="flex justify-between text-secondary font-medium">
                                        <span>Shipping</span>
                                        <span>FREE</span>
                                    </div> */}
                                </div>
                                <div className="flex justify-between text-lg font-bold">
                                    <span>Total</span>
                                    <span className="text-primary">$79.17</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}
