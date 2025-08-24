import adrig from './Adrig_logo.png';
import Aws from './AWS.png';
import azure from './Azure.png';
import datadrone from './DataDrone.png';
import gcp from './GCP.png';
import elan from './ElanEnterprises.png';
import gen_ai from './Gen_AI.png';
import gpt from './GPT_Insight.png';
import llm from './LLM_Insight.469ce89c.png';
import Home from './Homepage.png';
import automatedpayroll from './automatedpayroll.png';
import automation from './automation.png';
import installation  from './installation.png';
import monitoring from './monitoring.png';
import facialrestoration from './facialrestoration.png';
import realtimesurvillence from './realtimesurvillence.png';
import lifco from './LifcoBooks.png';
import motiondeblur from './motiondeblur.png';
import exposurecorrection from './exposurecorrection.png';
import facialrecognition from './facialrecognition.png';
import denoising from './denoising.png';
import disease from './diseasedetection.png';
import accuracy from './accuracyrate.png';
import patienceassistance from './patientassistance.png';
import right_arrow_white from './right-arrow-white.png';
import survillence from './survillence.png';
import forensicanalysis from './forensicanalysis.png';
import criminalidentification from './criminalidentification.png';
import { Sparkles, ClipboardList, Cog, Factory, UserCog } from "lucide-react";
import { Cpu, Brain, Cloud, Users, Bot, Terminal, CircuitBoard,AppWindowMac} from "lucide-react";
import { Database, BrainCircuit, Code2, MessageSquareText, Boxes,Globe2, SquareChartGantt} from "lucide-react";
import { Rocket, MonitorSmartphone, HeartPulse, Landmark, ShoppingCart, Truck, BookUser, HandCoins } from "lucide-react";
export const assets ={
    right_arrow_white,
    adrig,gen_ai,gpt,llm,Home, disease,patienceassistance,accuracy,denoising,
    facialrestoration,exposurecorrection,motiondeblur,survillence,forensicanalysis,criminalidentification,
    installation,monitoring,automation,automatedpayroll,realtimesurvillence,facialrecognition
};

export const products = [
  { icon: <Sparkles className="w-12 h-12 text-white" />, title: "Eyeq", link:"/ai-products/Eyeq" },
  { icon: <ClipboardList className="w-12 h-12 text-white" />, title: "Predicis", link:"/ai-products/Predicis" },
  { icon: <Cog className="w-12 h-12 text-white" />, title: "Computer Vision ERP", link:"/ai-products/Computer_Vision" },
];

export const categories={
    "Generative AI": [
        { icon: Cpu, title: "Generative AI Development" },
      { icon: CircuitBoard, title: "Generative AI Integration Services" },
      { icon: Cloud, title: "Generative AI Consulting Company" },
      { icon: Brain, title: "Hire Generative AI Engineers" },
      { icon: Bot, title: "AI Agent Development" },
      { icon: Cpu, title: "AI Copilot Development" },
      { icon: Terminal, title: "Hire Prompt Engineers" },
      { icon: CircuitBoard, title: "Adaptive AI Development Company" },
    ],
    "Artificial Intelligence & ML": [
      { icon: Brain, title: "Machine Learning Solutions" },
      { icon: Cpu, title: "AI Model Development" },
    ],
    "Software Development": [
      { icon: Terminal, title: "Custom App Development" },
      { icon: Users, title: "Hire Developers" },
    ],
    "Game Development": [
      { icon: Cpu, title: "Unity Game Development" },
      { icon: Brain, title: "AI in Gaming" },
    ],
    "Talent Acquisition": [
      { icon: Users, title: "Hire Engineers" },
    ],
    "Internet of Things (IoT)": [
      { icon: Cpu, title: "IoT Platform Development" },
      { icon: Brain, title: "AI in IoT" },
    ],
    
};

export const tech=[Aws,azure,gcp,lifco,datadrone,elan];


export const services =[
  {id:'72+',name:'AI Developers'},
  {id:'18+',name:'Software Product Delivered'},
  {id:'22+',name:'AI Solutions'},
  {id:'15+',name:'Total Years of Experience'}
];


