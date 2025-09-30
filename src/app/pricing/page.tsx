"use client";

import Link from "next/link";
import React, { useState } from "react";

const services = {
  "Social Media": {
    title: "Social Media Management",
    description:
      "We manage Instagram, Facebook, LinkedIn, TikTok & YouTube to keep your brand active, optimized, and engaging.",
    features: [
      "Daily posting & scheduling",
      "Analytics & insights tracking",
      "Audience targeting & growth",
    ],
    bestFor: ["Startups", "Local Brands", "Online Stores"],
  },
  "Paid Ads": {
    title: "Paid Ads & Campaigns",
    description:
      "High-converting campaigns across Meta, Google, TikTok, and LinkedIn, managed with data-driven precision.",
    features: [
      "Campaign setup & audience testing",
      "Performance tracking & optimization",
      "Cross-platform integration",
    ],
    bestFor: ["Ecommerce", "SaaS", "Service Providers"],
  },
  "Content Creation": {
    title: "Content Creation",
    description:
      "Branded content that connects and converts — Reels, stories, graphics & more created to match your voice.",
    features: [
      "Custom reels & stories",
      "Post design with brand consistency",
      "Creative ideation & scripting",
    ],
    bestFor: ["Influencers", "Lifestyle Brands", "Startups"],
  },
  Strategy: {
    title: "Strategy & Consulting",
    description:
      "Strategic planning for digital growth: launch roadmaps, audits, funnel optimization and more.",
    features: [
      "Platform audits & insights",
      "Content & ad strategy planning",
      "Brand positioning consultation",
    ],
    bestFor: ["New Ventures", "Pivoting Brands", "Scaling Teams"],
  },
  Community: {
    title: "Community Engagement & Growth",
    description:
      "We grow engaged communities with organic strategies — replies, interactions, and DMs that convert.",
    features: [
      "Engagement management",
      "Follower growth campaigns",
      "Community-based content",
    ],
    bestFor: ["Niche Influencers", "Local Brands", "Personal Brands"],
  },
};

const servicesArray = [
  {
    id: "social",
    label: "Social Media",
    title: "Social Media Management",
    description:
      "We manage Instagram, TikTok, LinkedIn & more to keep your brand consistent, optimized, and top of mind.",
    features: [
      "Daily posting & scheduling",
      "Analytics tracking & insights",
      "Audience targeting & growth",
    ],
    bestFor: ["Startups", "Local Brands", "Online Stores"],
  },
  {
    id: "ads",
    label: "Paid Ads",
    title: "Paid Ads & Campaigns",
    description:
      "High-ROI campaigns across Meta, Google, TikTok, and LinkedIn — planned, tested, and optimized to scale.",
    features: [
      "Smart campaign setup",
      "A/B testing & optimization",
      "Cross-platform strategy",
    ],
    bestFor: ["Ecommerce", "SaaS", "Service Providers"],
  },
  {
    id: "content",
    label: "Content Creation",
    title: "Content Creation",
    description:
      "Reels, stories, carousels & more — branded content built to grab attention and drive action.",
    features: [
      "Scroll-stopping reels & stories",
      "On-brand post design",
      "Creative concepts & scripting",
    ],
    bestFor: ["Influencers", "Lifestyle Brands", "Startups"],
  },
  {
    id: "strategy",
    label: "Strategy",
    title: "Strategy & Consulting",
    description:
      "Clear plans for real growth — from brand audits to content roadmaps to funnel strategy.",
    features: [
      "Platform audits & insights",
      "Content & campaign planning",
      "Growth & positioning strategy",
    ],
    bestFor: ["New Ventures", "Pivoting Brands", "Scaling Teams"],
  },
  {
    id: "community",
    label: "Community",
    title: "Community Engagement & Growth",
    description:
      "Grow loyal audiences through organic engagement — comments, DMs, and content that builds trust.",
    features: [
      "Engagement & replies",
      "Organic growth campaigns",
      "Retention-focused content",
    ],
    bestFor: ["Niche Influencers", "Local Brands", "Personal Brands"],
  },
];



export default function ServicesSection() {
  const [selected, setSelected] = useState<keyof typeof services>("Social Media");
  const current = services[selected];

  return (
    <div className="bg-cream-white text-td-gray py-5 px-4 max-w-6xl mx-auto scroll-smooth">
      {/* <div className="flex justify-center gap-4 mb-6 flex-wrap sticky top-[64px]  py-2"> */}
      <div className="flex justify-center gap-3 md:gap-4 mb-3 flex-wrap  py-2">
        {servicesArray.map((service) => (
          <Link 
            href={`#${service.id}`}
            key={service.id}
            // onClick={() => setSelected(service.label as keyof typeof services)}
            className={`px-4 py-2 border hover:border-td-orange hover:text-td-orange rounded-xl font-medium duration-500 hover:scale-105 bg-white `}
          >
            {service.label}
          </Link>
        ))}
      </div>

        <div className="w-full flex flex-col gap-5 pt-4">
      {servicesArray.map((current) => {
        return <div id={current.id} className="scroll-mt-[178px] md:scroll-mt-[120px] grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="text-2xl font-bold mb-2 text-td-orange">{current.title}</h2>
          <p className="text-td-gray mb-4">{current.description}</p>
          <ul className="list-disc pl-5 space-y-2">
            {current.features.map((feature, idx) => (
              <li key={idx} className="text-td-gray">
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-td-orange  group flex flex-col gap-2">
          <h3 className="text-lg font-bold">Best For</h3>
          <ul className="space-y-2">
            {current.bestFor.map((item, idx) => (
              <li key={idx} className="text-td-orange group-hover:text- td-orange duration-500 font-medium">
                ✓ {item}
              </li>
            ))}
          </ul>
          <Link href={'/contact-us'} className=" bg-td-orange group-hover:bg-td-orange  group-hover:scale-105 group-hover:bg- td-orange group-hover:text-white duration-500 text-white px-4 py-2 rounded-2xl font-semibold">
            Get Custom Quote or Free Demo
          </Link>
        </div>
      </div>})}

    </div>
    </div>
  );
}
