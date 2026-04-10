
import Image1 from '../assets/image1.png'
import Image2 from '../assets/image2.png'
import Image3 from '../assets/image3.png'
import Image4 from '../assets/image4.png'
import Image5 from '../assets/image5.png'
import Image6 from '../assets/image6.png'
import Testi1 from '../assets/testi1.png'
import Testi2 from '../assets/testi2.png'
import Testi3 from '../assets/testi3.png'



import { 
  FaRobot, 
  FaCogs, 
  FaUsers, 
  FaShieldAlt, 
  FaPlug, 
  FaSlidersH,
  FaChartLine,
  FaDatabase,
  FaCloud,
  FaLock,
  FaBolt,
  FaGlobe,
  FaBrain,
  FaSyncAlt,
  FaCode,
 
  FaRocket, 
  FaHospital, 
  FaUniversity, 
  FaIndustry, 
  FaGlobeAsia
} from "react-icons/fa";



// the data is the heroData 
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


// this is the AiFeature in data

export const AIFeature = {
  head: "Powerful Agentic AI Features",
  desc: "Our platform provides everything you need to build, deploy, and manage intelligent AI agents that get work done.",

  cards: [
    {
      head: "Autonomous Decision Making",
      desc: "Our agents make intelligent decisions based on your goals and constraints without constant supervision.",
      icon: FaRobot,
      link:"/auto"
    },
    {
      head: "Complex Workflow Automation",
      desc: "Automate multi-step processes that require judgment, adaptation, and coordination between systems.",
      icon: FaCogs,
      link:"/complex"
    },
    {
      head: "Multi-Agent Collaboration",
      desc: "Deploy teams of specialized agents that work together to solve complex problems.",
      icon: FaUsers,
      link:"/multiagent",
    },
    {
      head: "Secure & Compliant",
      desc: "Enterprise-grade security with fine-grained permissions and audit logs for all agent actions.",
      icon: FaShieldAlt,
      link:"/securecomplent",
    },
    {
      head: "Rapid Integration",
      desc: "Connect to your existing tools and data sources in minutes with our extensive API library.",
      icon: FaPlug,
      link:"/rapid"
    },
    {
      head: "Customizable Agents",
      desc: "Build and customize agents with our intuitive interface or advanced programming options.",
      icon: FaSlidersH,
      link:"/customaizable",
    },
  ],
};

//  this is the data to use cases 
export const useCaseData = [
  {
    title: "Customer Service",
    desc: "Our AI agents handle customer inquiries 24/7, resolving issues and escalating when necessary. They learn from each interaction to continuously improve service quality.",
    benefits: [
      "24/7 availability with no wait times",
      "Consistent quality across all interactions",
      "Seamless escalation to human agents when needed",
      "Multilingual support without additional cost",
      
    ],

    image: Image1,
  },
  {
    title: "Sales Automation",
    desc: "Agents qualify leads, follow up with prospects, and guide customers through the sales process, increasing conversion rates while reducing sales team workload.",
    benefits: [
      "Automated lead qualification and scoring",
      "Personalized follow-ups at scale",
      "Intelligent product recommendations",
      "Detailed analytics on customer interactions",
    ],
    image:Image2,
  },
  {
    title: "Data Analysis",
    desc: "Our agents analyze large datasets, identify trends, and generate actionable insights, helping you make data-driven decisions faster than ever before.",
    benefits: [
      "Automated report generation and distribution",
      "Anomaly detection and proactive alerts",
      "Natural language queries for complex data",
      "Visualization recommendations based on data type",
    ],
    image: Image3,
  },
  {
    title: "HR & Recruitment",
    desc: "Streamline your hiring process with agents that screen resumes, schedule interviews, and answer candidate questions, ensuring a smooth experience for all parties.",
    benefits: [
      "Unbiased initial candidate screening",
      "Automated interview scheduling",
      "Candidate FAQ handling",
      "Onboarding process automation",
    ],
    image: Image4,
  },
  {
    title: "Legal Document Review",
    desc: "Agents review contracts and legal documents, flagging potential issues and summarizing key points, saving your legal team valuable time.",
    benefits: [
      "Rapid contract review and comparison",
      "Identification of non-standard clauses",
      "Compliance checking against regulations",
      "Plain language summaries of complex documents",
    ],
    image: Image5,
  },
  {
    title: "Operations Management",
    desc: "Optimize your operations with agents that monitor processes, predict maintenance needs, and coordinate resources across departments.",
    benefits: [
      "Predictive maintenance scheduling",
      "Inventory optimization",
      "Supply chain disruption detection",
      "Cross-department resource coordination",
    ],
    image: Image6,
  },
];



