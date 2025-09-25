"use client"
import { motion } from "motion/react"
import Link from "next/link";
import React, { useState } from "react";
import clsx from "clsx";
import { Button } from "@/components/ui/button";
import { Stars, ClipboardList, PenTool, Search, Send, Bell, Pill, FileText, Video, Mouse, ChartArea, Blocks, Menu } from "lucide-react";
import TestimonialsCarousel from "@/components/testimonials";
import Image from "next/image";

function LandingPage2() {
        return (
                <>
                        <Navbar />
                        <Hero />
                        <WhatSetsUpApart />
                        <TestimonialsCarousel />
                </>
        );
}

export default LandingPage2;

function Navbar() {
        const [isOpen, setIsOpen] = useState(false);

        return (
                <nav className="flex items-center justify-between px-6 md:px-[10%] h-32">
                        <h3 className="text-lg font-extrabold text-black dark:text-white">
                                MatchMy<span className="text-primary">Resume</span>
                        </h3>

                        {/* Desktop Nav Links */}
                        {/* // <ul className="hidden md:flex items-center space-x-8"> */}
                        {/* //         <li>Home</li> */}
                        {/* //         <li>Features</li> */}
                        {/* //         <li>Pricing</li> */}
                        {/* //         <li>Blog</li> */}
                        {/* //         <li>Contact</li> */}
                        {/* // </ul> */}

                        {/* CTA */}
                        <div className="hidden md:flex gap-3 items-center">
                                <Button className="font-semibold" asChild>
                                        <Link href={"/dashboard"}>
                                                Dashboard
                                        </Link>
                                </Button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                                <Menu className="w-6 h-6" />
                        </button>

                        {/* Mobile Dropdown */}
                        {isOpen && (
                                <div className="absolute top-20 left-0 w-full bg-white shadow-md py-5 flex flex-col items-center space-y-4 md:hidden">
                                        <ul className="flex flex-col items-center space-y-4">
                                                <li>Home</li>
                                                <li>Features</li>
                                                <li>Pricing</li>
                                                <li>Blog</li>
                                                <li>Contact</li>
                                        </ul>
                                        <Button className="font-semibold border-2 bg-inherit" variant={"outline"}>
                                                Contact Sales
                                        </Button>
                                        <Button className="font-semibold">Sign Up</Button>
                                </div>
                        )}
                </nav>
        );
}

function Hero() {
        return (
                <main className="px-6 md:px-[10%] h-[calc(100vh-8rem)] flex flex-col md:flex-row items-center gap-10">
                        <div className="flex-1 flex flex-col gap-4 text-center md:text-left">
                                <div className="chip px-5 py-2 bg-primary/10 text-primary font-extrabold border border-1 dark:border-neutral-600 border-neutral-300 w-fit mx-auto md:mx-0 rounded-full text-sm text-muted-foreground font-bold">
                                        Crafted by Builders, Backed by Purpose
                                </div>

                                <div className="headlines text-4xl md:text-7xl">
                                        <h3 className="font-light">Land Jobs with</h3>
                                        <h3 className="font-extrabold">AI Precision</h3>
                                </div>

                                <p className="text-muted-foreground w-full md:w-2/3 mx-auto md:mx-0">
                                        Discover jobs, tailor resumes, and apply instantly — all powered by AI-driven matching and notifications.
                                </p>

                                <div className="buttons flex flex-col md:flex-row gap-2 mt-3 items-center">
                                        <Button className="font-semibold w-full md:w-auto">Get Started</Button>
                                        <Button variant={"outline"} className="font-semibold w-full md:w-auto">
                                                <Video className="w-5 h-5 mr-2" /> Watch Demo
                                        </Button>
                                </div>
                        </div>

                        <div className="flex-1">
                                {/* Placeholder for Image or Animation */}
                        </div>
                </main>
        );
}

