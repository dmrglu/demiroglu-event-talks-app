const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Mock data for talks
const talks = [
  {
    id: 1,
    title: "Agentic AI Implications in Business",
    speakers: ["Dr. Sarah Chen", "Michael Scott"],
    categories: ["AI", "Business Strategy", "Automation"],
    startTime: "10:00 AM",
    endTime: "11:00 AM",
    duration: "1 hour",
    description: "Exploring how autonomous agents are reshaping decision-making and operational efficiency in modern enterprises."
  },
  {
    id: 2,
    title: "The Future of Distributed Databases",
    speakers: ["Elena Rodriguez"],
    categories: ["Databases", "Cloud Native"],
    startTime: "11:10 AM",
    endTime: "12:10 PM",
    duration: "1 hour",
    description: "A deep dive into the next generation of globally distributed, multi-region database architectures."
  },
  {
    id: 3,
    title: "Securing the Modern Software Supply Chain",
    speakers: ["Kevin Mitnick Jr.", "Alice Wong"],
    categories: ["Security", "DevOps"],
    startTime: "12:20 PM",
    endTime: "01:20 PM",
    duration: "1 hour",
    description: "Practical strategies for mitigating risks in open-source dependencies and CI/CD pipelines."
  },
  {
    id: 4,
    title: "Rust for Large-Scale Backend Systems",
    speakers: ["James Gosling III"],
    categories: ["Rust", "Backend", "Performance"],
    startTime: "02:20 PM",
    endTime: "03:20 PM",
    duration: "1 hour",
    description: "Why and how major tech companies are migrating performance-critical services to Rust."
  },
  {
    id: 5,
    title: "Quantum Computing: From Theory to Reality",
    speakers: ["Dr. Richard Feynman IV"],
    categories: ["Quantum", "Next-Gen Tech"],
    startTime: "03:30 PM",
    endTime: "04:30 PM",
    duration: "1 hour",
    description: "An overview of current quantum hardware capabilities and their potential impact on cryptography and simulation."
  },
  {
    id: 6,
    title: "Advanced Web Performance Optimization",
    speakers: ["Monica Geller", "Chandler Bing"],
    categories: ["Frontend", "Performance", "Web"],
    startTime: "04:40 PM",
    endTime: "05:40 PM",
    duration: "1 hour",
    description: "Mastering Core Web Vitals, speculative loading, and the latest browser APIs for lightning-fast experiences."
  }
];

// API endpoint for talks
app.get('/api/talks', (req, res) => {
  res.json(talks);
});

// Route for the landing page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
