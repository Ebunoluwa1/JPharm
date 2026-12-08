export function AboutHero() {
    return (
        <section aria-labelledby="about-heading" className="bg-primary/5 border-b border-border py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-4">
                <p className="text-sm font-semibold uppercase tracking-wide text-primary">About Jomapet Pharmacy</p>
                <h1
                    id="about-heading"
                    className="mt-3 max-w-3xl text-4xl font-bold leading-tight text-foreground text-balance md:text-5xl"
                >
                    A registered pharmacy and medical supply store on Alagbole&ndash;Akute Road
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                    Jomapet Pharmacy &amp; Stores is a retail pharmacy serving the Iju and Alagbole border area of Lagos and
                    Ogun State, supplying pharmaceutical, medical, and surgical products.
                </p>
            </div>
        </section>
    )
}
