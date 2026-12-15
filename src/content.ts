// Everything the site says lives in this file. Edit here; the components only read it.

export type Stage = {
  name: string; // short stage name shown in the pipeline
  what: string; // one or two plain sentences: what happens here
  detail?: string; // a real parameter or fact, shown in mono
};

export type Project = {
  id: string;
  name: string;
  line: string; // one-line description
  status: string;
  about: string;
  stack: string[];
  links: { label: string; href: string }[];
  stages: Stage[];
  start: number; // which stage is open when the page loads
};

export const person = {
  name: "Kamlesh Mali",
  intro:
    "Data science graduate from Mumbai. I build the software around models: the APIs, job queues and interfaces that turn a model into something people can actually use.",
  looking:
    "Looking for backend, ML engineering and data roles. Based in Mumbai, open to remote.",
  email: "kamleshmali9029@gmail.com",
  github: "https://github.com/kamlesh-i3004",
  linkedin: "https://linkedin.com/in/kamlesh-mali-",
};

export const projects: Project[] = [
  {
    id: "glimps",
    name: "Glimps",
    line: "Event photo platform with AI face search: clients pick their favourites, and guests find their own photos with a selfie.",
    status: "Built end to end, deploying now",
    about:
      "A photographer uploads an event, the couple or family picks their favourites, and each guest takes a selfie to see only the photos they appear in. I designed and built all of it: the storage, the background worker, face search and the web app, and tested it under concurrent requests so one client can never see another's photos.",
    stack: ["FastAPI", "PostgreSQL + pgvector", "Next.js 16", "OpenCV (YuNet, SFace)", "Cloudflare R2"],
    links: [],
    start: 3,
    stages: [
      {
        name: "Upload",
        what: "Photos go from the browser straight to object storage with presigned URLs, so the API never carries the image bytes.",
        detail: "multipart for large files, write-once",
      },
      {
        name: "Process",
        what: "A worker makes the previews and removes GPS location from the originals. Jobs live in a Postgres table, and each photographer gets a fair share of the worker.",
        detail: "max 2 running jobs per photographer",
      },
      {
        name: "Index faces",
        what: "YuNet finds every face and SFace turns each one into a vector, stored next to the photo in Postgres.",
        detail: "pgvector",
      },
      {
        name: "Selfie match",
        what: "A guest takes a selfie after agreeing to the consent text. Their face vector is compared against the event, and only close matches come back.",
        detail: "threshold 0.50, tuned on 827 photos: about 92% precision",
      },
      {
        name: "Deliver",
        what: "Each share link has its own PIN. Families pick Yes, Maybe or No and download originals; guests see only their own photos.",
        detail: "PIN lockout and rate limits",
      },
    ],
  },
  {
    id: "plan3d",
    name: "plan3d",
    line: "Turns an architect's PDF floor plan into a 3D model for a VR walkthrough.",
    status: "Plan 1 converts and validates end to end",
    about:
      "Built for a real-estate VR project: I read the vector drawing, rebuild walls, doors, windows and slabs in real-world sizes, and export a model a friend loads into Unreal Engine 5. Every size in the output says where it came from, so nothing is a silent guess.",
    stack: ["Python", "PyMuPDF", "Shapely", "NumPy", "pygltflib", "pytest"],
    links: [],
    start: 2,
    stages: [
      {
        name: "Read PDF",
        what: "Pull every line and word from the drawing, correcting for rotated sheets.",
        detail: "printed scale read from the sheet: 1:100",
      },
      {
        name: "Geometry",
        what: "Clean the line segments, find closed faces, and check the scale against the dimension lines.",
      },
      {
        name: "Walls and rooms",
        what: "Classify faces into walls, openings and rooms, then match rooms to their labels.",
        detail: "room sizes within 2 cm of the labels",
      },
      {
        name: "3D pieces",
        what: "Build wall piers, lintels, sills, slabs and doors with correct pivots, each as its own named node.",
        detail: "named parts, hinge pivots, material slots",
      },
      {
        name: "Export and check",
        what: "Write the GLB and a JSON report in centimetres, then read the GLB back and check every part lands where the plan puts it. The tests also run the official glTF validator.",
        detail: "every part within 0.5 mm; validator: 0 errors, 0 warnings",
      },
    ],
  },
  {
    id: "orb",
    name: "Orb.ai",
    line: "Voice mock interviews that score every answer.",
    status: "Working product",
    about:
      "Practice a three-round interview out loud: aptitude, behavioural, then technical. Questions are based on your resume, spoken aloud, and every answer gets a score with strengths and what to improve.",
    stack: ["FastAPI", "PostgreSQL (Supabase)", "Next.js", "Groq (Llama 3.1)", "Whisper"],
    links: [{ label: "Code on GitHub", href: "https://github.com/kamlesh-i3004/Orb.ai" }],
    start: 3,
    stages: [
      {
        name: "Resume",
        what: "Upload a resume and pick a role and difficulty. Guests can try it without an account.",
      },
      {
        name: "Ask",
        what: "The model writes the next question for the current round, in that round's interviewer persona.",
        detail: "Llama 3.1 8B via Groq, 70B as fallback",
      },
      {
        name: "Speak",
        what: "The question is read aloud. If the main voice service fails, a fallback takes over.",
        detail: "Deepgram, falling back to gTTS",
      },
      {
        name: "Listen",
        what: "Your spoken answer is recorded and transcribed.",
        detail: "Whisper",
      },
      {
        name: "Score",
        what: "The model's assessment is combined with rule-based checks into one explainable score, with strengths and areas to improve. Sessions roll up into progress reports.",
        detail: "LLM + STAR structure, keyword coverage, filler words",
      },
    ],
  },
  {
    id: "pokered",
    name: "PokeRedAgent",
    line: "A reinforcement learning agent that learns to play Pokémon Red from the screen.",
    status: "Experiment",
    about:
      "I wrapped a Game Boy emulator as a Gym environment and trained a DQN agent on raw pixels. Most of the work was in reward design: getting the agent to leave the house, reach Route 1 and get its first Pokémon instead of walking into walls.",
    stack: ["Python", "PyBoy", "Gymnasium", "Stable-Baselines3", "PyTorch", "OpenCV"],
    links: [{ label: "Code on GitHub", href: "https://github.com/kamlesh-i3004/PokeRedAgent" }],
    start: 2,
    stages: [
      {
        name: "Emulator",
        what: "PyBoy runs the game without a window so training can go fast.",
      },
      {
        name: "Observe",
        what: "Each frame becomes greyscale and is shrunk, and the last four frames are stacked so the agent can see motion.",
        detail: "4 × 84 × 84",
      },
      {
        name: "Reward",
        what: "Points for new maps, reaching Route 1, getting a Pokémon, levels and badges. This is where most of the tuning went.",
        detail: "+20 per new map, +50 Route 1, +200 first Pokémon",
      },
      {
        name: "Learn",
        what: "A convolutional DQN picks one of eight buttons and learns from a replay buffer.",
        detail: "lr 1e-4, buffer 50k, 2M timesteps",
      },
      {
        name: "Act",
        what: "The chosen button goes back to the emulator. A manual mode lets me take over and steer when the agent gets stuck.",
      },
    ],
  },
  {
    id: "emodetect",
    name: "EmoDetect",
    line: "Recognises emotion in speech, from a file or the microphone in real time.",
    status: "Working model",
    about:
      "A classic audio ML pipeline: turn short voice clips into MFCC features and train an SVM to tell six emotions apart. A second script records from the microphone and predicts live.",
    stack: ["Python", "librosa", "scikit-learn", "sounddevice"],
    links: [{ label: "Code on GitHub", href: "https://github.com/kamlesh-i3004/EmoDetect" }],
    start: 1,
    stages: [
      {
        name: "Audio",
        what: "Clips from the RAVDESS speech dataset, padded or cut to the same length.",
        detail: "3 s at 22,050 Hz",
      },
      {
        name: "Features",
        what: "Each clip becomes the average of its MFCCs, a compact summary of how the voice sounds.",
        detail: "20 MFCCs",
      },
      {
        name: "Train",
        what: "Features are standardised and an SVM is trained on a stratified 80/20 split.",
        detail: "RBF kernel, C = 1",
      },
      {
        name: "Predict",
        what: "One of six emotions: neutral, calm, happy, sad, angry or fearful, from a file or a live recording.",
      },
    ],
  },
];

