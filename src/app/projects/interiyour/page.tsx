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
    src: '/interiYour/interiyour-persona-simon.jpg',
    width: 1445,
    height: 1870,
    alt: 'Persona page for Simon Pereira, a 48-year-old network administrator, listing his characteristics, pain points such as wanting a unique space that matches exactly what he has in mind, and needs such as a big, private home office.',
    title: 'Persona',
    text: 'One of four personas built from user interviews and surveys. Simon, a network administrator who sometimes works from home, wants a stylish, private home office and knows exactly what he wants. This shaped a core goal: give users precise control over every choice.',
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
    src: '/interiYour/interiyour-wireframes-iteration-5.jpg',
    width: 1500,
    height: 1134,
    alt: 'Wireframe iteration 5 showing the panoramic photo prompt, an "Is this space a kitchen?" yes or no question, the labelled kitchen view, and a screen for choosing the right room when the guess is wrong.',
    title: 'Testing and Iteration',
    text: 'Five rounds of usability testing simplified the capture flow. The app now suggests the room type, and if it guesses wrong, users simply choose the right space before saving.',
  },
  {
    src: '/interiYour/interiyour-final-prototype-1.jpg',
    width: 3000,
    height: 811,
    alt: 'Final prototype splash screen with the InteriYOUR Design logo, next to the profile screen for Mia Lee with buttons for capturing a new space, saved spaces, styles, account and logout.',
    title: 'Final Prototype: Profile',
    text: 'The splash screen and the user profile, with quick access to a new capture, saved spaces, styles and account settings.',
  },
  {
    src: '/interiYour/interiyour-final-prototype-2.jpg',
    width: 3000,
    height: 811,
    alt: 'Final prototype living room photo with question-mark markers on the furniture, next to a large pop-up showing a grey armchair, its old and new price, and add-to-cart and wish list buttons.',
    title: 'Final Prototype: Shopping in the Room',
    text: 'Hover over any item to see a large photo, its sale price and delivery, then add it to the cart or wish list without leaving the room view.',
  },
  {
    src: '/interiYour/interiyour-final-prototype-3.jpg',
    width: 3000,
    height: 811,
    alt: "Final prototype screens for saving a captured space by name, the My Kitchen view with scroll arrows, and the room switcher listing Kid's Room, Dad's Den, My Kitchen, Foyer and Living Room.",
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

  // Coded prototype: every screen is a fixed 760 x 390 px, so the iframe keeps
  // that size and is scaled down to fit the phone screen's current width.
  const PROTOTYPE_WIDTH = 760;
  const prototypeScreenRef = useRef<HTMLDivElement>(null);
  const [prototypeScale, setPrototypeScale] = useState(1);

  useEffect(() => {
    const screen = prototypeScreenRef.current;
    if (!screen) return;
    const update = () => setPrototypeScale(screen.clientWidth / PROTOTYPE_WIDTH);
    update();
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(screen);
    return () => resizeObserver.disconnect();
  }, []);

  return (
    <div className={`project-page interiyour-page ${isDark ? 'dark' : ''}`}>
      {/* Hero Section */}
      <section className="project-hero">
        <div className="project-container">
          <h1>InteriYOUR Design</h1>
          <p>UX case study for an interior design mobile app. Features user interviews, surveys, personas, wireframes, and a clickable coded prototype.</p>
          <a
            href="/interiYour/InteriYOUR-Design_UX-Case-Study.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn project-btn-primary btn-try"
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
          <h2 className="project-section-title">Team</h2>
          <div className="project-overview">
            <p>
              A two-person project: a UX designer and a graphic designer. The clickable prototype was later rebuilt in code.
            </p>
          </div>
        </section>

        {/* Live Prototype - coded prototype in a landscape phone frame */}
        <section className="interiyour-card">
          <h2 className="project-section-title">Live <span>Prototype</span></h2>
          <div className="project-iframe-container">
            <div className="iy-phone">
              <span className="iy-phone-camera" aria-hidden="true" />
              <div className="iy-phone-screen" ref={prototypeScreenRef}>
                <iframe
                  src="/interiYour/InteriYOUR-prototype/index.html"
                  className="iy-phone-iframe"
                  title="InteriYOUR clickable prototype"
                  loading="lazy"
                  scrolling="no"
                  style={{ transform: `scale(${prototypeScale})` }}
                />
              </div>
            </div>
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
              <p>Rebuilt the final screens as a coded, clickable prototype with real photos, clear navigation and the missing screens added.</p>
            </div>
          </div>
        </section>

        {/* Case Study Highlights - key pages from the case study, enlarge on click */}
        <section className="interiyour-card">
          <h2 className="project-section-title">Case Study <span>Highlights</span></h2>
          {/* Grid of cards like the NurKin walkthrough: image on top, then the text */}
          <div className="iy-cs-grid">
            {caseStudyImages.map((image) => {
              // The wide final-prototype screenshots take a full row each
              const isWide = image.title.startsWith('Final Prototype');
              return (
              <article key={image.src} className={isWide ? 'iy-cs-card iy-cs-card--wide' : 'iy-cs-card'}>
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
                    sizes={isWide ? '(max-width: 768px) calc(100vw - 4rem), 1100px' : '(max-width: 768px) calc(100vw - 4rem), 470px'}
                  />
                </button>
                <h3>{image.title}</h3>
                <p>{image.text}</p>
              </article>
              );
            })}
          </div>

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
                className="project-btn project-btn-dark btn-case"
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
            {['Figma', 'HTML', 'CSS', 'JavaScript', 'User Interviews', 'Surveys', 'Personas', 'Wireframes', 'User Flows', 'Journey Maps', 'AR Concept Design', 'UX/UI Design'].map((tech, index) => (
              <span key={index} className="project-tech-item">{tech}</span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
