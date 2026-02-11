import {
  Car,
  Home,
  Building2,
  Lock,
  Clock,
  KeyRound,
  ShieldCheck,
  Wrench,
  Smartphone,
  ShieldAlert,
  FileScan,
  Vault,
  Award,
  Timer,
  BadgeDollarSign,
  BrainCircuit,
  type LucideIcon,
  HelpCircle,
} from 'lucide-react';

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#why-us', label: 'Why Us' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
  { href: '/security-recommendation', label: 'Security Tool', isPage: true },
];

type Service = {
  title: string;
  icon: LucideIcon;
  description: string;
  details: {
    title: string;
    description: string;
  }[];
};

export const services: Record<string, Service> = {
  residential: {
    title: 'Residential',
    icon: Home,
    description: 'Complete locksmith services for your home, from emergency lockouts to full security upgrades.',
    details: [
      {
        title: 'Lock Installation & Replacement',
        description:
          'Upgrade your home security with professional installation of deadbolts, knob locks, high-security systems, and modern smart locks.',
      },
      {
        title: 'House Lockout Service',
        description: 'Fast, 24/7 emergency lockout services. We use non-destructive techniques to get you back inside without damage.',
      },
      {
        title: 'Rekeying Services',
        description:
          'A cost-effective solution to secure your property. We can rekey your existing locks so old keys no longer work, perfect for new homes.',
      },
      {
        title: 'Lock Repair',
        description:
          'We can fix most lock problems, including broken mechanisms, jammed locks, and worn-out cylinders, saving you the cost of a full replacement.',
      },
      {
        title: 'Security Upgrades',
        description:
          'Enhance your home\'s protection with the latest technology, including smart home integration, digital keypads, and biometric locks.',
      },
    ],
  },
  commercial: {
    title: 'Commercial',
    icon: Building2,
    description: 'Advanced, reliable, and scalable security solutions for your business.',
    details: [
      {
        title: 'Office & Business Lock Installation',
        description: 'We install high-security commercial-grade locks, including mortise locks, electronic keypads, and heavy-duty deadbolts to protect your assets.',
      },
      {
        title: 'Master Key Systems',
        description:
          'Simplify your key management with a custom-tiered master key system, giving you access control across your entire facility with a single key.',
      },
      {
        title: 'Access Control Systems',
        description:
          'Modernize your business security with state-of-the-art access control, including keycard, RFID, biometric, and PIN-based systems.',
      },
      {
        title: 'Panic Bar / Exit Device Installation',
        description: 'Ensure your building is safe and up to code with professional installation of fire-compliant panic bars and emergency exit devices.',
      },
       {
        title: 'Security Audits',
        description:
          'Our experts provide comprehensive security audits to identify vulnerabilities and offer tailored recommendations for security upgrades.',
      },
    ],
  },
  automotive: {
    title: 'Automotive',
    icon: Car,
    description: 'Fast, damage-free, and reliable car locksmith services to get you back on the road.',
    details: [
      {
        title: 'Car Lockout Service',
        description: 'Locked out of your vehicle? Our emergency team provides rapid, damage-free unlocking services for all makes and models, 24/7.',
      },
      {
        title: 'Car Key Replacement',
        description: 'We can create new keys on the spot, including standard keys, laser-cut keys, and key fobs for a fraction of the dealer cost.',
      },
      {
        title: 'Key Programming',
        description: 'Our technicians can program or reprogram transponder keys, keyless entry remotes, and smart keys for most vehicles.',
      },
      {
        title: 'Ignition Repair & Replacement',
        description: 'Having ignition trouble? We can repair or replace faulty ignition cylinders and extract broken keys safely.',
      },
    ],
  },
  safes: {
    title: 'Safe & Security',
    icon: Vault,
    description: 'Protect your most valuable assets with our expert safe, vault, and security services.',
    details: [
      {
        title: 'Safe Opening',
        description:
          'If you\'ve forgotten your combination or lost your key, our specialists can open your safe using advanced, non-destructive techniques.',
      },
      {
        title: 'Safe Installation',
        description:
          'We provide professional and discreet installation for all types of safes, including home, office, fireproof, wall, and floor safes.',
      },
      {
        title: 'Safe Repair',
        description: 'Our team can repair all types of safe issues, including malfunctioning lock mechanisms, damaged digital keypads, and battery replacements.',
      },
    ],
  },
  emergency: {
    title: 'Emergency 24/7',
    icon: Clock,
    description: 'Day or night, rain or shine, our emergency team is on standby to help you.',
    details: [
      {
        title: 'Home, Office & Car Lockout',
        description: 'Our top priority is getting you back inside safely and quickly. We offer immediate response for all types of emergency lockouts.',
      },
      {
        title: 'Broken Key Extraction',
        description: 'We can safely extract broken keys from any lock or ignition without causing further damage to the mechanism.',
      },
      {
        title: 'Burglary Damage Repair',
        description: 'After a break-in, securing your property is crucial. We provide rapid repair of damaged locks and doors to restore your security.',
      },
      {
        title: 'Immediate Lock Replacement',
        description: 'For compromised or broken locks, we offer on-the-spot lock replacement to ensure your property is secure without delay.',
      },
    ],
  },
};

