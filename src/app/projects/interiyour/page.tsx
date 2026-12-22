'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import './style.css';

type CaseStudyImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  text: string;
};

const caseStudyImages: CaseStudyImage[] = [
  {
    src: '/interiYour/interiyour-persona-harold.jpg',
    width: 1562,
    height: 1362,
    alt: 'Persona page for Harold Hammington, a 45-year-old office manager and homeowner, listing his characteristics, pain points such as needing storage without clutter, and needs such as easy-to-use technology.',
    title: 'Persona',
    text: 'One of four personas built from user interviews and surveys. Harold, an office manager and homeowner, wants a polished, high-end space with plenty of storage, and many options without clutter. This shaped a core goal: offer lots of choice while keeping the app easy to use.',
  },
  {
    src: '/interiYour/interiyour-user-flows.jpg',
    width: 1527,
    height: 1470,
    alt: 'User flow diagram covering login, taking a panoramic photo, recognising or naming the space, confirming the photo name, viewing furniture details and price, and checkout.',
    title: 'User Flows',
    text: "Mapped the main flows: signing in, capturing a panoramic photo, confirming the room type, exploring furniture details, and checking out. Including the path for when the app can't recognise a space.",
  },
  {
    src: '/interiYour/interiyour-mind-map.jpg',
    width: 1464,
    height: 1549,
    alt: 'Mind map linking the Login, Photo, Space Recognition and Offered Design hubs to features such as room types, save, wish list, shopping cart, purchase and delivery.',
    title: 'Mind Map',
    text: "Organised the app's features around three hubs, Photo, Space Recognition and Offered Design, and connected them to the profile, saving, purchase and delivery.",
  },
  {
    src: '/interiYour/interiyour-journey-map.jpg',
    width: 1568,
    height: 1409,
    alt: 'Journey map table across six stages, Style, Photo, Space, Design, Purchase and Delivery, with rows for service, thinking, doing and experience; the Photo stage has a neutral face and the Space stage has a sad face.',
    title: 'Journey Map',
    text: 'Followed users across six stages, style, photo, space, design, purchase and delivery, noting what they think, do and feel at each step. Taking the photo felt neutral, and testing showed that naming and saving a space was the hardest step, so later iterations simplified the saving flow.',
  },
  {
    src: '/interiYour/interiyour-wireframe-sketches.jpg',
    width: 1500,
    height: 1250,
    alt: 'Hand-drawn wireframe sketches of the home screen, the profile menu and landscape room views with shopping cart, wish list and camera controls.',
    title: 'Wireframe Sketches',
    text: 'Early hand sketches explored the home screen, the profile menu and the landscape room view, with the shopping cart and wish list always within reach.',
  },
  {
    src: '/interiYour/interiyour-wireframes-iteration-5.jpg',
    width: 1500,
    height: 1134,
    alt: 'Wireframe iteration 5 showing the panoramic photo prompt, an "Is this space a kitchen?" yes or no question, the labelled kitchen view, and a screen for choosing the right room when the guess is wrong.',
    title: 'Testing and Iteration',
    text: 'Five rounds of usability testing simplified the capture flow. The app now suggests the room type, and if it guesses wrong, users simply choose the right space before saving.',
  },
  {
    src: '/interiYour/interiyour-final-prototype-1.jpg',
    width: 1313,
    height: 1224,
    alt: 'Final prototype splash screen with the InteriYOUR Design logo, next to a profile screen with an avatar and Styles, Spaces, Account and Logout buttons.',
    title: 'Final Prototype: Profile',
    text: 'The splash screen and the user profile, with quick access to styles, saved spaces and account settings.',
  },
  {
    src: '/interiYour/interiyour-final-prototype-2.jpg',
    width: 1600,
    height: 826,
    alt: 'Final prototype living room view with question-mark markers on the furniture, an armchair detail showing price, delivery, wish list and cart options, and the open side menu.',
    title: 'Final Prototype: Shopping in the Room',
    text: 'Tapping a marker on any item shows its price, delivery and wish list options, without leaving the room view.',
  },
  {
    src: '/interiYour/interiyour-final-prototype-3.jpg',
    width: 1600,
    height: 839,
    alt: 'Final prototype kitchen screens for saving a space by name, scrolling around the panoramic view, and switching between saved rooms such as My Kitchen, Foyer and Living Room.',
    title: 'Final Prototype: Saved Spaces',
    text: 'Users can name each space they capture and switch between saved rooms instantly, so they can redesign several rooms in one place.',
  },
];

