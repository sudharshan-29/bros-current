// ─── Fallback data ───────────────────────────────────────────────
// This data is shown if Sanity is empty or unreachable.
// The site will ALWAYS look correct — Sanity just overrides these values
// when content is published there.

import shortFilm1 from "../assets/images/shortFilm1.jpg";
import shortFilm2 from "../assets/images/shortFilm2.jpg";
import shortFilm3 from "../assets/images/shortFilm3.jpg";
import lakshitProfile from "../assets/images/lakshit_profile.webp";
import teamImage1 from "../assets/images/SL_3.webp";
import teamImage2 from "../assets/images/KRITHIKA_Z_1.webp";
import teamImage3 from "../assets/images/team_mem_jayaP.webp";
import teamImage4 from "../assets/images/loki_latest.jpeg";
import teamImage5 from "../assets/images/JOEL_1.webp";
import teamImage6 from "../assets/images/MATHAN_Z_1.webp";
import teamImage7 from "../assets/images/abdul_kaniLlatest.webp";
import teamImage9 from "../assets/images/new_joinee.webp";
import teamImage10 from "../assets/images/team_mem_selvin.jpeg";
import teamImage11 from "../assets/images/sujit.webp";
import teamImage12 from "../assets/images/Raehan.jpeg";
import brosClothingLogo from "../assets/images/bros_clothing_logo.webp";
import brosProductionLogo from "../assets/images/bros_production_logo.jpeg";
import brosPrintora from "../assets/images/Bros_Printora_Logo.webp";
import img1 from "../assets/images/sudhas_DM1.png";
import img2 from "../assets/images/sudhas_DM2.png";
import img4 from "../assets/images/sudhas_DM4.webp";
import img5 from "../assets/images/lion_DM.webp";
import img6 from "../assets/images/sudhas_DM6.png";

import photo_karthiheyan from "../assets/images/team_karthiheyan.webp";
import photo_shriyha from "../assets/images/team_shriyha.webp";
import photo_ashwin from "../assets/images/team_ashwin.webp";
import photo_ragul from "../assets/images/team_ragul.webp";
import photo_kayalvizhi from "../assets/images/team_kayalvizhi.webp";
import photo_kaushik from "../assets/images/team_kaushik.webp";
import photo_sudharshan from "../assets/images/team_sudharshan.webp";
import photo_akas from "../assets/images/team_akas.webp";

