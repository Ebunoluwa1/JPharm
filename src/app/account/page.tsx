'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Package, Heart, FileText, Settings, LogOut } from 'lucide-react'

const recentOrders = [
    {
        id: 'ORD-12345',
        date: '2024-06-20',
        items: 2,
        total: '$79.17',
        status: 'Delivered',
    },
    {
        id: 'ORD-12344',
        date: '2024-06-15',
        items: 1,
        total: '$45.99',
        status: 'Delivered',
    },
    {
        id: 'ORD-12343',
        date: '2024-06-10',
        items: 3,
        total: '$124.50',
        status: 'Processing',
    },
]

export default function AccountPage() {
    const [activeTab, setActiveTab] = useState('orders')

    const menuItems = [
        { id: 'orders', label: 'Orders', icon: Package },
        { id: 'wishlist', label: 'Wishlist', icon: Heart },
        { id: 'prescriptions', label: 'Prescriptions', icon: FileText },
        { id: 'settings', label: 'Settings', icon: Settings },
    ]

    return (
        <>
            <Header />
            <main className="min-h-screen">
                <div className="bg-primary/5 border-b border-border py-8">
                    <div className="max-w-7xl mx-auto px-4">
                        <h1 className="text-4xl font-bold text-foreground">My Account</h1>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 py-12">
                    <div className="grid lg:grid-cols-4 gap-8">
                        {/* Sidebar */}
                        <div>
                            <div className="bg-card border border-border rounded-lg p-6 mb-6">
                                <div className="text-center">
                                    <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                                        JD
                                    </div>
                                    <h3 className="font-bold text-foreground mb-1">John Doe</h3>
                                    <p className="text-sm text-muted-foreground">john@example.com</p>
                                </div>
                            </div>

                            <div className="space-y-2">
                                {menuItems.map(item => {
                                    const Icon = item.icon
                                    return (
                                        <button
                                            key={item.id}
                                            onClick={() => setActiveTab(item.id)}
                                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === item.id
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'hover:bg-muted text-foreground'
                                                }`}
                                        >
                                            <Icon className="w-5 h-5" />
                                            {item.label}
                                        </button>
                                    )
                                })}
                                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-destructive/10 text-destructive">
                                    <LogOut className="w-5 h-5" />
                                    Logout
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="lg:col-span-3">
                            {activeTab === 'orders' && (
                                <div>
                                    <h2 className="text-2xl font-bold text-foreground mb-6">Order History</h2>
                                    <div className="space-y-4">
                                        {recentOrders.map(order => (
                                            <div key={order.id} className="bg-card border border-border rounded-lg p-6">
                                                <div className="flex items-center justify-between mb-4">
                                                    <div>
                                                        <h3 className="font-bold text-foreground">{order.id}</h3>
                                                        <p className="text-sm text-muted-foreground">{new Date(order.date).toLocaleDateString()}</p>
                                                    </div>
                                                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${order.status === 'Delivered' ? 'bg-secondary text-secondary-foreground' : 'bg-yellow-500/20 text-yellow-600'
                                                        }`}>
                                                        {order.status}
                                                    </span>
                                                </div>
                                                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border text-sm">
                                                    <div>
                                                        <p className="text-muted-foreground">Items</p>
                                                        <p className="font-bold text-foreground">{order.items}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-muted-foreground">Total</p>
                                                        <p className="font-bold text-foreground">{order.total}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <Button variant="outline" size="sm">View Details</Button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'wishlist' && (
                                <div>
                                    <h2 className="text-2xl font-bold text-foreground mb-6">Wishlist</h2>
                                    <div className="text-center py-12 bg-card border border-border rounded-lg">
                                        <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                                        <p className="text-muted-foreground mb-4">You haven&apos;t added any items to your wishlist yet</p>
                                        <Button asChild className="bg-primary hover:bg-primary/90">
                                            <Link href="/products">Browse Products</Link>
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'prescriptions' && (
                                <div>
                                    <h2 className="text-2xl font-bold text-foreground mb-6">My Prescriptions</h2>
                                    <div className="text-center py-12 bg-card border border-border rounded-lg">
                                        <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                                        <p className="text-muted-foreground mb-4">No prescriptions uploaded yet</p>
                                        <Button asChild className="bg-primary hover:bg-primary/90">
                                            <Link href="/prescriptions">Upload Prescription</Link>
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'settings' && (
                                <div>
                                    <h2 className="text-2xl font-bold text-foreground mb-6">Settings</h2>
                                    <div className="space-y-6">
                                        <div className="bg-card border border-border rounded-lg p-6">
                                            <h3 className="font-bold text-foreground mb-4">Personal Information</h3>
                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm text-muted-foreground mb-2">First Name</label>
                                                    <input type="text" defaultValue="John" className="w-full px-4 py-2 border border-border rounded-lg outline-none focus:border-primary" />
                                                </div>
                                                <div>
                                                    <label className="block text-sm text-muted-foreground mb-2">Last Name</label>
                                                    <input type="text" defaultValue="Doe" className="w-full px-4 py-2 border border-border rounded-lg outline-none focus:border-primary" />
                                                </div>
                                                <div className="md:col-span-2">
                                                    <label className="block text-sm text-muted-foreground mb-2">Email</label>
                                                    <input type="email" defaultValue="john@example.com" className="w-full px-4 py-2 border border-border rounded-lg outline-none focus:border-primary" />
                                                </div>
                                            </div>
                                            <Button className="mt-6 bg-primary hover:bg-primary/90">Save Changes</Button>
                                        </div>

                                        <div className="bg-card border border-border rounded-lg p-6">
                                            <h3 className="font-bold text-foreground mb-4">Notifications</h3>
                                            <div className="space-y-3">
                                                <label className="flex items-center gap-3">
                                                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                                                    <span className="text-foreground">Order updates</span>
                                                </label>
                                                <label className="flex items-center gap-3">
                                                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                                                    <span className="text-foreground">Prescription reminders</span>
                                                </label>
                                                <label className="flex items-center gap-3">
                                                    <input type="checkbox" className="w-4 h-4" />
                                                    <span className="text-foreground">Marketing emails</span>
                                                </label>
                                            </div>
                                            <Button className="mt-6 bg-primary hover:bg-primary/90">Update Preferences</Button>
                                        </div>
                                    </div>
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