export const testimonialsData = {
   
    head:"What Our Customers Say",
   desc:"Discover how businesses are achieving remarkable results with our agentic AI platform.",
 cards:[
  {
    text: "AgentAI has transformed how we handle customer support. Our response times dropped by 80% while customer satisfaction increased by 25%.",
    name: "Sarah Johnson",
    role: "Customer Success Director",
    company: "TechCorp Inc.",
    image: Testi1,
  },
  {
    text: "The sales automation agents have been game-changing for our team. We've seen a 40% increase in qualified leads and our sales cycle has shortened significantly.",
    name: "Rahul Sharma",
    role: "Sales Manager",
    company: "GrowthX",
    image: Testi2,
  },
  {
    text: "Our legal team now reviews contracts in minutes instead of hours. The accuracy and consistency of the AI agents have exceeded our expectations.",
    name: "Anita Verma",
    role: "Data Analyst",
    company: "DataFlow",
    image:Testi3,
  },
]
};


export const pricingData = {
  head: "Pricing Plans",
  desc: "Choose the perfect plan for your needs",

  plans: [
    {
      name: "Starter",
      desc: "Perfect for individuals and small projects",
      monthly: 24.17,
      yearly: 290,
      button: "Start Free Trial",
      highlight: false,
      features: [
        "2 AI agents",
        "100 agent runs per month",
        "Basic integrations",
        "Email support",
        "7-day history",
      ],
    },
    {
      name: "Professional",
      desc: "Ideal for growing teams and businesses",
      monthly: 82.5,
      yearly: 990,
      button: "Start Free Trial",
      highlight: true,
      badge: "Most Popular",
      features: [
        "10 AI agents",
        "1,000 agent runs per month",
        "Advanced integrations",
        "Priority support",
        "30-day history",
        "Custom agent training",
        "Team collaboration",
      ],
    },
    {
      name: "Enterprise",
      desc: "For organizations with advanced needs",
      monthly: null,
      yearly: null,
      custom: true,
      button: "Contact Sales",
      highlight: false,
      features: [
        "Unlimited AI agents",
        "Custom agent runs",
        "All integrations",
        "Dedicated support",
        "Unlimited history",
        "Custom agent training",
        "Advanced security",
      ],
    },
  ],
};


