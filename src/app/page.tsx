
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
  // {
  //   icon: Truck,
  //   title: 'Fast Delivery',
  //   description: '24-48 hour delivery to most areas with real-time tracking',
  // },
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
  // {
  //   icon: Search,
  //   title: 'Medicine Finder',
  //   description: 'Search by symptoms, brand, or generic names easily',
  // },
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

        {/* Features Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
              Why Choose Jomapet Pharmacy?
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <div key={index} className="bg-card rounded-lg border border-border p-8 hover:shadow-lg transition-shadow">
                    <Icon className="w-10 h-10 text-primary mb-4" />
                    <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                )
              })}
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

        {/* CTA Section - Services */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-secondary/10 border border-secondary rounded-lg p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Professional Healthcare Services
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Beyond medications—we offer consultation with licensed pharmacists,and health screening.
              </p>
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
              Shop by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: 'Vitamins & Supplements', icon: '💊' },
                { name: 'Pain Relief', icon: '🏥' },
                { name: 'Cold & Flu', icon: '🤧' },
                { name: 'Wellness Devices', icon: '⌚' },
                { name: 'Skin Care', icon: '✨' },
                { name: 'First Aid', icon: '🚑' },
                { name: 'Mother & Baby', icon: '👶' },
                { name: 'Personal Care', icon: '🧼' },
              ].map((category, index) => (
                <Link
                  key={index}
                  href={`/products?category=${category.name}`}
                  className="bg-card rounded-lg border border-border p-6 text-center hover:shadow-lg transition-shadow hover:border-primary group"
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{category.icon}</div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Blog/Health Tips Preview */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
              Health Tips & Articles
            </h2>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[
                {
                  title: '5 Essential Vitamins for Daily Health',
                  excerpt: 'Learn about the vitamins your body needs for optimal health and energy...',
                  image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde0f?w=400&h=300&fit=crop',
                },
                {
                  title: 'Managing Chronic Pain Naturally',
                  excerpt: 'Discover natural remedies and tips for managing chronic pain effectively...',
                  image: 'https://images.unsplash.com/photo-1631549916768-4b3e3b9f02ca?w=400&h=300&fit=crop',
                },
                {
                  title: 'Sleep Better: A Complete Guide',
                  excerpt: 'Tips and tricks for improving sleep quality and getting better rest...',
                  image: 'https://images.unsplash.com/photo-1576091160550-112173f7f869?w=400&h=300&fit=crop',
                },].map((post, index) => (
                  <article key={index} className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="font-bold text-lg text-foreground mb-2 line-clamp-2">{post.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                      <Link href="/blog" className="text-primary hover:text-primary/80 font-medium text-sm">
                        Read More →
                      </Link>
                    </div>
                  </article>
                ))}
            </div>
            <div className="text-center">
              <Button variant="outline" asChild>
                <Link href="/blog">View All Articles</Link>
              </Button>
            </div>
          </div>
        </section>
        {/* Newsletter CTA */}
        <section className="py-16 md:py-24 bg-primary/5 border-y border-border">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Stay Updated on Health & Wellness
            </h2>
            <p className="text-muted-foreground mb-8">
              Get the latest health tips, special offers, and pharmacy updates delivered to your inbox.
            </p>
            <div className="flex gap-2 max-w-sm mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-background border border-border rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
                Subscribe
              </Button>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
