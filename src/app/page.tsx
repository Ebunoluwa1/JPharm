
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Header from '@/components/header'
import Footer from '@/components/footer'
// import { ProductCard } from '@/components/product-card'
import { CheckCircle, Truck, RotateCw, Users, Search, Clock } from 'lucide-react'
import { ProductCard } from '@/components/product-card'

const featuredProducts = [
  {
    id: 1,
    name: 'Vitamin D3 1000IU Supplement',
    price: 12.99,
    originalPrice: 19.99,
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde0f?w=400&h=400&fit=crop',
    rating: 4.8,
    reviewCount: 342,
    category: 'Vitamins',
    requiresPrescription: false,
  },
  {
    id: 2,
    name: 'Blood Pressure Monitor',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1576091160550-112173f7f869?w=400&h=400&fit=crop',
    rating: 4.6,
    reviewCount: 156,
    category: 'Devices',
    requiresPrescription: false,
  },
  // Add 4 more products (copy from the earlier example)
]

const features = [
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: '24-48 hour delivery to most areas with real-time tracking',
  },
  {
    icon: CheckCircle,
    title: 'Genuine Products',
    description: 'All medicines and products verified and certified authentic',
  },
  {
    icon: Users,
    title: 'Licensed Pharmacists',
    description: 'Professional consultation available from qualified pharmacists',
  },
  {
    icon: RotateCw,
    title: 'Easy Returns',
    description: '30-day money-back guarantee on all purchases',
  },
  {
    icon: Search,
    title: 'Medicine Finder',
    description: 'Search by symptoms, brand, or generic names easily',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Customer service available round the clock for assistance',
  },
]

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                  Your Trusted <span className="text-primary">Online Pharmacy</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Quality medications, health products, and professional consultation.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
                    <Link href="/products">Shop Now</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/prescriptions">Upload Prescription</Link>
                  </Button>
                </div>
              </div>
              <div className="relative h-96 md:h-full rounded-lg overflow-hidden bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1631549916768-4b3e3b9f02ca?w=800&h=800&fit=crop"
                  alt="Pharmacy Hero"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Featured Products
              </h2>
              <Button variant="outline" asChild>
                <Link href="/products">View All</Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
