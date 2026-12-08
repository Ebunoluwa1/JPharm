import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Heart, Stethoscope, ShieldCheck, Users } from 'lucide-react'

const services = [
    {
        icon: Stethoscope,
        title: 'Pharmacist Consultation',
        description: 'Get professional advice from licensed pharmacists. Available via chat, phone, or video call.',
        price: 'Free',
    },
    {
        icon: ShieldCheck,
        title: 'Health Screening',
        description: 'Comprehensive health check-ups including BP, blood sugar, and BMI assessment.',
        price: '$29.99',
    },
    {
        icon: Heart,
        title: 'Vaccination Services',
        description: 'Get vaccinated against flu, COVID-19, and other preventable diseases.',
        price: '$15-$45',
    },
    {
        icon: Users,
        title: 'Wellness Programs',
        description: 'Personalized wellness coaching and nutrition guidance programs.',
        price: '$99/month',
    },
]

export default function ServicesPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen">
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 py-16 md:py-24">
                    <div className="max-w-7xl mx-auto px-4">
                        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Healthcare Services</h1>
                        <p className="text-lg text-muted-foreground max-w-2xl">Professional pharmacy services beyond medications. Expert guidance, health screening, and wellness programs tailored to your needs.</p>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 py-16">
                    <div className="grid md:grid-cols-2 gap-6 mb-16">
                        {services.map((service, idx) => {
                            const Icon = service.icon
                            return (
                                <div key={idx} className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-shadow">
                                    <Icon className="w-12 h-12 text-primary mb-4" />
                                    <h3 className="text-2xl font-bold text-foreground mb-2">{service.title}</h3>
                                    <p className="text-muted-foreground mb-6">{service.description}</p>
                                    <div className="flex items-center justify-between pt-4 border-t border-border">
                                        <span className="text-lg font-bold text-primary">{service.price}</span>
                                        <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                                            Learn More
                                        </Button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    <div className="bg-secondary/10 border border-secondary rounded-lg p-12 text-center">
                        <h2 className="text-3xl font-bold text-foreground mb-4">Book a Consultation Today</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
                            Talk to our licensed pharmacists about your health concerns and get personalized recommendations.
                        </p>
                        <Button size="lg" className="bg-primary hover:bg-primary/90">
                            Schedule Appointment
                        </Button>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}
