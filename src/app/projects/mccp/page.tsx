'use client';

import { useState, useRef, useEffect } from 'react';
import { runMCCP } from './algorithms';
import { useModalFocus } from '../../../../components/useModalFocus';
import './style.css';

// Narration of the MCCP explainer video, shown as the "Show transcript" text.
// Keep in sync with public/mccp/mccp-video.en.vtt
const VIDEO_TRANSCRIPT =
  "In a city full of people, how can we identify the most crowded spot? Imagine a food truck that wants to park in a location to serve the most customers, or a mobile clinic, a 5G tower or a traffic light, each aiming to serve the busiest area of a city. Now imagine placing a fixed-size circle somewhere on a map. Our goal is to cover the highest number of people within that area. Manually scanning every possible position is very time-consuming. But what if we could do it faster? My solution comes in here: moving from slow to fast approaches, significantly reducing computational resources and processing time. The idea is designed to quickly identify the most impactful location, where coverage matters most. That is exactly what my algorithm does. This technique uses a smart algorithm to find the optimal location. It is known as the Maximum Circular Coverage Problem.";

interface Point {
  x: number;
  y: number;
}

interface OptimizationResult {
  best_center: [number, number];
  max_count: number;
  sliding_time: number;
  brute_force_center: [number, number];
  brute_force_count: number;
  brute_force_time: number;
  accuracy_percentage: number;
  speedup_percentage: number;
  cluster_labels: number[];
}

interface ErrorWithMessage {
  message: string;
}