export const smaller = [
  {
    name: "Digital Twin",
    what: "Task assistant that reads Gmail and turns emails into tasks with an LLM, forecasts weekly workload, and answers plain-English questions about your tasks.",
    tools: "Flask, Groq (Llama 3.1), scikit-learn, MySQL",
    href: "https://github.com/kamlesh-i3004/Digital-Twin",
  },
];

export const skills = [
  { group: "Most days", items: "Python, SQL, FastAPI, Flask, PostgreSQL (pgvector), SQLAlchemy, Pydantic, Next.js, React, TypeScript" },
  { group: "Data and models", items: "pandas, NumPy, scikit-learn, PyTorch, Stable-Baselines3, OpenCV, librosa, LLM APIs, speech-to-text and text-to-speech" },
  { group: "Dashboards and charts", items: "Power BI, Tableau, Plotly, Streamlit, Matplotlib, Seaborn, Recharts" },
  { group: "Around them", items: "Docker, Alembic, pytest, Git, Supabase, Cloudflare R2, Vercel, Google Cloud Run, Jupyter" },
];

export const education = {
  degree: "BSc Data Science",
  school: "Shree L.R. Tiwari Degree College, Mira Road (University of Mumbai)",
  years: "2023 to 2026",
  grade: "CGPA 7.77/10",
};

export const experience = {
  role: "Data Analyst Intern",
  org: "Hex Softwares",
  when: "May to July 2025",
  what: "Built a sales analytics dashboard with Streamlit and Plotly, cleaned and analysed datasets with pandas, automated recurring Excel and Google Sheets reports, and presented weekly findings to mentors.",
};