export const details = [
  {icon: BrainCircuit,
   title:"AI Strategy Consulting",
   description:"We conduct a thorough evaluation of your current abilities, industry trends, and the competitive environment to develop AI strategies customized to your specific requirements. Whether you are a new business looking to leverage the power of AI or an established organization seeking to improve your AI capabilities, our consulting services enable you to maximize the potential of AI and maintain a competitive edge in the ever-evolving business world."
  },
  {
    icon:Bot, 
    title:"AI-powered App Development",
    description:"We specialize in creating AI solutions that provide measurable benefits across various industries, ranging from natural language processing and computer vision applications to predictive analytics and recommendation systems. By seamlessly incorporating these solutions into your workflows, we guarantee a smooth transition that improves operational efficiency, facilitates better decision-making, and drives business growth."
  },
  {
    icon: Database,
    title:"Data Engineering",
    description:"Our data engineering capabilities cover the complete data life cycle, from acquiring and cleaning the data to organizing and enhancing it. By emphasizing data mining, analysis, annotation, and labeling, we establish the groundwork for building strong AI models. Utilizing cutting-edge methods and technologies, we make certain that your data is optimized for machine learning, allowing for precise and dependable model training."
  },
  {
    icon:Code2, 
    title:"Software Design and Development", 
    description:"Our team works closely with you to create top-notch, personalized software that prioritizes functionality, scalability, and user-friendliness. We can provide enterprise software to streamline workflows and optimize processes, web applications for e-commerce, content management, and customer service, as well as mobile apps for both iOS and Android devices. No matter your software needs, we have the expertise to meet them."
  },
   {
    icon:BrainCircuit, 
    title:"Machine Learning Model Development", 
    description:"Leveraging our extensive expertise in machine learning, deep learning, and data engineering, we develop resilient ML models customized to accommodate a wide range of applications across various sectors, including finance, healthcare, and e-commerce. Our team will work closely with you to comprehend your distinct challenges and goals, whether constructing models from the ground up or refining existing ones, guaranteeing the provision of outstanding outcomes."
  },
   {
    icon:Bot, 
    title:"AI Agents Development", 
    description:"We develop sophisticated AI agents using cutting-edge tools like crewAI and AutoGen Studio. These intelligent AI agents can handle a wide range of tasks, such as analysis, research, code generation, audits, and reviews. Our custom AI agent systems, built using premier models and comprehensive skill sets, can be designed as either a single-agent or a multi-agent solution to enhance productivity throughout your organization."
  },
   {
    icon:Globe2, 
    title:"Web3 Development", 
    description:"We develop a wide range of Web3 solutions, including decentralized finance platforms, decentralized autonomous organizations, non-fungible token marketplaces, and metaverse environments, as well as cryptocurrencies, digital wallets, and cross-chain bridges. Our goal is to empower businesses to succeed in the decentralized digital world. We strictly adhere to industry standards and regulatory frameworks, ensuring that the solutions we create meet the highest levels of security, scalability, and interoperability."
  },
   {
    icon:Boxes, 
    title:"Blockchain Development", 
    description:"We offer a comprehensive range of blockchain development services to meet the diverse needs of our clients. Our expertise spans various blockchain protocols, including Ethereum, Solana, Stellar, and Cosmos, enabling us to create compatible solutions that allow users to fully leverage the capabilities of their preferred blockchain platform. This includes designing smart contracts, developing custom decentralized applications (dApps), and seamlessly integrating blockchain technology into existing systems."
  },
   {
    icon: MessageSquareText, 
    title:"Software Consulting", 
    description:"Our software consulting services offer strategic direction and technical knowledge to assist organizations in navigating the intricacies of the ever-evolving tech industry. Our team works closely with your organization to analyze your existing systems and procedures, pinpoint areas requiring optimization and improvement, and develop tailored software solutions that align with your goals and objectives."
  }
];

export const solutions = [
  {
    icon:Landmark, 
    title:"Banking and Finance"
  },
  {
    icon:Factory, 
    title:"Manufacturing"
  },
  {
    icon:ShoppingCart, 
    title:"Retail and E-commerce"
  },
  {
    icon:Truck, 
    title:"Logistics and Supply Chain"
  },
  {
    icon:HeartPulse, 
    title:"Healthcare"
  },
  {
    icon:Cpu, 
    title:"Technology"
  },
  {
    icon:MonitorSmartphone, 
    title:"Consumer Electronics"
  },
  {
    icon:Rocket, 
    title:"Startups"
  }
];

