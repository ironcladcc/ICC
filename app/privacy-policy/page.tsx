"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState, useEffect } from "react"

export default function PrivacyPolicy() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/95 backdrop-blur-sm shadow-lg" : "bg-white shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center cursor-pointer">
              <img
                src="/icc-logo.svg"
                alt="Ironclad Computing and Consulting"
                className="h-10 w-auto hover:scale-110 transition-transform duration-200"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <Link
                href="/"
                className="text-[#1A2030] hover:text-[#8CB0DC] font-medium transition-colors duration-200 hover:scale-105 transform"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-[#1A2030] hover:text-[#8CB0DC] font-medium transition-colors duration-200 hover:scale-105 transform"
              >
                About Us
              </Link>
              <Link
                href="/services"
                className="text-[#1A2030] hover:text-[#8CB0DC] font-medium transition-colors duration-200 hover:scale-105 transform"
              >
                Services
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button variant="ghost" size="sm" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>

            <Button
              onClick={() => (window.location.href = "/#contact")}
              className="hidden md:block bg-[#1A2030] hover:bg-[#8CB0DC] hover:text-[#1A2030] text-white transform hover:scale-105 transition-all duration-200"
            >
              Contact Us
            </Button>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden absolute top-16 left-0 right-0 bg-white shadow-lg border-t animate-in slide-in-from-top-2 duration-200">
              <nav className="flex flex-col space-y-4 p-4">
                <Link
                  href="/"
                  className="text-[#1A2030] hover:text-[#8CB0DC] font-medium text-left transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className="text-[#1A2030] hover:text-[#8CB0DC] font-medium text-left transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About Us
                </Link>
                <Link
                  href="/services"
                  className="text-[#1A2030] hover:text-[#8CB0DC] font-medium text-left transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Services
                </Link>
                <Button
                  onClick={() => {
                    window.location.href = "/#contact"
                    setIsMobileMenuOpen(false)
                  }}
                  className="bg-[#1A2030] hover:bg-[#8CB0DC] hover:text-[#1A2030] text-white w-full"
                >
                  Contact Us
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Privacy Policy Content */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url(/backgrounds/bg-pp.png)" }}
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1A2030] mb-8 text-center animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Privacy <span className="text-[#8CB0DC]">Policy</span>
          </h1>

          <div className="prose prose-lg max-w-none animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#1A2030] mb-4 border-b-2 border-[#8CB0DC] pb-2">Who we are:</h2>
              <p className="text-[#1A2030] leading-relaxed">
                Our website address is:{" "}
                <a href="https://www.ironcladcc.com" className="text-[#8CB0DC] hover:underline">
                  https://www.ironcladcc.com
                </a>
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#1A2030] mb-4 border-b-2 border-[#8CB0DC] pb-2">
                What personal data we collect and why we collect it:
              </h2>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-[#1A2030] mb-3">1-Comments</h3>
                <p className="text-[#1A2030] leading-relaxed mb-4">
                  When visitors leave comments on the site we collect the data shown in the comments form, and also the
                  visitor's IP address and browser user agent string to help spam detection.
                </p>
                <p className="text-[#1A2030] leading-relaxed">
                  An anonymized string created from your email address (also called a hash) may be provided to the
                  Gravatar service to see if you are using it. The Gravatar service privacy policy is available here:{" "}
                  <a href="https://automattic.com/privacy/" className="text-[#8CB0DC] hover:underline">
                    https://automattic.com/privacy/
                  </a>
                  . After approval of your comment, your profile picture is visible to the public in the context of your
                  comment.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-[#1A2030] mb-3">2-Media</h3>
                <p className="text-[#1A2030] leading-relaxed">
                  If you upload images to the website, you should avoid uploading images with embedded location data
                  (EXIF GPS) included. Visitors to the website can download and extract any location data from images on
                  the website.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-[#1A2030] mb-3">3-Contact forms</h3>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-[#1A2030] mb-3">4-Cookies</h3>
                <p className="text-[#1A2030] leading-relaxed mb-4">
                  If you leave a comment on our site you may opt-in to saving your name, email address and website in
                  cookies. These are for your convenience so that you do not have to fill in your details again when you
                  leave another comment. These cookies will last for one year.
                </p>
                <p className="text-[#1A2030] leading-relaxed mb-4">
                  If you have an account and you log in to this site, we will set a temporary cookie to determine if
                  your browser accepts cookies. This cookie contains no personal data and is discarded when you close
                  your browser.
                </p>
                <p className="text-[#1A2030] leading-relaxed mb-4">
                  When you log in, we will also set up several cookies to save your login information and your screen
                  display choices. Login cookies last for two days, and screen options cookies last for a year. If you
                  select "Remember Me", your login will persist for two weeks. If you log out of your account, the login
                  cookies will be removed.
                </p>
                <p className="text-[#1A2030] leading-relaxed">
                  If you edit or publish an article, an additional cookie will be saved in your browser. This cookie
                  includes no personal data and simply indicates the post ID of the article you just edited. It expires
                  after 1 day.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-[#1A2030] mb-3">5-Embedded content from other websites</h3>
                <p className="text-[#1A2030] leading-relaxed mb-4">
                  Articles on this site may include embedded content (e.g. videos, images, articles, etc.). Embedded
                  content from other websites behaves in the exact same way as if the visitor has visited the other
                  website.
                </p>
                <p className="text-[#1A2030] leading-relaxed">
                  These websites may collect data about you, use cookies, embed additional third-party tracking, and
                  monitor your interaction with that embedded content, including tracking your interaction with the
                  embedded content if you have an account and are logged in to that website.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-[#1A2030] mb-3">6-Analytics</h3>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#1A2030] mb-4 border-b-2 border-[#8CB0DC] pb-2">
                Who we share your data with:
              </h2>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#1A2030] mb-4 border-b-2 border-[#8CB0DC] pb-2">
                How long we retain your data:
              </h2>
              <p className="text-[#1A2030] leading-relaxed mb-4">
                If you leave a comment, the comment and its metadata are retained indefinitely. This is so we can
                recognize and approve any follow-up comments automatically instead of holding them in a moderation
                queue.
              </p>
              <p className="text-[#1A2030] leading-relaxed">
                For users that register on our website (if any), we also store the personal information they provide in
                their user profile. All users can see, edit, or delete their personal information at any time (except
                they cannot change their username). Website administrators can also see and edit that information.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#1A2030] mb-4 border-b-2 border-[#8CB0DC] pb-2">
                What rights you have over your data:
              </h2>
              <p className="text-[#1A2030] leading-relaxed">
                If you have an account on this site, or have left comments, you can request to receive an exported file
                of the personal data we hold about you, including any data you have provided to us. You can also request
                that we erase any personal data we hold about you. This does not include any data we are obliged to keep
                for administrative, legal, or security purposes.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#1A2030] mb-4 border-b-2 border-[#8CB0DC] pb-2">
                Where we send your data:
              </h2>
              <p className="text-[#1A2030] leading-relaxed">
                Visitor comments may be checked through an automated spam detection service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-8 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
            {/* Logo */}
            <div className="flex items-center">
              <img
                src="/icc-logo.svg"
                alt="Ironclad Computing and Consulting"
                className="h-12 w-auto hover:scale-110 transition-transform duration-200"
              />
            </div>

            {/* Navigation Links */}
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-[#1A2030] hover:text-[#8CB0DC] font-medium transition-colors duration-200">
                Home
              </Link>
              <Link href="/privacy-policy" className="text-[#8CB0DC] font-medium transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link
                href="/terms-conditions"
                className="text-[#1A2030] hover:text-[#8CB0DC] font-medium transition-colors duration-200"
              >
                Terms & Conditions
              </Link>
            </div>

            {/* Contact Information */}
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-[#1A2030] hover:text-[#8CB0DC] transition-colors duration-200 cursor-pointer">
                <img src="/icons/phone.svg" alt="Phone" className="w-5 h-5" />
                <span className="font-medium">+1 512 426 8408</span>
              </div>
              <div className="flex items-center space-x-2 text-[#1A2030] hover:text-[#8CB0DC] transition-colors duration-200 cursor-pointer">
                <img src="/icons/mail.svg" alt="Email" className="w-5 h-5" />
                <span className="font-medium">geoff@ironcladcc.com</span>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-[#1A2030] opacity-70 font-medium">© 2025 Ironclad. All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
