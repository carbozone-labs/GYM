export const GYM_INFO = {
  name: "Integrity Gym",
  tagline: "Forge Your Strongest Self in Viman Nagar.",
  address:
    "2nd Floor, above Shri Krishna Hotel, Sainik Nagar, Clover Park, Viman Nagar, Pune, Maharashtra 411014",
  shortAddress: "2nd Floor, above Shri Krishna Hotel, Viman Nagar, Pune",
  timings: "Monday – Saturday: 6:00 AM – 10:00 PM | Sunday: Closed",
  timingsShort: "6 AM – 10 PM Mon–Sat",
  phoneDisplay: "+91 80071 70068",
  phoneAlt: "080071 70068",
  whatsappNumber: "918007170068",
  whatsappUrl: "https://wa.me/918007170068",
  rating: "4.9",
  reviewCount: "508+",
  activeMembers: "500+",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Integrity+Gym+Sainik+Nagar+Clover+Park+Viman+Nagar+Pune+411014",
};

export interface ProgramItem {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  image: string;
  iconName: "dumbbell" | "flame" | "userCheck" | "trendingDown" | "heartPulse" | "apple";
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: "strength",
    title: "Strength & Hypertrophy",
    category: "Core Iron",
    description:
      "Competition-grade squat racks, calibrated plates, and biomechanically tuned machines built for serious muscle growth and raw power.",
    highlights: ["Olympic Lifting Platforms", "Dumbbells up to 50 kg", "Progressive Overload Tracking"],
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80",
    iconName: "dumbbell",
  },
  {
    id: "functional",
    title: "Functional & HIIT",
    category: "Athletic Conditioning",
    description:
      "High-octane turf workouts, battle ropes, kettlebells, and sled pushes engineered to torch fat and skyrocket stamina.",
    highlights: ["Dedicated Turf Zone", "Kettlebells & Plyo Boxes", "45-Min Metabolic Circuits"],
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
    iconName: "flame",
  },
  {
    id: "personal-training",
    title: "Personal Training (1-on-1)",
    category: "Elite Coaching",
    description:
      "Dedicated certified coaches who design every rep, correct your form in real time, and hold you accountable to your goals.",
    highlights: ["Custom Periodized Plans", "Form & Biomechanics Audit", "Weekly Body Comp Check-ins"],
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80",
    iconName: "userCheck",
  },
  {
    id: "weight-loss",
    title: "Weight Loss Transformation",
    category: "90-Day Blueprint",
    description:
      "Structured fat-loss protocols combining resistance training, metabolic conditioning, and sustainable calorie deficits.",
    highlights: ["Bi-Weekly Fat-Loss Tracking", "Sustainable Diet Coaching", "Accountability Check-ins"],
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80",
    iconName: "trendingDown",
  },
  {
    id: "cardio",
    title: "Cardio Zone",
    category: "Endurance Deck",
    description:
      "Commercial treadmills, assault air bikes, stair climbers, and rowers overlooking Viman Nagar for peak cardiovascular health.",
    highlights: ["Assault Bikes & Rowers", "Heart-Rate Zone Training", "Climate-Controlled Floor"],
    image:
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=900&q=80",
    iconName: "heartPulse",
  },
  {
    id: "nutrition",
    title: "Nutrition Guidance",
    category: "Fuel & Recovery",
    description:
      "Practical Indian & high-protein meal frameworks tailored to your work schedule, vegetarian/non-veg preferences, and macros.",
    highlights: ["Macro & Protein Targets", "Home-Cooked Meal Swaps", "Supplement Clarity"],
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80",
    iconName: "apple",
  },
];

export interface TransformationItem {
  name: string;
  age: number;
  duration: string;
  result: string;
  quote: string;
  program: string;
  image: string;
}

export const TRANSFORMATIONS: TransformationItem[] = [
  {
    name: "Rohan Deshmukh",
    age: 29,
    duration: "16 Weeks",
    result: "-14 kg Fat Loss • Visible Abs",
    quote:
      "Working IT hours in Viman Nagar made me sluggish. The 6 AM crew and coach-led strength blocks completely rebuilt my energy.",
    program: "Weight Loss Transformation",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Sneha Kulkarni",
    age: 26,
    duration: "12 Weeks",
    result: "+4 kg Lean Muscle • 2x Squat",
    quote:
      "I was intimidated by free weights before joining Integrity. Trainers taught me proper deadlift and squat mechanics from day one.",
    program: "Personal Training (1-on-1)",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Aditya Joshi",
    age: 34,
    duration: "20 Weeks",
    result: "-18 kg • Pain-Free Lower Back",
    quote:
      "Cleanest gym in Clover Park. No ego lifting, zero clutter, and coaches who actually care whether you show up.",
    program: "Strength & Hypertrophy",
    image:
      "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=800&q=80",
  },
];

