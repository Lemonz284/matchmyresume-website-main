"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
        Carousel,
        CarouselContent,
        CarouselItem,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Autoplay from "embla-carousel-autoplay";

const testimonials = [
        {
                name: "Dr. Aisha Rahman",
                role: "Primary Care Physician",
                content:
                        "CareSync has completely changed how I monitor my patients with chronic conditions. The AI summaries are a huge time-saver during consultations.",
                image: "https://i.pravatar.cc/150?img=1",
        },
        {
                name: "Rachel Lim",
                role: "Chronic Pain Patient",
                content:
                        "Logging my symptoms daily through WhatsApp has made it so easy to stay consistent. My doctor is always up to date without me even trying.",
                image: "https://i.pravatar.cc/150?img=5",
        },
        {
                name: "Carlos Mendez",
                role: "Caregiver",
                content:
                        "Keeping track of my dad’s medications and vitals used to be stressful. With CareSync, I feel more in control and less anxious.",
                image: "https://i.pravatar.cc/150?img=6",
        },
        {
                name: "Anika Desai",
                role: "Endocrinologist",
                content:
                        "The platform helps me catch early warning signs with severity scores. It’s like having an assistant constantly monitoring my patients.",
                image: "https://i.pravatar.cc/150?img=7",
        },
        {
                name: "James Liu",
                role: "Diabetes Patient",
                content:
                        "I love how simple it is to track my glucose levels and medications. Plus, I can download my reports before appointments!",
                image: "https://i.pravatar.cc/150?img=8",
        },
        {
                name: "Meera Patel",
                role: "Clinical Coordinator",
                content:
                        "CareSync has improved coordination between our nursing staff and doctors. It’s made our workflows more efficient and less error-prone.",
                image: "https://i.pravatar.cc/150?img=2",
        },
        {
                name: "Nathan Brooks",
                role: "Cardiology Patient",
                content:
                        "The AI assistant gave me peace of mind during flare-ups. It’s comforting to have support anytime, even before seeing my doctor.",
                image: "https://i.pravatar.cc/150?img=3",
        },
        {
                name: "Lily Nguyen",
                role: "Healthcare Administrator",
                content:
                        "Rolling out CareSync at our clinic was smooth and impactful. Patients are more engaged, and our team is more informed.",
                image: "https://i.pravatar.cc/150?img=4",
        },
];


const TestimonialsCarousel = () => {
        return (
                <div className="mt-24 mb-24">
                        <h2 className="text-5xl font-extrabold text-center mb-8">
                                What Our Users Say
                        </h2>
                        <p className="text-muted-foreground font-medium text-center mb-8">
                                Here's what our users have to say about their experience with MatchMyResume. Their feedback helps us improve and innovate continuously.
                        </p>

                        <Carousel
                                plugins={[
                                        Autoplay({
                                                delay: 2000,
                                        }),
                                ]}
                                className="mx-[10%] w-[80%] mx-auto"
                        >
                                <CarouselContent>
                                        {testimonials.map((testimonial, index) => (
                                                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                                                        <Card className="h-full">
                                                                <CardContent className="flex flex-col justify-between h-full p-6">
                                                                        <p className="text-gray-600 mb-4">
                                                                                &quot;{testimonial.content}&quot;
                                                                        </p>
                                                                        <div className="flex items-center mt-4">
                                                                                <Avatar className="h-12 w-12 mr-4">
                                                                                        <AvatarImage
                                                                                                src={testimonial.image}
                                                                                                alt={testimonial.name}
                                                                                        />
                                                                                        <AvatarFallback>
                                                                                                {testimonial.name
                                                                                                        .split(" ")
                                                                                                        .map((n) => n[0])
                                                                                                        .join("")}
                                                                                        </AvatarFallback>
                                                                                </Avatar>
                                                                                <div>
                                                                                        <p className="font-semibold">{testimonial.name}</p>
                                                                                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                                                                                </div>
                                                                        </div>
                                                                </CardContent>
                                                        </Card>
                                                </CarouselItem>
                                        ))}
                                </CarouselContent>
                        </Carousel>
                </div>
        );
};

export default TestimonialsCarousel;

