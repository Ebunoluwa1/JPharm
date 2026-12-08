import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { MapPin, Clock, CreditCard } from 'lucide-react'

export function VisitUs() {
    return (
        <section aria-labelledby="visit-heading" className="border-t border-border bg-muted/30 py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-4">
                <h2 id="visit-heading" className="text-3xl font-bold text-foreground md:text-4xl">
                    Visit Us
                </h2>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                    <article className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6">
                        <div className="flex items-center gap-3">
                            <MapPin aria-hidden="true" className="text-primary" />
                            <h3 className="text-lg font-bold text-foreground">Our Location</h3>
                        </div>
                        <address className="not-italic leading-relaxed text-muted-foreground">
                            Shop 9, Ojikutu Shopping Complex
                            <br />
                            Beside MRS (the former Texaco filling station)
                            <br />
                            Alagbole&ndash;Akute Road, Iju/Alagbole border area, Lagos and Ogun State
                        </address>
                    </article>

                    <article className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6">
                        <div className="flex items-center gap-3">
                            <Clock aria-hidden="true" className="text-primary" />
                            <h3 className="text-lg font-bold text-foreground">When to Visit</h3>
                        </div>
                        <p className="leading-relaxed text-muted-foreground">
                            Foot traffic is usually light throughout the day. The busiest times are  weekday mornings
                            and evenings, or another day may suit a quicker visit.
                        </p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CreditCard aria-hidden="true" className="size-4" />
                            <span>Debit and credit cards accepted</span>
                        </div>
                    </article>
                </div>

                <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                    <Button size="lg" asChild>
                        <Link href="/products">Browse Products</Link>
                    </Button>
                    <Button size="lg" variant="outline" asChild>
                        <Link href="/prescriptions">Upload a Prescription</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
