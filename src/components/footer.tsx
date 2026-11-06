import { Phone, Mail, Clock, MapPin } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export default function Footer() {
    return (
        <footer className='bg-card border-t border-border mt-16'>
            <div className='max-w-7xl mx-auto px-4 py-12'>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-8'>
                    {/* Company info */}
                    <div>
                        <div className='flex items-center gap-2 mb-4'>
                            <div className='bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg w-10 h-10'>J</div>
                            <h3 className='font-bold text-lg'>Jomapet Pharmacy</h3>
                        </div>
                        <p className='text-muted-foreground text-sm'>
                            Your trusted online pharmacy providing quality medications and health products with professional service.
                        </p>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className='font-bold mb-4'>Contact Us</h4>
                        <div className='space-y-2 text-sm'>
                            <div className="flex items-center text-muted-foreground gap-2">
                                <Phone className="w-4 h-4 flex-shrink-0" />
                                <a href="tel:+2348034557494" className="hover:text-primary">+234 803 455 7494</a> / <a href="tel:+2347032607818" className="hover:text-primary">+234 7032607818</a>
                            </div>
                            <div className="flex items-center text-muted-foreground gap-2">
                                <Mail className="w-4 h-4 flex-shrink-0" />
                                <a href="mailto:jomapetventuress@gmail.com" className="hover:text-primary">jomapetventuress@gmail.com</a>
                            </div>

                            <div className="flex items-center gap-2 text-muted-foreground">
                                <MapPin className="w-4 h-4 flex-shrink-0" />
                                <span>9, ojikutu shopping complex beside MRS filling station.</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className='font-bold mb-4'>Quick Links</h4>
                        <ul className='space-y-2 text-sm'>
                            <li>
                                <Link href="/" className="text-muted-foreground hover:text-primary">Home</Link>
                            </li>
                            <li>
                                <Link href="/products" className="text-muted-foreground hover:text-primary">Shop Products</Link>
                            </li>
                            <li>
                                <Link href="/services" className="text-muted-foreground hover:text-primary">Services</Link>
                            </li>
                            <li>
                                <Link href="/prescriptions" className="text-muted-foreground hover:text-primary">Upload Prescription</Link>
                            </li>
                            <li>
                                <Link href="/blog" className="text-muted-foreground hover:text-primary">Health Tips</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 className="font-bold mb-4">Customer Service</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact Us</Link></li>
                            <li><Link href="/faq" className="text-muted-foreground hover:text-primary">FAQ</Link></li>
                            <li><Link href="/shipping" className="text-muted-foreground hover:text-primary">Shipping Info</Link></li>
                            <li><Link href="/returns" className="text-muted-foreground hover:text-primary">Returns & Refunds</Link></li>
                            <li><Link href="/about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
                        </ul>
                    </div>

                    {/* Hours & Policies */}
                    <div>
                        <h4 className="font-bold mb-4">Information</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/privacy" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="text-muted-foreground hover:text-primary">Terms & Conditions</Link></li>
                            <li><Link href="/certifications" className="text-muted-foreground hover:text-primary">Certifications</Link></li>
                        </ul>
                        <div className="mt-6">
                            <div className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                                <Clock className="w-4 h-4 flex-shrink-0" />
                                <span>Business Hours</span>
                            </div>
                            <p className="text-muted-foreground text-sm">
                                Monday - Saturday: 8:00 AM - 10:00 PM<br />
                                Sunday: 4:00 PM - 10:00 PM
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-border pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-muted-foreground text-sm">
                            &copy; {new Date().getFullYear()} Jomapet Pharmacy. All rights reserved. Licensed & Regulated Pharmacy
                        </p>
                        <div className="flex gap-6">
                            <a href="#" className="text-muted-foreground hover:text-primary text-sm">Facebook</a>
                            <a href="#" className="text-muted-foreground hover:text-primary text-sm">Twitter</a>
                            <a href="#" className="text-muted-foreground hover:text-primary text-sm">Instagram</a>
                            <a href="#" className="text-muted-foreground hover:text-primary text-sm">LinkedIn</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