export const model=[
  {icon: Users,
   title:"Dedicated Development Team",
   description:"Our developers leverage cutting-edge cognitive technologies to deliver high-quality services and tailored solutions to our clients."
  },
  {icon: UserCog,
   title:"Team Extension",
   description:"Our team extension model is designed to assist clients seeking to expand their teams with the precise expertise needed for their projects."
  },
  {icon: AppWindowMac,
   title:"Project-based Model",
   description:"Our project-oriented approach, supported by our team of software development specialists, is dedicated to fostering client collaboration and achieving specific project objectives."
  },
];

export const works=[
  {icon: BookUser,
   title:"Contact Us",
   description:"Fill out the contact form protected by NDA, book a calendar and schedule a Zoom Meeting with our experts."
  },
  {icon: MessageSquareText,
   title:"Get a Consultation",
   description:"Get on a call with our team to know the feasibility of your project idea."
  },
  {icon: HandCoins,
   title:"Get a Cost Estimate",
   description:"Based on the project requirements, we share a project proposal with budget and timeline estimates."
  },
  {icon: SquareChartGantt,
   title:"Project Kickoff",
   description:"Once the project is signed, we bring together a team from a range of disciplines to kick start your project."
  },
];

export const insight=[
  {
    image:assets.llm,
    title:"How to build a private LLM?",
    description:"Language models are the backbone of natural language processing (NLP) and have changed how we interact with language and technology."
  },
  {
    image:assets.gpt,
    title:"How to build a GPT model?",
    description:"GPT is the first generalized language model ever created in the history of natural language processing that can be used for various NLP tasks. Discover how to build a GPT model in this step-by-step guide."
  },
  {
    image:assets.gen_ai,
    title:"Generative AI: Use cases, applications, solutions and implementation",
    description:"Generative AI demonstrates versatile applications across diverse industries, leveraging its capacity to create novel content, simulate human behavior, and generate innovative outputs based on learned patterns."
  },
  
];

export const predicis =[
  {
    icon:assets.disease, 
    title:"Disease Detection",
    description:"Utilizes advanced computer vision to accurately detect more than 10 diseases, including pneumonia, COVID-19, breast cancer, and diabetic retinopathy."
  },
  {
    icon:assets.patienceassistance, 
    title:"Patient Assistance",
    description:"Integrates with a large language model (LLM) to guide and assist patients with next steps and treatment options after diagnosis."
  }
];

export const eyeq =[
  {
    image:assets.motiondeblur,
    title:"Motion Deblur",
    description:"Significantly reduce motion blur in images and videos for clearer analysis."
  },
  {
    image:assets.denoising,
    title:"Denoising",
    description:"Remove noise from images and videos to enhance visual clarity."
  },
  {
    image:assets.exposurecorrection,
    title:"Exposure Correction",
    description:"Adjust exposure levels to reveal more details in underexposed or overexposed images."
  },
  {
    image:assets.facialrestoration,
    title:"Facial Restoration",
    description:"Restore facial features for improved identification and analysis."
  }
];

export const eyeqfeature =[
  {
    image:assets.forensicanalysis,
    title:"Forensic Analysis",
    description:"Enhance forensic images and videos for better analysis and object recognition."
  },
  {
    image:assets.criminalidentification,
    title:"Criminal Identification",
    description:"Improve the quality of evidence to aid in criminal investigations."
  },
  {
    image:assets.survillence,
    title:"Surveillance Enhancement",
    description:"Enhance surveillance footage for clearer monitoring and identification."
  },
];


export const cvfeature=[
  {
    image: assets.facialrecognition,
    title:"Facial Recognition",
    description:"High-accuracy facial detection and recognition technology ensures reliable tracking of staff attendance and movements within the institution."
  },
  {
    image:assets.realtimesurvillence,
    title:"Real-time Surveillance",
    description:"Monitors staff entry and exit times, including half-day leaves, through a network of connected cameras, providing real-time updates to the ERP module."
  },
  {
    image:assets.automatedpayroll,
    title:"Automated Payroll",
    description:"Seamlessly integrates attendance data with payroll systems, automating salary calculations and other attendance-related processes."
  },
];

export const cvworks=[
  {
    image: assets.installation,
    title:"Step 1: Installation",
    description:"Set up the local server and connect it to the institution's cameras for comprehensive surveillance."
  },
  {
    image:assets.monitoring,
    title:"Step 2: Monitoring",
    description:"Continuously monitor staff movements, recording entry and exit times with high-accuracy facial recognition."
  },
  {
    image: assets.automation,
    title:"Step 3: Automation",
    description:"Automatically update the ERP module with attendance data, streamlining payroll and other administrative processes."
  },
];