export const featuresData = {
  head: "Powerful AI Features for Modern Businesses",
  desc: "Our platform empowers teams with intelligent automation, seamless integrations, and enterprise-grade performance to scale faster and smarter.",

  cards: [
    {
      id: 1,
      head: "Autonomous AI Agents",
      desc: "Deploy intelligent agents that can make decisions, execute tasks, and continuously learn from data.",
      icon: FaRobot,
      link:"/auto",
    },
    {
      id: 2,
      head: "Workflow Automation",
      desc: "Automate complex multi-step workflows across different tools and platforms effortlessly.",
      icon: FaCogs,
      link:"/complex"
    },
    {
      id: 3,
      head: "Multi-Agent Collaboration",
      desc: "Enable multiple AI agents to collaborate and solve complex business problems together.",
      icon: FaUsers,
      link:"/multiagent",
    },
    {
      id: 4,
      head: "Enterprise Security",
      desc: "Advanced security with encryption, role-based access, and compliance monitoring.",
      icon: FaShieldAlt,
      link:"/securecomplent",
    },
    {
      id: 5,
      head: "Seamless Integrations",
      desc: "Connect your AI agents with APIs, databases, and third-party services in minutes.",
      icon: FaPlug,
      link:"/rapid",
    },
    {
      id: 6,
      head: "Custom AI Models",
      desc: "Build and customize AI models tailored to your business needs.",
      icon: FaSlidersH,
      link:"/customaizable"
    },
    {
      id: 7,
      head: "Real-time Analytics",
      desc: "Track performance and insights with real-time dashboards and AI-driven reports.",
      icon: FaChartLine,
      link:"/realtime"
    },
    {
      id: 8,
      head: "Smart Data Processing",
      desc: "Handle large-scale structured and unstructured data with high efficiency.",
      icon: FaDatabase,
      link:"/smartdata"
    },
    {
      id: 9,
      head: "Cloud Scalability",
      desc: "Scale your applications globally with cloud-native infrastructure.",
      icon: FaCloud,
      link:"/cloudscalability"
    },
   
  ],
};


export const advancedUseCases = {
  head: "Transforming Industries with AI Agents",
  desc: "Explore how our intelligent AI platform is reshaping industries by automating complex workflows and enabling smarter decisions.",

  cases: [
    {
      id: 1,
      title: "AI-Powered Decision Intelligence",
      desc: "Leverage predictive analytics and AI-driven insights to make faster and smarter business decisions in real-time.",
      icon: FaBrain,
      highlight: "Boost Productivity",
      link:"/ai-powered"
    },
    {
      id: 2,
      title: "Startup Growth Acceleration",
      desc: "Automate operations, marketing, and customer handling to scale startups rapidly with minimal human effort.",
      icon: FaRocket,
      highlight: "Scale Faster",
      link:"/growth"
    },
    {
      id: 3,
      title: "Healthcare Automation",
      desc: "AI agents assist in patient data analysis, appointment scheduling, and diagnostics support for better healthcare services.",
      icon: FaHospital,
      highlight: "Save Lives",
      link:"/healthcare"
    },
    {
      id: 4,
      title: "Smart Education Systems",
      desc: "Personalized learning experiences and automated evaluation systems for modern digital education.",
      icon: FaUniversity,
      highlight: "Learn Better",
      link:"/education"
    },
    {
      id: 5,
      title: "Industrial Process Optimization",
      desc: "Automate manufacturing workflows and predictive maintenance using AI-powered monitoring systems.",
      icon: FaIndustry,
      highlight: "Reduce Costs",
      link:"/industry-optimize"
    },
    {
      id: 6,
      title: "Global Business Automation",
      desc: "Operate and manage global teams with AI agents handling communication, reporting, and operations.",
      icon: FaGlobeAsia,
      highlight: "Work Globally",
      link:"/global-business"
    },
  ],
};

export const PricingData = {
  head: "Flexible Pricing for Every Stage",
  desc: "Pay only for what you use. Scale your AI power as your business grows.",

  plans: [
    {
      id: 1,
      name: "Explorer ",
      price: "Free",
      desc: "Perfect for students and beginners exploring AI.",
      highlight: "Start Free",
      link:"/explorer",
      features: [
        "Access to basic AI agents",
        "100 tasks per month",
        "Community support",
        "Basic analytics",
      ],
      cta: "Start Free",
      theme: "border-gray-300",
    },
    {
      id: 2,
      name: "Builder ",
      price: "₹19 / month",
      desc: "For developers building real-world AI applications.",
      highlight: "Most Loved ",
      link:"/builder",
      features: [
        "Unlimited AI workflows",
        "API access",
        "Real-time automation",
        "Priority support",
        "Advanced analytics",
      ],
      cta: "Get Started",
      theme: "border-indigo-600 scale-105",
    },
    {
      id: 3,
      name: "Growth ",
      price: "₹79 / month",
      desc: "For startups scaling operations with AI.",
      highlight: "Best Value ",
      link:"/growth-price",
      features: [
        "Multi-agent collaboration",
        "Team access (5 members)",
        "Custom integrations",
        "Workflow optimization",
      ],
      cta: "Upgrade Now",
      theme: "border-purple-600",
    },
    {
      id: 4,
      name: "Enterprise ",
      price: "Custom",
      desc: "For large organizations with advanced needs.",
      highlight: "Contact Us",
      link:"/enterprise",
      features: [
        "Unlimited agents",
        "Dedicated support",
        "Custom AI models",
        "Enterprise security",
        "On-premise deployment",
      ],
      cta: "Contact Sales",
      theme: "border-black",
    },
  ],
};


