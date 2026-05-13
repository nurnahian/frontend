import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <p>📞 +894 022 0232</p>
              <p>✉️ info@gmail.com</p>
              <p>📍 Tailgrids store Shop 002, Demo Area, Washington</p>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Shop</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>New Arrivals</li>
              <li>Best Sellers</li>
              <li>Categories</li>
              <li>Gift Cards</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>FAQs</li>
              <li>Shipping & Returns</li>
              <li>Track Order</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>About Us</li>
              <li>Career</li>
              <li>Press</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/* Download App */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Download Now on</h3>
            <p className="text-sm text-gray-600 mb-4">
              Stay productive from your phone or tablet
            </p>
            <div className="flex gap-3">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/3/3d/Download_on_the_App_Store_Badge.svg"
                alt="App Store"
                className="h-10"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Google Play"
                className="h-10"
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <span>🇺🇸</span>
            <span>USD</span>
            <span>© Copyright 2026 - YourStore.</span>
          </div>

          <div className="flex gap-6 text-xl">
            <Facebook className="cursor-pointer hover:text-gray-800" />
            <Instagram className="cursor-pointer hover:text-gray-800" />
            <Twitter className="cursor-pointer hover:text-gray-800" />
            <Youtube className="cursor-pointer hover:text-gray-800" />
          </div>

          <div className="flex gap-6 text-2xl">
            <span>💳</span>
            <span>Visa</span>
            <span>PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