export default function MCCPPage() {
  const [points, setPoints] = useState<string>('');
  const [eps, setEps] = useState<string>('2.0');
  const [minSamples, setMinSamples] = useState<string>('3');
  const [radius, setRadius] = useState<string>('1.5');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<OptimizationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [popupContent, setPopupContent] = useState<{ type: 'image' | 'video'; src: string } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const popupVideoRef = useRef<HTMLVideoElement>(null);
  const [showTranscript, setShowTranscript] = useState(false);

  const parsePoints = (pointsText: string): Point[] => {
    const lines = pointsText.trim().split('\n');
    return lines.map(line => {
      const coords = line.split(',').map(Number);
      return { x: coords[0], y: coords[1] };
    });
  };

  const pointsToArray = (pointsObj: Point[]): number[][] => {
    return pointsObj.map(p => [p.x, p.y]);
  };

  // Listen for theme changes from the header
  useEffect(() => {
    const checkTheme = () => {
      const isDark = document.body.classList.contains('dark');
      setIsDarkMode(isDark);
      if (isDark) {
        document.documentElement.style.colorScheme = 'dark';
      } else {
        document.documentElement.style.colorScheme = 'light';
      }
    };
    
    checkTheme();
    
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          checkTheme();
        }
      });
    });
    
    observer.observe(document.body, { attributes: true });
    
    const handleDocumentClick = () => {
      setTimeout(checkTheme, 10);
    };
    document.addEventListener('click', handleDocumentClick);
    
    return () => {
      observer.disconnect();
      document.removeEventListener('click', handleDocumentClick);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      let pointsArray: number[][];
      if (points.includes('\n')) {
        pointsArray = pointsToArray(parsePoints(points));
      } else {
        pointsArray = JSON.parse(points);
      }

      if (pointsArray.length < 2) {
        throw new Error("Please enter at least 2 points");
      }

      // FIX 1: Validate minPts - cannot be greater than dataset size
      const minPts = parseInt(minSamples);
      if (minPts > pointsArray.length) {
        throw new Error(`minPts (${minPts}) cannot be greater than the dataset size (${pointsArray.length}). Please reduce minPts.`);
      }

      // FIX 2: Validate dataset size for brute force (max 500 points)
      const BRUTE_FORCE_LIMIT = 500;
      if (pointsArray.length > BRUTE_FORCE_LIMIT) {
        throw new Error(
          `Dataset contains ${pointsArray.length} points, which exceeds the ${BRUTE_FORCE_LIMIT} point limit for this web version.\n\n` +
          `For larger datasets, please download the application and run it locally:\n` +
          `https://github.com/mahsakhakpour/mahsa-portfolio`
        );
      }

      const mccpResult = runMCCP(
        pointsArray,
        parseFloat(eps),
        minPts,
        parseFloat(radius)
      );
      
      setResult({
        best_center: mccpResult.slidingCenter as [number, number],
        max_count: mccpResult.slidingCount,
        sliding_time: mccpResult.slidingTime,
        brute_force_center: mccpResult.bruteCenter as [number, number],
        brute_force_count: mccpResult.bruteCount,
        brute_force_time: mccpResult.bruteTime,
        accuracy_percentage: mccpResult.accuracyPercentage,
        speedup_percentage: mccpResult.speedupPercentage,
        cluster_labels: mccpResult.clusterLabels
      });
    } catch (err) {
      const error = err as ErrorWithMessage;
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const loadRandomData = () => {
    const randomPoints: string[] = [];
    // Generate up to 50 random points (well below the 500 limit)
    for (let i = 0; i < 50; i++) {
      const x = (Math.random() * 20).toFixed(2);
      const y = (Math.random() * 20).toFixed(2);
      randomPoints.push(`${x},${y}`);
    }
    setPoints(randomPoints.join('\n'));
    // Clear previous result when loading new data
    setResult(null);
  };

  // Draw visualization - ONLY when result changes
  useEffect(() => {
    // Only draw if we have a valid result
    if (!result || !result.best_center || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 750;
    const height = 450;
    
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);

    const isLight = !isDarkMode;
    
    ctx.fillStyle = isLight ? '#f8f9fa' : '#0a0e27';
    ctx.fillRect(0, 0, width, height);

    let pointsArray: Point[];
    try {
      if (points.includes('\n')) {
        pointsArray = parsePoints(points);
      } else {
        const rawPoints = JSON.parse(points) as number[][];
        pointsArray = rawPoints.map(p => ({ x: p[0], y: p[1] }));
      }
    } catch {
      return;
    }

    if (pointsArray.length === 0) return;

    const slidingCenter = result.best_center;
    const bruteCenter = result.brute_force_center;
    const circleRadius = parseFloat(radius);

    let minX = Math.min(...pointsArray.map(p => p.x), slidingCenter[0] - circleRadius);
    let maxX = Math.max(...pointsArray.map(p => p.x), slidingCenter[0] + circleRadius);
    let minY = Math.min(...pointsArray.map(p => p.y), slidingCenter[1] - circleRadius);
    let maxY = Math.max(...pointsArray.map(p => p.y), slidingCenter[1] + circleRadius);
    
    if (bruteCenter) {
      minX = Math.min(minX, bruteCenter[0] - circleRadius);
      maxX = Math.max(maxX, bruteCenter[0] + circleRadius);
      minY = Math.min(minY, bruteCenter[1] - circleRadius);
      maxY = Math.max(maxY, bruteCenter[1] + circleRadius);
    }
    
    const padding = 60;
    const scaleX = (width - 2 * padding) / (maxX - minX);
    const scaleY = (height - 2 * padding) / (maxY - minY);
    
    const transformX = (x: number) => padding + (x - minX) * scaleX;
    const transformY = (y: number) => height - padding - (y - minY) * scaleY;

    // Grid
    ctx.strokeStyle = isLight ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 215, 0, 0.2)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      const x = minX + (i / 10) * (maxX - minX);
      const y = minY + (i / 10) * (maxY - minY);
      ctx.beginPath();
      ctx.moveTo(transformX(x), transformY(minY));
      ctx.lineTo(transformX(x), transformY(maxY));
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(transformX(minX), transformY(y));
      ctx.lineTo(transformX(maxX), transformY(y));
      ctx.stroke();
    }

    // Brute Force Circle (Green Dashed)
    if (bruteCenter) {
      const bruteCenterX = transformX(bruteCenter[0]);
      const bruteCenterY = transformY(bruteCenter[1]);
      const bruteRadiusPx = circleRadius * scaleX;
      
      ctx.beginPath();
      ctx.arc(bruteCenterX, bruteCenterY, bruteRadiusPx, 0, 2 * Math.PI);
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
      
      ctx.fillStyle = '#22c55e';
      ctx.font = 'bold 13px monospace';
      ctx.fillText(`Brute: ${result.brute_force_count} pts`, bruteCenterX - 45, bruteCenterY - 10);
    }

    // Sliding Circle (Yellow in dark / Navy in light)
    const slidingCenterX = transformX(slidingCenter[0]);
    const slidingCenterY = transformY(slidingCenter[1]);
    const slidingRadiusPx = circleRadius * scaleX;
    
    ctx.beginPath();
    ctx.arc(slidingCenterX, slidingCenterY, slidingRadiusPx, 0, 2 * Math.PI);
    ctx.fillStyle = isLight ? 'rgba(10, 14, 39, 0.08)' : 'rgba(184, 198, 255, 0.08)';
    ctx.fill();
    ctx.strokeStyle = isLight ? '#0a0e27' : '#ffd700';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([]);
    ctx.stroke();

    // Center marker
    ctx.fillStyle = isLight ? '#0a0e27' : '#ffd700';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('×', slidingCenterX - 7, slidingCenterY + 7);
    
    // Label
    ctx.fillStyle = isLight ? '#0a0e27' : '#ffd700';
    ctx.font = 'bold 13px monospace';
    ctx.fillText(`Sliding: ${result.max_count} pts`, slidingCenterX - 40, slidingCenterY - 18);

    // Points
    const clusterColors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];
    
    pointsArray.forEach((point, idx) => {
      const x = transformX(point.x);
      const y = transformY(point.y);
      const isInside = Math.sqrt(Math.pow(point.x - slidingCenter[0], 2) + Math.pow(point.y - slidingCenter[1], 2)) <= circleRadius;
      
      let pointColor = isLight ? '#9ca3af' : '#6b7280';
      if (result.cluster_labels && result.cluster_labels[idx] !== -1 && result.cluster_labels[idx] !== undefined) {
        pointColor = clusterColors[result.cluster_labels[idx] % clusterColors.length];
      }
      if (isInside) pointColor = isLight ? '#0a0e27' : '#b8c6ff';
      
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, 2 * Math.PI);
      ctx.fillStyle = pointColor;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });

    // Legend
    ctx.fillStyle = isLight ? '#0a0e27' : '#ffd700';
    ctx.font = 'bold 13px monospace';
    const legendText = isLight ? 'Navy = Sliding Circle | Green Dashed = Optimal' : 'Yellow = Sliding Circle | Green Dashed = Optimal';
    ctx.fillText(legendText, 20, 30);
    
  }, [result]);

  // Popup handlers
  const openPopup = (type: 'image' | 'video', src: string) => {
    setPopupContent({ type, src });
    document.body.style.overflow = 'hidden';
  };

  const closePopup = () => {
    setPopupContent(null);
    document.body.style.overflow = 'unset';
    if (popupVideoRef.current) {
      popupVideoRef.current.pause();
    }
  };

  // Escape closes the popup, Tab stays inside it, and focus returns to the
  // image or video that opened it
  const popupRef = useRef<HTMLDivElement>(null);
  useModalFocus(popupRef, popupContent !== null, closePopup);

  // Let keyboard users open an image popup with Enter or Space
  const openOnKey = (e: React.KeyboardEvent, src: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openPopup('image', src);
    }
  };

  return (
    <div className={`mccp-container ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>Maximum Circular Coverage Problem</h1>
          <h2 className="hero-subtitle">Sliding Circle Algorithm</h2>
          <p className="hero-description">
            The Maximum Circular Coverage Problem, derived from the{" "}
            <a
              href="https://arxiv.org/abs/1208.0073"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-link"
            >
              Maximum Range Sum Problem in spatial databases
            </a>
            , is to find the optimal location for a fixed-radius circle that covers the maximum number of points in 2D space. Our heuristic solution leverages the well-known{" "}
            <a
              href="https://en.wikipedia.org/wiki/DBSCAN#cite_note-dbscan-1"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-link"
            >
              DBSCAN clustering algorithm
            </a>
            . In testing on 10K and 100K points, it achieves 94–95% accuracy and runs over 99% faster than brute force (up to 238x).
            <br /><br />
            An interactive visualization built with Next.js and TypeScript, powered by a Python and FastAPI back end.
          </p>
          <div className="hero-tags">
            <span>DBSCAN</span>
            <span>Sliding Circle</span>
            <span>Next.js</span>
            <span>TypeScript</span>
            <span>Python</span>
            <span>FastAPI</span>
          </div>
        </div>
      </div>

      {/* Media Gallery */}
      <div className="media-gallery">
        <div className="media-card">
          <div className="media-title">Research Poster</div>
          <div className="media-content">
            <img 
              src="/mccp/mccp-poster.png" 
              alt="MCCP Research Poster"
              className="media-image"
              role="button"
              tabIndex={0}
              aria-label="View larger: MCCP Research Poster"
              onKeyDown={(e) => openOnKey(e, '/mccp/mccp-poster.png')}
              onClick={() => openPopup('image', '/mccp/mccp-poster.png')}
              style={{ cursor: 'pointer' }}
            />
            <div className="media-caption">Algorithm overview and results</div>
          </div>
        </div>

        <div className="media-card">
          <div className="media-title">The Problem</div>
          <div className="media-content">
            <video 
              controls
              className="media-video"
              onClick={() => openPopup('video', '/mccp/mccp-video.mp4')}
              style={{ cursor: 'pointer' }}
            >
              <source src="/mccp/mccp-video.mp4" type="video/mp4" />
              <track kind="captions" src="/mccp/mccp-video.en.vtt" srcLang="en" label="English" default />
              Your browser does not support the video tag.
            </video>
            <div className="media-caption">Introduction to the MCCP and how the Sliding Circle Algorithm solves it.</div>
            <button
              type="button"
              className="transcript-toggle"
              aria-expanded={showTranscript}
              aria-controls="mccp-video-transcript"
              onClick={() => setShowTranscript(!showTranscript)}
            >
              {showTranscript ? 'Hide transcript' : 'Show transcript'}
            </button>
            {showTranscript && (
              <p id="mccp-video-transcript" className="video-transcript">
                {VIDEO_TRANSCRIPT}
              </p>
            )}
          </div>
        </div>

        <div className="media-card">
          <div className="media-title">Algorithm Flowchart</div>
          <div className="media-content">
            <img 
              src="/mccp/chart.png" 
              alt="MCCP Algorithm Flowchart"
              className="media-image"
              role="button"
              tabIndex={0}
              aria-label="View larger: MCCP Algorithm Flowchart"
              onKeyDown={(e) => openOnKey(e, '/mccp/chart.png')}
              onClick={() => openPopup('image', '/mccp/chart.png')}
              style={{ cursor: 'pointer' }}
            />
            <div className="media-caption">Step-by-step workflow</div>
          </div>
        </div>
      </div>

      {/* Popup Overlay */}
      {popupContent && (
        <div className="popup-overlay" onClick={closePopup}>
          <div
            ref={popupRef}
            className="popup-content"
            role="dialog"
            aria-modal="true"
            aria-label={popupContent.type === 'image' ? 'Enlarged image' : 'Video'}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="popup-close" onClick={closePopup} aria-label="Close">×</button>
            {popupContent.type === 'image' ? (
              <img 
                src={popupContent.src} 
                alt="Enlarged view" 
                className="popup-image" 
              />
            ) : (
              <video 
                controls
                autoPlay
                className="popup-video"
                ref={popupVideoRef}
              >
                <source src={popupContent.src} type="video/mp4" />
                <track kind="captions" src="/mccp/mccp-video.en.vtt" srcLang="en" label="English" default />
                Your browser does not support the video tag.
              </video>
            )}
          </div>
        </div>
      )}

      {/* Input Section */}
      <div className="input-section">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="mccp-points">Enter Your Points (one pair of X,Y coordinates per line):</label>
            <textarea
              id="mccp-points"
              rows={6}
              value={points}
              onChange={(e) => setPoints(e.target.value)}
              placeholder={`Example:
1 , 2
3 , 4
5 , 6
7 , 8
9 , 10`}
              required
            />
            <div className="button-group">
              <button type="button" onClick={loadRandomData} className="btn-secondary">
                Random Data
              </button>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="mccp-eps">Cluster Distance (eps):</label>
              <input id="mccp-eps" aria-describedby="mccp-eps-hint" type="number" step="0.1" value={eps} onChange={(e) => setEps(e.target.value)} required />
              <small id="mccp-eps-hint">How close points should be to form a group</small>
            </div>
            <div className="form-group">
              <label htmlFor="mccp-min-points">Min Points (minPts):</label>
              <input id="mccp-min-points" aria-describedby="mccp-min-points-hint" type="number" step="1" value={minSamples} onChange={(e) => setMinSamples(e.target.value)} required />
              <small id="mccp-min-points-hint">Minimum points needed for a dense group</small>
            </div>
            <div className="form-group">
              <label htmlFor="mccp-radius">Circle Radius:</label>
              <input id="mccp-radius" aria-describedby="mccp-radius-hint" type="number" step="0.1" value={radius} onChange={(e) => setRadius(e.target.value)} required />
              <small id="mccp-radius-hint">Size of the coverage circle</small>
            </div>
          </div>

          <div className="button-group-full">
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Running...' : 'Run Algorithm'}
            </button>
          </div>
        </form>

        {error && <div className="error">Error: {error}</div>}
      </div>

      {/* Results Section */}
      {result && (
        <div className="results-section">
          <h2>Results</h2>
          
          <div className="visualization">
            <canvas ref={canvasRef} />
          </div>

          <div className="info-box">
            <p><strong>Solution:</strong> ({result.best_center[0].toFixed(2)}, {result.best_center[1].toFixed(2)})</p>
            <p><strong>Points Covered:</strong> {result.max_count} points</p>
            <p><strong>Accuracy:</strong> {result.accuracy_percentage.toFixed(1)}% of optimal solution</p>
            <p><strong>Speedup:</strong> {result.speedup_percentage.toFixed(1)}% faster than brute force</p>
            <p><strong>Time:</strong> {result.sliding_time.toFixed(2)} ms vs {result.brute_force_time.toFixed(2)} ms for brute force</p>
          </div>
        </div>
      )}

      {/* How It Works Section */}
      <div className="how-it-works">
        <h2>How It Works</h2>
        <div className="simple-grid">
          <div className="simple-card">
            <div className="step-num">1</div>
            <h3>Group Nearby Points</h3>
            <p>The algorithm first identifies dense clusters of points using DBSCAN, ignoring sparse areas.</p>
          </div>
          <div className="simple-card">
            <div className="step-num">2</div>
            <h3>Find Best Circle</h3>
            <p>Inside each cluster, it slides a circle to find the position that covers the most points.</p>
          </div>
          <div className="simple-card">
            <div className="step-num">3</div>
            <h3>Verify Accuracy</h3>
            <p>Results are compared with brute force to confirm accuracy and speed up.</p>
          </div>
        </div>
      </div>

      {/* Built With Section */}
      <div className="tech-stack-simple">
        <h2>Built With</h2>
        <div className="simple-grid">
          <div className="simple-card">
            <h3>Frontend</h3>
            <p>Next.js + TypeScript for interactive visualization</p>
          </div>
          <div className="simple-card">
            <h3>Backend</h3>
            <p>Python + FastAPI for high-performance algorithms</p>
          </div>
          <div className="simple-card">
            <h3>Algorithm</h3>
            <p>DBSCAN clustering + Sliding Circle optimization</p>
          </div>
        </div>
      </div>

      <footer>
        <p><strong>© 2025–2026 Mahsa Khakpour | Sliding Circle Algorithm | Interactive Visualization</strong></p>
        <p className="footer-note"><strong>Work done as a Capstone Project at Northeastern University, Vancouver Campus, under Prof. Mario Nascimento's supervision.</strong></p>
      </footer>
    </div>
  );
}