export const TestimonialsData = {
  head: "Trusted by Teams Worldwide",
  desc: "See how companies are transforming their workflows with our AI platform.",

  cards: [
    {
      id: 1,
      text: "AgentAI completely transformed our customer support system. We reduced response time by 80% and improved satisfaction significantly.",
      name: "Sarah Johnson",
      role: "Customer Success Director",
      company: "TechCorp Inc.",
      image: Image1,
      rating: 5,
      impact: " 80% Response Time",
    },
    {
      id: 2,
      text: "The automation workflows helped us scale operations without hiring additional staff. It's like having a digital workforce.",
      name: "Rahul Sharma",
      role: "Operations Manager",
      company: "GrowthX",
      image: Image2,
      rating: 5,
      impact: " 3x Productivity",
    },
    {
      id: 3,
      text: "We integrated AI agents into our analytics pipeline and the insights we get now are incredibly fast and accurate.",
      name: "Anita Verma",
      role: "Data Analyst",
      company: "DataFlow",
      image: Image3,
      rating: 4,
      impact: " Real-time Insights",
    },
    {
      id: 4,
      text: "Our sales team saw a huge boost in conversions thanks to AI-driven lead generation and follow-ups.",
      name: "David Lee",
      role: "Sales Head",
      company: "SalesPro",
      image: Image4,
      rating: 5,
      impact: " 40% Conversions",
    },
  ],
};


export const startBuild = {
  head:"Start Building Your AI Agent",
  desc:"Create, customize and deploy your AI agent in minutes.",
  title:"This is the content of the feature on the AI Agent Auto Generate",
  data:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur sed repellendus pariatur architecto inventore voluptas at vel incidunt soluta accusamus! Expedita dolor accusamus corporis "

}

export const watchDemo = {
  head:"Start To Watch Demo Video",
  desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur sed repellendus pariatur architecto inventore voluptas at vel incidunt soluta accusamus! Expedita dolor accusamus corporis reiciendis consectetur enim modi ipsam excepturi quibusdam veritatis veniam perspiciatis laborum pariatur perferendis nobis deserunt architecto at cupiditate soluta omnis eos, nemo qui suscipit doloremque."
}   


export const autonomous = {
  head: "Autonomous Decision Making",
  desc: "Autonomous Decision Making enables machines and systems to make intelligent choices on their own using artificial intelligence and real-time data, without the need for constant human control.",
  uses: [
    {
      head: "How It Works",
      title:
        "It uses machine learning algorithms and data analysis to understand patterns, evaluate situations, and take quick actions based on available information.",
    },
    {
      head: "Key Benefits",
      list: [
        "Faster and real-time decisions",
        "Reduced human errors",
        "Increased efficiency",
        "Ability to handle complex tasks",
      ],
    },
  ],
};


