import Link from "next/link";
import Container from "./Container";
import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";
import { business, site } from "@/lib/business";

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-16">
      <Container>
        {/* Top Newsletter / CTA Section from Design */}
        <div className="bg-red rounded-lg p-8 mb-16 flex flex-col md:flex-row items-center justify-between shadow-xl">
          <div className="mb-6 md:mb-0">
            <h3 className="font-heading text-2xl font-bold uppercase tracking-tight text-white mb-2">Stop Termites Before They Destroy Your Property.<br/>Get a Professional Inspection Today.</h3>
          </div>
          <div className="flex w-full md:w-auto">
            <Link href="/contact" className="bg-white text-navy px-8 py-3 rounded-full font-bold uppercase text-sm hover:bg-gray-100 transition-colors shadow-md">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand Info */}
          <div>
            <Link href="/" className="font-heading text-2xl font-black uppercase tracking-tighter mb-2 inline-block">
              Termites <span className="text-red">Control</span> Services
            </Link>
            <p className="text-gray-400 text-xs font-semibold mb-5">{site.tagline}</p>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              Termite inspection, soil treatment and colony elimination for homes, developers and businesses across Kenya, carried out by Pestraid Kenya&apos;s licensed technicians.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xl font-bold uppercase mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-300 hover:text-red transition-colors text-sm flex items-center"><ArrowRight className="h-3 w-3 mr-2" /> Home</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-red transition-colors text-sm flex items-center"><ArrowRight className="h-3 w-3 mr-2" /> About Us</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-red transition-colors text-sm flex items-center"><ArrowRight className="h-3 w-3 mr-2" /> Services</Link></li>
              <li><Link href="/shop" className="text-gray-300 hover:text-red transition-colors text-sm flex items-center"><ArrowRight className="h-3 w-3 mr-2" /> Shop – Buy Termiticides</Link></li>
              <li><Link href="/blog" className="text-gray-300 hover:text-red transition-colors text-sm flex items-center"><ArrowRight className="h-3 w-3 mr-2" /> Blog</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-red transition-colors text-sm flex items-center"><ArrowRight className="h-3 w-3 mr-2" /> Contact Us</Link></li>
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h4 className="font-heading text-xl font-bold uppercase mb-6">Service Areas</h4>
            <ul className="space-y-3">
              <li><Link href="/areas/nairobi" className="text-gray-300 hover:text-red transition-colors text-sm flex items-center"><ArrowRight className="h-3 w-3 mr-2" /> Nairobi</Link></li>
              <li><Link href="/areas/mombasa" className="text-gray-300 hover:text-red transition-colors text-sm flex items-center"><ArrowRight className="h-3 w-3 mr-2" /> Mombasa</Link></li>
              <li><Link href="/areas/kisumu" className="text-gray-300 hover:text-red transition-colors text-sm flex items-center"><ArrowRight className="h-3 w-3 mr-2" /> Kisumu</Link></li>
              <li><Link href="/areas/nakuru" className="text-gray-300 hover:text-red transition-colors text-sm flex items-center"><ArrowRight className="h-3 w-3 mr-2" /> Nakuru</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-xl font-bold uppercase mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-red mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 text-sm">{business.address}</span>
              </li>
              <li className="flex items-start">
                <Phone className="h-5 w-5 text-red mr-3 mt-0.5 flex-shrink-0" />
                <a href={business.tel} className="text-gray-300 text-sm hover:text-red">{business.phone}</a>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 text-red mr-3 mt-0.5 flex-shrink-0" />
                <a href={`mailto:${business.email}`} className="text-gray-300 text-sm hover:text-red">{business.email}</a>
              </li>
              <li className="flex items-start">
                <Clock className="h-5 w-5 text-red mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 text-sm">{business.hours}</span>
              </li>
              <li>
                <a href={business.googleProfile} target="_blank" rel="noopener" className="text-gray-300 text-sm underline hover:text-red">
                  Pestraid Kenya on Google
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Operator: one plain link to the business that delivers every job */}
        <div className="border-t border-gray-800 py-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <span className="text-gray-400 text-sm">Termites Control Services Kenya is a service of</span>
          <a href={business.url} className="inline-flex items-center" aria-label="Pestraid Kenya">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/pestraid-logo-white.webp" alt="Pestraid Kenya" width={150} height={30} loading="lazy" />
          </a>
        </div>
      </Container>
      
      {/* Bottom Copyright */}
      <div className="bg-[#0a1a2b] py-6">
        <Container>
          <div className="text-center text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Termites Control Services Kenya, a Pestraid Kenya service. All rights reserved.
          </div>
        </Container>
      </div>
    </footer>
  );
}
