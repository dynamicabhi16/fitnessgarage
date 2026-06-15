"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Award, Target, Heart, Clock, MapPin, Shield, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950/20"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-orange-500/10 to-transparent rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row gap-12 items-center justify-center text-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-orange-500/10 rounded-full border border-orange-500/20 mb-6">
                <Heart className="h-4 w-4 text-orange-400 mr-2" />
                <span className="text-orange-300 text-sm font-medium">Our Story</span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-black mb-6">
                <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">About</span>
                <br />
                <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                  The Fitness Garage
                </span>
              </h1>

              <p className="text-xl text-gray-300 leading-relaxed mb-8">
                More than just a gym - we're a community dedicated to transforming lives through fitness, wellness, and
                unwavering support.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-orange-500/10 rounded-2xl border border-orange-500/20">
                  <div className="text-3xl font-bold text-orange-400 mb-1">500+</div>
                  <div className="text-sm text-gray-400">Happy Members</div>
                </div>
                <div className="text-center p-4 bg-orange-500/10 rounded-2xl border border-orange-500/20">
                  <div className="text-3xl font-bold text-orange-400 mb-1">5+</div>
                  <div className="text-sm text-gray-400">Years of Excellence</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-amber-500/20 rounded-3xl blur-xl"></div>
              <Image
                src="/images/banner2.jpg"
                alt="The Fitness Garage"
                width={500}
                height={600}
                className="relative rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Owner Section */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center justify-center text-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/20 to-amber-500/20 rounded-3xl blur-xl"></div>
              <Image
                src="/images/anuj.jpg"
                alt="Anuj Goyal - Owner"
                width={400}
                height={500}
                className="relative rounded-3xl shadow-2xl"
              />

              {/* Floating Achievement Cards */}
              <div className="absolute -top-6 -right-6 bg-slate-900/80 backdrop-blur-xl border border-orange-500/20 rounded-2xl p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Certified Trainer</div>
                    <div className="text-xs text-gray-400">5+ Years Experience</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
                Meet Anuj Goyal
              </h2>
              <h3 className="text-2xl font-semibold text-orange-400 mb-6">Founder & Head Trainer</h3>

              <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                <p>
                  Welcome to The Fitness Garage, where passion meets purpose. I'm{" "}
                  <span className="text-orange-400 font-semibold">Anuj Goyal</span>, and I founded this gym with a
                  simple yet powerful vision: to create a space where everyone, regardless of their fitness level, can
                  achieve their health and wellness goals.
                </p>

                <p>
                  With over 5 years of experience in the fitness industry, I've witnessed countless transformations -
                  not just physical, but mental and emotional as well. This gym isn't just about building muscle or
                  losing weight; it's about building confidence, discipline, and a community that supports each other.
                </p>

                <p>
                  Located on the first floor, PAC Road, shubhash nagar, Jwalapur (Haridwar), near the PAC Petrol Pump, The Fitness Garage has become more than just
                  a gym - it's a second home for our members, a place where friendships are forged and limits are broken
                  every single day.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-orange-500/10 rounded-xl border border-orange-500/20">
                  <Users className="h-8 w-8 text-orange-400 mx-auto mb-2" />
                  <div className="text-lg font-bold text-white">500+</div>
                  <div className="text-xs text-gray-400">Lives Transformed</div>
                </div>
                <div className="text-center p-4 bg-orange-500/10 rounded-xl border border-orange-500/20">
                  <Award className="h-8 w-8 text-orange-400 mx-auto mb-2" />
                  <div className="text-lg font-bold text-white">10+</div>
                  <div className="text-xs text-gray-400">Certifications</div>
                </div>
                <div className="text-center p-4 bg-orange-500/10 rounded-xl border border-orange-500/20">
                  <Star className="h-8 w-8 text-orange-400 mx-auto mb-2" />
                  <div className="text-lg font-bold text-white">4.9</div>
                  <div className="text-xs text-gray-400">Member Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
              Our Mission & Values
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We believe fitness is not just about physical strength, but about building mental resilience, fostering
              community, and creating lasting positive change.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Target,
                title: "Excellence",
                description:
                  "We strive for excellence in everything we do, from our equipment to our training programs.",
                color: "from-orange-500 to-amber-500",
              },
              {
                icon: Users,
                title: "Community",
                description: "Building a supportive community where everyone feels welcome and motivated.",
                color: "from-amber-500 to-yellow-500",
              },
              {
                icon: Heart,
                title: "Wellness",
                description: "Promoting holistic wellness that encompasses physical, mental, and emotional health.",
                color: "from-orange-600 to-red-500",
              },
              {
                icon: Shield,
                title: "Integrity",
                description: "Operating with honesty, transparency, and genuine care for our members' success.",
                color: "from-red-500 to-pink-500",
              },
            ].map((value, index) => (
              <Card
                key={index}
                className="bg-slate-800/50 border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 group"
              >
                <CardContent className="p-6 text-center">
                  <div
                    className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-all duration-300`}
                  >
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
              Our Journey
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-12">
              {[
                {
                  year: "2019",
                  title: "The Beginning",
                  description: "Anuj Goyal opens The Fitness Garage with a vision to transform lives through fitness.",
                },
                {
                  year: "2020",
                  title: "Community Growth",
                  description: "Reached 100 members and introduced specialized programs like yoga and calisthenics.",
                },
                {
                  year: "2021",
                  title: "Expansion",
                  description: "Added new equipment and expanded facilities to accommodate growing membership.",
                },
                {
                  year: "2022",
                  title: "Recognition",
                  description: "Became Haridwar's most trusted fitness center with 300+ happy members.",
                },
                {
                  year: "2024",
                  title: "Excellence",
                  description: "Now serving 500+ members with state-of-the-art facilities and expert trainers.",
                },
              ].map((milestone, index) => (
                <div key={index} className="flex items-center space-x-8">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">{milestone.year}</span>
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-white mb-2">{milestone.title}</h3>
                    <p className="text-gray-300 text-lg">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location Info */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center justify-center text-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
                Visit Our Location
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Located on the first floor, PAC Road, Shubha Nagar, Jwalapur (Haridwar), near the PAC Petrol Pump, we're easily accessible and ready
                to welcome you to our fitness family.
              </p>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Address</h3>
                    <p className="text-gray-400">First Floor, PAC Road, Shubha Nagar, Jwalapur (Haridwar) – Near PAC Petrol Pump, Uttarakhand</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Operating Hours</h3>
                    <p className="text-gray-400">Morning: 5:00 AM - 10:00 AM</p>
                    <p className="text-gray-400">Evening: 4:00 PM - 10:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                  <Button asChild className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-8 py-3 rounded-full font-semibold">
                    <a href="https://www.google.com/maps/search/?api=1&query=First+Floor+PAC+Road+Shubha+Nagar+Jwalapur+Haridwar" target="_blank" rel="noopener noreferrer">Get Directions</a>
                  </Button>
              </div>
            </div>

            
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Start Your Transformation?</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Join our community of fitness enthusiasts and discover what makes The Fitness Garage special.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
           
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 rounded-full font-semibold bg-transparent"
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
