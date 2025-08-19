import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-4">
        {/* Logo */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold tracking-wider">
            WHO WHAT WEAR
          </h2>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-gray-300">ABOUT US</Link></li>
              <li><Link href="/contact" className="hover:text-gray-300">CONTACT FUTURE'S EXPERTS</Link></li>
              <li><Link href="/terms" className="hover:text-gray-300">TERMS AND CONDITIONS</Link></li>
              <li><Link href="/privacy" className="hover:text-gray-300">PRIVACY POLICY</Link></li>
            </ul>
          </div>

          <div>
            <ul className="space-y-2 text-sm">
              <li><Link href="/cookies" className="hover:text-gray-300">COOKIES POLICY</Link></li>
              <li><Link href="/careers" className="hover:text-gray-300">CAREERS</Link></li>
              <li><Link href="/contact-us" className="hover:text-gray-300">CONTACT US</Link></li>
              <li><Link href="/experts" className="hover:text-gray-300">CONTACT FUTURE'S EXPERTS</Link></li>
            </ul>
          </div>

          <div>
            <ul className="space-y-2 text-sm">
              <li><Link href="/accessibility" className="hover:text-gray-300">ACCESSIBILITY STATEMENT</Link></li>
              <li><Link href="/advertise" className="hover:text-gray-300">ADVERTISE WITH US</Link></li>
            </ul>
          </div>

          <div>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy-options" className="hover:text-gray-300">DO NOT SELL OR SHARE MY PERSONAL INFORMATION</Link></li>
            </ul>
          </div>
        </div>

        {/* Social Media */}
        <div className="flex justify-center space-x-6 mb-8">
          <Link href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
            <span className="text-black text-lg">𝕏</span>
          </Link>
          <Link href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
            <span className="text-black text-lg">📷</span>
          </Link>
          <Link href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
            <span className="text-black text-lg">f</span>
          </Link>
          <Link href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
            <span className="text-black text-lg">P</span>
          </Link>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-gray-400">
          <p>Who What Wear is part of Future US Inc, an international media group and leading digital publisher. Visit our corporate site.</p>
          <p className="mt-2">© Future US, Inc. Full 7th Floor, 130 West 42nd Street, New York, NY 10036.</p>
        </div>
      </div>
    </footer>
  );
}
