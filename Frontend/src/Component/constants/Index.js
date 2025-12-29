
import propertyimg1 from "../../assets/Property/property-cover-1.jpg";
import propertyimg2 from "../../assets/Property/property-cover-2.jpg";
import propertyimg3 from "../../assets/Property/property-cover-3.jpg";
import propertyimg4 from "../../assets/Property/property-cover-4.jpg";
import propertyimg5 from "../../assets/Property/property-cover-5.jpg";
import propertyimg6 from "../../assets/Property/property-cover-6.jpg";

// icons
import { IoBedOutline } from "react-icons/io5";
import { LuBath } from "react-icons/lu";
import { BsArrowsMove } from "react-icons/bs";


//  Testimonials
import familyImg from "../../assets/testimonial/smiths.jpg";
import testimonialShape from "../../assets/Vector.png";

import blog1 from "../../assets/villas.jpg";
import blog2 from "../../assets/images/luxury-villa.jpg";
import blog3 from "../../assets/appartment.jpg";
// import img4 from "../../assets/images/office.jpg";

import video from "../../assets/7578550-uhd_3840_2160_30fps.mp4";

// faq
import image from "../../assets/images/faq-image.png";

// propertyimges

import propertyimg7 from "../../assets/Property/property-cover-1.jpg";
import propertyimg8 from "../../assets/Property/property-cover-2.jpg";
import propertyimg9 from "../../assets/Property/property-cover-3.jpg";
import propertyimg10 from "../../assets/Property/property-cover-4.jpg";
import propertyimg11 from "../../assets/Property/property-cover-5.jpg";
import propertyimg12 from "../../assets/Property/property-cover-6.jpg";

// blogpages
import blog11 from "../../assets/Blogs/blog-1.jpg";
import blog22 from "../../assets/Blogs/blog-2.jpg";
import blog33 from "../../assets/Blogs/blog-3.jpg";
import blog4 from "../../assets/Blogs/blog-4.jpg";
import blog5 from "../../assets/Blogs/blog-5.jpg";
import blog6 from "../../assets/Blogs/blog-6.jpg";
import blog7 from "../../assets/Blogs/blog-7.jpg";
import blog8 from "../../assets/Blogs/blog-8.jpg";
import blog9 from "../../assets/Blogs/blog-9.jpg";

import contact from "../../assets/contactUs.jpg";
import logo from "../../assets/logo.svg";
import googleIcon from "../../assets/google.icon.png";
import githubIcon from "../../assets/github.png";
import logoDark from "../../assets/dark-logo.svg";




export const CardDetails = [
    {
        id: 1,
        image: propertyimg1,
        headding: "Serenity Residential Home",
        subheadding: "15 S Aurora Ave, Miami",
        rate: "$5,70,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "120m²" }
        ]
    },

    {
        id: 2,
        image: propertyimg2,
        headding: "Mountain View Villa",
        subheadding: "18 S Aurora Ave, Miami",
        rate: "$5,75,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "150m²" }
        ]
    },

    {
        id: 3,
        image: propertyimg3,
        headding: "Modern Luxe Apartment",
        subheadding: "20 S Aurora Ave, Miami",
        rate: "$5,80,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "180m²" }
        ]
    },

    {
        id: 4,
        image: propertyimg4,
        headding: "Skyline Luxe Apartment",
        subheadding: "55 S Aurora Ave, Miami",
        rate: "$6,10,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "200m²" }
        ]
    },

    {
        id: 5,
        image: propertyimg5,
        headding: "Royal Orchid Villa",
        subheadding: "12 S Aurora Ave, Miami",
        rate: "$5,90,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "220m²" }
        ]
    },

    {
        id: 6,
        image: propertyimg6,
        headding: "Grand Vista Office",
        subheadding: "25 Skyline Boulevard, San Diego",
        rate: "$7,10,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "240m²" }
        ]
    },



]

export const Testimonials = {
    tag: "Testimonials",
    title: "What our clients say",

    review:
        "I found my ideal home in no time! The listings were detailed, the photos were accurate, and the whole process felt seamless. Customer service was top-notch, answering all my questions. I will definitely use this platform again in the future!",

    name: "Emily & John Smith",
    role: "Buyer",

    mainImg: familyImg,
    shape: testimonialShape,
};


export const Blog = {
    tag: "Blog",
    title: "Real estate insights",
    subtitle:
        "Stay ahead in the property market with expert advice and updates",

    posts: [
        {
            img: blog1,
            title: "Apartment or house?",
            date: "Feb 13, 2025",
            tag: "Options",
        },
        {
            img: blog2,
            title: "Boost home value",
            date: "Feb 09, 2025",
            tag: "Guides",
        },
        {
            img: blog3,
            title: "Home buying tips",
            date: "Feb 05, 2025",
            tag: "Tip",
        },
    ],
};

