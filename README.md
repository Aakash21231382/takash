
import { FaRobot } from "react-icons/fa";
import { FaCogs } from "react-icons/fa";
import { FaUsers } from "react-icons/fa6";
import { FaShieldAlt } from "react-icons/fa";
import { FaPlug } from "react-icons/fa";
import { FaSlidersH } from "react-icons/fa";
export const heroData = {
  badge: "Next-Gen AI Agents",
  title: "AI Agents That Work For You",
  description:
    "Automate complex workflows, make decisions, and solve problems with our agentic AI platform. Your digital workforce is here.",

  buttons: {
    primary: "Start Building",
    secondary: "Watch Demo",
  },

  note: "No credit card required • Free tier available",

  chat: {
    user1: "Schedule meetings with clients next week",
    aiSteps: [
      "Checking your calendar availability",
      "Drafting emails to 5 clients",
      "Suggesting optimal meeting times",
      "Creating calendar events",
    ],
    user2: "Perfect, thank you!",
  },
};

// export const AIFeature = {
//   head: "Powerful Agentic AI Features",
//   desc: "Our platform provides everything you need to build, deploy, and manage intelligent AI agents that get work done.",
//   cards: [
//     {
//       head: "Autonomous Decision Making",
//       desc: "Our agents make intelligent decisions based on your goals and constraints without constant supervision.",
//       icon:  <AiOutlineRadarChart />
//     },
//     {
//       head: "Complex Workflow Automation",
//       desc: "Automate multi-step processes that require judgment, adaptation, and coordination between systems.",
//       icon:<AiOutlineRuby />,
//     },
//     {
//       head: "Multi-Agent Collaboration",
//       desc: "Deploy teams of specialized agents that work together to solve complex problems.",
//       icon:<GrMultiple />,
//     },
//     {
//       head: "Secure & Compliant",
//       desc: "Enterprise-grade security with fine-grained permissions and audit logs for all agent actions.",
//       icon:<GrSecure />
//     },
//     {
//       head: "Rapid Integration",
//       desc: "Connect to your existing tools and data sources in minutes with our extensive API library.",
//       icon:<AiFillRocket />
//     },
//     {
//       head: "Customizable Agents",
//       desc: "Build and customize agents with our intuitive interface or advanced programming options.",
//       icon:<RiContractLeftRightFill />,
//     },
//   ],
// };




// import { FaRobot, FaCogs, FaUsers, FaShieldAlt, FaPlug, FaSlidersH } from "react-icons/fa";

export const AIFeature = {
  head: "Powerful Agentic AI Features",
  desc: "Our platform provides everything you need to build, deploy, and manage intelligent AI agents that get work done.",

  cards: [
    {
      head: "Autonomous Decision Making",
      desc: "Our agents make intelligent decisions based on your goals and constraints without constant supervision.",
      icon: <FaRobot/>,
    },
    {
      head: "Complex Workflow Automation",
      desc: "Automate multi-step processes that require judgment, adaptation, and coordination between systems.",
      icon: <FaCogs/>,
    },
    {
      head: "Multi-Agent Collaboration",
      desc: "Deploy teams of specialized agents that work together to solve complex problems.",
      icon: <FaUsers/>,
    },
    {
      head: "Secure & Compliant",
      desc: "Enterprise-grade security with fine-grained permissions and audit logs for all agent actions.",
      icon: <FaShieldAlt/>,
    },
    {
      head: "Rapid Integration",
      desc: "Connect to your existing tools and data sources in minutes with our extensive API library.",
      icon: <FaPlug/>,
    },
    {
      head: "Customizable Agents",
      desc: "Build and customize agents with our intuitive interface or advanced programming options.",
      icon: <FaSlidersH/>,
    },
  ],
};