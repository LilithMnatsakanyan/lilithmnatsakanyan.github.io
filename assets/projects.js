// Single source of truth for projects (projects page, project pages, timeline).
// demo: "live" = works now, "soon" = planned interactive demo, null = repo only.
const GH = "https://github.com/LilithMnatsakanyan/";

window.PROJECTS = [
  {
    id: "mealpro", title: "MealPro: a multi-agent AI meal planner", year: "2026", sort: 2026.9,
    tags: ["Multi-agent", "NLP", "ML"],
    summary: "Meal planner in Armenian with four cooperating agents: an LLM preference parser, TF-IDF retrieval, a LightGBM ranker and a rule-based expert system.",
    repo: GH + "mealpro-multi-agent-meal-planner", demo: "live", demoUrl: "https://mealproam.lovable.app",
    page: "mealpro.html",
  },
  {
    id: "pm", title: "MealPro project plan: WBS, critical path, PERT and earned value", year: "2026", sort: 2026.85, tags: ["Project management"],
    summary: "A simulated five-month plan for MealPro: WBS, critical path, PERT, Gantt chart, budget, earned value and risks.",
    repo: GH + "mealpro-project-plan", demo: null,
  },
  {
    id: "decisions", title: "Decision-making methods: from decision criteria to a genetic algorithm", year: "2025–2026", sort: 2026.82, tags: ["Algorithms"],
    summary: "Six decision problems solved in Python: choosing under uncertainty, balancing conflicting goals, a stochastic game, equipment replacement, resource allocation and memory allocation.",
    repo: GH + "decision-making-methods", demo: null,
  },
  {
    id: "scentmind", title: "ScentMind: multi-agent perfume recommender with an expert system, k-NN and a local LLM", year: "2026", sort: 2026.3,
    tags: ["Multi-agent", "NLP"],
    summary: "Perfume recommender: a rule-based expert agent, a k-NN agent and a local LLM agent (Ollama) behind a Flask app.",
    repo: GH + "scentmind-multi-agent-perfume-recommender", demo: null,
  },
  {
    id: "ga", title: "Word-guessing game powered by a genetic algorithm", year: "2026", sort: 2026.25, tags: ["Algorithms"],
    summary: "A teaching game: a genetic algorithm evolves the word you think of, explaining selection, crossover and mutation as it goes.",
    repo: GH + "genetic-algorithm-word-guessing-game", demo: "live", demoUrl: "demos/genetic-algorithm.html",
    embed: "demos/genetic-algorithm.html",
  },
  {
    id: "pulmogen", title: "PulmoGen: synthetic chest X-rays with a conditional GAN (Bachelor's thesis)", year: "2026", sort: 2026.5,
    tags: ["Generative", "Computer vision"],
    summary: "Bachelor's thesis. A conditional GAN generates chest X-rays; a lung-segmentation U-Net trained only on the synthetic images reaches 99.6% of the IoU of one trained on real X-rays.",
    repo: GH + "pulmogen-synthetic-xrays-diploma", demo: "soon",
  },
  {
    id: "voice", title: "Emotional voice conversion with CycleGAN (neutral ↔ angry speech)", year: "2026", sort: 2026.4, tags: ["Generative", "Audio"],
    summary: "CycleGAN that converts speech between neutral and angry on mel-spectrograms, learned from non-parallel data, with 13 documented experiments.",
    repo: GH + "emotional-voice-conversion-cyclegan", demo: null,
  },
  {
    id: "nlp", title: "NLP coursework: from Naive Bayes and HMMs to BERT", year: "2025–2026", sort: 2026.1, tags: ["NLP"],
    summary: "Two semesters of NLP: Naive Bayes and HMMs, word embeddings, RNNs, seq2seq with attention, BERT.",
    repo: GH + "nlp-lab-assignments", demo: null,
  },
  {
    id: "mini", title: "Machine learning mini projects: CIFAR-10, house prices and Titanic", year: "2025–2026", sort: 2026.05, tags: ["ML"],
    summary: "CIFAR-10 transfer learning, house-price regression and Titanic survival.",
    repo: GH + "ml-mini-projects", demo: null,
  },
  {
    id: "sutton", title: "Reinforcement learning experiments from Sutton & Barto", year: "2025", sort: 2025.8, tags: ["Reinforcement learning"],
    summary: "22 experiments from the RL textbook, from bandits to eligibility traces, with the book's figures reproduced.",
    repo: GH + "reinforcement-learning-sutton-barto", demo: "soon",
  },
  {
    id: "tictactoe", title: "Tic-tac-toe agent trained with reinforcement learning", year: "2025", sort: 2025.75, tags: ["Reinforcement learning"],
    summary: "TD-learning agent trained by self-play. Moving first, it never loses to a random player: 991 wins and 9 draws in 1,000 games.",
    repo: GH + "tic-tac-toe-rl", demo: "soon",
  },
  {
    id: "cars", title: "Car model classification with transfer learning (196 classes)", year: "2025", sort: 2025.7,
    tags: ["Computer vision"],
    summary: "EfficientNet-B3 vs ResNet-50 fine-tuned on 196 car models; ResNet-50 reaches 79.1% top-1 and 95.6% top-5 accuracy, with calibration analysis.",
    repo: GH + "stanford-cars-classification", demo: "soon",
  },
  {
    id: "imdb", title: "Movie review sentiment analysis in a Chrome extension", year: "2025", sort: 2025.65, tags: ["NLP"],
    summary: "Sentiment classifier (89.65% test accuracy) served by a Flask API and used from a Chrome extension.",
    repo: GH + "imdb-sentiment-browser-extension", demo: "soon",
  },
  {
    id: "yolo", title: "Real-time object detection with YOLOv8 (PASCAL VOC)", year: "2025", sort: 2025.6, tags: ["Computer vision"],
    summary: "Object detection trained on PASCAL VOC, with a live webcam demo.",
    repo: GH + "yolov8-pascal-voc", demo: "soon",
  },
  {
    id: "algo", title: "Classic algorithms in Python: sorting, graphs and dynamic programming", year: "2024–2025", sort: 2025.1, tags: ["Algorithms"],
    summary: "Sorting, searching and strings, graphs and dynamic programming, and graph pathfinding.",
    repo: GH + "algorithms-graphs-dp", demo: null,
  },
];