export default function InteriYOURProject() {
  const [isDark, setIsDark] = useState(false);
  const [selectedImage, setSelectedImage] = useState<CaseStudyImage | null>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);

  // Open and close the native dialog to match state. showModal() gives Escape
  // to close, keeps focus inside, and returns focus to the clicked thumbnail.
  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (selectedImage && !dialog.open) dialog.showModal();
    if (!selectedImage && dialog.open) dialog.close();
  }, [selectedImage]);

  useEffect(() => {
    const checkDarkMode = () => {
      const isDarkMode = document.body.classList.contains('dark');
      setIsDark(isDarkMode);
    };

    checkDarkMode();

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          checkDarkMode();
        }
      });
    });

    observer.observe(document.body, { attributes: true });

    return () => observer.disconnect();
  }, []);

  // Figma prototype URL - WITHOUT the flow panel
  const figmaUrl = "https://www.figma.com/proto/nmi051KM3K6MfcTOqCSSQo/interiYOUR?node-id=196-468&p=f&t=WvbdHpBc3OSTWwJT-1&scaling=scale-down&content-scaling=fixed&page-id=45%3A71&starting-point-node-id=196%3A468&hide-ui=1";
  
  // Figma embed URL
  const figmaEmbedUrl = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(figmaUrl)}`;

  return (
    <div className={`project-page interiyour-page ${isDark ? 'dark' : ''}`}>
      {/* Hero Section */}
      <section className="project-hero">
        <div className="project-container">
          <h1>InteriYOUR Design</h1>
          <p>UX case study for an interior design mobile app. Features user interviews, surveys, personas, wireframes, and a fully interactive Figma prototype.</p>
          <a
            href="/interiYour/InteriYOUR-Design_UX-Case-Study.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn project-btn-primary"
            aria-label="View Case Study (PDF, opens in a new tab)"
          >
            View Case Study
          </a>
        </div>
      </section>

      <div className="project-container">
        {/* Project Overview - Detailed */}
        <section className="interiyour-card">
          <h2 className="project-section-title">About <span>InteriYOUR Design</span></h2>
          <div className="project-overview">
            <p>
              InteriYOUR Design is a UX/UI design project for a mobile app that allows users to become their own interior designers using augmented reality technology. The app solves a real problem: people want to redecorate their homes but don't have the time, money, or confidence to hire a professional designer.
            </p>
            <br />
            <p>
              <strong>Key Features:</strong> Users can capture and render their space using panoramic photos, browse furniture options, see items in their home with AR technology, save designs to their library, create wish lists, and purchase items directly through the app. The app also offers style suggestions based on user preferences and personalized profiles.
            </p>
            <br />
            <p>
              <strong>Research & Validation:</strong> The project was built on extensive user research, including interviews with diverse users (from architects to graphic designers) and surveys. These showed that all 5 participants had redecorated in the past 10 years, but only 1 had ever hired an interior designer, mainly because of cost and time. The research validated strong interest in AR technology for interior design.
            </p>
          </div>
        </section>

        {/* Team & Role */}
        <section className="interiyour-card">
          <h2 className="project-section-title">Team <span>&amp; Role</span></h2>
          <div className="project-overview">
            <p>
              <strong>Team:</strong> 2 (UX Designer &amp; Graphic Designer)
            </p>
            <br />
            <p>
              <strong>My role:</strong> UX research, personas, user journeys, sketches and wireframes. I later independently designed and built the full interactive prototype in Figma.
            </p>
            <br />
            <p>
              <strong>Collaborator:</strong> Graphic Designer (illustrations and visual design)
            </p>
          </div>
        </section>

        {/* Live Prototype - Figma Embedded */}
        <section className="interiyour-card">
          <h2 className="project-section-title">Live <span>Prototype</span></h2>
          <div className="project-iframe-container">
            <iframe 
              src={figmaEmbedUrl}
              className="project-iframe"
              title="InteriYOUR Design Figma Prototype"
              width="100%"
              height="650"
              allowFullScreen
            />
          </div>
        </section>

        {/* How It Works - Enhanced with UX process */}
        <section className="interiyour-card">
          <h2 className="project-section-title">UX <span>Process</span></h2>
          <div className="project-features">
            <div className="project-feature-card">
              <h3>1</h3>
              <h4>User Research & Interviews</h4>
              <p>Conducted in-depth interviews with 5 users (architects, designers, busy professionals) and a short survey (4 of 5 own their homes), to understand their decorating challenges, preferences, and pain points.</p>
            </div>
            <div className="project-feature-card">
              <h3>2</h3>
              <h4>Personas & Journey Mapping</h4>
              <p>Created 4 detailed personas (Harold, Teresa, Simon, Ashley) representing target users. Mapped their day-in-the-life and user journeys to identify key touchpoints and opportunities.</p>
            </div>
            <div className="project-feature-card">
              <h3>3</h3>
              <h4>Wireframing & Iteration</h4>
              <p>Developed and tested 5 rounds of wireframes, gathering feedback on the photo capture, space recognition, and saving flows. Each iteration refined the user experience and interface clarity.</p>
            </div>
            <div className="project-feature-card">
              <h3>4</h3>
              <h4>Final Prototype</h4>
              <p>Delivered a high-fidelity interactive prototype in Figma with intuitive navigation, clear user flows, and a polished visual design ready for development.</p>
            </div>
          </div>
        </section>

        {/* Case Study Highlights - key pages from the case study, enlarge on click */}
        <section className="interiyour-card">
          <h2 className="project-section-title">Case Study <span>Highlights</span></h2>
          {/* Image and text rows, alternating sides like the other project pages */}
          {caseStudyImages.map((image, index) => (
            <div
              key={image.src}
              className={`project-screenshot-item ${index % 2 === 1 ? 'reverse' : ''}`}
            >
              <div className="project-screenshot-image">
                <button
                  type="button"
                  className="case-study-thumb"
                  onClick={() => setSelectedImage(image)}
                  aria-label={`View larger: ${image.alt}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    sizes="(max-width: 768px) calc(100vw - 2rem), (max-width: 1200px) calc(50vw - 3rem), 552px"
                  />
                </button>
              </div>
              <div className="project-screenshot-content">
                <h3>{image.title}</h3>
                <p>{image.text}</p>
              </div>
            </div>
          ))}

          <dialog
            ref={lightboxRef}
            className="case-study-lightbox"
            aria-label={selectedImage ? selectedImage.title : 'Case study image'}
            onClose={() => setSelectedImage(null)}
            onClick={(event) => {
              // Close when the click lands outside the image and close button
              if (!(event.target as HTMLElement).closest('.case-study-lightbox-content')) {
                setSelectedImage(null);
              }
            }}
          >
            {selectedImage && (
              <div className="case-study-lightbox-content">
                <button
                  type="button"
                  className="case-study-lightbox-close"
                  onClick={() => setSelectedImage(null)}
                  aria-label="Close larger image"
                >
                  &times;
                </button>
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  width={selectedImage.width}
                  height={selectedImage.height}
                  sizes="(max-width: 1200px) 100vw, 1200px"
                />
              </div>
            )}
          </dialog>
        </section>

        {/* PDF Download Section - Only View PDF */}
        <section className="interiyour-card">
          <h2 className="project-section-title">Full <span>Documentation</span></h2>
          <div className="project-pdf-section">
            <p>
              The complete UX case study includes executive summary, user interviews, surveys, personas, user flows, journey maps, wireframes with 5 rounds of iteration, and the final prototype.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a 
                href="/interiYour/InteriYOUR-Design_UX-Case-Study.pdf" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="project-btn project-btn-dark"
              >
                View Full PDF
              </a>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="interiyour-card">
          <h2 className="project-section-title">Built <span>With</span></h2>
          <div className="project-tech-stack">
            {['Figma', 'User Interviews', 'Surveys', 'Personas', 'Wireframes', 'User Flows', 'Journey Maps', 'AR Concept Design', 'UX/UI Design'].map((tech, index) => (
              <span key={index} className="project-tech-item">{tech}</span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
