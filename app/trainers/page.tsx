"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Award, Star, Target, Heart, Dumbbell, Zap, Shield, TrendingUp } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function TrainersPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950/20"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-orange-500/10 to-transparent rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-orange-500/10 rounded-full border border-orange-500/20 mb-6">
              <Users className="h-4 w-4 text-orange-400 mr-2" />
              <span className="text-orange-300 text-sm font-medium">Expert Team</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Meet Our</span>
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Expert Trainers
              </span>
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Our certified trainers are passionate professionals dedicated to helping you achieve your fitness goals
              with personalized guidance and unwavering support.
            </p>
          </div>
        </div>
      </section>

      {/* Head Trainer - Anuj Goyal */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Card className="bg-slate-900/50 border-orange-500/30 overflow-hidden">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative">
                    <Image
                      src="/images/anuj.jpg"
                      alt="Anuj Goyal - Head Trainer"
                      width={500}
                      height={500}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-6 left-6">
                      <div className="bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2 rounded-full">
                        <span className="text-white font-semibold text-sm">HEAD TRAINER</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
                      Anuj Goyal
                    </h2>
                    <p className="text-xl text-orange-400 mb-6">Founder & Head Trainer</p>

                    <p className="text-lg text-gray-300 leading-relaxed mb-6">
                      With over 5 years of experience in the fitness industry, Anuj is not just the founder of The
                      Fitness Garage but also its heart and soul. His passion for fitness and dedication to helping
                      others transform their lives has made him a respected figure in Haridwar's fitness community.
                    </p>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="text-center p-4 bg-orange-500/10 rounded-xl border border-orange-500/20">
                        <Award className="h-8 w-8 text-orange-400 mx-auto mb-2" />
                        <div className="text-lg font-bold text-white">5+</div>
                        <div className="text-xs text-gray-400">Years Experience</div>
                      </div>
                      <div className="text-center p-4 bg-orange-500/10 rounded-xl border border-orange-500/20">
                        <Users className="h-8 w-8 text-orange-400 mx-auto mb-2" />
                        <div className="text-lg font-bold text-white">500+</div>
                        <div className="text-xs text-gray-400">Lives Transformed</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold text-white">Specializations:</h3>
                      <div className="flex flex-wrap gap-2">
                        {["Strength Training", "Weight Loss", "Muscle Building", "Nutrition Guidance"].map(
                          (spec, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-orange-500/20 text-orange-300 rounded-full text-sm border border-orange-500/30"
                            >
                              {spec}
                            </span>
                          ),
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Other Trainers */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
              Our Training Team
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Each trainer brings unique expertise and passion to help you achieve your specific fitness goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "sandeep kumar",
                specialty: "Strength & Conditioning",
                experience: "3 Years",
                image: "/images/sandeep.jpg",
                description:
                  "Expert in powerlifting and strength training with a focus on proper form and progressive overload.",
                certifications: ["ACSM Certified", "Powerlifting Coach", "Nutrition Specialist"],
                specialties: ["Powerlifting", "Strength Training", "Form Correction"],
                rating: 4.9,
                icon: Dumbbell,
                color: "from-orange-500 to-amber-500",
              },
            ].map((trainer, index) => (
              <Card
                key={index}
                className="bg-slate-800/50 border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 group overflow-hidden"
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <Image
                      src={trainer.image || "/placeholder.svg"}
                      alt={trainer.name}
                      width={300}
                      height={400}
                      className="w-full h-64 object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <div
                        className={`w-12 h-12 bg-gradient-to-r ${trainer.color} rounded-full flex items-center justify-center shadow-lg`}
                      >
                        <trainer.icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-white text-sm font-semibold">{trainer.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-1">{trainer.name}</h3>
                    <p className="text-orange-400 font-semibold mb-2">{trainer.specialty}</p>
                    <p className="text-gray-400 text-sm mb-4">{trainer.experience} Experience</p>

                    <p className="text-gray-300 text-sm mb-4 leading-relaxed">{trainer.description}</p>

                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-white mb-2">Specialties:</h4>
                      <div className="flex flex-wrap gap-1">
                        {trainer.specialties.map((specialty, specIndex) => (
                          <span
                            key={specIndex}
                            className="px-2 py-1 bg-orange-500/20 text-orange-300 rounded text-xs border border-orange-500/30"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-white mb-2">Certifications:</h4>
                      <div className="space-y-1">
                        {trainer.certifications.map((cert, certIndex) => (
                          <div key={certIndex} className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"></div>
                            <span className="text-xs text-gray-400">{cert}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Training Philosophy */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
              Our Training Philosophy
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Target,
                title: "Personalized Approach",
                description:
                  "Every member gets a customized training plan based on their goals, fitness level, and preferences.",
              },
              {
                icon: Heart,
                title: "Holistic Wellness",
                description: "We focus on complete well-being including physical, mental, and emotional health.",
              },
              {
                icon: TrendingUp,
                title: "Progressive Training",
                description: "Systematic progression ensures continuous improvement and prevents plateaus.",
              },
              {
                icon: Shield,
                title: "Safety First",
                description: "Proper form, injury prevention, and safe training practices are our top priorities.",
              },
            ].map((philosophy, index) => (
              <Card
                key={index}
                className="bg-slate-800/50 border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 group text-center"
              >
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-all duration-300">
                    <philosophy.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{philosophy.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{philosophy.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Training Sessions */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
                Training Sessions Available
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Choose from various training formats designed to match your schedule, preferences, and fitness goals.
              </p>

              <div className="space-y-6">
                {[
                  {
                    type: "Personal Training",
                    description: "One-on-one sessions with dedicated trainer attention",
                    duration: "60 minutes",
                    icon: Users,
                    features: [
                      "Customized workout plan",
                      "Form correction",
                      "Goal-specific training",
                      "Progress tracking",
                    ],
                  },
                  {
                    type: "Small Group Training",
                    description: "Train with 2-4 people for motivation and cost-effectiveness",
                    duration: "45 minutes",
                    icon: Target,
                    features: ["Shared motivation", "Cost-effective", "Social interaction", "Varied workouts"],
                  },
                  {
                    type: "Group Classes",
                    description: "Structured classes with multiple participants",
                    duration: "45-60 minutes",
                    icon: Zap,
                    features: ["High energy", "Community feel", "Scheduled times", "Various formats"],
                  },
                ].map((session, index) => (
                  <Card
                    key={index}
                    className="bg-slate-900/50 border-orange-500/20 hover:border-orange-500/50 transition-all duration-300"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <session.icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-grow">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-xl font-bold text-white">{session.type}</h3>
                            <span className="text-orange-400 font-semibold text-sm">{session.duration}</span>
                          </div>
                          <p className="text-gray-400 mb-4">{session.description}</p>
                          <div className="grid grid-cols-2 gap-2">
                            {session.features.map((feature, featureIndex) => (
                              <div key={featureIndex} className="flex items-center space-x-2">
                                <div className="w-1.5 h-1.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"></div>
                                <span className="text-sm text-gray-300">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-amber-500/20 rounded-3xl blur-xl"></div>
              <Image
                src="/images/group.jpg"
                alt="Training Session"
                width={500}
                height={600}
                className="relative rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Train with the Best?</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Our expert trainers are ready to guide you on your fitness journey. Book a consultation and discover the
            perfect training approach for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold"
              >
                Book Consultation
              </Button>
            </Link>
            <Link href="/facilities">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 rounded-full font-semibold bg-transparent"
              >
                View Training Plans
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
