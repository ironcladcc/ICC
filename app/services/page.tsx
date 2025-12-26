"use client"

import type React from "react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Menu, X } from "lucide-react"
import { useState, useEffect } from "react"

export default function Services() {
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
              <Link
                href="/about"
                className="text-[#1A2030] hover:text-[#8CB0DC] font-medium transition-colors duration-200 hover:scale-105 transform"
              >
                About Us
              </Link>
              <span className="text-[#8CB0DC] font-medium">Services</span>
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
                <Link
                  href="/about"
                  className="text-[#1A2030] hover:text-[#8CB0DC] font-medium text-left transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About Us
                </Link>
                <span className="text-[#8CB0DC] font-medium text-left">Services</span>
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
        id="hero"
        className="pt-32 pb-6 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/backgrounds/bg-page.png)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1A2030] mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            ATS/HRIS <span className="text-[#8CB0DC]">Data Migrations & Archives</span>
          </h1>
          <p className="text-lg text-[#1A2030] mb-12 max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
            Ironclad has completed over 300 Applicant Tracking System (ATS) to ATS migrations to bring valuable
            candidate data to new platforms. We also build database archives if your company requires historical data
            including that needed for legal matters and audits. Ironclad has experience with many ATSes including iCIMS,
            UKG, Taleo Business Edition, Taleo Enterprise Edition, Ripple, Greenhouse, Silkroad, Jobvite, Deltek, and a
            whole lot more. Please inquire if you don't see your ATS here.
          </p>
        </div>
      </section>

      {/* What We Do Section */}
      <section
        id="services"
        className="pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/backgrounds/bg-wwa.png)" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 animate-in fade-in slide-in-from-top-4 duration-800">
              What <span className="text-[#8CB0DC]">We Do</span>
            </h2>
            <p className="text-gray-300 text-lg animate-in fade-in slide-in-from-top-4 duration-800 delay-200">
              Professional Data Migration Services to our Clients Worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service Cards */}
            {[
              {
                title: "ATS Data Migrations",
                description:
                  "We help you securely transfer applicant tracking system (ATS) data from one platform to another, ensuring all candidate information, notes, and workflows are preserved and properly mapped.",
              },
              {
                title: "ATS Database Rebuilds",
                description:
                  "We restructure or rebuild your ATS database to improve performance, organization, and usability, ensuring it supports your current and future recruitment needs.",
              },
              {
                title: "ATS Consulting Services",
                description:
                  "We offer strategic guidance on updating and streamlining the data within your ATS platforms to better align with your recruitment goals and business operations.",
              },
              {
                title: "Data Migration",
                description:
                  "We handle the safe and accurate movement of data between systems—whether HR, ATS, or other platforms—minimizing downtime and ensuring data integrity throughout the process.",
              },
              {
                title: "HR Information Systems (HRIS)",
                description:
                  "We provide expert support for implementing, optimizing, and managing Human Resources Information Systems, helping your organization streamline HR processes and improve data accuracy.",
              },
              {
                title: "HRIS Consulting Services",
                description:
                  "We provide tailored consulting to help you choose, configure, and optimize your HRIS solutions, ensuring they meet your company's unique HR and compliance requirements.",
              },
            ].map((service, index) => (
              <Card
                key={service.title}
                className="bg-white hover:shadow-xl transition-all duration-500 transform hover:scale-105 animate-in fade-in slide-in-from-bottom-4 duration-500 border-[#8CB0DC]"
                style={{ animationDelay: `${400 + index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <Shield className="w-8 h-8 text-[#8CB0DC] mt-1" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1A2030] mb-3 text-lg">{service.title}</h3>
                      <p className="text-[#1A2030] opacity-80 text-sm leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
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