export const serviceIcons: Record<string, LucideIcon> = {
  'Lock Installation & Replacement': Lock,
  'House Lockout Service': Home,
  'Rekeying Services': KeyRound,
  'Lock Repair': Wrench,
  'Security Upgrades': ShieldCheck,
  'Office & Business Lock Installation': Building2,
  'Master Key Systems': KeyRound,
  'Access Control Systems': Smartphone,
  'Panic Bar / Exit Device Installation': ShieldAlert,
  'Security Audits': FileScan,
  'Car Lockout Service': Car,
  'Car Key Replacement': KeyRound,
  'Key Programming': Smartphone,
  'Ignition Repair & Replacement': Wrench,
  'Safe Opening': Lock,
  'Safe Installation': Vault,
  'Safe Repair': Wrench,
  'Home, Office & Car Lockout': Clock,
  'Broken Key Extraction': Wrench,
  'Burglary Damage Repair': ShieldCheck,
  'Immediate Lock Replacement': Lock,
};

export const whyChooseUs = [
  {
    icon: Award,
    title: 'Licensed & Certified',
    description: 'Our team consists of highly trained and certified professionals. We are fully licensed, bonded, and insured, ensuring you receive trustworthy and expert service.',
  },
  {
    icon: Clock,
    title: '24/7 Emergency Support',
    description: 'Security issues can arise at any time. We offer 24/7 emergency support, ready to assist you day or night, weekends, and holidays.',
  },
  {
    icon: Timer,
    title: 'Fast Response Time',
    description: 'When you\'re locked out or need urgent service, time is critical. We guarantee a rapid response, with mobile locksmiths arriving in 15-45 minutes.',
  },
  {
    icon: BadgeDollarSign,
    title: 'Affordable & Transparent Pricing',
    description: 'We believe in honest, upfront communication. You\'ll receive a clear and competitive quote before work begins, with no hidden fees.',
  },
  {
    icon: BrainCircuit,
    title: 'Advanced Solutions',
    description: 'We stay at the forefront of security tech, from installing smart locks and biometric systems to designing complex master key solutions.',
  },
  {
    icon: ShieldCheck,
    title: 'Damage-Free Unlocking',
    description: 'Our skilled locksmiths use specialized tools and proven techniques to gain entry without damaging your locks, doors, or vehicle.',
  },
];

export const pricing = [
    { service: 'Standard Service Call Fee', range: '$30 – $80' },
    { service: 'Emergency Home/Office Lockout', range: '$80 – $200' },
    { service: 'Residential Lock Rekeying', range: '$25 – $60 per lock' },
    { service: 'Residential Lock Installation/Change', range: '$90 – $300+' },
    { service: 'Commercial Lock Rekeying', range: '$35 – $75 per lock' },
    { service: 'Master Key System Setup', range: '$200 – $800+' },
    { service: 'Car Lockout', range: '$70 – $200' },
    { service: 'Car Key Replacement (Standard)', range: '$90 – $200' },
    { service: 'Car Key Programming (Transponder)', range: '$100 – $400+' },
    { service: 'Ignition Repair/Replacement', range: '$150 – $500+' },
    { service: 'Safe Opening', range: '$150 – $500+' },
];

export const testimonials = [
  {
    quote: "Incredibly fast and professional service. I was locked out of my car at midnight, and they arrived in 20 minutes. The technician was friendly and got me back on the road in no time. Highly recommend!",
    name: "Sarah J.",
    location: "Downtown",
  },
  {
    quote: "We needed to upgrade the security for our new office. SecureAccess Pro provided a comprehensive consultation and installed a master key system and access control. The process was seamless and the team was a pleasure to work with.",
    name: "Michael R.",
    location: "Business District",
  },
  {
    quote: "I had a very old and tricky lock on my front door that needed rekeying. The locksmith from SecureAccess Pro handled it with expertise and at a very fair price. I'm very impressed with their skill and honesty.",
    name: "Emily W.",
    location: "Suburbs",
  },
];

export const faq = [
  {
    question: 'How quickly can you get to me in an emergency?',
    answer: 'We prioritize emergency calls and aim to have a locksmith at your location within 15-45 minutes, depending on your location and traffic conditions.',
  },
  {
    question: 'Are your locksmiths licensed and insured?',
    answer: 'Yes, all of our locksmiths are fully licensed, bonded, and insured for your peace of mind. They are highly trained and have undergone thorough background checks.',
  },
  {
    question: 'Can you make a key for my car if I\'ve lost all my keys?',
    answer: 'Absolutely. We can create a new key for most car makes and models, even if you don\'t have the original. We can also program transponder keys and remotes on-site.',
  },
  {
    question: 'What is rekeying and how is it different from changing locks?',
    answer: 'Rekeying involves changing the internal pins of your existing lock so that the old keys no longer work. It\'s a cost-effective way to secure your property without replacing the entire lock hardware. Changing locks means installing completely new locksets.',
  },
  {
    question: 'Do you offer any warranty on your work?',
    answer: 'Yes, we stand by the quality of our work. We offer a warranty on all parts and labor to ensure you are completely satisfied with our service.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept various payment methods for your convenience, including major credit cards (Visa, MasterCard, American Express), debit cards, and cash.',
  },
];