export const complex = {
  head:"Complex Workflow Automation",
  desc:"Streamlines intricate business processes by intelligently linking tasks, systems, and people, minimizing manual effort while boosting accuracy and speed.",
  uses:[
    {
      head:"How It Works",
      title:"Automates multi-step workflows using smart rules and AI-driven triggers, ensuring tasks flow seamlessly across platforms.",
    },
    {
      head:"Key Advantages",
      list1:[
        "Accelerated decision-making",
        "Elimination of repetitive manual tasks",
        "Improved compliance and traceability",
        "Smarter resource allocation",
      ],
    },
    {
      head:"Application",
      list2:[
        "Automated invoice approvals in finance",
        "Seamless IT ticket management",
        "Dynamic customer service routing",
        "HR onboarding and employee lifecycle management",
      ]
    }
  ]
}

export const multiAgent ={
  head: "Multi-Agent Collaboration",
  desc:"Empowers multiple intelligent agents to communicate, coordinate, and execute complex tasks seamlessly, minimizing human intervention and maximizing efficiency.",
  multi:[
    {
      head:"Machine",
      title:"Agents share data in real-time, make joint decisions, and dynamically adapt their actions based on the environment and other agents behavior."
    },
    {
      head:"Benefits",
      list:[
        "Optimized parallel task execution",
        "Reduced operational conflicts",
        "Smarter coordination in changing scenarios",
        "Scalable collaboration across systems"
      ],
    },

  ],
}