export const videoData = {
    video: video,
    headingLine1: "Enter a realm where exquisite design and",
    headingLine2: "timeless luxury come together.",
    buttonText: "Get in Touch.",

    tickerMessages: [
        "Discover Your Dream Home Today!",
        "Exclusive Listings Just for You!",
        "Find Luxury Properties with Ease!",
        "Your Perfect Home Awaits!",
        "Unlock the Door to Your Future!",
    ],

}

export const FaqSection = {
    tag: "FAQs",

    titleLine1: "Everything about",
    titleLine2: "Homely homes",

    subtitle:
        "We know that buying, selling, or investing in real estate can be overwhelming. Here are some frequently asked questions to help guide you through the process.",

    image: image,

    faqs: [
        {
            question: "1. Can I personalize my homely home?",
            answer:
                "Discover a diverse range of premium properties, from luxurious apartments to spacious villas, tailored to your needs."
        },
        {
            question: "2. Where can I find homely homes?",
            answer:
                "Explore thousands of listings in prime locations with modern amenities and top-tier facilities."
        },
        {
            question: "3. What steps to buy a homely?",
            answer:
                "Connect with our experts to discover, evaluate, and finalize your dream home with ease."
        }
    ]
};

export const Footer = {
    topText:
        "Stay updated with the latest news, promotions, and exclusive offers.",

    emailPlaceholder: "Enter Your Email",

    subscribeBtn: "Subscribe",

    subscribeNote:
        "By subscribing, you agree to receive our promotional emails. You can unsubscribe at any time.",

    bottomHeading1: "Begin your path to success",
    bottomHeading2: "contact us today.",

    ctaBtn: "Get In Touch",

    leftLinks: ["Luxury Villas", "Residential Homes", "Apartments", "Contact Us"],

    rightLinks: ["Blog", "404 Page", "Documentation"],
};


export const CardDetailspages = [
    {
        id: 1,
        image: propertyimg1,
        headding: "Serenity Residential Home",
        subheadding: "15 S Aurora Ave, Miami",
        rate: "$5,70,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "120m²" }
        ]
    },

    {
        id: 2,
        image: propertyimg2,
        headding: "Mountain View Villa",
        subheadding: "18 S Aurora Ave, Miami",
        rate: "$5,75,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "150m²" }
        ]
    },

    {
        id: 3,
        image: propertyimg3,
        headding: "Modern Luxe Apartment",
        subheadding: "20 S Aurora Ave, Miami",
        rate: "$5,80,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "180m²" }
        ]
    },

    {
        id: 4,
        image: propertyimg4,
        headding: "Skyline Luxe Apartment",
        subheadding: "55 S Aurora Ave, Miami",
        rate: "$6,10,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "200m²" }
        ]
    },

    {
        id: 5,
        image: propertyimg5,
        headding: "Royal Orchid Villa",
        subheadding: "12 S Aurora Ave, Miami",
        rate: "$5,90,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "220m²" }
        ]
    },

    {
        id: 6,
        image: propertyimg6,
        headding: "Grand Vista Office",
        subheadding: "25 Skyline Boulevard, San Diego",
        rate: "$7,10,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "240m²" }
        ]
    },

    {
        id: 7,
        image: propertyimg7,
        headding: "Serenity Residential Home",
        subheadding: "15 S Aurora Ave, Miami",
        rate: "$5,70,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "120m²" }
        ]
    },

    {
        id: 8,
        image: propertyimg8,
        headding: "Mountain View Villa",
        subheadding: "18 S Aurora Ave, Miami",
        rate: "$5,75,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "150m²" }
        ]
    },

    {
        id: 9,
        image: propertyimg9,
        headding: "Modern Luxe Apartment",
        subheadding: "20 S Aurora Ave, Miami",
        rate: "$5,80,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "180m²" }
        ]
    },

    {
        id: 10,
        image: propertyimg10,
        headding: "Skyline Luxe Apartment",
        subheadding: "55 S Aurora Ave, Miami",
        rate: "$6,10,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "200m²" }
        ]
    },

    {
        id: 11,
        image: propertyimg11,
        headding: "Royal Orchid Villa",
        subheadding: "12 S Aurora Ave, Miami",
        rate: "$5,90,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "220m²" }
        ]
    },

    {
        id: 12,
        image: propertyimg12,
        headding: "Grand Vista Office",
        subheadding: "25 Skyline Boulevard, San Diego",
        rate: "$7,10,000",
        features: [
            { icon: IoBedOutline, label: "4 BedsRooms" },
            { icon: LuBath, label: "3 BathsRooms" },
            { icon: BsArrowsMove, label: "240m²" }
        ]
    },
]



