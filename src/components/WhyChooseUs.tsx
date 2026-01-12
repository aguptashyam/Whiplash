"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";

const content = [
    {
      title: 'Discover Your Sound with Us: A Personal Journey in Music Mastery',
      description:
        'Embark on a musical journey that’s uniquely yours. Our personalized instruction adapts to your individual needs, setting the stage for unparalleled growth and creativity. At our music school, your aspirations meet our dedicated support, creating a harmonious path to mastery.',
        content: (
        <div className="flex h-full w-full items-center justify-center text-white">
            <img
            src="https://images.unsplash.com/photo-1559120817-9174e40b69a9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8RGlzY292ZXIlMjBZb3VyJTIwU291bmQlMjB3aXRoJTIwVXMlM0ElMjBBJTIwUGVyc29uYWwlMjBKb3VybmV5JTIwaW4lMjBNdXNpYyUyME1hc3Rlcnl8ZW58MHx8MHx8fDA%3D"
            width={300}
            height={300}
            className="h-full w-full object-cover"
            alt="content1"
            />
        </div>
        ),
    },
    {
      title: 'Live Feedback & Engagement',
      description:
        'Immerse yourself in an interactive learning experience where feedback is immediate, just like real-time changes in a collaborative project. This approach enhances your understanding and mastery of music concepts and performance techniques.',
      content: (
        <div className="flex h-full w-full items-center justify-center text-white">
            <img
            src="https://images.pexels.com/photos/7715596/pexels-photo-7715596.jpeg"
            width={300}
            height={300}
            className="h-full w-full object-cover"
            alt="content2"
            />
        </div>
        ),  
    },
    {
      title: 'Cutting-Edge Curriculum',
      description:
        'Our curriculum is continuously updated to include the latest music education trends and technologies, ensuring you’re always learning with the most current and effective methods. Say goodbye to outdated materials and welcome an education that evolves with the industry.',
      content: (
        <div className="flex h-full w-full items-center justify-center text-white">
            <img
            src="https://images.unsplash.com/photo-1611532736576-78f7b69f4b9d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            width={300}
            height={300}
            className="h-full w-full object-cover"
            alt="content3"
            />
        </div>
        ),  
    },
    {
      title: 'Limitless Learning Opportunities',
      description:
        'With our expansive resource library and dynamic course offerings, you’ll never find yourself without something new to explore. Our platform provides continuous opportunities for growth, ensuring your musical skills are always advancing.',
      content: (
        <div className="flex h-full w-full items-center justify-center text-white">
            <img
            src="https://images.pexels.com/photos/35534396/pexels-photo-35534396.jpeg"
            width={300}
            height={300}
            className="h-full w-full object-cover"
            alt="content4"
            />
        </div>
        ),  
    },
];

function WhyChooseUs() {
  return (
    <div>
        <StickyScroll content={content} />
    </div>
  )
}

export default WhyChooseUs