export const dummyData = {
  // ── Hero Section ────────────────────────────────────────────────
  hero: {
    line1: "One Vision",
    line2: "Multiple Creations",
    tagline:
      "Production. Marketing. Clothing. Print.\nEverything your brand needs to be seen, remembered, and celebrated.",
  },

  // ── About Section ────────────────────────────────────────────────
  about: {
    founderImage: lakshitProfile,
    subtitle: "Storytellers. Strategists. Creators.",
    founderBio:
      "With a vision to bridge creativity and commerce, Lakshith built Bros Companies to be a one-stop destination for brands seeking authentic storytelling and measurable results.",
    stats: [
      { value: "50+", label: "Projects Delivered" },
      { value: "35+", label: "Happy Clients" },
      { value: "5+", label: "Short Films" },
      { value: "1+", label: "Years of Excellence" },
    ],
  },

  // ── FAQ Section ──────────────────────────────────────────────────
  faqs: [
    {
      _id: "faq-1",
      question: "What is BROS Group of Companies?",
      answer:
        "BROS is a creative collective offering production, digital marketing, printing, and fashion solutions. We help brands grow through creativity, innovation, and quality execution.",
      order: 1,
    },
    {
      _id: "faq-2",
      question: "What does BROS Production do?",
      answer:
        "We create ad films, brand videos, social media content, product shoots, and short films. Our team manages the entire production process from concept to final delivery.",
      order: 2,
    },
    {
      _id: "faq-3",
      question: "Do you produce short films?",
      answer:
        "Yes, we produce both original and client-based short films. From scripting to post-production, we bring stories to life with a cinematic approach.",
      order: 3,
    },
    {
      _id: "faq-4",
      question: "How can BROS help my brand?",
      answer:
        "We create impactful content and creative solutions that improve visibility, engagement, and brand recognition. Our goal is to help your brand stand out in a competitive market.",
      order: 4,
    },
    {
      _id: "faq-5",
      question: "What services does Printora offer?",
      answer:
        "Printora provides business cards, posters, flyers, banners, invitations, and other custom print solutions. We focus on quality designs and professional finishes.",
      order: 5,
    },
    {
      _id: "faq-6",
      question: "What kind of clothing do you offer?",
      answer:
        "We offer stylish and comfortable apparel designed for everyday wear. Our collections blend quality, creativity, and modern fashion trends.",
      order: 6,
    },
    {
      _id: "faq-7",
      question: "What makes BROS unique?",
      answer:
        "We bring production, marketing, printing, and fashion together under one roof. This allows us to deliver complete and consistent branding solutions.",
      order: 7,
    },
    {
      _id: "faq-8",
      question: "Who are your clients?",
      answer:
        "We work with businesses, startups, creators, and individuals across different industries. Every project is tailored to suit the client's goals and vision.",
      order: 8,
    },
    {
      _id: "faq-9",
      question: "Do you take custom projects?",
      answer:
        "Yes, every project is customized based on your specific requirements. We work closely with clients to create solutions that fit their needs.",
      order: 9,
    },
    {
      _id: "faq-10",
      question: "Why choose BROS Group of Companies?",
      answer:
        "We combine creativity, quality, and innovation across production, marketing, print, and fashion. With multiple services under one roof, we make branding simpler and more effective.",
      order: 10,
    },
  ],

  // ── Team Members ─────────────────────────────────────────────────
  team: [
    { _id: "tm-1", name: "SL SANTHOSH", role: "Business Development Executive", photo: teamImage1, instagramUrl: "https://www.instagram.com/s.l.santhosh.official/", order: 1 },
    { _id: "tm-2", name: "KRITHIKA", role: "Chief Executive Manager", photo: teamImage2, instagramUrl: "https://www.instagram.com/kae.here/", order: 2 },
    { _id: "tm-3", name: "JAYAPRADHA", role: "Social Media Manager", photo: teamImage3, instagramUrl: "https://www.instagram.com/ft.jayyaa/", order: 3 },
    { _id: "tm-4", name: "LOKESH S", role: "Social Media Manager", photo: teamImage4, instagramUrl: "https://www.instagram.com/lokeshsaraladevi/", order: 4 },
    { _id: "tm-5", name: "JOEL JEBAKUMAR P", role: "Editor", photo: teamImage5, instagramUrl: "https://www.instagram.com/jooee__5490", order: 5 },
    { _id: "tm-6", name: "MATHAN KUMAR", role: "Editor", photo: teamImage6, instagramUrl: "https://www.instagram.com/ft_maddy_75", order: 6 },
    { _id: "tm-7", name: "ABDUL KANI", role: "Chief Camera Man / Designer", photo: teamImage7, instagramUrl: "https://www.instagram.com/shotby.abdul/", order: 7 },
    { _id: "tm-8", name: "KARTHIHEYAN NIRMAL", role: "DOP & Executive Producer (Production)", photo: photo_karthiheyan, instagramUrl: "", order: 8 },
    { _id: "tm-9", name: "Raehan PB", role: "Camera Man", photo: teamImage12, instagramUrl: "", order: 9 },
    { _id: "tm-10", name: "Sujith B", role: "Production Manager", photo: teamImage11, instagramUrl: "", order: 10 },
    { _id: "tm-11", name: "B AARITBALA", role: "Music Director", photo: teamImage9, instagramUrl: "https://www.instagram.com/aarit.official/", order: 11 },
    { _id: "tm-12", name: "SELVIN JUSTUS", role: "Intern", photo: teamImage10, instagramUrl: "https://www.instagram.com/selvinjustus__/", order: 12 },
    { _id: "tm-13", name: "SHRIYHA V", role: "Graphic Designer", photo: photo_shriyha, instagramUrl: "", order: 13 },
    { _id: "tm-14", name: "ASHWIN BALAJI", role: "Cameraman", photo: photo_ashwin, instagramUrl: "", order: 14 },
    { _id: "tm-15", name: "RAGUL", role: "Content Creator", photo: photo_ragul, instagramUrl: "", order: 15 },
    { _id: "tm-16", name: "KAYALVIZHI RAGHAVAN", role: "Executive Manager", photo: photo_kayalvizhi, instagramUrl: "", order: 16 },
    { _id: "tm-17", name: "KAUSHIK ELUMALAI", role: "General Manager", photo: photo_kaushik, instagramUrl: "", order: 17 },
    { _id: "tm-18", name: "SUDHARSHAN", role: "Executive Web Developer", photo: photo_sudharshan, instagramUrl: "", order: 18 },
    { _id: "tm-19", name: "AKAS PRABHU", role: "Executive Web Developer", photo: photo_akas, instagramUrl: "", order: 19 },
  ],

  // ── Other Services Logos ─────────────────────────────────────────
  otherServices: [
    {
      _id: "os-1",
      serviceKey: "bros-digital-marketing",
      logo: brosProductionLogo,
    },
    { _id: "os-2", serviceKey: "bros-clothings", logo: brosClothingLogo },
    { _id: "os-3", serviceKey: "bros-printos", logo: brosPrintora },
    { _id: "os-4", serviceKey: "bros-production", logo: brosProductionLogo },
  ],

  // ── Productions ─────────────────────────────────────────────────
  productions: [
    {
      _id: "p1",
      title: "Anbil Mudikiren | Short film | Chennai tales | Bros Production",
      category: "Short Film",
      description:
        "A Chennai Tales film exploring the fragility of love. Directed by Sujith Babu.",
      thumbnail: shortFilm1,
      link: "https://youtu.be/EkX4EDGtqc0?si=sfVXmGLujvAJqNHH",
      videoUrl: "https://youtu.be/EkX4EDGtqc0?si=sfVXmGLujvAJqNHH",
    },
    {
      _id: "p2",
      title:
        "Lilly - A tale by Arun | A Lakshith Anand Film | Esemor Productions | Chennai Tales",
      category: "Short Film",
      description:
        "A touching short film about love, loss, and remembrance. Lilly explores how memories keep our loved ones alive long after they are gone.",
      thumbnail: shortFilm2,
      link: "https://youtu.be/FGtf4mCjJt8?si=UITF5chi16CtMXk_",
      videoUrl: "https://youtu.be/FGtf4mCjJt8?si=UITF5chi16CtMXk_",
    },
    {
      _id: "p3",
      title:
        "Vidai Peravaa | Short Film | Akash | Krisha | Aarit Bala | Lakshith | Esemor Productions",
      category: "Short Film",
      description:
        "A heartwarming short film that captures the essence of love, companionship, and the beauty of everyday moments shared between Ram and Janani.",
      thumbnail: shortFilm3,
      link: "https://youtu.be/H8B30f-jH4Y?si=4yiQujVeoUfmZDIc",
      videoUrl: "https://youtu.be/H8B30f-jH4Y?si=4yiQujVeoUfmZDIc",
    },
  ],

  // ── Marketing Showcases (work images + hover text) ───────────────
  marketingShowcases: [
    {
      _id: "ms-1",
      title: "Client: Kaviyin Kural",
      src: img1,
      image: img1,
      description:
        "We delivered a comprehensive branding and compliance suite for Kaviyin Kural, merging mission-driven content with robust legal safeguards. Our team crafted a brand narrative centered on 'Motivation and Devotion,' while simultaneously providing specialized legal advising to protect intellectual property and ensure regulatory compliance within the digital space.",
      results: [],
      order: 1,
    },
    {
      _id: "ms-2",
      title: "Client: Sudha's Beauty Buzz",
      src: img2,
      image: img2,
      description:
        "We developed and executed a digital content strategy for Sudha's Beauty Buzz Academy, aligning creative production with the brand's core values of Precision, Artistry, and Professional Certification. Through premium storytelling and skill-focused content, we strengthened the academy's online presence.",
      results: [],
      order: 2,
    },
    {
      _id: "ms-3",
      title: "Client: Life Fitness Studio",
      src: img4,
      image: img4,
      description:
        "As the dedicated Digital Marketing and Account Managing partner for Life Fitness Studio, we spearheaded a full-scale growth strategy to elevate the brand's market presence. By aligning 'Start Living' messaging with targeted performance marketing, we successfully bridged the gap between fitness lifestyle storytelling and lead generation.",
      results: [],
      order: 3,
    },
    {
      _id: "ms-4",
      title: "Client: Dinerz Den",
      src: img5,
      image: img5,
      description:
        "We specialize in transforming fragmented identities into cohesive, market-ready brands. Whether it's architecting the 'Play & Plate' strategy for Dinerz Den or curating cinematic digital footprints for high-profile talent, we serve as the tactical backbone that turns creative vision into business growth.",
      results: [],
      order: 4,
    },
    {
      _id: "ms-5",
      title: "Client: Rangaram",
      src: img6,
      image: img6,
      description:
        "We provided an integrated solution for Rangaram, blending high-level account strategy with creative content production. By centering the narrative on the brand's core pillars — Pure, Healthy, and Tasty — we developed a cohesive digital voice that bridges the gap between business objectives and consumer trust.",
      results: [],
      order: 5,
    },
  ],

  // ── Marketing Result Stats ────────────────────────────────────────
  marketingResults: [
    { metric: "3×", label: "Average Engagement Increase" },
    { metric: "85%", label: "Client Retention Rate" },
    { metric: "200%", label: "Avg. ROI on Ad Campaigns" },
    { metric: "50+", label: "Brands Transformed" },
  ],

  // ── Client Reviews ────────────────────────────────────────────────
  testimonials: [
    {
      _id: "t1",
      name: "Dhatchayani Sudha",
      role: "Founder",
      company: "Shudha's Beauty Buzz",
      quote:
        "I have been working with your company on Instagram-related services, and from the beginning, your team has provided effective support and professional service. I have seen good improvements in my company over the last two months. Thank you to you and your team for the great work.",
      rating: 5,
    },
    {
      _id: "t2",
      name: "Kavitha Narayanasamy",
      role: "Founder",
      company: "Kaviyin Kural",
      quote:
        "Working with Bros Production was a great experience. Even though they are a young and growing team, their dedication, creativity, and commitment to delivering quality work really stood out. What I appreciated most was their friendly and approachable nature—they made the entire process comfortable and collaborative rather than feeling like a typical client-agency relationship.The team was always open to ideas, quick to respond, and genuinely invested in helping me grow. Their enthusiasm and willingness to learn and adapt are some of their biggest strengths.As they continue to grow, adding more detailed performance insights and analytics reports could make their service even stronger. Overall, it was a positive experience, and I look forward to seeing Bros Production achieve even greater success in the future.",
      rating: 5,
    },
    // {
    //   _id: "t3",
    //   name: "Santhosh Raj",
    //   role: "Director",
    //   company: "Chennai Tales",
    //   quote:
    //     "Working with Bros Productions on our short film was seamless. Their production quality rivals what you see in feature films.",
    //   rating: 4,
    // },
  ],
};
