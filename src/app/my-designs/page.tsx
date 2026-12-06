"use client";

import { useEffect, useRef, useState } from "react";
import { FaPause, FaPlay } from "react-icons/fa";
import { useModalFocus } from "../../../components/useModalFocus";
import "./style.css";

type DesignItem = {
  src: string;
  type: "video" | "image";
  alt: string;
  shape?: "rect";
};

const items: DesignItem[] = [
  { src: "/designs/1.mp4", type: "video", alt: "Animated design of a father and young child walking along a beach" },
  { src: "/designs/2.mp4", type: "video", alt: "Animated Father's Day protest poster with a photo of a father holding his baby" },
  { src: "/designs/3.mp4", type: "video", alt: "Animated collage of photos of parents and children" },
  {
    src: "/designs/4.png",
    type: "image",
    alt: "Black and white collage of three smiling families with the quote: Family is not just where life begins, it's where love never ends!",
  },
  {
    src: "/designs/5.jpg",
    type: "image",
    shape: "rect",
    alt: "Dark poster of a child's face titled Don't Let Them Get Lost, with the lines: Every child deserves love, Stop the Cycle of Displacement, Bring them back to their family.",
  },
  {
    src: "/designs/6.png",
    type: "image",
    alt: "Black and white grid of children's portraits with the text: Too many children are silenced. It's time to be their voice. Stop the Ministry of Children & Family Destruction. Join us on June, 2025.",
  },
  {
    src: "/designs/7.png",
    type: "image",
    alt: "Truth and Reconciliation Day post with an illustration of a pregnant Indigenous woman, reading: We honor and stand in respect with Indigenous communities. What we do differently tomorrow?",
  },
  {
    src: "/designs/8.png",
    type: "image",
    shape: "rect",
    alt: "Event flyer for Bridging Digital Divide: Reskilling African Caribbean Women for Economic Empowerment, Wednesday, March 19, 2025, at the Church Center for the United Nations, New York.",
  },
  {
    src: "/designs/9.png",
    type: "image",
    alt: "Collage poster reading Stand today, build tomorrow! with event details for May 3, 2025, 11:00 AM at Science World, and photos of children.",
  },
  {
    src: "/designs/10.jpg",
    type: "image",
    alt: "Poster for April 2025 reading Join us as we stand together. Many children in foster care exhibit behavioral challenges.",
  },
  {
    src: "/designs/11.jpg",
    type: "image",
    shape: "rect",
    alt: "Collage of eight portrait strips showing people of different ages and backgrounds.",
  },
  {
    src: "/designs/12.png",
    type: "image",
    alt: "Red and black protest poster reading Coming Protest, Join us, Stop separating families!, with a photo of a parent hugging a child.",
  },
];

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

// A looping preview video with a pause/play button. It only autoplays when
// the visitor has not asked for reduced motion.
function DesignVideo({ item, onOpen }: { item: DesignItem; onOpen: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    videoRef.current?.play().then(
      () => setPlaying(true),
      () => setPlaying(false)
    );
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setPlaying(true), () => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <button
        type="button"
        className="grid-open"
        onClick={onOpen}
        aria-label={`View larger: ${item.alt}`}
      >
        <video
          ref={videoRef}
          src={item.src}
          muted
          loop
          playsInline
          className="grid-media"
          aria-hidden="true"
        />
      </button>
      <button
        type="button"
        className="video-toggle"
        onClick={toggle}
        aria-label={playing ? `Pause ${item.alt}` : `Play ${item.alt}`}
      >
        {playing ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
      </button>
    </>
  );
}

export default function MyDesigns() {
  const [selected, setSelected] = useState<DesignItem | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Escape closes the enlarged view, Tab stays inside it, and focus returns
  // to the item that opened it
  useModalFocus(modalRef, selected !== null, () => setSelected(null));

  return (
    <div className="design-page">
      <section className="page-hero">
        <h1 className="design-title">Design & Media Samples</h1>
      </section>

      <div className="grid-container">
        {items.map((item) => {
          const boxClass = item.shape === "rect" ? "grid-item rect" : "grid-item square";

          return (
            <div key={item.src} className={boxClass}>
              {item.type === "video" ? (
                <DesignVideo item={item} onOpen={() => setSelected(item)} />
              ) : (
                <button
                  type="button"
                  className="grid-open"
                  onClick={() => setSelected(item)}
                  aria-label={`View larger: ${item.alt}`}
                >
                  <img src={item.src} alt={item.alt} className="grid-media" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {selected && (
        <div
          ref={modalRef}
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label={selected.alt}
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            className="modal-close"
            onClick={() => setSelected(null)}
            aria-label="Close larger view"
          >
            &times;
          </button>
          {selected.type === "video" ? (
            <video
              src={selected.src}
              autoPlay={!prefersReducedMotion()}
              muted
              loop
              controls
              className="modal-media"
              aria-label={selected.alt}
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <img src={selected.src} alt={selected.alt} className="modal-media" />
          )}
        </div>
      )}
    </div>
  );
}
