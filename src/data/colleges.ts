import { College } from "../types";

export const COLLEGES: College[] = [
  {
    id: "1",
    name: "Maturi Venkata Subba Rao (MVSR) Engineering College",
    location: "Nadergul, Hyderabad, Telangana",
    rating: 4.2,
    fees: 115000,
    ranking: 150,
    image: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1986&auto=format&fit=crop",
    courses: ["CSE", "ECE", "EEE", "Mechanical", "Civil", "IT"],
    description: "One of the oldest and most prestigious engineering colleges in Hyderabad, MVSR (Maturi Venkata Subba Rao) Engineering College was established in 1981. It is known for its academic excellence, disciplined environment, and consistently strong placement records in the state of Telangana.",
    placementStats: {
      averagePackage: "4.8 LPA",
      highestPackage: "25 LPA",
      placementRate: "88%"
    },
    facilities: ["Advanced Robotics Lab", "Central Library", "Innovation & Incubation Center", "Sports Grounds"],
    reviews: [
      { user: "Rajesh K.", comment: "Excellent faculty and peaceful campus. The coding culture is rapidly growing.", rating: 4 },
      { user: "Sneha V.", comment: "Best college for academic discipline and core engineering branches.", rating: 5 }
    ],
    verified: true
  },
  {
    id: "2",
    name: "Chaitanya Bharathi Institute of Technology (CBIT)",
    location: "Gandipet, Hyderabad, Telangana",
    rating: 4.6,
    fees: 140000,
    ranking: 80,
    image: "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop",
    courses: ["CSE", "AI & ML", "Data Science", "ECE", "Mechanical", "Biotechnology"],
    description: "CBIT is a premier engineering institute in Telangana, consistently ranked among the top private colleges in India. With a sprawling 50-acre campus near Gandipet, it offers cutting-edge research facilities and a vibrant student life.",
    placementStats: {
      averagePackage: "7.8 LPA",
      highestPackage: "52 LPA",
      placementRate: "96%"
    },
    facilities: ["R&D Hub", "Auditorium (1200 capacity)", "Canteen & Food Court", "Indoor Sports Complex"],
    reviews: [
      { user: "Arjun M.", comment: "Top-notch placements and a very competitive peer group.", rating: 5 },
      { user: "Priya S.", comment: "The best private college in Telangana for placements.", rating: 5 }
    ],
    verified: true
  },
  {
    id: "3",
    name: "VNR Vignan Jyothi Institute of Engineering & Technology",
    location: "Bachupally, Hyderabad, Telangana",
    rating: 4.5,
    fees: 135000,
    ranking: 100,
    image: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?q=80&w=1974&auto=format&fit=crop",
    courses: ["CSE", "Automobile", "Civil", "IT", "Cyber Security", "CSBS"],
    description: "VNR VJIET is known for its state-of-the-art infrastructure and research-oriented approach. It is highly sought after by students for its modern curriculum and strong industry-academia partnership.",
    placementStats: {
      averagePackage: "6.5 LPA",
      highestPackage: "44 LPA",
      placementRate: "94%"
    },
    facilities: ["Industry Collaborative Labs", "Modern Hostel", "Cultural Hub", "Innovation Lab"],
    reviews: [
      { user: "Ananya R.", comment: "The best place for practical and project-based learning.", rating: 5 }
    ],
    verified: true
  },
  {
    id: "vce",
    name: "Vasavi College of Engineering",
    location: "Ibrahimbagh, Hyderabad, Telangana",
    rating: 4.4,
    fees: 130000,
    ranking: 120,
    image: "https://images.unsplash.com/photo-1523050335192-ce1de9073012?q=80&w=2070&auto=format&fit=crop",
    courses: ["CSE", "ECE", "EEE", "Mechanical", "Civil"],
    description: "Vasavi College of Engineering, founded in 1981, is one of the most reputable engineering institutions in the city, known for its rigorous academic standards and strategic location.",
    placementStats: {
      averagePackage: "6.0 LPA",
      highestPackage: "36 LPA",
      placementRate: "90%"
    },
    facilities: ["Smart Classrooms", "Well-equipped Workshops", "Placement Cell", "Digital Library"],
    reviews: [
      { user: "Vikram P.", comment: "Strong focus on academics and great placement support.", rating: 4 }
    ],
    verified: true
  },
  {
    id: "iiith",
    name: "International Institute of Information Technology (IIIT-H)",
    location: "Gachibowli, Hyderabad, Telangana",
    rating: 4.9,
    fees: 300000,
    ranking: 14,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop",
    courses: ["CSE", "ECE", "Dual Degree", "AI & ML", "Computational Linguistics"],
    description: "IIIT-H is a research-focused university that has set international standards in Computer Science and Electronics. It is often cited as the best institution for coding culture in India.",
    placementStats: {
      averagePackage: "30.0 LPA",
      highestPackage: "1.2 Cr",
      placementRate: "100%"
    },
    facilities: ["Research Centers", "Tech Labs", "Excellent Residencies", "Sports Arena"],
    reviews: [
      { user: "Siddharth B.", comment: "The coding culture is unmatched. It's more than an institution, it's a tech community.", rating: 5 }
    ],
    verified: true
  },
  {
    id: "parul",
    name: "Parul University",
    location: "Vadodara, Gujarat",
    rating: 4.4,
    fees: 100000,
    ranking: 50,
    image: "https://images.unsplash.com/photo-1622295023576-e3fb633454ae?q=80&w=1974&auto=format&fit=crop",
    courses: ["Engineering", "Medicine", "Management", "Design", "Pharmacy"],
    description: "Parul University is a multidisciplinary university in Vadodara, Gujarat, known for its massive 150-acre campus and diverse international student community from over 68 countries.",
    placementStats: {
      averagePackage: "5.5 LPA",
      highestPackage: "30 LPA",
      placementRate: "90%"
    },
    facilities: ["International Students Hostels", "Research Labs", "Hospital & Medical Support", "Startup Cell"],
    reviews: [
      { user: "Heena P.", comment: "Great exposure and very vibrant campus life.", rating: 4 }
    ],
    verified: true
  },
  {
    id: "jntuh",
    name: "JNTU College of Engineering, Hyderabad",
    location: "Kukatpally, Hyderabad, Telangana",
    rating: 4.1,
    fees: 50000,
    ranking: 60,
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop",
    courses: ["Civil", "Mechanical", "EEE", "ECE", "CSE", "Chemical", "MME"],
    description: "JNTUH UCEH is a premier government engineering college in Telangana, known for its deep history, affordable education, and strong research focus in engineering and technology.",
    placementStats: {
      averagePackage: "5.0 LPA",
      highestPackage: "22 LPA",
      placementRate: "80%"
    },
    facilities: ["Vast Campus", "Central Library", "Research Parks", "NSS & NCC"],
    reviews: [
      { user: "Rohan L.", comment: "Academic freedom and great research opportunities.", rating: 4 }
    ],
    verified: true
  },
  {
    id: "bitsh",
    name: "BITS Pilani - Hyderabad Campus",
    location: "Shamirpet, Hyderabad, Telangana",
    rating: 4.8,
    fees: 480000,
    ranking: 18,
    image: "https://images.unsplash.com/photo-1498243639359-28396259ac19?q=80&w=2070&auto=format&fit=crop",
    courses: ["Chemical", "Civil", "CSE", "EEE", "Mechanical", "Pharmacy", "Physics"],
    description: "One of the three Indian campuses of BITS Pilani, the Hyderabad campus is a top-tier research university with a 'No Reservation' policy and a world-class 'Practice School' (Internship) program.",
    placementStats: {
      averagePackage: "18.5 LPA",
      highestPackage: "60 LPA",
      placementRate: "98%"
    },
    facilities: ["Student-run Clubs", "State-of-the-art Labs", "Gym & Sports Plaza", "Medical Center"],
    reviews: [
      { user: "Abhinav G.", comment: "The practice school program gives you the best industrial exposure.", rating: 5 }
    ],
    verified: true
  },
  {
    id: "4",
    name: "Vellore Institute of Technology (VIT)",
    location: "Vellore, Tamil Nadu",
    rating: 4.7,
    fees: 198000,
    ranking: 11,
    image: "https://images.unsplash.com/photo-1541829070764-84a7d30dee3f?q=80&w=2070&auto=format&fit=crop",
    courses: ["CSE", "Bio-Tech", "Information Technology", "Chemical"],
    description: "A world-class private university with a sprawling campus and high global exposure. VIT is famous for its 'Fully Flexible Credit System' and international tie-ups.",
    placementStats: {
      averagePackage: "9.5 LPA",
      highestPackage: "1.02 Cr",
      placementRate: "99%"
    },
    facilities: ["Mega Auditoriums", "Technology Towers", "Olympic Pool", "Research Centers"],
    reviews: [
      { user: "Vikram S.", comment: "Campus life is vibrant and truly international.", rating: 5 }
    ],
    verified: true
  },
  {
    id: "sru",
    name: "SR University",
    location: "Warangal, Telangana",
    rating: 4.2,
    fees: 110000,
    ranking: 98,
    image: "https://images.unsplash.com/photo-1525921429624-479b6a26d84d?q=80&w=2070&auto=format&fit=crop",
    courses: ["CSE", "AI & ML", "Data Science", "Agriculture", "Business"],
    description: "A growing university in Warangal known for its focus on entrepreneurship through its 'SRiX' incubator and modern learning methodologies.",
    placementStats: {
      averagePackage: "4.5 LPA",
      highestPackage: "20 LPA",
      placementRate: "85%"
    },
    facilities: ["Incubation Center (SRiX)", "Modern Residencies", "Amphitheater", "Design Studios"],
    reviews: [
      { user: "Navya T.", comment: "Support for startups here is amazing.", rating: 4 }
    ],
    verified: true
  }
];

