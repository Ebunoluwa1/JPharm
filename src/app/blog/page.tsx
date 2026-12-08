import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'

const posts = [
    {
        id: 1,
        title: '5 Essential Vitamins for Daily Health',
        excerpt: 'Discover the vitamins your body needs for optimal health, immunity, and energy levels.',
        image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde0f?w=400&h=300&fit=crop',
        category: 'Wellness',
        date: 'July 1, 2024',
        author: 'Dr. Sarah',
    },
    {
        id: 2,
        title: 'Managing Chronic Pain Naturally',
        excerpt: 'Natural remedies and evidence-based tips for managing chronic pain effectively.',
        image: 'https://images.unsplash.com/photo-1631549916768-4b3e3b9f02ca?w=400&h=300&fit=crop',
        category: 'Health',
        date: 'June 28, 2024',
        author: 'Dr. James',
    },
    {
        id: 3,
        title: 'Sleep Better: A Complete Guide',
        excerpt: 'Tips and tricks for improving sleep quality and getting the restorative rest you need.',
        image: 'https://images.unsplash.com/photo-1576091160550-112173f7f869?w=400&h=300&fit=crop',
        category: 'Sleep',
        date: 'June 25, 2024',
        author: 'Dr. Michael',
    },
    {
        id: 4,
        title: 'Immunity Boosting Supplements',
        excerpt: 'Learn which supplements can help strengthen your immune system during flu season.',
        image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde0f?w=400&h=300&fit=crop',
        category: 'Immunity',
        date: 'June 22, 2024',
        author: 'Dr. Emma',
    },
    {
        id: 5,
        title: 'Heart Health: Prevention is Key',
        excerpt: 'Comprehensive guide to maintaining a healthy heart and preventing cardiovascular diseases.',
        image: 'https://images.unsplash.com/photo-1631549916768-4b3e3b9f02ca?w=400&h=300&fit=crop',
        category: 'Heart Health',
        date: 'June 20, 2024',
        author: 'Dr. Robert',
    },
    {
        id: 6,
        title: 'Nutrition Guide for Busy Professionals',
        excerpt: 'Simple and practical nutrition tips for maintaining health while balancing a busy schedule.',
        image: 'https://images.unsplash.com/photo-1576091160550-112173f7f869?w=400&h=300&fit=crop',
        category: 'Nutrition',
        date: 'June 18, 2024',
        author: 'Dr. Lisa',
    },
]

export default function BlogPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen">
                <div className="bg-primary/5 border-b border-border py-12">
                    <div className="max-w-7xl mx-auto px-4">
                        <h1 className="text-4xl font-bold text-foreground mb-2">Health & Wellness Blog</h1>
                        <p className="text-muted-foreground">Expert health tips, medication guides, and wellness advice</p>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 py-16">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {posts.map(post => (
                            <article key={post.id} className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow">
                                <img src={post.image} alt={post.title} className="w-full h-40 object-cover" />
                                <div className="p-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded font-medium">
                                            {post.category}
                                        </span>
                                        <span className="text-xs text-muted-foreground">{post.date}</span>
                                    </div>
                                    <h2 className="text-lg font-bold text-foreground mb-2 line-clamp-2">{post.title}</h2>
                                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                                    <div className="flex items-center justify-between pt-4 border-t border-border">
                                        <span className="text-xs text-muted-foreground">By {post.author}</span>
                                        <Link href={`/blog/${post.id}`} className="text-primary hover:text-primary/80 font-medium text-sm">
                                            Read More →
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}
