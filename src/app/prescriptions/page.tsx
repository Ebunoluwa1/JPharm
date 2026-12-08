import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Upload, FileText, Check } from 'lucide-react'

const prescriptions = [
    {
        id: 1,
        medication: 'Aspirin 500mg',
        doctor: 'Dr. Johnson',
        date: '2024-06-20',
        refills: 2,
        status: 'Active',
    },
    {
        id: 2,
        medication: 'Vitamin B12 Injections',
        doctor: 'Dr. Smith',
        date: '2024-06-15',
        refills: 0,
        status: 'Completed',
    },
]

export default function PrescriptionsPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen">
                <div className="bg-primary/5 border-b border-border py-8">
                    <div className="max-w-7xl mx-auto px-4">
                        <h1 className="text-4xl font-bold text-foreground">My Prescriptions</h1>
                        <p className="text-muted-foreground mt-2">Manage your prescriptions and refills</p>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 py-12">
                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        {/* Upload Section */}
                        <div className="bg-card border-2 border-dashed border-border rounded-lg p-8 text-center">
                            <Upload className="w-12 h-12 text-primary mx-auto mb-4" />
                            <h2 className="text-2xl font-bold text-foreground mb-2">Upload Prescription</h2>
                            <p className="text-muted-foreground mb-6">Upload a new prescription from your doctor</p>
                            <Button className="bg-primary hover:bg-primary/90">
                                <FileText className="w-5 h-5 mr-2" />
                                Upload File
                            </Button>
                        </div>

                        {/* Recent Prescriptions */}
                        <div>
                            <h2 className="text-2xl font-bold text-foreground mb-4">Your Prescriptions</h2>
                            {prescriptions.length > 0 ? (
                                <div className="space-y-3">
                                    {prescriptions.map(rx => (
                                        <div key={rx.id} className="bg-card border border-border rounded-lg p-4">
                                            <div className="flex items-start justify-between mb-2">
                                                <div>
                                                    <h3 className="font-bold text-foreground">{rx.medication}</h3>
                                                    <p className="text-sm text-muted-foreground">By {rx.doctor}</p>
                                                </div>
                                                <span className={`text-xs px-2 py-1 rounded-full font-medium ${rx.status === 'Active' ? 'bg-secondary text-secondary-foreground' : 'bg-muted text-muted-foreground'
                                                    }`}>
                                                    {rx.status}
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center text-sm text-muted-foreground pt-2 border-t border-border">
                                                <span>{new Date(rx.date).toLocaleDateString()}</span>
                                                <span>{rx.refills} refills left</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted-foreground">No prescriptions yet</p>
                            )}
                        </div>
                    </div>

                    {/* Info Section */}
                    <div className="bg-secondary/10 border border-secondary rounded-lg p-8">
                        <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                            <Check className="w-6 h-6 text-secondary" />
                            How It Works
                        </h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div>
                                <div className="w-8 h-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center font-bold mb-3">1</div>
                                <h4 className="font-bold text-foreground mb-2">Upload</h4>
                                <p className="text-sm text-muted-foreground">Upload your prescription image or PDF file</p>
                            </div>
                            <div>
                                <div className="w-8 h-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center font-bold mb-3">2</div>
                                <h4 className="font-bold text-foreground mb-2">Verify</h4>
                                <p className="text-sm text-muted-foreground">Our pharmacists review and verify your prescription</p>
                            </div>
                            <div>
                                <div className="w-8 h-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center font-bold mb-3">3</div>
                                <h4 className="font-bold text-foreground mb-2">Order</h4>
                                <p className="text-sm text-muted-foreground">Order your medications with fast delivery</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}