export const secure = {
    head:"Secure & Compliant",
    title:"We prioritize the security and compliance of your data at every level. Our systems are designed to protect sensitive information from unauthorized access, ensuring a safe and reliable environment.",

    data: "We strictly follow industry standards and global regulations such as GDPR and ISO/IEC 27001 to maintain transparency, privacy, and trust.",
    
   desc:" From advanced encryption to continuous monitoring, we ensure that your data remains protected while meeting all legal and regulatory requirements."
  }

  export const rapid={
    head:"Rapid Integration",
    title:"Our solutions are designed for quick and seamless integration with your existing systems. With minimal setup time and easy-to-use interfaces, you can start operating without delays or disruptions.We ensure smooth connectivity across platforms, enabling faster deployment and improved efficiency. Whether it's APIs, third-party tools, or custom systems, our integration process is built to be flexible, scalable, and hassle-free."
  }


  export const custom= {
    head:"Customizable Agents",
    title:"Our intelligent agents are fully customizable to fit your unique business needs. From workflows to responses, you can tailor every aspect to match your processes and goals. Easily adapt agents to different use cases, integrate them with your systems, and scale as your business grows. Whether you need automation, customer support, or task management, our agents are built to work your way."
  }

  export const realTime = {
    head:"Real-time Analytics",
    title:"Gain instant insights with powerful real-time analytics. Monitor data as it happens, track performance, and make informed decisions without delays. Our system processes and visualizes data continuously, helping you identify trends, detect issues, and respond quickly to changing conditions. Stay ahead with accurate, up-to-the-minute information that drives smarter actions."

  }

  export const Smartdata= {
    head:"Smart Data Processing",
    title:"Transform raw data into meaningful insights with intelligent data processing. Our system automatically organizes, filters, and analyzes data to deliver accurate and actionable results. With advanced algorithms and automation, we reduce manual effort while improving speed and efficiency. Whether handling large datasets or real-time streams, our solution ensures reliable and optimized performance."
  }

  export const CloudScal ={
    head:"Cloud Scalability",
    title:"Scale your infrastructure effortlessly with our cloud-powered solutions. Easily handle growing workloads and traffic without compromising performance or reliability. Our platform adapts to your business needs in real time, allowing you to expand or reduce resources as required. This ensures optimal efficiency, cost-effectiveness, and uninterrupted service at all times."
  }


  export const AIpowered= {
    head:"AI-Powered Decision Intelligence",
    title:"Make smarter, faster decisions with the power of AI-driven insights. Our intelligent system analyzes data, identifies patterns, and provides actionable recommendations in real time. By combining advanced analytics with machine learning, we help you reduce uncertainty, optimize operations, and uncover new opportunities. Stay ahead with data-backed decisions that drive growth and efficiency."
  }


  export const growth ={

    head:"Startup Growth Acceleration",
    title:"Accelerate your startup's growth with smart, scalable solutions designed for rapid success. We help you move from idea to impact faster with the right tools, technology, and insights. Our platform supports early-stage and growing businesses by streamlining operations, improving efficiency, and enabling data-driven decisions. Scale confidently while focusing on innovation and customer value."
  }

  export const health = {
    head:"Healthcare Automation",
    title:"Streamline healthcare operations with intelligent automation solutions designed to improve efficiency and patient care. From scheduling to data management, our system reduces manual workload and enhances accuracy. By automating routine processes, healthcare providers can focus more on patients and less on administrative tasks. Our solution ensures faster workflows, better coordination, and improved service delivery."
  }

  export const smartEduc = {
   head:"Smart Education Systems",
   title:"Enhance learning experiences with intelligent and adaptive education solutions. Our smart systems personalize learning paths, improve engagement, and support both students and educators. By integrating AI-driven tools and digital platforms, we make education more interactive, efficient, and accessible. From automated assessments to real-time progress tracking, we help institutions deliver better outcomes."

  }

  export const industrial = {
    head:"Industrial Process Optimization",
    title:"Improve efficiency and productivity with intelligent industrial process optimization. Our solutions help streamline operations, reduce waste, and enhance overall performance across manufacturing and production systems. By leveraging data-driven insights and automation, we identify bottlenecks and optimize workflows in real time. This results in lower operational costs, higher output quality, and improved resource utilization."
  }

  export const globalbusiness ={
    head:"Global Business Automation",
    title:"Streamline and scale your operations worldwide with intelligent business automation solutions. We help organizations automate repetitive tasks, unify workflows, and improve efficiency across global teams. Our platform enables seamless coordination, real-time data access, and standardized processes across different regions. This ensures faster execution, reduced operational costs, and consistent business performance everywhere you operate."
  }



  export const explorer = {
    head: "Start Your AI Journey with Explorer",
    intro:
      "Explorer plan beginners ke liye hai jo AI aur automation ko samajhna chahte hain.",
  
    sections: [
      {
        title: "What You Get",
        list: [
          "Basic AI agents access",
          "Limited 100 tasks/month",
          "Simple analytics dashboard",
          "Community support",
          "Ready-made templates",
        ],
      },
      {
        title: "Use Cases",
        list: [
          "Learning AI basics",
          "Small experiments",
          "Personal productivity tools",
        ],
      },
    ],
  };




  export const builder ={
    head:"Build Powerful AI Applications with Builder Plan",
    intro:"Developers ke liye jo real AI products banana chahte hain.",
    sections :[
      {
        title:"What You Get",
        list:[
          "Full API access",
          "Unlimited AI workflows",
          "Real-time automation",
          "Advanced analytics",
          "Priority support",
        ]
      },

      {
        title:"Use Cases",
        list:[
          "SaaS development",
          "Automation tools",
          "AI integrations",
        ]
      }
    ]
  }


  export const growt ={
   head:"Scale Your Startup with AI Automation",
   intro:"Startups aur teams ke liye jo fast grow karna chahte hain.",
   sections:[
    {
      title:"What You Get",
      list:[
       "Multi-agent system",
       "Team access (up to 5 members)",
       "Custom integrations (CRM, APIs)",
       "Workflow optimization",
       "Performance tracking"
      ]
    },
    {
      title:"Use Cases",
      list:[
        "Business scaling",
       " Team automation",
        "Customer operations",
      ]
    }
   ]
  }


  export const enterprise ={
    head:"Enterprise AI Solutions for Large Businesses",
    intro:"Large organizations ke liye secure aur custom AI systems.",
    sections:[
     {
       title:"What You Get",
       list:[
        "Unlimited agents",
        "Dedicated support manager",
        "Custom AI models",
        "On-premise deployment",
        "Enterprise-grade security"
       ]
     },
     {
       title:"Security Section",
       list:[
         "Data encryption",
        " Role-based access",
         "Compliance support",
       ]
     }
    ]
   }