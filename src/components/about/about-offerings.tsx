import { Pill, Stethoscope, Scissors, Truck, Store, CreditCard, type LucideIcon } from 'lucide-react'

type Offering = {
    icon: LucideIcon
    title: string
    description: string
}

const products: Offering[] = [
    {
        icon: Pill,
        title: 'Pharmaceutical Products',
        description: 'Retail and supply of registered pharmaceutical products for everyday health needs.',
    },
    {
        icon: Stethoscope,
        title: 'Medical Products',
        description: 'Medical products supplied as part of our retail and supply operations.',
    },
    {
        icon: Scissors,
        title: 'Surgical Products',
        description: 'Surgical products supplied through our store alongside our pharmacy range.',
    },
]

const conveniences: Offering[] = [
    // {
    //     icon: Truck,
    //     title: 'Local Delivery',
    //     description: 'Get your order delivered to you within our local service area.',
    // },
    {
        icon: Store,
        title: 'Quick In-Store Visits',
        description: 'Short, convenient visits for customers who need to pick up items in person.',
    },
    {
        icon: CreditCard,
        title: 'Card Payments',
        description: 'We accept both debit and credit card payments.',
    },
]

function OfferingCard({ icon: Icon, title, description }: Offering) {
    return (
        <li className="flex flex-col gap-3 rounded-lg border border-border bg-card p-6">
            <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon aria-hidden="true" />
            </span>
            <h3 className="text-lg font-bold text-foreground">{title}</h3>
            <p className="leading-relaxed text-muted-foreground">{description}</p>
        </li>
    )
}

export function AboutOfferings() {
    return (
        <section aria-labelledby="offerings-heading" className="py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-4">
                <div className="max-w-2xl">
                    <h2 id="offerings-heading" className="text-3xl font-bold text-foreground md:text-4xl">
                        What We Do
                    </h2>
                    <p className="mt-4 leading-relaxed text-muted-foreground">
                        Jomapet Pharmacy operates as a registered pharmacy and store limited, focused on the retail and supply of
                        pharmaceutical, medical, and surgical products.
                    </p>
                </div>

                <h3 className="mt-12 text-xl font-bold text-foreground">Our Product Range</h3>
                <ul className="mt-6 grid gap-6 md:grid-cols-3">
                    {products.map((item) => (
                        <OfferingCard key={item.title} {...item} />
                    ))}
                </ul>

                <h3 className="mt-12 text-xl font-bold text-foreground">Customer Conveniences</h3>
                <ul className="mt-6 grid gap-6 md:grid-cols-3">
                    {conveniences.map((item) => (
                        <OfferingCard key={item.title} {...item} />
                    ))}
                </ul>
            </div>
        </section>
    )
}