function WhatSetsUpApart() {
        const colorMap = {
                orange: "bg-orange-100 text-orange-500 dark:bg-orange-500 dark:text-orange-100",
                blue: "bg-blue-100 text-blue-500 dark:bg-blue-500 dark:text-blue-100",
                green: "bg-green-100 text-green-500 dark:bg-green-500 dark:text-green-100",
                purple: "bg-purple-100 text-purple-500 dark:bg-purple-500 dark:text-purple-100",
                red: "bg-red-100 text-red-500 dark:bg-red-500 dark:text-red-100",
                teal: "bg-teal-100 text-teal-500 dark:bg-teal-500 dark:text-teal-100",
        };

        const cards = [
                {
                        title: "Smart Job Scraping",
                        description:
                                "Discover new job opportunities by automatically scraping public job boards based on your skills and preferences.",
                        icon: <Search />, // Replace with appropriate search/job icon
                        color: "blue",
                },
                {
                        title: "AI Resume Tailoring",
                        description:
                                "Instantly generate customized resumes for each job by aligning your experience with the job description using AI.",
                        icon: <PenTool />, // Replace with writing/editing icon
                        color: "green",
                },
                {
                        title: "Instant Notifications",
                        description:
                                "Receive real-time alerts via SMS, Email, or WhatsApp when a tailored resume and application link are ready.",
                        icon: <Bell />, // Replace with notification icon
                        color: "orange",
                },
                {
                        title: "1-Click Applications",
                        description:
                                "Apply to jobs faster with AI-curated resumes and direct application links, minimizing manual effort.",
                        icon: <Send />, // Replace with send/rocket icon
                        color: "purple",
                },
                {
                        title: "Resume Tracking",
                        description:
                                "Keep track of which resumes were sent to which jobs, helping you stay organized and prepared for interviews.",
                        icon: <ClipboardList />, // Replace with tracking/clipboard icon
                        color: "red",
                },
                {
                        title: "Personalized Job Matching",
                        description:
                                "Let AI prioritize and suggest jobs that best match your skills, work history, and career goals.",
                        icon: <Stars />, // Replace with star/matchmaking icon
                        color: "teal",
                },
        ];


        return (
                <div className="px-6 md:px-[15%] flex flex-col gap-5 text-center">
                        <h3 className="text-3xl md:text-5xl font-extrabold">What Sets Us Apart</h3>
                        <p className="text-muted-foreground font-medium">
                                Explore the features that make managing your operations easier, smarter, and more efficient.
                        </p>

                        {/* Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                                {cards.map((card, idx) => (
                                        <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                transition={{ delay: idx * 0.1, duration: 0.5, ease: "easeOut" }}
                                                viewport={{ once: true, amount: 0.8 }}
                                                className="card flex flex-col items-start md:items-start gap-3 p-5 dark:border-neutral-600 rounded-lg"
                                        >
                                                <div className={clsx("w-fit icon p-3 rounded-lg", colorMap[card.color] || "bg-gray-100 text-gray-500")}>
                                                        {React.cloneElement(card.icon, { className: "w-6 h-6 text-current" })}
                                                </div>
                                                <div className="content text-left md:text-left">
                                                        <h4 className="text-xl font-semibold">{card.title}</h4>
                                                        <p className="text-muted-foreground">{card.description}</p>
                                                </div>
                                        </motion.div>
                                ))}
                        </div>
                </div>
        );
}


function Testimonials() {
        const testimonials = [
                {
                        name: "Arnav Goyal",
                        role: "Caregiver",
                        quote:
                                "CareSync has made it incredibly easy to track my father's health. The AI summaries save me so much time, and our doctor is always in sync.",
                        image: "/users/anita.jpg", // Replace with actual image paths
                },
                {
                        name: "Dr. Rohan Iyer",
                        role: "Pulmonologist",
                        quote:
                                "With CareSync, I get organized patient reports that help me make faster and more informed decisions. It’s a game changer.",
                        image: "/users/rohan.jpg",
                },
                {
                        name: "Suresh Menon",
                        role: "Patient with COPD",
                        quote:
                                "Logging my symptoms over WhatsApp is simple and effective. I feel more in control of my health than ever before.",
                        image: "/users/suresh.jpg",
                },
        ];

        return (
                <section className="px-6 mt-24 md:px-[15%] py-16 text-center">
                        <h3 className="text-3xl md:text-5xl font-extrabold mb-4">Loved by Patients & Professionals</h3>
                        <p className="text-muted-foreground font-medium mb-12">
                                Hear what real users have to say about CareSync.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {testimonials.map((testimonial, idx) => (
                                        <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                transition={{ delay: idx * 0.1, duration: 0.5, ease: "easeOut" }}
                                                viewport={{ once: true, amount: 0.8 }}
                                                className="bg-white dark:bg-neutral-900 border dark:border-neutral-700 border-neutral-200 p-6 rounded-xl  flex flex-col items-center text-left md:text-center"
                                        >
                                                <p className="text-muted-foreground italic mb-4">“{testimonial.quote}”</p>
                                                <h4 className="text-lg font-semibold">{testimonial.name}</h4>
                                                <span className="text-sm text-muted-foreground">{testimonial.role}</span>
                                        </motion.div>
                                ))}
                        </div>
                </section>
        );
}


