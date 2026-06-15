"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogTrigger, DialogContent, DialogClose } from "@/components/ui/dialog"
import {
  Dumbbell,
  Users,
  Zap,
  Target,
  Heart,
  ArrowRight,
  Play,
  Star,
  TrendingUp,
  Shield,
  Award,
  Activity,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function HomePage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-orange-950/20"></div>

        {/* Animated orbs */}
        <div
          className="absolute w-96 h-96 bg-gradient-to-r from-orange-500/10 to-amber-500/10 rounded-full blur-3xl animate-pulse"
          style={{
            left: mousePosition.x * 0.05,
            top: mousePosition.y * 0.05,
          }}
        ></div>
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-red-500/8 to-orange-500/8 rounded-full blur-3xl animate-bounce"></div>
        <div className="absolute bottom-1/3 left-1/3 w-72 h-72 bg-gradient-to-r from-amber-500/8 to-yellow-500/8 rounded-full blur-3xl animate-pulse"></div>

        {/* Flowing lines */}
        <svg className="absolute inset-0 w-full h-full opacity-5" viewBox="0 0 1000 1000">
          <path
            d="M0,300 Q250,100 500,300 T1000,300"
            stroke="url(#gradient1)"
            strokeWidth="2"
            fill="none"
            className="animate-pulse"
          />
          <path
            d="M0,600 Q250,400 500,600 T1000,600"
            stroke="url(#gradient2)"
            strokeWidth="2"
            fill="none"
            className="animate-pulse"
          />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#eab308" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Hero Section - Organic Layout */}
      <section className="relative min-h-screen flex items-center z-10 pt-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Left Content - Asymmetric */}
            <div className="lg:col-span-7 space-y-8">
              {/* Floating badge */}
              <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-orange-600/10 to-amber-600/10 backdrop-blur-xl border border-orange-500/20 rounded-full px-6 py-3 transform hover:scale-105 transition-all duration-300">
                <div className="w-2 h-2 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full animate-pulse"></div>
                <span className="text-orange-300 font-medium">Science-Based Training</span>
                <Award className="h-4 w-4 text-amber-400" />
              </div>

              {/* Main heading with organic flow */}
              <div className="space-y-4">
                <h1 className="text-7xl lg:text-8xl font-black leading-none">
                  <div className="relative inline-block">
                    <span className="bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">THE</span>
                    <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-transparent rounded-full"></div>
                  </div>
                  <br />
                  <div className="relative inline-block transform -rotate-1">
                    <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                      FITNESS
                    </span>
                    <div className="absolute -top-2 right-0 w-8 h-8 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full blur-sm opacity-60 animate-pulse"></div>
                  </div>
                  <br />
                  <div className="relative inline-block transform rotate-1">
                    <span className="bg-gradient-to-r from-amber-500 to-yellow-400 bg-clip-text text-transparent">
                      GARAGE
                    </span>
                    <div className="absolute -bottom-4 left-1/2 w-16 h-1 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full transform -translate-x-1/2"></div>
                  </div>
                </h1>

                <div className="flex items-center space-x-4 text-2xl font-bold">
                  <div className="w-12 h-0.5 bg-gradient-to-r from-orange-500 to-amber-500"></div>
                  <span className="bg-gradient-to-r from-orange-300 to-amber-300 bg-clip-text text-transparent">
                    STRENGTH • SCIENCE • SUCCESS
                  </span>
                  <div className="w-12 h-0.5 bg-gradient-to-r from-amber-500 to-yellow-500"></div>
                </div>
              </div>

              <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
                Experience evidence-based fitness training in Haridwar's most advanced gym. Where scientific methodology
                meets passionate coaching to deliver real, measurable results.
              </p>

              {/* Action buttons with organic shapes */}
              <div className="flex flex-col sm:flex-row gap-6">
                <Link href="/contact">
                <Button className="relative group bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white px-8 py-4 rounded-full font-bold text-lg overflow-hidden transform hover:scale-105 transition-all duration-300">
                  <span className="relative z-10 flex items-center">
                    <Dumbbell className="mr-3 h-5 w-5" />
                    Start Training
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right"></div>
                </Button>
                </Link>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="group border-2 border-orange-500/50 text-orange-300 hover:text-white px-8 py-4 rounded-full font-bold text-lg bg-transparent backdrop-blur-xl transform hover:scale-105 transition-all duration-300"
                    >
                      <Play className="mr-3 h-5 w-5 group-hover:text-amber-400 transition-colors" />
                      Virtual Tour
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-black max-w-3xl p-0">
                    <video
                      src="/images/gym-tour.mp4"
                      controls
                      className="w-full h-auto max-h-[80vh] rounded-xl"
                    />
                    <div className="flex justify-end p-4">
                      <DialogClose asChild>
                        <Button variant="outline" className="text-orange-300">
                          Cut
                        </Button>
                      </DialogClose>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              {/* Floating stats */}
              <div className="flex items-center space-x-8 pt-8">
                {[
                  { number: "100+", label: "Active Members" },
                  { number: "5+", label: "Years Excellence" },
                ].map((stat, index) => (
                  <div key={index} className="text-center group">
                    <div className="text-3xl font-black bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-400 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content - Organic Hero Visual */}
            <div className="lg:col-span-5 relative">
              {/* Main image container with organic shape */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-amber-500/20 rounded-[3rem] blur-2xl animate-pulse"></div>
                <div className="relative bg-gradient-to-br from-black/40 to-gray-900/40 backdrop-blur-xl border border-orange-500/20 rounded-[3rem] p-8 transform hover:rotate-1 transition-all duration-500">
                  <Image
                    src="/images/LOGO.jpg"
                    alt="The Fitness Garage Training"
                    width={500}
                    height={600}
                    className="rounded-[2rem] shadow-2xl object-cover"
                  />
                </div>
              </div>

              {/* Floating elements with organic positioning */}
              <div className="absolute -top-8 -left-8 w-20 h-20 bg-gradient-to-r from-orange-500/30 to-amber-500/30 rounded-full backdrop-blur-xl border border-orange-500/30 flex items-center justify-center animate-bounce">
                <TrendingUp className="h-8 w-8 text-orange-400" />
              </div>

              <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-gradient-to-r from-amber-500/30 to-yellow-500/30 rounded-full backdrop-blur-xl border border-amber-500/30 flex items-center justify-center animate-pulse">
                <Users className="h-6 w-6 text-amber-400" />
              </div>

              <div className="absolute top-1/2 -right-4 w-12 h-12 bg-gradient-to-r from-yellow-500/30 to-orange-500/30 rounded-full backdrop-blur-xl border border-yellow-500/30 flex items-center justify-center animate-spin">
                <Award className="h-5 w-5 text-yellow-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Flowing Layout */}
      <section className="relative py-32 z-10">
        {/* Organic section divider */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-transparent to-orange-950/10"></div>

        <div className="container mx-auto px-4">
          {/* Section header with organic flow */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-4 mb-8">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-orange-500"></div>
              <span className="text-orange-400 font-medium uppercase tracking-wider">Scientific Approach</span>
              <div className="w-16 h-0.5 bg-gradient-to-r from-orange-500 to-transparent"></div>
            </div>

            <h2 className="text-5xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
                Evidence-Based Training
              </span>
            </h2>
          </div>

          {/* Features in organic grid */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left side - Feature list */}
            <div className="space-y-12">
              {[
                {
                  icon: Target,
                  title: "Progressive Overload",
                  description:
                    "Systematic progression based on exercise science principles to ensure continuous strength and muscle gains.",
                  color: "from-orange-500 to-amber-500",
                },
                {
                  icon: Activity,
                  title: "Biomechanics Focus",
                  description:
                    "Perfect form and movement patterns analyzed through scientific biomechanical principles for injury prevention.",
                  color: "from-amber-500 to-yellow-500",
                },
                {
                  icon: Heart,
                  title: "Periodization Training",
                  description:
                    "Structured training cycles that optimize recovery, prevent plateaus, and maximize long-term results.",
                  color: "from-yellow-500 to-orange-500",
                },
              ].map((feature, index) => (
                <div key={index} className="group flex items-start space-x-6">
                  <div className="relative flex-shrink-0">
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-2xl blur-lg opacity-50 group-hover:opacity-80 transition-opacity duration-300`}
                    ></div>
                    <div
                      className={`relative w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300`}
                    >
                      <feature.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-orange-400 group-hover:to-amber-400 group-hover:bg-clip-text transition-all duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right side - Visual element */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-[4rem] blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-black/20 to-gray-900/20 backdrop-blur-xl border border-orange-500/20 rounded-[4rem] p-12 transform hover:rotate-2 transition-all duration-500">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { src: "/images/yoga-class.png", alt: "Yoga Training" },
                    { src: "/images/trainers-flex.jpg", alt: "Strength Training" },
                    { src: "/images/cardio-training.png", alt: "Cardio Training" },
                    { src: "/images/rope.png", alt: "Functional Training" },
                  ].map((image, i) => (
                    <div key={i} className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-amber-500/20 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-300"></div>
                      <Image
                        src={image.src || "/placeholder.svg"}
                        alt={image.alt}
                        width={150}
                        height={150}
                        className="relative rounded-2xl transform group-hover:scale-105 transition-transform duration-300 object-cover w-full h-32"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section - Diagonal Layout */}
      <section className="relative py-32 z-10">
        {/* Diagonal background */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-950/20 to-amber-950/20 transform -skew-y-2"></div>

        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            {/* Left side - Programs showcase */}
            <div className="lg:col-span-7">
              <div className="relative">
                {/* Main program display */}
                <div className="relative bg-gradient-to-br from-black/40 to-gray-900/40 backdrop-blur-xl border border-orange-500/20 rounded-[3rem] p-8 transform hover:-rotate-1 transition-all duration-500">
                  <Image
                    src="/images/gym-equipment.png"
                    alt="Training Programs"
                    width={600}
                    height={400}
                    className="rounded-[2rem] w-full object-cover"
                  />

                  {/* Floating program cards */}
                  <div className="absolute -top-6 -right-6 bg-black/60 backdrop-blur-xl border border-amber-500/30 rounded-2xl p-4 transform rotate-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                        <Heart className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <div className="text-white font-semibold text-sm">Yoga & Flexibility</div>
                        <div className="text-amber-300 text-xs">Mind-Body Connection</div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute -bottom-6 -left-6 bg-black/60 backdrop-blur-xl border border-orange-500/30 rounded-2xl p-4 transform -rotate-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                        <Zap className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <div className="text-white font-semibold text-sm">HIIT Training</div>
                        <div className="text-orange-300 text-xs">High Intensity</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side - Content */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <div className="inline-flex items-center space-x-4 mb-6">
                  <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-amber-500"></div>
                  <span className="text-amber-400 font-medium uppercase tracking-wider">Programs</span>
                </div>

                <h2 className="text-4xl lg:text-5xl font-black mb-6">
                  <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">
                    Comprehensive Training
                  </span>
                </h2>

                <p className="text-xl text-gray-300 leading-relaxed mb-8">
                  From strength building to flexibility training, our scientifically designed programs cater to every
                  fitness goal with proven methodologies.
                </p>
              </div>

              {/* Program list */}
              <div className="space-y-4">
                {[
                  "Scientific Strength Training",
                  "Functional Movement Patterns",
                  "Cardiovascular Conditioning",
                  "Flexibility & Mobility Work",
                ].map((program, index) => (
                  <div key={index} className="flex items-center space-x-4 group">
                    <div className="w-2 h-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                    <span className="text-gray-300 group-hover:text-white transition-colors duration-300 font-medium">
                      {program}
                    </span>
                  </div>
                ))}
              </div>

              <Link href="/facilities">
                <Button className="group bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-4 rounded-full font-bold transform hover:scale-105 transition-all duration-300">
                  <span className="flex items-center">
                    Explore All Programs
                    <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Organic Flow */}
      <section className="relative py-32 z-10">
        <div className="container mx-auto px-4">
          {/* Section header */}
          <div className="text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
                Success Stories
              </span>
            </h2>
          </div>

          {/* Testimonials in organic layout */}
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                name: "Rohit Verma",
                role: "Software Engineer",
                content:
                  "The scientific approach to training here is incredible. I've gained 8kg of muscle in 6 months with their evidence-based programs!",
                image: "/images/member-1.png",
                color: "from-orange-500 to-amber-500",
              },
              {
                name: "Sneha Gupta",
                role: "Yoga Instructor",
                content:
                  "The combination of strength training and yoga has transformed my practice and teaching abilities completely.",
                image: "/images/member-2.png",
                color: "from-amber-500 to-yellow-500",
              },
              {
                name: "Amit Sharma",
                role: "Business Owner",
                content:
                  "Lost 15kg in 4 months through their structured nutrition and training program. Best investment I've made!",
                image: "/images/member-3.png",
                color: "from-yellow-500 to-orange-500",
              },
            ].map((testimonial, index) => (
              <div key={index} className="group">
                <div className="relative bg-gradient-to-br from-black/20 to-gray-900/20 backdrop-blur-xl border border-orange-500/20 rounded-[2rem] p-8 transform hover:rotate-1 transition-all duration-500">
                  {/* Stars */}
                  <div className="flex mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-gray-300 mb-8 italic leading-relaxed">"{testimonial.content}"</p>

                  {/* Author */}
                  <div className="flex items-center">
                    <div className="relative">
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${testimonial.color} rounded-full blur-md opacity-50`}
                      ></div>
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        width={50}
                        height={50}
                        className="relative rounded-full mr-4 object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-white font-bold">{testimonial.name}</h4>
                      <p className="text-orange-400 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformation Section - Before/After Showcase */}
      <section className="relative py-32 z-10 overflow-hidden">
        {/* Organic background with flowing shapes */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-amber-950/20 to-orange-950/20"></div>
          <svg className="absolute inset-0 w-full h-full opacity-5" viewBox="0 0 1000 1000">
            <path
              d="M0,200 Q200,100 400,200 T800,200 Q900,250 1000,200 L1000,800 Q800,700 600,800 T200,800 Q100,750 0,800 Z"
              fill="url(#transformGradient)"
              className="animate-morph"
            />
            <defs>
              <linearGradient id="transformGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#eab308" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="container mx-auto px-4 relative">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-4 mb-8">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-amber-500"></div>
              <span className="text-amber-400 font-medium uppercase tracking-wider">Real Results</span>
              <div className="w-16 h-0.5 bg-gradient-to-r from-amber-500 to-transparent"></div>
            </div>

            <h2 className="text-6xl lg:text-7xl font-black mb-8">
              <span className="bg-gradient-to-r from-white via-amber-200 to-orange-200 bg-clip-text text-transparent">
                Amazing Transformations
              </span>
            </h2>

            <p className="text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              See how our scientific training methods have helped members achieve incredible body transformations and
              reach their fitness goals.
            </p>
          </div>

          {/* Main Transformation Showcase */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            {/* Before/After Slider */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-amber-500/20 rounded-[4rem] blur-3xl animate-pulse"></div>

              <div className="relative bg-gradient-to-br from-black/40 to-gray-900/40 backdrop-blur-xl border border-orange-500/20 rounded-[4rem] p-8 transform hover:rotate-1 transition-all duration-500">
                {/* Before/After Images */}
                <div className="relative overflow-hidden rounded-[3rem]">
                  <div className="grid grid-cols-2 gap-1">
                    <div className="relative group">
                      <Image
                        src="/images/transformation-before.png"
                        alt="Before Transformation"
                        width={300}
                        height={400}
                        className="w-full h-full object-cover rounded-l-[3rem] group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4 bg-red-500/80 backdrop-blur-xl px-4 py-2 rounded-full">
                        <span className="text-white font-bold text-sm">BEFORE</span>
                      </div>
                    </div>
                    <div className="relative group">
                      <Image
                        src="/images/transformation-after.png"
                        alt="After Transformation"
                        width={300}
                        height={400}
                        className="w-full h-full object-cover rounded-r-[3rem] group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4 bg-green-500/80 backdrop-blur-xl px-4 py-2 rounded-full">
                        <span className="text-white font-bold text-sm">AFTER</span>
                      </div>
                    </div>
                  </div>

                  {/* Divider line */}
                  <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-gradient-to-b from-orange-500 to-amber-500 transform -translate-x-1/2 animate-pulse"></div>
                </div>

                {/* Transformation Stats */}
                <div className="mt-8 grid grid-cols-3 gap-4">
                  <div className="text-center bg-gradient-to-r from-orange-600/20 to-amber-600/20 backdrop-blur-xl border border-orange-500/30 rounded-2xl p-4">
                    <div className="text-2xl font-black text-transparent bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text">
                      +12kg
                    </div>
                    <div className="text-xs text-gray-400 font-medium">Weight Gained</div>
                  </div>
                  <div className="text-center bg-gradient-to-r from-amber-600/20 to-yellow-600/20 backdrop-blur-xl border border-amber-500/30 rounded-2xl p-4">
                    <div className="text-2xl font-black text-transparent bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text">
                      14 Months
                    </div>
                    <div className="text-xs text-gray-400 font-medium">Duration</div>
                  </div>
                  <div className="text-center bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-xl border border-yellow-500/30 rounded-2xl p-4">
                    <div className="text-2xl font-black text-transparent bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text">
                      +35%
                    </div>
                    <div className="text-xs text-gray-400 font-medium">Strength Gain</div>
                  </div>
                </div>
              </div>

              {/* Floating achievement badges */}
              <div className="absolute -top-8 -right-8 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-xl border border-yellow-500/30 rounded-2xl p-4 transform rotate-12 animate-bounce">
                <div className="flex items-center space-x-2">
                  <Star className="h-6 w-6 text-yellow-400" />
                  <span className="text-white font-bold text-sm">Goal Achieved!</span>
                </div>
              </div>
            </div>

            {/* Transformation Story */}
            <div className="space-y-8">
              <div>
                <h3 className="text-4xl font-black mb-6">
                  <span className="bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
                    Meet Sarthak
                  </span>
                </h3>
                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                  "i was struggling to gain weight and strength, but the trainers at The Fitness Garage helped me achieve my goals. I've gained 12kg in 14 months and I'm now stronger than ever!"
                </p>
              </div>

              {/* Journey Timeline */}
              <div className="space-y-6">
                <h4 className="text-2xl font-bold text-white mb-4">His Transformation Journey:</h4>

                {[
                  {
                    month: "Month 1-2",
                    achievement: "Foundation building with proper form",
                    color: "from-red-500 to-orange-500",
                  },
                  {
                    month: "Month 3-5",
                    achievement: "Progressive overload and nutrition optimization",
                    color: "from-orange-500 to-yellow-500",
                  },
                  {
                    month: "Month 6-8",
                    achievement: "Advanced training and body recomposition",
                    color: "from-green-500 to-emerald-500",
                  },
                ].map((milestone, index) => (
                  <div key={index} className="flex items-center space-x-4 group">
                    <div
                      className={`w-4 h-4 bg-gradient-to-r ${milestone.color} rounded-full group-hover:scale-150 transition-transform duration-300 animate-pulse`}
                    ></div>
                    <div className="flex-grow">
                      <div className="flex items-center space-x-4">
                        <span className="text-white font-bold">{milestone.month}:</span>
                        <span className="text-gray-300 group-hover:text-white transition-colors duration-300">
                          {milestone.achievement}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA for transformation */}
              <div className="pt-6">
                <Link href="/contact">
                  <Button className="group bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white px-8 py-4 rounded-full font-bold transform hover:scale-105 transition-all duration-300">
                    <span className="flex items-center">
                      Start Your Transformation
                      <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                    </span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Success Metrics */}
          <div className="mt-20 text-center">
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { number: "500+", label: "Transformations", icon: Users },
                { number: "92%", label: "Success Rate", icon: Target },
                { number: "6-8 Months", label: "Average Results", icon: TrendingUp },
                { number: "24/7", label: "Expert Support", icon: Shield },
              ].map((metric, index) => (
                <div key={index} className="group">
                  <div className="relative bg-gradient-to-br from-black/20 to-gray-900/20 backdrop-blur-xl border border-orange-500/20 rounded-[2rem] p-8 transform hover:scale-105 transition-all duration-300">
                    <metric.icon className="h-12 w-12 text-orange-400 mx-auto mb-4 group-hover:animate-pulse" />
                    <div className="text-4xl font-black text-transparent bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text mb-2">
                      {metric.number}
                    </div>
                    <div className="text-gray-400 font-medium">{metric.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Flowing Design */}
      <section className="relative py-32 z-10 overflow-hidden">
        {/* Flowing background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-amber-600/20"></div>
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 1000">
            <path d="M0,400 Q250,200 500,400 T1000,400 L1000,1000 L0,1000 Z" fill="url(#ctaGradient)" opacity="0.1" />
            <defs>
              <linearGradient id="ctaGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#eab308" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="container mx-auto px-4 text-center relative">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-6xl lg:text-7xl font-black mb-8">
              <span className="bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
                Ready to Transform?
              </span>
            </h2>

            <p className="text-2xl text-gray-300 mb-12 leading-relaxed">
              Join The Fitness Garage and experience science-based training that delivers real results. Your
              transformation journey starts with a single decision.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              

              <Link href="/contact">
                <Button
                  variant="outline"
                  className="group border-2 border-orange-400/50 text-orange-300 hover:text-white px-12 py-6 rounded-full font-bold text-xl bg-transparent backdrop-blur-xl transform hover:scale-105 transition-all duration-300"
                >
                  <Shield className="mr-3 h-6 w-6 group-hover:text-amber-400 transition-colors" />
                  Schedule Visit
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
