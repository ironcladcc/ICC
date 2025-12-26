"use client"

import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Menu, X } from "lucide-react"
import { useState, useEffect } from "react"

export default function AboutUs() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Contact Form Message from ${formData.name}`)
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)
    const mailtoLink = `mailto:geoff@ironcladcc.com?subject=${subject}&body=${body}`

    window.open(mailtoLink, "_blank")
    alert("Thank you for your message! Your email client will open to send the message.")
    setFormData({ name: "", email: "", message: "" })
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="min-h-screen">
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
              <span className="text-[#8CB0DC] font-medium">About Us</span>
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
              onClick={() => scrollToSection("contact")}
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
                <span className="text-[#8CB0DC] font-medium text-left">About Us</span>
                <Link
                  href="/services"
                  className="text-[#1A2030] hover:text-[#8CB0DC] font-medium text-left transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Services
                </Link>
                <Button
                  onClick={() => scrollToSection("contact")}
                  className="bg-[#1A2030] hover:bg-[#8CB0DC] hover:text-[#1A2030] text-white w-full"
                >
                  Contact Us
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="pt-32 pb-6 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/backgrounds/bg-page.png)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1A2030] mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            About <span className="text-[#8CB0DC]">Us</span>
          </h1>
          <p className="text-lg text-[#1A2030] mb-12 max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
            With 30 years of experience, Ironclad Computing and Consulting, LLC can provide you with the experience you
            deserve. We specialize in ATS Data Migrations, HR Information Systems (HRIS), and ETL data migrations. If
            you are a small business or an international company, Ironclad offers elite consulting services to help you
            achieve your information technology goals. Dedicated to outstanding service and personal integrity, we will
            always give you a fair estimate and a final product sure to meet your approval.
          </p>
        </div>
      </section>

      {/* Who We Are Section */}
      <section
        className="pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/backgrounds/bg-wwa.png)" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 animate-in fade-in slide-in-from-top-4 duration-800">
              Who We <span className="text-[#8CB0DC]">Are</span>
            </h2>
          </div>

          <div className="space-y-12">
            {/* Geoff Mueller - CEO */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-500 animate-in fade-in slide-in-from-left-4 duration-800 delay-200">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-start space-y-6 md:space-y-0 md:space-x-8">
                  <div className="flex-shrink-0">
                    <div className="w-32 h-32 bg-gray-300 rounded-lg flex items-center justify-center">
                      <div className="w-16 h-16 bg-gray-400 rounded-full flex items-center justify-center">
                        <div className="w-8 h-8 bg-gray-500 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">Geoff Mueller</h3>
                    <p className="text-[#8CB0DC] text-lg font-semibold mb-4">CEO</p>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      CEO Geoff Mueller has over 30 years experience in a wide variety of IT and IT management related
                      roles. He has experience with small, large and international companies, so solutions for your
                      situation can be met. However, IT does not live on an island. Business and IT needs must drive
                      toward the same goal and not conflict each other. Geoff’s business experience can help align IT
                      and business, which helps effectiveness, efficiency, and your bottom line.
                    </p>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      Certifications include Certified Information Systems Auditor (CISA), OSSTMM Professional Security
                      Tester (OPST), Certified Fraud Examiner (CFE), and the Certified Information Security Manager
                      (CISM). Geoff earned his MBA, with a double focus on Macroeconomics and International Finance,
                      from Webster University. For his Bachelors Degree, Geoff attended The University of Texas at
                      Austin.
                    </p>
                    <p className="text-gray-300 leading-relaxed">
                      Hobbies include spending quality time with his wife, two kids, three dogs, cat and chickens,
                      sports, being an insatiable foodie, cooking, and researching investing strategies.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Monica Mueller - HR Manager */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-500 animate-in fade-in slide-in-from-right-4 duration-800 delay-400">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-start space-y-6 md:space-y-0 md:space-x-8">
                  <div className="flex-shrink-0">
                    <div className="w-32 h-32 bg-gray-300 rounded-lg flex items-center justify-center">
                      <div className="w-16 h-16 bg-gray-400 rounded-full flex items-center justify-center">
                        <div className="w-8 h-8 bg-gray-500 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">Monica Mueller</h3>
                    <p className="text-[#8CB0DC] text-lg font-semibold mb-4">HR Manager</p>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      I have worn a lot of professional hats over the years. In order of oldest to most recent, these
                      range from file clerk, office manager, bookkeeper, computer field tech, programmer, and data
                      analyst. What I think all these roles have in common is getting sh*t done. There is more to my
                      commitment to work, however, than just efficient productivity.
                    </p>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      Between programming and working for Ironclad, I volunteered for a parenting organization near and
                      dear to my heart; planning meetings, coordinating speakers, and facilitating discussions. I also
                      became familiar with the concept of a doula, which was somewhat new at the time our children were
                      born; someone who provides support before, during, and after childbirth. This person literally
                      assists with the life-altering transition that occurs as a child is born. There is now a wide
                      variety of doulas associated with childbirth, from fertility, antepartum, postpartum, to
                      bereavement and family system doulas. I’ve even since learned of death doulas, who help
                      individuals and families with the transition from life to death.
                    </p>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      In my most recent role at Ironclad, performing data migration work, I’ve come to identify myself
                      as a data doula. I define that role as someone who, prior to a transition, strives to understand
                      data in its existing form, identifies goals for the future, and then cleans and transforms data
                      into its final iteration for the new platform. Similar to other types of doulas, I bring a certain
                      dedicated level of care to those I serve, and I commit to
                    </p>
                    <p className="text-gray-300 leading-relaxed">
                      facilitating the most desired outcome possible. In doing so, I try to understand an organization’s
                      hopes and fears so that we can work together as a team towards our end goal. Like other doulas
                      working with families, my time working together with a team is routinely short-lived but can also
                      be an intense time of close collaboration. I truly enjoy the folks I get to meet along the way,
                      and I hope their time with me and Geoff is equally rewarding.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/backgrounds/bg-cu.png)" }}
      >
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A2030] mb-4 animate-in fade-in slide-in-from-top-4 duration-800">
              Contact <span className="text-[#8CB0DC]">Us</span>
            </h2>
            <p className="text-[#1A2030] opacity-80 text-lg animate-in fade-in slide-in-from-top-4 duration-800 delay-200">
              We'd love to hear about your project or answer any questions you may have
            </p>
          </div>

          <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-500 animate-in fade-in slide-in-from-bottom-4 duration-800 delay-400 border-[#8CB0DC]">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Input
                      name="name"
                      placeholder="Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full transition-all duration-200 focus:scale-105 border-[#8CB0DC] focus:border-[#1A2030]"
                      required
                    />
                  </div>
                  <div>
                    <Input
                      name="email"
                      type="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full transition-all duration-200 focus:scale-105 border-[#8CB0DC] focus:border-[#1A2030]"
                      required
                    />
                  </div>
                </div>
                <div>
                  <Textarea
                    name="message"
                    placeholder="Message"
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full transition-all duration-200 focus:scale-105 border-[#8CB0DC] focus:border-[#1A2030]"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-[#8CB0DC] hover:bg-[#1A2030] text-[#1A2030] hover:text-white py-3 transform hover:scale-105 transition-all duration-300"
                >
                  Send
                </Button>
              </form>
            </CardContent>
          </Card>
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
              <Link
                href="/privacy-policy"
                className="text-[#1A2030] hover:text-[#8CB0DC] font-medium transition-colors duration-200"
              >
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