// Career timeline: newest first. kind: now | edu | work | award | project (project rows come from PROJECTS).
// Items in [brackets] are waiting for details from Lilit.
window.MILESTONES = [
  { sort: 2027, kind: "now", title: "Data Scientist, LIGA INSURANCE", note: "since Sep 2025" },
  { sort: 2026.99, kind: "edu", title: "Master's in Artificial Intelligence Systems", note: "National Polytechnic University of Armenia · since Sep 2026" },
  { sort: 2026.8, kind: "award", title: "Certificate: Modern AI", note: "Cisco Networking Academy · Aug 2026" },
  { sort: 2026.7, kind: "mentor", title: "STEM mentor, FEMINNO Global", note: "Jun – Sep 2026 · my team's <a href=\"https://stemfuturex3.lovable.app/\">FutureX</a> won the Most Entrepreneurial award" },
  { sort: 2026.6, kind: "edu", title: "Bachelor's in Artificial Intelligence", note: "National Polytechnic University of Armenia · 2022 – 2026 · GPA 3.9 / 4.0" },
  { sort: 2026.55, kind: "award", title: "Bachelor's thesis", note: "graded 100/100" },
  { sort: 2025.97, kind: "award", title: "Certificate: Python Fundamentals", note: "EPAM Systems · Dec 2025" },
  { sort: 2026.985, kind: "edu", title: "AI student, Picsart Academy", note: "since Oct 2025" },
  { sort: 2025.8, kind: "award", title: "Certificate: The Elements of Data Science", note: "EPAM Systems · Oct 2025" },
  { sort: 2025.4, kind: "work", title: "Data Analyst, LIGA INSURANCE", note: "May – Sep 2025" },
  { sort: 2025.07, kind: "award", title: "Certificates: Advanced Python and Machine Learning", note: "SmartCode · Jan 2025" },
  { sort: 2025.05, kind: "award", title: "LIGA INSURANCE nominal scholarship", note: "Jan 2025" },
  { sort: 2024.9, kind: "mentor", title: "AI volunteer, Karapp", note: "Nov 2024 – Jan 2025" },
  { sort: 2024.4, kind: "work", title: "Junior Python Engineer, SmartCode", note: "internship · Nov 2023 – Jun 2024" },
  { sort: 2023.5, kind: "work", title: "Data Research Analyst, Melon AI", note: "internship · Jun – Nov 2023" },
  { sort: 2022.7, kind: "edu", title: "Started my Bachelor's in Artificial Intelligence" },
];
