/** @format */

import React from "react";
import { motion } from "framer-motion";
import {
  Download,
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  Gem,
  Activity,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import FramedPortrait from "./FramedPortrait";

// Animated Background Dots Component
const AnimatedDots = () => {
  const dots = [
    { x: "5%", y: "15%", color: "bg-green-500", size: "w-2 h-2", delay: 0 },
    { x: "15%", y: "8%", color: "bg-red-500", size: "w-1 h-1", delay: 0.2 },
    { x: "25%", y: "25%", color: "bg-blue-500", size: "w-3 h-3", delay: 0.4 },
    { x: "35%", y: "12%", color: "bg-gray-800", size: "w-1 h-1", delay: 0.6 },
    { x: "45%", y: "18%", color: "bg-blue-600", size: "w-2 h-2", delay: 0.8 },
    { x: "55%", y: "35%", color: "bg-yellow-400", size: "w-2 h-2", delay: 1 },
    { x: "65%", y: "15%", color: "bg-blue-500", size: "w-1 h-1", delay: 1.2 },
    { x: "75%", y: "25%", color: "bg-green-500", size: "w-1 h-1", delay: 1.4 },
    { x: "85%", y: "8%", color: "bg-green-400", size: "w-2 h-2", delay: 1.6 },
    { x: "10%", y: "45%", color: "bg-green-400", size: "w-1 h-1", delay: 1.8 },
    { x: "20%", y: "65%", color: "bg-yellow-400", size: "w-1 h-1", delay: 2 },
    { x: "30%", y: "55%", color: "bg-blue-500", size: "w-1 h-1", delay: 2.2 },
    { x: "40%", y: "75%", color: "bg-green-500", size: "w-2 h-2", delay: 2.4 },
    { x: "50%", y: "85%", color: "bg-red-500", size: "w-3 h-3", delay: 2.6 },
    { x: "60%", y: "65%", color: "bg-green-500", size: "w-1 h-1", delay: 2.8 },
    { x: "70%", y: "75%", color: "bg-blue-500", size: "w-1 h-1", delay: 3 },
    { x: "80%", y: "55%", color: "bg-yellow-400", size: "w-1 h-1", delay: 3.2 },
    { x: "90%", y: "65%", color: "bg-green-400", size: "w-2 h-2", delay: 3.4 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {dots.map((dot, index) => (
        <motion.div
          key={index}
          className={`absolute rounded-full ${dot.color} ${dot.size}`}
          style={{ left: dot.x, top: dot.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 0.7, 1],
            scale: [0, 1.2, 0.8, 1],
          }}
          transition={{
            duration: 2,
            delay: dot.delay,
            repeat: Infinity,
            repeatDelay: 5,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// Navbar Component
const Navbar = () => {
  return (
    <motion.nav
      className="flex items-center justify-between px-6 lg:px-16 py-6 relative z-10"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center space-x-2">
        <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-xl">t</span>
        </div>
        <span className="text-2xl font-bold text-gray-800">Agency</span>
      </div>

      <div className="hidden md:flex items-center space-x-8">
        <a
          href="#about"
          className="text-gray-700 hover:text-green-500 transition-colors"
        >
          About
        </a>
        <a
          href="#skills"
          className="text-gray-700 hover:text-green-500 transition-colors"
        >
          Skills
        </a>
        <a
          href="#portfolio"
          className="text-gray-700 hover:text-green-500 transition-colors"
        >
          Portfolio
        </a>
        <a
          href="#testimonial"
          className="text-gray-700 hover:text-green-500 transition-colors"
        >
          Testimonial
        </a>
      </div>

      <motion.button
        className="border-2 border-green-500 text-green-500 px-6 py-2 rounded-lg hover:bg-green-500 hover:text-white transition-colors flex items-center space-x-2"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Download size={18} />
        <span>Download CV</span>
      </motion.button>
    </motion.nav>
  );
};

// Social Sidebar Component
const SocialSidebar = () => {
  return (
    <motion.div
      className="fixed right-6 top-1/2 transform -translate-y-1/2 flex flex-col space-y-4 z-10"
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 1 }}
    >
      <div className="text-green-500 text-sm writing-mode-vertical transform rotate-180 mb-8">
        follow me on
      </div>
      <motion.a
        href="#"
        className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white hover:bg-green-600 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Facebook size={18} />
      </motion.a>
      <motion.a
        href="#"
        className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white hover:bg-green-600 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Instagram size={18} />
      </motion.a>
      <motion.a
        href="#"
        className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white hover:bg-green-600 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Linkedin size={18} />
      </motion.a>
    </motion.div>
  );
};

// Hero Section Component
const HeroSection = () => {
  return (
    <div className="flex items-center justify-between px-6 lg:px-16 py-12 lg:py-20 relative z-10">
      <div className="flex-1 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="inline-block bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm mb-6">
            Welcome
          </div>
        </motion.div>

        <motion.h1
          className="text-4xl lg:text-6xl font-bold text-gray-800 mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          I have <span className="text-green-500">Creative</span>
          <br />
          <span className="text-green-500">Design</span> Experience
        </motion.h1>

        <motion.p
          className="text-gray-600 text-lg mb-8 max-w-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          I'm Tanvir, a creative Product Designer. I've been helping businesses
          to solve their problems with my design for 2 years.
        </motion.p>

        <motion.div
          className="flex items-center space-x-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <motion.button
            className="bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Me
          </motion.button>
          <motion.button
            className="text-gray-700 hover:text-green-500 transition-colors flex items-center space-x-2"
            whileHover={{ x: 5 }}
          >
            <span>View Portfolio</span>
            <ArrowUpRight size={18} />
          </motion.button>
        </motion.div>
      </div>

      <motion.div
        className="hidden lg:block flex-1 max-w-md ml-12"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="w-full max-w-sm">
          <FramedPortrait
            imageUrl="https://png.pngtree.com/png-vector/20231018/ourmid/pngtree-business-portfolio-3d-character-illustration-png-image_10204176.png"
            altText="A creative product designer"
          />
        </div>
      </motion.div>
    </div>
  );
};

// Helper component for the decorative dot grids
const DotGrid = ({ className }) => (
  <div className={`absolute grid grid-cols-5 gap-1.5 ${className} pointer-events-none`}>
    {Array.from({ length: 25 }).map((_, i) => (
      <div
        key={i}
        className={`w-1.5 h-1.5 rounded-full ${
          (i + Math.floor(i / 5)) % 2 === 0 ? "bg-red-400" : "bg-green-400"
        }`}
      ></div>
    ))}
  </div>
);
const SkillItem = ({ icon, title, description }) => (
  <div className="flex flex-col items-start text-left">
    <div className="mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-500 leading-relaxed max-w-xs">{description}</p>
  </div>
);

/**
 * A component to display a list of skills in a specific two-column layout on desktop,
 * which collapses to a single column on mobile.
 * - Skill 1 (Visual Design) is top-left.
 * - Skill 2 (Design Prototype) is in the right column, vertically centered.
 * - Skill 3 (UX Research) is bottom-left.
 */
const SkillsLayout = () => {
  const skills = [
    {
      icon: <Gem size={32} className="text-green-500" />,
      title: "Visual Design",
      description: "Create user interface design with unique & modern ideas",
    },
    {
      icon: <Activity size={32} className="text-green-500" />,
      title: "Design Prototype",
      description: "Create advance design prototype with Figma apps.",
    },
    {
      icon: <GraduationCap size={32} className="text-green-500" />,
      title: "UX Research",
      description: "Create digital user products with updated ideas",
    },
  ];

  // Animation variants for Framer Motion
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    // On mobile (default), it's a single column grid. On medium screens and up (md:), it becomes a 2-column, 2-row grid.
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-2 gap-y-16 md:gap-x-16"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* Skill 1: Placed in the first row and first column on desktop */}
      <motion.div
        variants={itemVariants}
        className="md:col-start-1 md:row-start-1"
      >
        <SkillItem {...skills[0]} />
      </motion.div>

      {/* Skill 2: Placed in the second column, spanning both rows, and vertically centered */}
      <motion.div
        variants={itemVariants}
        className="md:col-start-2 md:row-start-1 md:row-span-2 flex items-center"
      >
        <SkillItem {...skills[1]} />
      </motion.div>

      {/* Skill 3: Placed in the second row and first column on desktop */}
      <motion.div
        variants={itemVariants}
        className="md:col-start-1 md:row-start-2"
      >
        <SkillItem {...skills[2]} />
      </motion.div>
    </motion.div>
  );
};

const StatsAndSkills = () => {
  const stats = [
    { value: "80+", label: "Satisfied clients" },
    { value: "200+", label: "Projects completed" },
    { value: "99+", label: "Reviews given" },
  ];

  const skills = [
    {
      icon: <Gem size={28} className="text-green-500" />,
      title: "Visual Design",
      description: "Create user interface design with unique & modern ideas",
    },
    {
      icon: <Activity size={28} className="text-green-500" />,
      title: "Design Prototype",
      description: "Create advance design prototype with Figma apps.",
    },
    {
      icon: <Briefcase size={28} className="text-green-500" />,
      title: "UX Research",
      description: "Create digital user products with updated ideas",
    },
  ];

  // Animation variants for Framer Motion
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="relative bg-white font-sans py-24 px-6 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-2 h-2 bg-red-400 rounded-full"></div>
      <div className="absolute top-12 left-20 w-3 h-3 bg-green-400 rounded-full"></div>
      <DotGrid className="top-1/3 right-16 hidden lg:grid" />
      <DotGrid className="bottom-16 left-16 hidden lg:grid" />
      <div className="absolute bottom-24 right-20 w-2 h-2 bg-green-400 rounded-full"></div>
      <div className="absolute bottom-20 right-32 w-2.5 h-2.5 bg-red-400 rounded-full"></div>
      <div className="absolute bottom-16 right-24 w-1.5 h-1.5 bg-blue-400 rounded-full"></div>

      <div className="max-w-7xl mx-auto">
        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className={`py-4 ${
                index > 0 ? "md:border-l md:border-gray-200 md:pl-8" : ""
              }`}
              variants={itemVariants}
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-green-500">
                {stat.value}
              </h2>
              <p className="text-gray-600 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Spacer */}
        <div className="my-28"></div>

        {/* Skills Section */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Left Column: Text */}
          <div className="space-y-6">
            <span className="inline-block border border-green-300 bg-green-50 text-green-600 font-medium px-4 py-1.5 rounded-full">
              My Skills
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              Why Hire Me For Your
              <br />
              Next <span className="text-green-500">Project?</span>
            </h2>
            <p className="text-gray-600 max-w-lg text-lg">
              I'm specialist in UI/UX Designe. My passion is designing & solving
              problems through user experience and research.
            </p>
            <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-medium transition-colors shadow-sm hover:shadow-md">
              Hire Me
            </button>
          </div>

          {/* Right Column: Skill Cards */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* {skills.map((skill) => (
              <motion.div
                key={skill.title}
                className="flex items-start space-x-5 p-6 bg-white rounded-xl shadow-sm border border-gray-100"
                variants={itemVariants}
              >
                <div className="flex-shrink-0 w-14 h-14 bg-green-50 rounded-lg flex items-center justify-center">
                  {skill.icon}
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-1">{skill.title}</h3>
                  <p className="text-gray-600">{skill.description}</p>
                </div>
              </motion.div>
            ))} */}
            <SkillsLayout />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
const PortfolioSection = () => {
  return (
    <section
      id="portfolio"
      className="relative bg-white font-sans py-24 px-6 overflow-hidden"
    >
      {/* Decorative elements */}
      {/* <DotGrid className="top-24 left-16 hidden lg:grid" /> */}
      <div className="absolute top-1/3 right-16 w-2 h-2 bg-blue-500 rounded-full"></div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
          {/* Left Column: Text Content */}
          <motion.div
            className="lg:col-span-1 space-y-6 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="inline-block border border-green-300 bg-green-50 text-green-600 font-medium px-4 py-1.5 rounded-full">
              Portfolio
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              My Creative Works
              <br />
              Latest <span className="text-green-500">Projects</span>
            </h2>
            <p className="text-gray-600 max-w-md mx-auto lg:mx-0 text-lg">
              I have selected and mentioned here some of my latest projects to
              share with you.
            </p>
            <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-medium transition-colors shadow-sm hover:shadow-md">
              Show More
            </button>
          </motion.div>

          {/* Right Column: Projects Grid */}
          <motion.div
            className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Column 1: App Project */}
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl shadow-sm">
                <img
                  src="https://tse2.mm.bing.net/th/id/OIP.oRtpnTpnFTeVfnx_JSyQLwHaKp?rs=1&pid=ImgDetMain&o=7&rm=3"
                  alt="App Promotion Project"
                  className="rounded-lg w-full h-auto"
                />
              </div>
              {/* <div className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm">
                <h4 className="font-bold text-lg">App Features</h4>
                <p className="text-sm text-gray-500 mb-4">
                  Best method to Promote your App
                </p>
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-white"></div>
                  <div className="w-6 h-6 rounded-full bg-green-500 border-2 border-white"></div>
                  <div className="w-6 h-6 rounded-full bg-yellow-500 border-2 border-white"></div>
                </div>
              </div> */}
            </div>

            {/* Column 2: Food Project */}
            <div className="space-y-6 md:mt-12">
              <div className="bg-orange-50 p-6 rounded-xl shadow-sm">
                <img
                  src="https://cms-assets.tutsplus.com/cdn-cgi/image/width=1260/uploads/users/1223/posts/36210/image-upload/Prolend.jpg"
                  alt="Healthy Food Website Project"
                  className="rounded-lg w-full h-auto"
                />
              </div>
              {/* <div className="grid grid-cols-2 gap-4">
                <div className="bg-orange-500 p-4 rounded-lg text-white">
                  <h4 className="font-semibold text-sm">
                    Healthy Food Collection
                  </h4>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg text-white">
                  <h4 className="font-semibold text-sm">Our Favorite Menu</h4>
                </div>
              </div> */}
            </div>

            {/* Column 3: Furniture Project */}
            <div className="space-y-6">
              <div className="bg-pink-50 p-6 rounded-xl shadow-sm">
                <img
                  src="https://cms-assets.tutsplus.com/uploads/users/1223/posts/32174/image/Proland.jpg"
                  alt="Furniture Website Project"
                  className="rounded-lg w-full h-auto"
                />
              </div>
              {/* <div className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm">
                <h4 className="font-bold text-lg">
                  We Serve Your Dream Furniture
                </h4>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm text-gray-500">
                    Create from figma
                  </span>
                  <div className="w-8 h-8 bg-yellow-400 rounded-full"></div>
                </div>
              </div> */}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
// Main App Component
const App = () => {
  return (
    <div className="min-h-screen bg-gray-50 relative overflow-hidden width">
      <AnimatedDots />
      <Navbar />
      <HeroSection />
      <StatsAndSkills/>
      <PortfolioSection />
      <SocialSidebar />
    </div>
  );
};

export default App;
