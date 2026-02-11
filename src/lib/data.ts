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
} from 'lucide-react';

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#why-us', label: 'Why Us' },
  { href: '#pricing', label: 'Pricing' },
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
    description: 'Complete locksmith services for your home.',
    details: [
      {
        title: 'Lock Installation & Replacement',
        description:
          'Deadbolts, knob locks, smart locks, and high-security systems.',
      },
      {
        title: 'House Lockout Service',
        description: '24/7 emergency, non-destructive unlocking.',
      },
      {
        title: 'Rekeying Services',
        description:
          'A cost-effective way to secure your property without replacing locks.',
      },
      {
        title: 'Lock Repair',
        description:
          'Fixing broken mechanisms, jammed locks, and worn-out cylinders.',
      },
      {
        title: 'Security Upgrades',
        description:
          'Smart home integration, digital keypads, and biometric locks.',
      },
    ],
  },
  commercial: {
    title: 'Commercial',
    icon: Building2,
    description: 'Advanced security for your business.',
    details: [
      {
        title: 'Office & Business Lock Installation',
        description: 'High-security commercial locks, mortise locks, and heavy-duty deadbolts.',
      },
      {
        title: 'Master Key Systems',
        description:
          'Custom-tiered access control with a single master key.',
      },
      {
        title: 'Access Control Systems',
        description:
          'RFID, biometric, and PIN-based systems for modern businesses.',
      },
      {
        title: 'Panic Bar / Exit Device Installation',
        description: 'Fire-compliant emergency exit solutions.',
      },
       {
        title: 'Security Audits',
        description:
          'Vulnerability assessment and recommendations for security upgrades.',
      },
    ],
  },
  automotive: {
    title: 'Automotive',
    icon: Car,
    description: 'Fast and reliable car locksmith services.',
    details: [
      {
        title: 'Car Lockout Service',
        description: 'Emergency vehicle unlocking, guaranteed damage-free.',
      },
      {
        title: 'Car Key Replacement',
        description: 'Lost key replacement, duplication, and remote key fobs.',
      },
      {
        title: 'Key Programming',
        description: 'Transponder key programming and smart key configuration.',
      },
      {
        title: 'Ignition Repair & Replacement',
        description: 'Ignition cylinder repair and broken key extraction.',
      },
    ],
  },
  safes: {
    title: 'Safe & Security',
    icon: Vault,
    description: 'Protect your valuables with our expert safe services.',
    details: [
      {
        title: 'Safe Opening',
        description:
          'Unlocking locked safes, combination and digital resets.',
      },
      {
        title: 'Safe Installation',
        description:
          'Installation of home, office, fireproof, wall, and floor safes.',
      },
      {
        title: 'Safe Repair',
        description: 'Repairing lock mechanisms, digital keypads, and batteries.',
      },
    ],
  },
  emergency: {
    title: 'Emergency 24/7',
    icon: Clock,
    description: 'Ready to help you anytime, anywhere.',
    details: [
      {
        title: 'Home, Office & Car Lockout',
        description: 'Immediate response for all types of lockouts.',
      },
      {
        title: 'Broken Key Extraction',
        description: 'Safely remove broken keys from any lock or ignition.',
      },
      {
        title: 'Burglary Damage Repair',
        description: 'Rapid repair and security reinforcement after a break-in.',
      },
      {
        title: 'Immediate Lock Replacement',
        description: 'On-the-spot lock replacement for urgent security needs.',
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
    description: 'Our technicians are fully licensed, bonded, and insured for your peace of mind.',
  },
  {
    icon: Clock,
    title: '24/7 Emergency Support',
    description: 'We are available around the clock to assist you with any emergency.',
  },
  {
    icon: Timer,
    title: 'Fast Response Time',
    description: 'We pride ourselves on our quick response, typically arriving in 15-45 minutes.',
  },
  {
    icon: BadgeDollarSign,
    title: 'Affordable Pricing',
    description: 'Transparent and competitive pricing with no hidden fees.',
  },
  {
    icon: BrainCircuit,
    title: 'Advanced Solutions',
    description: 'From smart locks to complex master key systems, we use the latest technology.',
  },
  {
    icon: ShieldCheck,
    title: 'Damage-Free Unlocking',
    description: 'Our experts use techniques that ensure your property remains undamaged.',
  },
];

export const pricing = [
    { service: 'Home Lockout', range: '$50 – $150' },
    { service: 'Lock Installation', range: '$80 – $250' },
    { service: 'Rekeying', range: '$20 – $50 per lock' },
    { service: 'Car Lockout', range: '$70 – $200' },
    { service: 'Key Programming', range: '$100 – $300' },
    { service: 'Safe Opening', range: '$150 – $500' },
];
