import type { Metadata } from 'next'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { AboutHero } from '@/components/about/about-hero'
import { AboutOfferings } from '@/components/about/about-offerings'
import { VisitUs } from '@/components/about/visit-us'

export const metadata: Metadata = {
    title: 'About Us | Jomapet Pharmacy',
    description:
        'Learn about Jomapet Pharmacy & Stores, a registered pharmacy and medical supply store at Shop 9, Ojikutu Shopping Complex on Alagbole–Akute Road.',
}

export default function AboutPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen">
                <AboutHero />
                <AboutOfferings />
                <VisitUs />
            </main>
            <Footer />
        </>
    )
}
