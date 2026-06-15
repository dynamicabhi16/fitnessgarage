"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  Calendar,
  Users,
  Star,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Handle form submission here
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950/20"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-orange-500/10 to-transparent rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-orange-500/10 rounded-full border border-orange-500/20 mb-6">
              <MessageCircle className="h-4 w-4 text-orange-400 mr-2" />
              <span className="text-orange-300 text-sm font-medium">Get In Touch</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Contact</span>
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                The Fitness Garage
              </span>
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Ready to transform your life? Get in touch with us today to schedule a visit, ask questions, or start your
              fitness journey.
            </p>
          </div>
        </div>
      </section>
{/* Contact Form & Info */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900 mx-auto flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="mx-auto justify-center items-center">
            {/* Contact Form */}
            {/* 
            {/* Contact Information */}
            <div className="lg:col-span-1 bg-slate-800/50 p-8 rounded-lg shadow-lg mx-auto flex flex-col items-center" >
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
                Visit Our Gym
              </h2>
              <p className="text-gray-300 mb-8">
                Located on the first floor, PAC Road, Shubhash Nagar, Jwalapur (Haridwar), near the PAC Petrol Pump. Come visit us for a tour and see what makes us
                special.
              </p>

              {/* Contact Cards */}
              <div className="space-y-6 mb-8">
                <Card className="bg-slate-800/50 border-orange-500/20 hover:border-orange-500/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-2">Address</h3>
                        <p className="text-gray-300">
                          First Floor, PAC Road, shubhash nagar
                          <br />
                          Jwalapur (Haridwar) – Near PAC Petrol Pump
                          <br />
                          Uttarakhand, India
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-orange-500/20 hover:border-orange-500/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-2">Phone</h3>
                        <p className="text-gray-300">
                          <a href="tel:+917505760286" className="hover:underline">+91 75057 60286</a>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-orange-500/20 hover:border-orange-500/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
                        <p className="text-gray-300">
                          anujgoyal440@gmail.com
                          <br />
                          anujgoyal440@gmail.com
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-orange-500/20 hover:border-orange-500/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Clock className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-2">Operating Hours</h3>
                        <div className="text-gray-300 space-y-1">
                          <p>Morning: 5:00 AM - 10:00 AM</p>
                          <p>Evening: 4:00 PM - 10:00 PM</p>
                          <p className="text-orange-400 text-sm mt-2">Extended hours for Premium & Elite members</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  {[
                    { icon: Facebook, href: "#", color: "hover:bg-blue-600" },
                    { icon: Instagram, href: "#", color: "hover:bg-pink-600" },
                    { icon: Twitter, href: "#", color: "hover:bg-blue-400" },
                    { icon: Youtube, href: "#", color: "hover:bg-red-600" },
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className={`w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center ${social.color} transition-colors duration-300`}
                    >
                      <social.icon className="h-5 w-5 text-white" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
              Find Us Here
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300">Conveniently located on PAC Road, shubhash nagar, Jwalapur (Haridwar), near the PAC Petrol Pump</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="bg-slate-800/50 border-orange-500/20 overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-slate-700 h-96 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-orange-400 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-2">Interactive Map</h3>
                    <p className="text-gray-400 mb-4">Google Maps integration coming soon</p>
                    <Button asChild className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-6 py-2 rounded-full font-semibold">
                      <a href="https://www.google.com/maps/search/?api=1&query=First+Floor+PAC+Road+Shubha+Nagar+Jwalapur+Haridwar" target="_blank" rel="noopener noreferrer">Get Directions</a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
              Quick Actions
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="bg-slate-800/50 border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 group text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-all duration-300">
                  <Calendar className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Schedule a Tour</h3>
                <p className="text-gray-400 mb-6">Visit our facility and see what we have to offer</p>
                <Link href="/contact"><Button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-6 py-2 rounded-full font-semibold">
                  Book Tour
                </Button></Link>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 group text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-all duration-300">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Free Consultation</h3>
                <p className="text-gray-400 mb-6">Get personalized fitness advice from our experts</p>
                <Link href="/contact"><Button className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white px-6 py-2 rounded-full font-semibold">
                  Book Session
                </Button></Link>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 group text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-all duration-300">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Join Today</h3>
                <p className="text-gray-400 mb-6">Start your fitness journey with special offers</p>
                <Link href="/contact"><Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-6 py-2 rounded-full font-semibold">
                  Join Now
                </Button></Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Don't wait any longer. Your fitness transformation starts with a single step. Contact us today and let's
            begin your journey together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild
              size="lg"
              className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold"
            >
              <a href="tel:+917505760286">Call Now: +91 75057 60286</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
