import {
  ArrowUpRight, CodeXml, Gauge, Globe2, Layers3, LifeBuoy, MapPin,
  MessagesSquare, MousePointer2, Search, Settings2, Sparkles, TrendingUp, Wallet,
} from 'lucide-react';

export const navigation = [
  { label: 'Why DigiDev', href: '#why-digidev' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export const benefits = [
  { icon: TrendingUp, title: 'Websites That Actually Grow Your Business', description: 'More than a pretty page. Every decision is made to turn more visitors into real customers.' },
  { icon: CodeXml, title: 'Development-First, Growth-Always', description: 'Solid foundations, thoughtful details, and a clear plan for what comes next.' },
  { icon: Gauge, title: 'Built for Speed & Performance', description: 'Fast-loading, smooth-running websites that feel as good as they look.' },
  { icon: MousePointer2, title: 'Designed Around Your Customers', description: 'Simple to use, easy to love, and built around what your customers actually need.' },
  { icon: MessagesSquare, title: 'Clear Communication, No Jargon', description: 'Real conversations, honest answers, and updates you can actually understand.' },
  { icon: Wallet, title: 'Affordable Solutions for Growing Businesses', description: 'Smart, flexible options that make the most of your budget, without cutting corners.' },
  { icon: LifeBuoy, title: 'Ongoing Support After Launch', description: 'Launch is just the beginning. We’re here when you need a hand or a new idea.' },
  { icon: MapPin, title: 'Local Understanding, Modern Execution', description: 'A partner who gets your market, with the skills to help you stand out in it.' },
];

export const services = [
  { icon: Globe2, title: 'Business Website Development', description: 'A beautiful, hard-working website that makes a great first impression and gets down to business.', tag: 'YOUR DIGITAL HOME' },
  { icon: MousePointer2, title: 'Landing Pages & Conversion Design', description: 'Focused pages that give visitors a clear next step and turn clicks into meaningful action.', tag: 'MAKE EVERY CLICK COUNT' },
  { icon: Layers3, title: 'Website Redesign', description: 'Give your existing website a fresh start with a better look, better experience, and better results.', tag: 'A FRESH PERSPECTIVE' },
  { icon: Search, title: 'SEO-Ready Structure', description: 'A strong foundation that helps search engines find you and customers discover you.', tag: 'GET FOUND ONLINE' },
  { icon: Gauge, title: 'Speed & Performance Optimization', description: 'Less waiting, more doing. We make your website faster, lighter, and easier to use.', tag: 'FAST FEELS BETTER' },
  { icon: Settings2, title: 'Ongoing Maintenance & Support', description: 'Keep things running smoothly with updates, fixes, and a reliable partner in your corner.', tag: 'WE’VE GOT YOUR BACK' },
];

export const projects = [
  { id: 'luma', name: 'Luma Wellness', category: 'Business websites', type: 'Wellness & lifestyle', result: 'A calmer experience. A clearer path to booking.', tag: 'BUSINESS WEBSITE', theme: 'luma' },
  { id: 'orbit', name: 'Orbit Analytics', category: 'Landing pages', type: 'SaaS & technology', result: 'Turning complex data into a simple next step.', tag: 'LANDING PAGE', theme: 'orbit' },
  { id: 'forma', name: 'Forma Studio', category: 'Redesigns', type: 'Architecture & design', result: 'A bold new look built to start better conversations.', tag: 'WEBSITE REDESIGN', theme: 'forma' },
];

export const process = [
  { icon: MessagesSquare, name: 'Discover', description: 'First, we listen. We get to know your business, your customers, and where you want to go.' },
  { icon: Sparkles, name: 'Design', description: 'We turn what we learn into a clear, thoughtful design that feels like you and works for your customers.' },
  { icon: CodeXml, name: 'Develop', description: 'We bring it to life with clean code, fast performance, and careful testing on every screen.' },
  { icon: TrendingUp, name: 'Grow', description: 'We launch, support, and help you keep improving. Because your next chapter is just getting started.' },
];

export const testimonials = [
  { quote: 'DigiDev made the whole process feel simple. The website looks incredible, and it finally feels like us.', name: 'Alex Morgan', role: 'Founder, small business', initials: 'AM', color: 'mint' },
  { quote: 'They didn’t just ask what we wanted. They asked what our customers needed. That made all the difference.', name: 'Jordan Lee', role: 'Marketing lead, growing brand', initials: 'JL', color: 'purple' },
  { quote: 'Fast, thoughtful, and easy to work with. Exactly the kind of partner a growing business needs.', name: 'Sam Patel', role: 'Owner, local business', initials: 'SP', color: 'orange' },
];

export const plans = [
  { name: 'Starter', description: 'A strong first step for new and small businesses.', features: ['Up to 5 thoughtfully designed pages', 'Mobile-friendly, responsive design', 'Contact form & basic SEO setup', 'Fast, secure, and easy to manage'], featured: false },
  { name: 'Growth', description: 'More room to grow, and more ways to convert.', features: ['Everything in Starter', 'Up to 10 custom-designed pages', 'Conversion-focused landing pages', 'Advanced SEO-ready structure', 'Performance & analytics setup'], featured: true },
  { name: 'Premium', description: 'A fully tailored experience for bigger ambitions.', features: ['Everything in Growth', 'Custom functionality & integrations', 'Expanded pages & content strategy', 'Priority support & ongoing guidance', 'Built around your unique goals'], featured: false },
];

export const faqs = [
  { question: 'How much does a website cost?', answer: 'Every business is different, so we quote based on what you actually need. Our Starter, Growth, and Premium options give you a starting point. Tell us a little about your project and we’ll put together a clear, no-pressure quote.' },
  { question: 'How long does it take to build a website?', answer: 'Most small business websites take around 3–6 weeks from discovery to launch. The timeline depends on the size of the project and how quickly content is ready. We’ll agree on a realistic schedule together before we start.' },
  { question: 'Will my website work on mobile?', answer: 'Absolutely. We design and test for phones, tablets, and desktops from the start, so your customers get a great experience wherever they find you.' },
  { question: 'Can you redesign my existing website?', answer: 'Yes! We can refresh the look, improve the experience, and make it faster without losing what already works. We’ll review your current site and recommend the best next steps.' },
  { question: 'Do you offer support after launch?', answer: 'We do. We offer ongoing maintenance and support for updates, fixes, and improvements. We’ll walk you through your options so you can choose what makes sense for your business.' },
  { question: 'What do you need from me to get started?', answer: 'Just tell us about your business and what you want your website to do. If you already have a logo, content, or a site you like, that’s helpful, but not required. We’ll guide you through the rest.' },
];

export { serviceOptions } from './validation.js';

export const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'hello@digidev.studio';
const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');
export const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi DigiDev! I’d love to talk about a website for my business.')}`;
export const socialLinks = [
  { name: 'LinkedIn', href: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/', icon: 'linkedin' },
  { name: 'Instagram', href: import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/', icon: 'instagram' },
  { name: 'Facebook', href: import.meta.env.VITE_FACEBOOK_URL || 'https://www.facebook.com/', icon: 'facebook' },
];

export const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact';
export const arrowIcon = ArrowUpRight;
