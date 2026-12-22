// All projects for the resume.
// Each project follows this format:
// {
//   title:    "Project Name",
//   type:     "Individual Project" | "Hackathon" | ... (shows on the right),
//   stack:    "Tech1 · Tech2 · Tech3",   // shown as the italic line under the title
//   link:     "",      // working/live URL of the project (paste your link here)
//   demo:     "",      // demo video URL (e.g. YouTube / Drive link)
//   bullets:  ["point 1", "point 2", "point 3"],
// }
// To add a project: copy one whole object, edit it, and make sure there's a comma after it.

const projects = [
   {
    title: "Deep Learning-Based Automated Attendance System",
    type: "Individual Project",
    stack: "Python · DeepFace",
    link: "",
    demo: "",
    bullets: [
      "Developed a deep learning-based automated attendance system using the DeepFace framework to detect, extract, and identify students through facial recognition.",
      "Automatically records attendance with date and time, reducing manual effort and minimizing errors.",
      "Improves efficiency and accuracy of attendance management in educational institutions.",
    ],
  },
  {
    title: "AirWise AI",
    type: "Individual Project",
    stack: "React · Bootstrap 5.3 (PWA) · Python · FastAPI · PostgreSQL · pgvector · LLM + RAG",
    link: "https://air-wise-ai-fild.vercel.app/",
    demo: "https://drive.google.com/file/d/1ovctarytGPOxNAS7dwPA6MOCwrsB6IC2/view?usp=sharing",
    bullets: [
      "Built AirWise AI, an air-quality, daily-planning, and sustainability companion as a React + Bootstrap 5.3 PWA with a Python + FastAPI backend and PostgreSQL + pgvector database.",
      "Connected local OpenAQ air-quality measurements and OpenWeatherMap weather readings with user health sensitivities to deliver deterministic/AI guidance and routine scheduling.",
      "Implemented a grounded LLM + RAG pipeline, CO2e impact estimation, and opt-in family groups.",
    ],
  },
  {
    title: "Log Complaint",
    type: "Individual Project",
    stack: "React · Python · FastAPI · PostgreSQL · Node.js (Frontend Server) · Uv (Backend Server)",
    link: "https://log-complaints-page.vercel.app/",
    demo: "https://drive.google.com/file/d/1S1gkJ5BGYGzEekiOyiMz77v4onneInra/view?usp=sharing",
    bullets: [
      "Built an AI-powered deviation intake and complaint logging system for pharmaceutical manufacturing, integrating NLP for automated text extraction.",
      "Implemented structured data logging and seamless frontend–backend communication to reduce manual reporting effort.",
      "Achieved smoother issue tracking and strengthened compliance workflows, making the reporting process more efficient and reliable.",
    ],
  },

  // {
  //   title: "Doctor Appointment System",
  //   type: "Individual Project",
  //   stack: "PHP · JavaScript · MySQL · Twilio API · Apache (Backend Server)",
  //   link: "",
  //   demo: "",
  //   bullets: [
  //     "Designed and built a responsive full-stack appointment booking platform in PHP, cutting customer booking time by an estimated 40%.",
  //     "Integrated the Twilio API to automate instant SMS booking confirmations, achieving a 99% message delivery rate.",
  //     "Optimized the relational MySQL schema to reliably handle concurrent user bookings without conflicts.",
  //   ],
  // },
  // {
  //   title: "Stadium Management System",
  //   type: "PromptWars Virtual Hackathon",
  //   stack: "React 18 · Tailwind CSS · Bootstrap 5 · Python",
  //   link: "",
  //   demo: "",
  //   bullets: [
  //     "Built a stateful, dark-themed front end web app simulating and optimizing stadium crowd management, with no dependency on external hardware.",
  //     "Designed an interactive 4-stage fan journey — arrival & parking, gate entry & security, concourse wayfinding, and seat localization — to demonstrate end-to-end UX thinking.",
  //     "Implemented smooth client-side state management to power responsive, real-time interactions.",
  //   ],
  // },
 
];