export type BillingCycle = "monthly" | "quarterly" | "annual";

export interface PlanTier {
  id: string;
  name: string;
  badge?: string;
  description: string;
  prices: Record<BillingCycle, number>;
  features: string[];
  highlighted?: boolean;
}

export const MEMBERSHIP_PLANS: PlanTier[] = [
  {
    id: "starter",
    name: "Starter",
    description: "Full access to our strength floor, cardio deck, and locker rooms.",
    prices: {
      monthly: 2499,
      quarterly: 6499,
      annual: 19999,
    },
    features: [
      "Full Gym Floor & Cardio Zone Access",
      "6:00 AM – 10:00 PM (Mon–Sat)",
      "Initial Fitness Assessment",
      "Locker & Shower Facilities",
      "Free Parking Guidance",
    ],
  },
  {
    id: "pro",
    name: "Pro Transformation",
    badge: "Most Popular",
    description: "Structured workout programming, HIIT circuits, and nutrition guidance.",
    prices: {
      monthly: 3999,
      quarterly: 10499,
      annual: 31999,
    },
    highlighted: true,
    features: [
      "Everything in Starter",
      "Custom 12-Week Workout Split",
      "Functional & HIIT Group Sessions",
      "Personalized Macro & Diet Blueprint",
      "Bi-Weekly Progress Check-ins",
    ],
  },
  {
    id: "vip",
    name: "Personal Training VIP",
    badge: "1-on-1 Coaching",
    description: "Dedicated certified coach for accelerated fat loss or muscle gain.",
    prices: {
      monthly: 8999,
      quarterly: 23999,
      annual: 74999,
    },
    features: [
      "Everything in Pro Transformation",
      "16 Dedicated 1-on-1 Coach Sessions/mo",
      "Real-Time Form & Tempo Correction",
      "Weekly Body Composition Tracking",
      "Direct WhatsApp Coach Accountability",
    ],
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  badge: string;
  rating: number;
  timeAgo: string;
  text: string;
}

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: "r1",
    author: "Pranav Patil",
    badge: "Local Guide • 42 reviews",
    rating: 5,
    timeAgo: "2 weeks ago",
    text: "Hands down the best strength gym in Viman Nagar. Equipment is always racked, super clean floor, and the trainers actually correct your posture instead of just standing around. Right above Shri Krishna Hotel so super easy to spot.",
  },
  {
    id: "r2",
    author: "Aishwarya Nair",
    badge: "Local Guide • 18 reviews",
    rating: 5,
    timeAgo: "1 month ago",
    text: "Joined for weight loss 4 months ago and already down 9 kgs! The vibe is energetic without feeling intimidating. Evening crowd is disciplined and the AC + ventilation are always on point.",
  },
  {
    id: "r3",
    author: "Siddharth Rao",
    badge: "28 reviews",
    rating: 5,
    timeAgo: "3 weeks ago",
    text: "4.9 rating is completely deserved. Great squat racks, heavy dumbbells, and zero ego culture. My 1-on-1 coach helped me fix my shoulder mobility and hit a new bench PR safely.",
  },
  {
    id: "r4",
    author: "Meera Gokhale",
    badge: "Local Guide • 31 reviews",
    rating: 5,
    timeAgo: "1 month ago",
    text: "Spotless washrooms, well-maintained cardio machines, and very supportive staff. I train at 6:30 AM before work in Clover Park and the morning energy here sets the tone for my whole day.",
  },
  {
    id: "r5",
    author: "Kabir Malhotra",
    badge: "15 reviews",
    rating: 5,
    timeAgo: "2 months ago",
    text: "Tried 3 gyms around Sainik Nagar before signing up at Integrity Gym. The community, trainer knowledge, and hygiene standards are unmatched in this area.",
  },
];
