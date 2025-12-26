"use client"

import type React from "react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Database, Users, Settings, BarChart3, Headphones, Menu, X } from "lucide-react"
import { useState, useEffect } from "react"

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [isScrolled, setIsScrolled] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const carouselSlides = [
    {
      title: "ATS Data Migrations & Archives",
      description:
        "Ironclad has completed over 300 Applicant Tracking System (ATS) to ATS migrations to bring valuable candidate data to new platforms. We also build database archives if your company requires historical data including that needed for legal matters and audits.",
      image: "/ats-data-center.png",
      alt: "Data center server room",
    },
    {
      title: "HRIS Data Migrations & Archives",
      description:
        "If your company requires archived data to meet audit and/or legal requirements, Ironclad creates custom web-based historical data apps customized to your compliance needs.",
      image: "/hris-office.png",
      alt: "Data center server room",
    },
  ]

  const testimonials = [
    {
      quote:
        "Working with Geoff Mueller was an absolute pleasure. He was responsive, timely, accurate (all the things you want in a technology professional) but in addition, pleasant, fun and kind of funny! He answered my questions clearly and even 'read between the lines' on some of my levels looking up with updating ways to exceed my expectations. If the opportunity arises, we would definitely work with Geoff again.",
      author: "Lynn B. (Recruiting Manager) and Craig B. (Recruiter)",
      company: "BNA Inc.",
    },
    {
      quote:
        "What to say about Geoff… what ever would we have done without him? Our firm switched Applicant Tracking Systems and had to move all of our candidate and job data over, from a clunky non-intuitive system to a much more refined and complicated system. When we first started the project – we kind of entertained the idea that myself and our business analyst would manage the data conversion… then we realized HOW crazy complicated it was and thankfully we…",
      author: "Jennifer L, (Human Resources Analyst)",
      company: "Armanino LLP",
    },
    {
      quote:
        "I honestly don't think we could have ever had a successful switch from our CRM to our ATS without Geoff. We're a small firm without an in-house IT/HRIS team, so we were planning to attempt to do as much of the data work on our own as we could. As we dove deeper into the implementation process, we realized we were over our heads and our new ATS support team recommended Geoff. It was the best decision we made…",
      author: "Alison K",
      company: "Executive Search Firm",
    },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length)
    }, 60000) // increased carousel time from 5000ms to 60000ms (1 minute)

    return () => clearInterval(interval)
  }, [carouselSlides.length])

  useEffect(() => {
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 30000) // 30 seconds

    return () => clearInterval(testimonialInterval)
  }, [testimonials.length])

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

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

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
            <div className="flex items-center cursor-pointer" onClick={() => scrollToSection("hero")}>
              <img
                src="/icc-logo.svg"
                alt="Ironclad Computing and Consulting"
                className="h-10 w-auto hover:scale-110 transition-transform duration-200"
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection("hero")}
                className="text-[#8CB0DC] hover:text-[#1A2030] font-medium transition-colors duration-200 hover:scale-105 transform"
              >
                Home
              </button>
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
                <button
                  onClick={() => scrollToSection("hero")}
                  className="text-[#8CB0DC] hover:text-[#1A2030] font-medium text-left transition-colors duration-200"
                >
                  Home
                </button>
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

      {/* Hero Section with Carousel */}
      <section
        id="hero"
        className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/backgrounds/hero-bg.png)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {carouselSlides.map((slide, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <h1 className="text-4xl md:text-5xl font-bold text-[#1A2030] mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                    {slide.title.split(" ").slice(0, 1).join(" ")}{" "}
                    <span className="text-[#8CB0DC]">{slide.title.split(" ").slice(1).join(" ")}</span>
                  </h1>
                  <div className="h-32 mb-12 flex items-center justify-center">
                    <p className="text-lg text-[#1A2030] max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
                      {slide.description}
                    </p>
                  </div>

                  {/* Image */}
                  <div className="rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-400">
                    <img
                      src={slide.image || "/placeholder.svg"}
                      alt={slide.alt}
                      className="w-full h-96 object-cover object-center hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Navigation Controls */}
          <div className="flex justify-center items-center mt-8 space-x-4">
            <div className="flex space-x-2">
              {carouselSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide ? "bg-[#8CB0DC] scale-125" : "bg-[#1A2030] opacity-30 hover:opacity-60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section
        id="welcome"
        className="pt-16 pb-16 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/backgrounds/bg-w.png)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 animate-in fade-in slide-in-from-left-4 duration-800">
            Welcome To <span className="text-[#8CB0DC]">Ironclad</span>
          </h2>
          <p className="text-white opacity-90 text-lg leading-relaxed mb-8 animate-in fade-in slide-in-from-right-4 duration-800 delay-200">
            With 20 years of experience, Ironclad Computing and Consulting, LLC can provide you with the experience you
            deserve. We specialize in ATS Data Migrations, HR Information Systems (HRIS), and ETL data migrations.
            Whether you are a small business or an international company, Ironclad offers elite consulting services to
            help you achieve your information technology goals. Dedicated to outstanding service and personal integrity,
            we will always give you a fair estimate and a final product sure to meet your approval.
          </p>
          <Link href="/about">
            <Button
              variant="outline"
              className="bg-transparent border-white text-white hover:bg-white hover:text-[#1A2030] transform hover:scale-105 transition-all duration-200"
            >
              Who We Are
            </Button>
          </Link>
        </div>
      </section>

      {/* What We Do Section */}
      <section
        id="services"
        className="pt-16 pb-16 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/backgrounds/bg-wwd.png)" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A2030] mb-2 animate-in fade-in slide-in-from-top-4 duration-800">
              What <span className="text-[#8CB0DC]">We Do</span>
            </h2>
            <p className="text-[#1A2030] opacity-80 text-lg animate-in fade-in slide-in-from-top-4 duration-800 delay-200">
              Professional Data Migration Services to our Clients Worldwide
            </p>
          </div>

          <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-500 animate-in fade-in slide-in-from-bottom-4 duration-800 delay-400 border-[#8CB0DC]">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { icon: Shield, title: "ATS Data Migrations" },
                  { icon: Database, title: "ATS Database Rebuilds" },
                  { icon: Users, title: "ATS Consulting Services" },
                  { icon: Settings, title: "Data Migration" },
                  { icon: BarChart3, title: "HR Information Systems (HRIS)" },
                  { icon: Headphones, title: "HRIS Consulting Services" },
                ].map((service, index) => (
                  <div
                    key={service.title}
                    className="flex items-start space-x-3 p-4 rounded-lg hover:bg-[#1A2030] hover:bg-opacity-10 transition-colors duration-300 cursor-pointer group animate-in fade-in slide-in-from-bottom-4 duration-500"
                    style={{ animationDelay: `${600 + index * 100}ms` }}
                  >
                    <service.icon className="w-6 h-6 text-[#8CB0DC] mt-1 group-hover:scale-110 transition-transform duration-200" />
                    <div>
                      <h3 className="font-semibold text-[#1A2030] mb-1 group-hover:text-[#FFFFFF] transition-colors duration-200">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-8">
            <Link href="/services">
              <Button className="bg-[#1A2030] hover:bg-[#8CB0DC] hover:text-[#1A2030] text-white px-8 py-3 transform hover:scale-105 transition-all duration-200">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Our Experience Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A2030] mb-12 animate-in fade-in slide-in-from-top-4 duration-800">
              Our <span className="text-[#8CB0DC]">Experience</span>
            </h2>
            <div className="relative overflow-hidden mt-8">
              <div className="flex animate-scroll space-x-12 md:space-x-16">
                {/* First set of logos */}
                <div className="flex items-center space-x-12 md:space-x-16 flex-shrink-0">
                  <img
                    src="/logos/icims.png"
                    alt="iCIMS"
                    className="h-8 md:h-10 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
                  />
                  <img
                    src="/logos/ukg.png"
                    alt="UKG"
                    className="h-8 md:h-10 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
                  />
                  <img
                    src="/logos/taleo.png"
                    alt="Taleo"
                    className="h-8 md:h-10 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
                  />
                  <img
                    src="/logos/ibm-kenexa.png"
                    alt="IBM Kenexa"
                    className="h-8 md:h-10 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
                  />
                  <img
                    src="/logos/greenhouse.png"
                    alt="Greenhouse"
                    className="h-8 md:h-10 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
                  />
                  <img
                    src="/logos/jobvite.png"
                    alt="Jobvite"
                    className="h-8 md:h-10 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
                  />
                  <img
                    src="/logos/bullhorn.png"
                    alt="Bullhorn"
                    className="h-8 md:h-10 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
                  />
                </div>
                {/* Duplicate set for seamless loop */}
                <div className="flex items-center space-x-12 md:space-x-16 flex-shrink-0">
                  <img
                    src="/logos/icims.png"
                    alt="iCIMS"
                    className="h-8 md:h-10 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
                  />
                  <img
                    src="/logos/ukg.png"
                    alt="UKG"
                    className="h-8 md:h-10 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
                  />
                  <img
                    src="/logos/taleo.png"
                    alt="Taleo"
                    className="h-8 md:h-10 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
                  />
                  <img
                    src="/logos/ibm-kenexa.png"
                    alt="IBM Kenexa"
                    className="h-8 md:h-10 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
                  />
                  <img
                    src="/logos/greenhouse.png"
                    alt="Greenhouse"
                    className="h-8 md:h-10 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
                  />
                  <img
                    src="/logos/jobvite.png"
                    alt="Jobvite"
                    className="h-8 md:h-10 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
                  />
                  <img
                    src="/logos/bullhorn.png"
                    alt="Bullhorn"
                    className="h-8 md:h-10 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section
        className="pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/backgrounds/bg-wocs.png)" }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 animate-in fade-in slide-in-from-top-4 duration-800">
              What <span className="text-[#8CB0DC]">Our Clients Say</span>
            </h2>
          </div>

          <Card className="bg-white hover:shadow-2xl transition-shadow duration-500 animate-in fade-in slide-in-from-bottom-4 duration-800 delay-400 border-[#8CB0DC]">
            <CardContent className="p-8">
              <div className="text-center">
                <div className="relative overflow-hidden min-h-[200px]">
                  <div
                    className="flex transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
                  >
                    {testimonials.map((testimonial, index) => (
                      <div key={index} className="w-full flex-shrink-0">
                        <p className="text-[#1A2030] text-lg leading-relaxed mb-6 italic">"{testimonial.quote}"</p>
                        <div className="text-sm text-[#1A2030] opacity-70">
                          <p className="font-semibold">{testimonial.author}</p>
                          <p>{testimonial.company}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Testimonial Navigation Dots */}
                <div className="flex justify-center mt-6 space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentTestimonial
                          ? "bg-[#8CB0DC] scale-125"
                          : "bg-[#1A2030] opacity-30 hover:opacity-60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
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
                  Send Message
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
              <button
                onClick={() => scrollToSection("hero")}
                className="text-[#1A2030] hover:text-[#8CB0DC] font-medium transition-colors duration-200"
              >
                Home
              </button>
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
