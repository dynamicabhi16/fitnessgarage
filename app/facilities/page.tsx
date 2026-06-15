"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dumbbell, Heart, Zap, Target, Users, Clock, Award, Activity, Flame, Shield, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function FacilitiesPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950/20"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-orange-500/10 to-transparent rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-orange-500/10 rounded-full border border-orange-500/20 mb-6">
              <Dumbbell className="h-4 w-4 text-orange-400 mr-2" />
              <span className="text-orange-300 text-sm font-medium">World-Class Facilities</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Our</span>
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Facilities & Programs
              </span>
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              State-of-the-art equipment, diverse programs, and expert guidance - everything you need to achieve your
              fitness goals under one roof.
            </p>
          </div>
        </div>
      </section>

      {/* Main Facilities Grid */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Advanced Weight Training",
                description: "Professional-grade equipment for strength building and muscle development",
                icon: Dumbbell,
                image: "/images/strength-training.png",
                features: ["Free Weights", "Cable Machines", "Power Racks", "Olympic Bars"],
                color: "from-orange-500 to-amber-500",
              },
              {
                title: "Yoga & Meditation",
                description: "Find inner peace and flexibility with our serene yoga studio",
                icon: Heart,
                image: "/images/yoga-class.png",
                features: ["Hatha Yoga", "Vinyasa Flow", "Meditation", "Breathing Techniques"],
                color: "from-amber-500 to-yellow-500",
              },
              {
                title: "High-Energy Aerobics",
                description: "Cardio workouts that boost endurance and burn calories effectively",
                icon: Zap,
                image: "/images/rope.png",
                features: ["Dance Aerobics", "Step Classes", "HIIT Training", "Cardio Kickboxing"],
                color: "from-orange-600 to-red-500",
              },
              {
                title: "Calisthenics Training",
                description: "Master bodyweight exercises for functional strength and agility",
                icon: Target,
                image: "/images/calisthenics.jpeg",
                features: ["Pull-up Bars", "Parallel Bars", "Rings", "Bodyweight Routines"],
                color: "from-red-500 to-pink-500",
              },
              {
                title: "Group Fitness Classes",
                description: "Motivating group sessions for all fitness levels and preferences",
                icon: Activity,
                image: "/images/group-fitness.png",
                features: ["Zumba", "CrossFit", "Pilates", "Functional Training"],
                color: "from-blue-500 to-cyan-500",
              },
            ].map((facility, index) => (
              <Card
                key={index}
                className="bg-slate-900/50 border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 group overflow-hidden"
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <Image
                      src={facility.image || "/placeholder.svg"}
                      alt={facility.title}
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <div
                        className={`w-12 h-12 bg-gradient-to-r ${facility.color} rounded-full flex items-center justify-center shadow-lg`}
                      >
                        <facility.icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-3">{facility.title}</h3>
                    <p className="text-gray-400 mb-4">{facility.description}</p>

                    <div className="space-y-2">
                      {facility.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"></div>
                          <span className="text-sm text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Showcase */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
              State-of-the-Art Equipment
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We invest in the latest fitness technology and equipment to ensure you have the best tools for your
              transformation journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Dumbbell,
                title: "Premium Weights",
                description: "Professional dumbbells, barbells, and plates",
                count: "500+ pieces",
              },
              {
                icon: Activity,
                title: "Cardio Machines",
                description: "Treadmills, ellipticals, and stationary bikes",
                count: "20+ machines",
              },
              {
                icon: Target,
                title: "Functional Equipment",
                description: "Kettlebells, resistance bands, and more",
                count: "100+ items",
              },
              {
                icon: Shield,
                title: "Safety First",
                description: "All equipment regularly maintained and sanitized",
                count: "100% safe",
              },
            ].map((equipment, index) => (
              <Card
                key={index}
                className="bg-slate-800/50 border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 group text-center"
              >
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-all duration-300">
                    <equipment.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{equipment.title}</h3>
                  <p className="text-gray-400 mb-3">{equipment.description}</p>
                  <div className="text-orange-400 font-semibold">{equipment.count}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

 
      {/* Amenities */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
              Additional Amenities
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Beyond our core facilities, we offer additional amenities to enhance your fitness experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Locker Rooms",
                description: "Secure, clean changing facilities with individual lockers",
              },
              {
                icon: Heart,
                title: "Nutrition Guidance",
                description: "Expert advice on diet and nutrition to complement your workouts",
              },
              {
                icon: Award,
                title: "Progress Tracking",
                description: "Regular assessments and progress monitoring with detailed reports",
              },
              {
                icon: Users,
                title: "Community Events",
                description: "Regular fitness challenges, workshops, and social gatherings",
              },
              {
                icon: Clock,
                title: "Flexible Hours",
                description: "Extended operating hours to fit your busy schedule",
              },
              {
                icon: Target,
                title: "Goal Setting",
                description: "Personalized goal setting and achievement tracking programs",
              },
            ].map((amenity, index) => (
              <Card
                key={index}
                className="bg-slate-900/50 border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 group"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-all duration-300">
                    <amenity.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{amenity.title}</h3>
                  <p className="text-gray-400">{amenity.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Experience Our Facilities</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Ready to explore what The Fitness Garage has to offer? Schedule a tour and see our world-class facilities in
            person.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold"
              >
                Schedule a Tour
              </Button>
            </Link>
           
          </div>
        </div>
      </section>
    </div>
  )
}
