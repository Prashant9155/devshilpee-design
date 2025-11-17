import StudioAbout from "./StudioAbout";

const aboutData = {
  designStatement: `Design, to us, is more than form — it’s feeling, flow, and functionality.
At Dev Shilpee, we approach every project as a conversation between architecture, nature, and lifestyle.`,

  founderDesk: {
    text: `Dev Shilpee was founded with a singular belief — that architecture should create experiences, not just enclosures.
Every project is an opportunity to balance emotion with precision — crafting environments that inspire, nurture, and evolve with time.`,
    image: "/images/founder.jpg",
    signature: "Smriti Richa",
  },

  journey: `Our story began in Delhi, where Dev Shilpee was founded as a boutique architecture and interior-design studio driven by passion, precision, and purpose.`,

  values: [
    {
      title: "Craftsmanship",
      text: 
      "Every detail matters. At Dev Shilpee, we take pride in the precision and artistry that define our designs. Each project—whether a luxury residence or a commercial space—is crafted with care, creativity, and a deep respect for materiality.",
    },
    {
      title: "Sustainability",
      text: "We believe good design should serve both people and the planet. Our team integrates sustainable materials, energy-efficient solutions, and climate-responsive architecture to create spaces that endure responsibly. ",
    },
    {
      title: "Empowerment",
      text: "Collaboration fuels our process. We empower clients to take part in their design journey, ensuring that every space reflects their lifestyle, aspirations, and individuality. ",
    },
    {
      title:"Integrity: ",
      text:"Transparency and honesty are the cornerstones of our studio. From concept to completion, we maintain open communication and an ethical approach in every project we undertake. Community: Rooted in Delhi NCR and Bihar, we are deeply committed to uplifting local talent and fostering architectural innovation in emerging regions—especially through our flagship office in Purnea."
    },
     {
      title:"Community: ",
      text:"Rooted in Delhi NCR and Bihar, we are deeply committed to uplifting local talent and fostering architectural innovation in emerging regions—especially through our flagship office in Purnea."
    },
    
  ],

  promise: `We promise to deliver designs that inspire, spaces that endure, and experiences that resonate.`,
};

export default function About() {
  return <StudioAbout data={aboutData} />;
}