export const Blogpage = {
    tag: "Blog",
    title: "Real estate insights",
    subtitle:
        "Stay ahead in the property market with expert advice and updates",

    posts: [
        {
            img: blog11,
            title: "Apartment or house?",
            date: "Feb 13, 2025",
            tag: "Options",
        },
        {
            img: blog22,
            title: "Boost home value",
            date: "Feb 09, 2025",
            tag: "Guides",
        },
        {
            img: blog33,
            title: "Home buying tips",
            date: "Feb 05, 2025",
            tag: "Tip",
        },
        {
            img: blog4,
            title: "Staging secrets revealed",
            date: "Feb 13, 2025",
            tag: "Options",
        },
        {
            img: blog5,
            title: "Luxury homes defined",
            date: "Feb 09, 2025",
            tag: "Guides",
        },
        {
            img: blog6,
            title: "Smart homes future",
            date: "Feb 05, 2025",
            tag: "Tip",
        },
        {
            img: blog7,
            title: "Mortgage rates update",
            date: "Feb 13, 2025",
            tag: "Options",
        },
        {
            img: blog8,
            title: "Top investment spots",
            date: "Feb 09, 2025",
            tag: "Guides",
        },
        {
            img: blog9,
            title: "Sell property fast",
            date: "Feb 05, 2025",
            tag: "Tip",
        },
    ],
};


export const Contact = {
    tag: "Contact us",
    heading: "Have questions? ready to help!",
    subtitle:
        "Looking for your dream home or ready to sell? Our expert team offers personalized guidance and market expertise tailored to you.",

    image: contact,

    infoTitle: "Contact information",
    infoDesc:
        "Ready to find your dream home or sell your property? We're here to help!",

    phone: "+1 0239 0310 1122",
    email: "support@gleamer.com",
    location: "Blane Street, Manchester",
};


export const AuthPage = {
    logo,
    googleIcon,
    githubIcon,
    logoDark,

    signup: {
        google: "Sign Up",
        github: "Sign Up",
        button: "Sign Up",
        bottomText: "Already have an account?",
        bottomLink: " Sign In",
        route: "/signin",
    },

    signin: {
        google: "Sign In",
        github: "Sign In",
        button: "Sign In",
        bottomText: "Not a member yet?",
        forgpassword: "Forgot Password?",
        bottomLink: " Sign Up ",
        route: "/signup",
    },

    fields: {
        name: "Name",
        email: "Email",
        password: "Password",
    },

    privacy: "Privacy",
    policy: "Policy"
};


export const DocData = {
  menu: [
    "Package Versions",
    "Package Structure",
    "Quick Start",
    "Project Configuration",
  ],
 
  versions: [
    { icon: "next", version: "v15.2.2", title: "NextJs" },
    { icon: "react", version: "v19.0.0", title: "React" },
    { icon: "tailwind", version: "v4", title: "Tailwindcss" },
    { icon: "ts", version: "v5.6.3", title: "Typescript" },
  ],
 
  description:
    "Homely Tailwind NextJs Template is built with Tailwindcss and NextJs. These theme is ready to use and you can totally customize as per your requirement. For Customize, You should have knowledge of NextJs, ReactJs, Tailwind and JSX to be able to modify this template.",
 
  quickStart: {
    requirements: {
      title: "1. Requirements",
      text: "Before proceeding, you need the latest node.js",
      list: ["node js 20+", "npm js 10+"],
    },
 
    install: {
      title: "2. Install",
      npm: `cd project-folder
npm install`,
      yarn: `cd project-folder
    yarn install`,
    },
 
    start: {
      title: "3. Start",
      cmd: "npm run dev or yarn run dev",
      server: `> next dev
     http://localhost:3000`,
    },
 
    build: {
      title: "4. Build / Deployment",
      cmd: "npm run build or yarn build",
      done: "Finally, your website is ready!",
    },
  },
 
  config: {
    colors: [
      "--color-primary: #07be8a;",
      "--color-skyblue: #78a9ff;",
      "--color-lightskyblue: #8cc2dd;",
      "--color-dark: #172023;",
    ],
 
    theme: ["--color-primary: #07be8a;"],
 
    // font: import,
 
    logo: `<img src="/images/header/dark-logo.svg" width="150" height="68" />
<img src="/images/header/logo.svg" width="150" height="68" />`,
  },
};
 
export const structureText = `Homely Tailwind NextJs Templates
 
├─ packages
│  ├─ markdown
│  ├─ public
│
├─ src
│  ├─ app
│  │  ├─ (site)
│  │  ├─ (auth)
│  │  ├─ blogs
│  │  ├─ contactus
│  │  ├─ documentation
│  │  └─ properties
│
│  ├─ api
│  ├─ components
│  ├─ types
│  ├─ global.css
│  ├─ layout.tsx
│  ├─ not-found.tsx
│  ├─ page.tsx
│
├─ lib
├─ providers
│
├─ next.config.mjs
├─ postcss.config.mjs
├─ package.json
├─ tailwind.config.ts
└─ tsconfig.json
`;