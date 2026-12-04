import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { message } = body;

    if (!message) {
      return NextResponse.json({ reply: 'Please ask me something!' });
    }

    const reply = getResponse(message);
    return NextResponse.json({ reply });

  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json({ 
      reply: "Hi! I'm Mahsa's assistant. Ask me about her skills, projects, or experience!"
    });
  }
}

function getResponse(message: string): string {
  const m = message.toLowerCase();

  // Matches a whole word only, so "age" doesn't match "page" or "image"
  const hasWord = (word: string) => new RegExp(`\\b${word}\\b`).test(m);

  const workExperience = "Mahsa's work experience includes:\n\n" +
    "Design Engineer at UGTS\n   Designs and builds web experiences end to end, from UX research and UI design to front-end development, and leads the NurKin project.\n\n" +
    "Web Designer at Unibuild\n   Designed and managed the company website, improved its layout and user experience, maintained content through the CMS, and supported marketing campaigns.\n\n" +
    "Multimedia Developer at Campus Support\n   Created visual designs for an educational platform used by universities and colleges.\n\n" +
    "Web Designer at UGTS\n   Designed and managed the organization's websites and supported its marketing.\n\n" +
    "Web Designer at CI Employment\n   Designed and managed the company website and supported its marketing.";

  // INTERIYOUR project (specific)
  if (m.includes('interiyour') || m.includes('interior design')) {
    return "InteriYOUR Design is a UX/UI case study for a mobile app that lets people become their own interior designers using augmented reality.\n\n" +
      "Mahsa worked on a two-person team with a graphic designer. Her role was UX research, personas, user journeys, sketches and wireframes, and she later designed and built the full interactive prototype in Figma on her own.\n\n" +
      "The process included interviews with 5 users and a survey, 4 personas, journey maps and user flows, and 5 rounds of wireframe testing and iteration on the photo capture, space recognition and saving flows, ending in a high-fidelity Figma prototype.\n\n" +
      "View project: [https://www.mahsa.website/projects/interiyour](https://www.mahsa.website/projects/interiyour)\n\n" +
      "View PDF: [https://www.mahsa.website/interiYour/InteriYOUR-Design_UX-Case-Study.pdf](https://www.mahsa.website/interiYour/InteriYOUR-Design_UX-Case-Study.pdf)";
  }

  // NURKIN project (specific)
  if (m.includes('nurkin') || m.includes('health') || m.includes('wellness')) {
    return "NurKin is a family health record platform for children with special needs. Parents and caregivers keep medications, appointments, therapy goals, care team members and the child's profile in one place.\n\n" +
      "The design centres on a dashboard that shows the most important information at a glance, quick modal forms that update instantly, and interactive sliders and progress bars that make therapy progress easy to see. Mahsa leads the project.\n\n" +
      "Built with Next.js, TypeScript, Tailwind CSS and shadcn/ui, with sign-in through NextAuth.js and data stored with Prisma and SQLite.\n\n" +
      "View project: [https://www.mahsa.website/projects/health-wellness](https://www.mahsa.website/projects/health-wellness)";
  }

  // PRODUCT VIEWER project (specific)
  if (m.includes('product viewer') || m.includes('3d') || m.includes('360')) {
    return "Product Viewer is an interactive 360° product viewer and product page. It explores how people could inspect a product online the way they would in a store, by dragging the product itself instead of clicking through photos.\n\n" +
      "Mahsa designed the interaction and interface, then built it in vanilla JavaScript, CSS and HTML with no external libraries. Design decisions include drag-to-rotate with momentum so the product feels like it has weight, zoom with a visible zoom level, and a reveal animation that signals the product is interactive.\n\n" +
      "View project: [https://www.mahsa.website/projects/product-viewer](https://www.mahsa.website/projects/product-viewer)";
  }

  // CONSTRUCTION ANALYTICS project (specific)
  if (m.includes('construction')) {
    return "Construction Analytics is a feedback tool and dashboard for collecting and exploring client preferences and locations for construction project types.\n\n" +
      "It includes a simple feedback form with real-time validation, a dashboard of cards, progress bars and a pie chart that make trends easy to spot, a colour-coded interactive map of project locations, and CSV export.\n\n" +
      "Built with Next.js, TypeScript, Tailwind CSS, Recharts and Leaflet with OpenStreetMap.\n\n" +
      "View project: [https://www.mahsa.website/projects/construction-analytics](https://www.mahsa.website/projects/construction-analytics)";
  }

  // COURSE ANALYTICS project (specific)
  if (m.includes('course analytics') || m.includes('survey platform')) {
    return "Course Platform Analytics is a survey and dashboard for collecting and visualizing student preferences for course platforms.\n\n" +
      "The survey form uses clear labels, simple radio buttons, instant validation feedback and a success message, and the results appear right away in dashboard cards, progress bars and a colour-coded pie chart. The layout is fully responsive.\n\n" +
      "Built with Next.js, TypeScript, Tailwind CSS, Recharts and Framer Motion.\n\n" +
      "View project: [https://www.mahsa.website/projects/course-analytics](https://www.mahsa.website/projects/course-analytics)";
  }

  // KANBA project
  if (m.includes('kanba')) {
    return "Kanba is a learning management system (LMS) for students, faculty and administrators.\n\n" +
      "Its interface includes a personalized dashboard with course cards and a recent activity feed, course modules with drag-and-drop reordering and publish controls, assignments with due dates and submission tracking, and a grade book that shows progress in real time.\n\n" +
      "The front end is built with React, Redux and Bootstrap, backed by a Node.js, Express and MongoDB API.\n\n" +
      "View project: [https://www.mahsa.website/projects/kanba](https://www.mahsa.website/projects/kanba)";
  }

  // MCCP project
  if (m.includes('mccp')) {
    return "MCCP (Maximum Circular Coverage Problem) is Mahsa's capstone project. It uses DBSCAN clustering and a Sliding Circle algorithm to find where a circle covers the most points.\n\n" +
      "It achieves 94% accuracy and 99% faster execution than brute force. Applications include optimizing 5G tower installations, locating traffic lights, positioning mobile ambulance hubs, and selecting spots for food truck parking.\n\n" +
      "Mahsa built an interactive visualization in Next.js and TypeScript that shows how the algorithm works and compares its accuracy and speed against a brute-force search. The algorithm itself runs in Python with FastAPI.\n\n" +
      "View project: [https://www.mahsa.website/projects/mccp](https://www.mahsa.website/projects/mccp)";
  }

  // MY DESIGNS gallery (specific)
  if (m.includes('my designs') || m.includes('design samples') || m.includes('media samples')) {
    return "Mahsa's Design & Media Samples page is a gallery of her visual design and motion work, including images and short videos.\n\n" +
      "View gallery: [https://www.mahsa.website/my-designs](https://www.mahsa.website/my-designs)";
  }

  // HIRING / AVAILABILITY (checked before the work experience and design answers)
  const aboutHer = /\b(she|her|mahsa)\b/.test(m);
  if (
    /\b(hire|hiring|recruit|recruiting|opportunity|opportunities|availability)\b/.test(m) ||
    (hasWord('available') && aboutHer) ||
    /\bopen (to|for)\b/.test(m) ||
    /\bopen (role|roles|position|positions)\b/.test(m) ||
    /\blooking for (a |an |new )?(job|jobs|role|roles|position|positions|work)\b/.test(m)
  ) {
    return "Yes! Mahsa is open to Design Engineer and UX/UI design roles where she can design and build user-centred products. The best way to reach her is by email at mahsa54@gmail.com or on LinkedIn: [https://www.linkedin.com/in/mahsa-khakpour/](https://www.linkedin.com/in/mahsa-khakpour/)";
  }

  // WORK EXPERIENCE for job titles (checked before the design answer)
  if (m.includes('web designer') || m.includes('multimedia')) {
    return workExperience;
  }

  // DESIGN / UX / UI / FIGMA
  if (/\bdesign/.test(m) || hasWord('ux') || hasWord('ui') || m.includes('figma') || m.includes('prototyp') || m.includes('wirefram') || m.includes('user research') || m.includes('usability')) {
    return "Mahsa is a Design Engineer: a designer who codes. Her process:\n\n" +
      "1. Understand the problem. Research, user interviews, personas and journey maps define who the product is for and what they need.\n\n" +
      "2. Structure before pixels. Information architecture, user flows and wireframes give a product clarity before it gets visual polish.\n\n" +
      "3. Prototype and refine. Figma prototypes and working builds make ideas real early, so they can be tried, questioned and improved.\n\n" +
      "4. Build with purpose. She builds the final interface herself in React, Next.js and TypeScript, so what's designed is what ships.\n\n" +
      "Good examples are InteriYOUR Design, a full UX case study with a Figma prototype, and Product Viewer, where she designed and built the interaction.\n\n" +
      "InteriYOUR Design: [https://www.mahsa.website/projects/interiyour](https://www.mahsa.website/projects/interiyour)\n\n" +
      "Product Viewer: [https://www.mahsa.website/projects/product-viewer](https://www.mahsa.website/projects/product-viewer)\n\n" +
      "Design & Media Samples: [https://www.mahsa.website/my-designs](https://www.mahsa.website/my-designs)";
  }

  // GENERAL PROJECT QUESTION
  if (m.includes('project') || m.includes('portfolio')) {
    return "Mahsa's projects:\n\n" +
      "InteriYOUR Design - UX/UI case study and Figma prototype for an AR interior design app\n" +
      "[https://www.mahsa.website/projects/interiyour](https://www.mahsa.website/projects/interiyour)\n\n" +
      "NurKin - Family health record platform for children with special needs, designed around an at-a-glance dashboard\n" +
      "[https://www.mahsa.website/projects/health-wellness](https://www.mahsa.website/projects/health-wellness)\n\n" +
      "Product Viewer - Interactive 360° product viewer, designed and built in vanilla JavaScript\n" +
      "[https://www.mahsa.website/projects/product-viewer](https://www.mahsa.website/projects/product-viewer)\n\n" +
      "Construction Analytics - Feedback form, dashboard and interactive map for client preferences\n" +
      "[https://www.mahsa.website/projects/construction-analytics](https://www.mahsa.website/projects/construction-analytics)\n\n" +
      "Course Platform Analytics - Survey and dashboard visualizing student course preferences\n" +
      "[https://www.mahsa.website/projects/course-analytics](https://www.mahsa.website/projects/course-analytics)\n\n" +
      "Kanba - Learning management system with dashboards for students, faculty and administrators\n" +
      "[https://www.mahsa.website/projects/kanba](https://www.mahsa.website/projects/kanba)\n\n" +
      "MCCP - Capstone project with an interactive visualization of a coverage algorithm\n" +
      "[https://www.mahsa.website/projects/mccp](https://www.mahsa.website/projects/mccp)\n\n" +
      "Design & Media Samples - Gallery of visual design and motion work\n" +
      "[https://www.mahsa.website/my-designs](https://www.mahsa.website/my-designs)\n\n" +
      "All projects: [https://www.mahsa.website/projects](https://www.mahsa.website/projects)";
  }

  // WORK EXPERIENCE
  if (m.includes('experience') || hasWord('work') || m.includes('job') || m.includes('career') || m.includes('employment')) {
    return workExperience;
  }

  // TECHNICAL SKILLS
  if (m.includes('skill') || m.includes('technolog') || m.includes('tech stack')) {
    return "Mahsa's skills include:\n\n" +
      "Design: UX research, user interviews, personas, journey mapping, wireframing, prototyping, usability testing, visual design, interaction and motion design\n\n" +
      "Front-end: JavaScript, TypeScript, React, Next.js, Angular, HTML5, CSS3, Tailwind CSS\n\n" +
      "Design tools: Figma, Canva, Photoshop\n\n" +
      "Back-end (used in projects): Node.js, Express, REST APIs, MongoDB, Python\n\n" +
      "Workflow: Git, GitHub";
  }

  // REACT
  if (m.includes('react')) {
    return "Mahsa uses React to turn her designs into polished, interactive interfaces built from reusable components. Kanba's dashboards, course modules and grade book are built in React with Redux, and NurKin, Construction Analytics and Course Platform Analytics are built with React through Next.js.\n\n" +
      "View Kanba: [https://www.mahsa.website/projects/kanba](https://www.mahsa.website/projects/kanba)";
  }

  // NEXT.JS
  if (m.includes('next.js') || m.includes('nextjs') || hasWord('next')) {
    return "Mahsa builds interactive front-ends with Next.js and TypeScript, including NurKin, Construction Analytics, Course Platform Analytics and the visualization for MCCP. This portfolio, including this chat, is built with Next.js too.";
  }
  
  // EDUCATION
  if (m.includes('education') || m.includes('degree') || m.includes('study') || m.includes('university')) {
    return "Mahsa's education includes:\n\n" +
      "Certificate, Data Analytics Engineering – Northeastern University (Expected Sep 2026)\n\n" +
      "MSc in Computer Science – Northeastern University, Vancouver (May 2025)\n\n" +
      "Associate Certificate, Applied Web Development – BCIT, Vancouver (May 2018)";
  }
  
  // CONTACT - Email and LinkedIn (clickable)
  if (m.includes('contact') || m.includes('email') || m.includes('linkedin')) {
    return "Email: mahsa54@gmail.com\n\nLinkedIn: [https://www.linkedin.com/in/mahsa-khakpour/](https://www.linkedin.com/in/mahsa-khakpour/)";
  }
  
  // PHONE - redirect to email/LinkedIn
  if (m.includes('phone') || m.includes('number') || hasWord('call')) {
    return "I don't have a phone number to share. You can reach Mahsa via email at mahsa54@gmail.com or connect on LinkedIn: [https://www.linkedin.com/in/mahsa-khakpour/](https://www.linkedin.com/in/mahsa-khakpour/)";
  }
  
  // LOCATION
  if (m.includes('location') || m.includes('vancouver') || m.includes('where') || /\blive\b(?! demo)/.test(m) || m.includes('address')) {
    return "I don't share specific location details. You can reach Mahsa via email at mahsa54@gmail.com or connect on LinkedIn: [https://www.linkedin.com/in/mahsa-khakpour/](https://www.linkedin.com/in/mahsa-khakpour/)";
  }
  
  // GITHUB (separate from contact)
  if (m.includes('github')) {
    return "GitHub: [https://github.com/mahsakhakpour](https://github.com/mahsakhakpour) - Check out her repositories including Kanba, MCCP, Course Platform Analytics, and this portfolio!";
  }
  
  // AGE
  if (hasWord('age') || hasWord('old')) {
    return "I don't have that information. I can tell you about Mahsa's professional experience, skills, education, projects, or how to contact her instead!";
  }
  
  // SALARY/MONEY
  if (m.includes('salary') || m.includes('money') || m.includes('paid')) {
    return "I don't have that information. I'm designed to answer questions about Mahsa's professional skills, work experience, projects, education, and contact information.";
  }
  
  // GREETINGS
  if (m.match(/^(hi|hello|hey|greetings)\b/)) {
    return "👋 Hello! I'm Mahsa's assistant. I can tell you about her design process, skills (UX research, Figma, React, Next.js), projects (InteriYOUR Design, NurKin, Product Viewer and more), work experience, education (Northeastern, BCIT), or how to contact her via email or LinkedIn. What would you like to know?";
  }

  // DEFAULT
  return "I don't have that information. I can answer questions about Mahsa's design process, skills, work experience, education, projects (InteriYOUR Design, NurKin, Product Viewer, Construction Analytics, Course Platform Analytics, Kanba, MCCP), or you can contact her via email at mahsa54@gmail.com or LinkedIn: [https://www.linkedin.com/in/mahsa-khakpour/](https://www.linkedin.com/in/mahsa-khakpour/). What would you like to know?";
}
