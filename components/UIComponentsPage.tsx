import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, 
  Layers, 
  Sparkles, 
  Code2, 
  Play, 
  Pause, 
  Search, 
  Cpu, 
  RefreshCw, 
  Eye, 
  Copy, 
  Check, 
  Sliders, 
  Maximize2 
} from 'lucide-react';

// Import UI Components safely
import Loader from './ui/3d-box-loader-animation';
import { GooeyText } from './ui/gooey-text-morphing';
import VaporizeTextCycle from './ui/vapour-text-effect';
import { ASCIIText } from './ui/ascii-text';
import CardSwap, { Card } from './ui/card-swap';
import { Lanyard } from './ui/lanyard';
import { SpiralAnimation } from './ui/spiral-animation';
import Strands from './ui/strands';
import BorderGlow from './ui/border-glow';
import Lightfall from './ui/lightfall';
import { ScrollBasedVelocity } from './ui/scroll-based-velocity';
import { LetterCascade } from './ui/letter-cascade';
import { TextRepel } from './ui/text-repel';
import KineticTextReveal from './ui/kinetic-text-reveal';
import CursorDrivenParticleTypography from './ui/cursor-driven-particle-typography';
import StickyScrollCards from './ui/sticky-scroll-cards';
import MagneticDock, { DockIconHome, DockIconSearch, DockIconMail, DockIconSettings, DockIconTrash } from './ui/magnetic-dock';
import MacKeyboard from './ui/mac-keyboard';
import CircuitBoard, { CircuitPattern } from './ui/circuit-board';
import FlightStatusCardAdaptive from './ui/flight-status-card';
import CollectionSurfer from './ui/collection-surfer';
import GithubCalendar from './ui/github-calendar';
import MusicPlayer from './ui/music-player';
import ScrollSplitCard from './ui/scroll-split-card';
import Signature from './ui/signature';
import HeroGeometric from './ui/hero-geometric';
import DitherPrismHero from './ui/dither-prism-hero';
import WebGLLiquid from './ui/webgl-liquid';
import SilkAurora from './ui/silk-aurora';
import ClosingPlasma from './ui/closing-plasma';
import AnimatedGradient from './ui/animated-gradient';
import LiquidChrome from './ui/liquid-chrome';

interface UIComponentDefinition {
  id: string;
  title: string;
  description: string;
  category: 'Loaders' | 'Text Effects' | 'Interactives' | 'Canvas Effects';
  difficulty: 'Basic' | 'Advanced' | 'Elite';
  controls: {
    label: string;
    type: 'text' | 'boolean' | 'number';
    key: string;
    min?: number;
    max?: number;
    step?: number;
    defaultValue: any;
  }[];
  codeSnippet: string;
  isCanvasHeavy?: boolean;
}

const UI_COMPONENTS_DATA: UIComponentDefinition[] = [
  {
    id: '3d-box-loader',
    title: '3D Isometric Box Loader',
    description: 'An advanced pure CSS/DOM 3D box loading animation with custom shadow, perspective rotation, dynamic ground lighting shine, and cascading scale effects.',
    category: 'Loaders',
    difficulty: 'Advanced',
    controls: [],
    codeSnippet: `import Loader from './ui/3d-box-loader-animation';\n\nexport default function App() {\n  return (\n    <div className="flex items-center justify-center min-h-[300px]">\n      <Loader />\n    </div>\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'gooey-text',
    title: 'Gooey Text Morphing',
    description: 'Smooth text transitions applying a sharp SVG filter matrix combination (contrast and blur threshold) to morph fluidly from word to word.',
    category: 'Text Effects',
    difficulty: 'Basic',
    controls: [
      { label: 'Words (comma-separated)', type: 'text', key: 'words', defaultValue: 'CREATIVE, INNOVATIVE, AUTHENTIC, ANSH9BOSS' },
      { label: 'Morph Time (sec)', type: 'number', key: 'morphTime', min: 0.2, max: 3, step: 0.1, defaultValue: 1.0 },
    ],
    codeSnippet: `import { GooeyText } from './ui/gooey-text-morphing';\n\nexport default function App() {\n  return (\n    <GooeyText \n      texts={["CREATIVE", "INNOVATIVE", "AUTHENTIC"]}\n      morphTime={1.0}\n      cooldownTime={0.25}\n      className="h-24 w-full"\n    />\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'vaporize-text',
    title: 'Vaporize Text Effect',
    description: 'A cutting-edge interactive text effect that disassembles lettering pixel-by-pixel into swirling floating vapor particles based on canvas coordinates.',
    category: 'Text Effects',
    difficulty: 'Elite',
    controls: [
      { label: 'Text (comma-separated)', type: 'text', key: 'words', defaultValue: 'ENGINEERING, PERSISTENCE, SCALE' },
      { label: 'Vaporize Duration (sec)', type: 'number', key: 'duration', min: 1, max: 5, step: 0.5, defaultValue: 2.0 },
    ],
    codeSnippet: `import VaporizeTextCycle from './ui/vapour-text-effect';\n\nexport default function App() {\n  return (\n    <VaporizeTextCycle \n      texts={["ENGINEERING", "SCALE"]}\n      color="rgb(147, 51, 234)"\n      animation={{\n        vaporizeDuration: 2.0,\n        fadeInDuration: 1.0,\n        waitDuration: 0.5\n      }}\n    />\n  );\n}`,
    isCanvasHeavy: true,
  },
  {
    id: 'ascii-text',
    title: 'WebGL ASCII Glitch Text',
    description: 'Dynamic interactive 3D WebGL plane text rendered with mouse-reactive wave ripples and converted in real-time into animated ASCII character matrices.',
    category: 'Text Effects',
    difficulty: 'Elite',
    controls: [
      { label: 'Text string', type: 'text', key: 'text', defaultValue: 'Aether UI' },
      { label: 'Wave distortion', type: 'boolean', key: 'enableWaves', defaultValue: true },
    ],
    codeSnippet: `import { ASCIIText } from './ui/ascii-text';\n\nexport default function App() {\n  return (\n    <div className="relative w-full h-80 bg-black overflow-hidden">\n      <ASCIIText \n        text="PORTFOLIO"\n        enableWaves={true}\n        asciiFontSize={8}\n      />\n    </div>\n  );\n}`,
    isCanvasHeavy: true,
  },
  {
    id: 'card-swap',
    title: '3D Card-Swap Stack',
    description: 'An interactive overlapping bento card stack utilizing GSAP for spatial translations, elastic drops, skews, and depth layering controls.',
    category: 'Interactives',
    difficulty: 'Advanced',
    controls: [],
    codeSnippet: `import CardSwap, { Card } from './ui/card-swap';\n\nexport default function App() {\n  return (\n    <CardSwap width={280} height={360} cardDistance={25}>\n      <Card className="bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white">\n        Card Alpha\n      </Card>\n      <Card className="bg-purple-900 border border-purple-800 flex items-center justify-center text-white">\n        Card Beta\n      </Card>\n      <Card className="bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white">\n        Card Gamma\n      </Card>\n    </CardSwap>\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'physics-lanyard',
    title: '3D Badge & Physics Lanyard',
    description: 'Dynamic real-time rigid-body physics simulation using Rapier.js and React Three Fiber. Features joint ropes, gravity, inertia, and direct mouse dragging mechanics.',
    category: 'Interactives',
    difficulty: 'Elite',
    controls: [],
    codeSnippet: `import { Lanyard } from './ui/lanyard';\n\nexport default function App() {\n  return (\n    <div className="w-full h-[500px] relative bg-[#0a0a0a]">\n      <Lanyard \n        position={[0, 0, 20]}\n        gravity={[0, -40, 0]}\n        lanyardWidth={1.2}\n      />\n    </div>\n  );\n}`,
    isCanvasHeavy: true,
  },
  {
    id: 'spiral-background',
    title: 'Fibonacci Spiral Canvas',
    description: 'An immersive mathematical simulation calculating custom spiral trajectory paths, canvas projection coordinates, and trail fading math.',
    category: 'Canvas Effects',
    difficulty: 'Advanced',
    controls: [],
    codeSnippet: `import { SpiralAnimation } from './ui/spiral-animation';\n\nexport default function App() {\n  return (\n    <div className="absolute inset-0 z-0 bg-black">\n      <SpiralAnimation />\n    </div>\n  );\n}`,
    isCanvasHeavy: true,
  },
  {
    id: 'strands',
    title: 'WebGL Luminous Strands',
    description: 'Luminous strands animated with ripples, customizable color cycles, and glass ball refraction options.',
    category: 'Canvas Effects',
    difficulty: 'Advanced',
    controls: [
      { label: 'Strand Count', type: 'number', key: 'count', min: 1, max: 12, step: 1, defaultValue: 3 },
      { label: 'Speed', type: 'number', key: 'speed', min: 0.1, max: 2, step: 0.1, defaultValue: 0.5 },
      { label: 'Thickness', type: 'number', key: 'thickness', min: 0.1, max: 2, step: 0.1, defaultValue: 0.7 },
      { label: 'Glass Sphere Refraction', type: 'boolean', key: 'glass', defaultValue: false },
    ],
    codeSnippet: `import Strands from './ui/strands';\n\nexport default function App() {\n  return (\n    <div className="w-full h-[400px] relative bg-black">\n      <Strands\n        colors={["#FF4242", "#7C3AED", "#06B6D4"]}\n        count={3}\n        speed={0.5}\n        thickness={0.7}\n        glass={false}\n      />\n    </div>\n  );\n}`,
    isCanvasHeavy: true,
  },
  {
    id: 'border-glow',
    title: 'Interactive Border Glow Card',
    description: 'An interactive card layout displaying custom border glow animations and mesh gradient effects reacting to pointer proximity.',
    category: 'Interactives',
    difficulty: 'Advanced',
    controls: [
      { label: 'Edge Sensitivity', type: 'number', key: 'edgeSensitivity', min: 10, max: 80, step: 5, defaultValue: 30 },
      { label: 'Glow Radius (px)', type: 'number', key: 'glowRadius', min: 10, max: 100, step: 5, defaultValue: 40 },
      { label: 'Glow Intensity', type: 'number', key: 'glowIntensity', min: 0.1, max: 3, step: 0.1, defaultValue: 1.0 },
    ],
    codeSnippet: `import BorderGlow from './ui/border-glow';\n\nexport default function App() {\n  return (\n    <BorderGlow\n      edgeSensitivity={30}\n      glowColor="40 80 80"\n      backgroundColor="#120F17"\n      borderRadius={28}\n      glowRadius={40}\n      glowIntensity={1.0}\n      colors={['#c084fc', '#f472b6', '#38bdf8']}\n    >\n      <div className="p-8 text-white text-center">\n        <h2 className="text-xl font-bold">Interactive Card</h2>\n        <p className="text-sm text-neutral-400 mt-2">Hover near the edges to see the border glow.</p>\n      </div>\n    </BorderGlow>\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'lightfall',
    title: 'WebGL Lightfall Tunnel',
    description: 'Immersive tunnel waterfall of falling light streaks responding dynamically to cursor movements and custom colors.',
    category: 'Canvas Effects',
    difficulty: 'Elite',
    controls: [
      { label: 'Streak Count', type: 'number', key: 'streakCount', min: 1, max: 16, step: 1, defaultValue: 8 },
      { label: 'Speed', type: 'number', key: 'speed', min: 0.1, max: 3, step: 0.1, defaultValue: 1.0 },
      { label: 'Streak Width', type: 'number', key: 'streakWidth', min: 0.5, max: 4, step: 0.5, defaultValue: 1.0 },
    ],
    codeSnippet: `import Lightfall from './ui/lightfall';\n\nexport default function App() {\n  return (\n    <div className="w-full h-[400px] relative bg-black">\n      <Lightfall\n        colors={['#A6C8FF', '#5227FF', '#FF9FFC']}\n        backgroundColor="#0A29FF"\n        speed={1}\n        streakCount={8}\n        streakWidth={1}\n      />\n    </div>\n  );\n}`,
    isCanvasHeavy: true,
  },
  {
    id: 'scroll-based-velocity',
    title: 'Parallax Velocity Scroll',
    description: 'Dual-track scrolling text that speeds up or changes direction dynamically based on layout/page scroll velocity.',
    category: 'Interactives',
    difficulty: 'Basic',
    controls: [
      { label: 'Default Velocity', type: 'number', key: 'default_velocity', min: 1, max: 20, step: 1, defaultValue: 5 },
      { label: 'Text String', type: 'text', key: 'text', defaultValue: 'Aether UI / Creative Lab / High-Performance Primitives / ' },
    ],
    codeSnippet: `import { ScrollBasedVelocity } from './ui/scroll-based-velocity';\n\nexport default function App() {\n  return (\n    <ScrollBasedVelocity\n      text="Aether UI"\n      default_velocity={5}\n      className="font-display text-center text-4xl font-bold tracking-[-0.02em] text-black drop-shadow-sm md:text-7xl md:leading-[5rem]"\n    />\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'letter-cascade',
    title: 'Framer Motion Letter Cascade',
    description: 'A hover/click-triggered typography cascade effect where letters fall and rotate in sequence using spring equations.',
    category: 'Text Effects',
    difficulty: 'Advanced',
    controls: [
      { label: 'Text String', type: 'text', key: 'text', defaultValue: 'CASCADE' },
      { label: 'Stagger Duration (sec)', type: 'number', key: 'staggerDuration', min: 0.01, max: 0.2, step: 0.01, defaultValue: 0.04 },
      { label: 'Trigger On Click', type: 'boolean', key: 'triggerOnClick', defaultValue: false },
    ],
    codeSnippet: `import { LetterCascade } from './ui/letter-cascade';\n\nexport default function App() {\n  return (\n    <LetterCascade\n      text="CASCADE"\n      className="text-6xl font-black text-purple-600"\n      staggerDuration={0.04}\n    />\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'text-repel',
    title: 'Spring Text Repel',
    description: 'Interactive typography letters that dynamically disperse or repel from the mouse cursor and bounce back.',
    category: 'Text Effects',
    difficulty: 'Advanced',
    controls: [
      { label: 'Text String', type: 'text', key: 'text', defaultValue: 'MOVE YOUR MOUSE OVER ME' },
      { label: 'Repulsion Radius', type: 'number', key: 'radius', min: 50, max: 250, step: 10, defaultValue: 120 },
      { label: 'Force Strength', type: 'number', key: 'strength', min: 10, max: 100, step: 5, defaultValue: 45 },
    ],
    codeSnippet: `import { TextRepel } from './ui/text-repel';\n\nexport default function App() {\n  return (\n    <TextRepel\n      text="MOVE YOUR MOUSE OVER ME"\n      className="text-4xl font-extrabold text-neutral-800"\n      radius={120}\n      strength={45}\n    />\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'kinetic-text-reveal',
    title: 'Kinetic Text Reveal',
    description: 'Dynamic text reveal masking animation supporting staggers by words, characters, or lines with speed control.',
    category: 'Text Effects',
    difficulty: 'Advanced',
    controls: [
      { label: 'Text String', type: 'text', key: 'text', defaultValue: 'Aether UI delivers ultimate aesthetic designs.' },
      { label: 'Split By', type: 'text', key: 'splitBy', defaultValue: 'words' },
      { label: 'Direction', type: 'text', key: 'direction', defaultValue: 'up' },
      { label: 'Stagger Speed (sec)', type: 'number', key: 'stagger', min: 0.01, max: 0.3, step: 0.01, defaultValue: 0.08 },
    ],
    codeSnippet: `import KineticTextReveal from './ui/kinetic-text-reveal';\n\nexport default function App() {\n  return (\n    <KineticTextReveal\n      text="Aether UI delivers ultimate aesthetic designs."\n      splitBy="words"\n      direction="up"\n      stagger={0.08}\n      className="text-4xl font-bold"\n    />\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'cursor-driven-particle-typography',
    title: 'Cursor Driven Particle Typography',
    description: 'Disassembles standard typography into thousands of interactive coordinates returning to base position after pointer displacement.',
    category: 'Canvas Effects',
    difficulty: 'Elite',
    controls: [
      { label: 'Text String', type: 'text', key: 'text', defaultValue: 'Aether' },
      { label: 'Particle Size', type: 'number', key: 'particleSize', min: 0.5, max: 4, step: 0.5, defaultValue: 1.5 },
      { label: 'Dispersion Strength', type: 'number', key: 'dispersionStrength', min: 5, max: 40, step: 1, defaultValue: 15 },
    ],
    codeSnippet: `import CursorDrivenParticleTypography from './ui/cursor-driven-particle-typography';\n\nexport default function App() {\n  return (\n    <div className="w-full h-[400px] relative bg-black">\n      <CursorDrivenParticleTypography\n        text="Aether"\n        fontSize={120}\n        particleSize={1.5}\n        dispersionStrength={15}\n      />\n    </div>\n  );\n}`,
    isCanvasHeavy: true,
  },
  {
    id: 'sticky-scroll-cards',
    title: 'Sticky Scroll Stack Cards',
    description: 'A stacked cards layout leveraging smooth Lenis scroll and Framer Motion parallax translations.',
    category: 'Interactives',
    difficulty: 'Advanced',
    controls: [
      { label: 'Hint Text', type: 'text', key: 'hint', defaultValue: 'scroll to explore' }
    ],
    codeSnippet: `import StickyScrollCards from './ui/sticky-scroll-cards';\n\nexport default function App() {\n  return (\n    <StickyScrollCards\n      hint="scroll to explore"\n    />\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'magnetic-dock',
    title: 'Magnetic Dock',
    description: 'An interactive macOS style magnetic dock utilizing spring systems and mouse proximity scaling calculations.',
    category: 'Interactives',
    difficulty: 'Advanced',
    controls: [
      { label: 'Icon Size (px)', type: 'number', key: 'iconSize', min: 32, max: 80, step: 4, defaultValue: 52 },
      { label: 'Max Scale', type: 'number', key: 'maxScale', min: 1.1, max: 2, step: 0.1, defaultValue: 1.4 },
      { label: 'Magnetic Distance (px)', type: 'number', key: 'magneticDistance', min: 50, max: 300, step: 10, defaultValue: 140 }
    ],
    codeSnippet: `import MagneticDock, { DockIconHome, DockIconSearch } from './ui/magnetic-dock';\n\nexport default function App() {\n  return (\n    <MagneticDock \n      items={[\n        { id: '1', label: 'Home', icon: <DockIconHome /> },\n        { id: '2', label: 'Search', icon: <DockIconSearch /> }\n      ]}\n    />\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'mac-keyboard',
    title: 'Mac Keyboard Simulator',
    description: 'An interactive 3D style macOS key-press simulator reacting to physical typing triggers with custom clean sound feedback.',
    category: 'Interactives',
    difficulty: 'Advanced',
    controls: [],
    codeSnippet: `import MacKeyboard from './ui/mac-keyboard';\n\nexport default function App() {\n  return (\n    <MacKeyboard />\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'circuit-board',
    title: 'Dynamic Circuit Board',
    description: 'Schematic printed circuit board pathways showing dynamic currents and signal pulse animations flowing between nodes.',
    category: 'Canvas Effects',
    difficulty: 'Advanced',
    controls: [
      { label: 'Pattern Style', type: 'text', key: 'pattern', defaultValue: 'data-flow' },
      { label: 'Pulse Speed (sec)', type: 'number', key: 'pulseSpeed', min: 0.5, max: 5, step: 0.5, defaultValue: 2 }
    ],
    codeSnippet: `import { CircuitPattern } from './ui/circuit-board';\n\nexport default function App() {\n  return (\n    <CircuitPattern pattern="data-flow" />\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'flight-status-card',
    title: 'Retro Flight Status Board',
    description: 'A responsive travel ticket and flight progress dashboard rendering custom retro dot matrix displays and simulated halftone gradient aesthetics.',
    category: 'Interactives',
    difficulty: 'Advanced',
    controls: [
      { label: 'Progress (%)', type: 'number', key: 'progress', min: 0, max: 100, step: 5, defaultValue: 45 },
      { label: 'Departure', type: 'text', key: 'departureCode', defaultValue: 'YYZ' },
      { label: 'Arrival', type: 'text', key: 'arrivalCode', defaultValue: 'HND' }
    ],
    codeSnippet: `import FlightStatusCardAdaptive from './ui/flight-status-card';\n\nexport default function App() {\n  return (\n    <FlightStatusCardAdaptive \n      departureCode="YYZ"\n      arrivalCode="HND"\n      progress={45}\n    />\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'collection-surfer',
    title: '3D Collection Surfer Track',
    description: 'An elite infinite horizontal items presentation layer reacting dynamically to viewport scroll position and mouse proximity sweeps.',
    category: 'Interactives',
    difficulty: 'Elite',
    controls: [
      { label: 'Interaction Variant', type: 'text', key: 'variant', defaultValue: 'magnetic' }
    ],
    codeSnippet: `import CollectionSurfer from './ui/collection-surfer';\n\nexport default function App() {\n  return (\n    <CollectionSurfer variant="magnetic" />\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'github-calendar',
    title: 'GitHub Contribution Grid',
    description: 'Dynamic live contribution tracking calendar reading details via public API, supporting square/circle shapes and custom glow intensities.',
    category: 'Interactives',
    difficulty: 'Advanced',
    controls: [
      { label: 'GitHub Username', type: 'text', key: 'username', defaultValue: 'ANSH9BOSS' },
      { label: 'Grid Shape', type: 'text', key: 'shape', defaultValue: 'rounded' },
      { label: 'Color Schema', type: 'text', key: 'colorSchema', defaultValue: 'green' }
    ],
    codeSnippet: `import GithubCalendar from './ui/github-calendar';\n\nexport default function App() {\n  return (\n    <GithubCalendar username="ANSH9BOSS" />\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'music-player',
    title: 'Vinyl Turntable Music Player',
    description: 'Realistic vinyl record turntable spinning dynamically when toggled, featuring sliding tonearms, grooved disc overlays, and direct audio hooks.',
    category: 'Interactives',
    difficulty: 'Advanced',
    controls: [
      { label: 'Audio / YT Link', type: 'text', key: 'src', defaultValue: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
      { label: 'Cover Art Image', type: 'text', key: 'coverArt', defaultValue: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300&q=80' }
    ],
    codeSnippet: `import MusicPlayer from './ui/music-player';\n\nexport default function App() {\n  return (\n    <MusicPlayer \n      src="https://www.youtube.com/watch?v=dQw4w9WgXcQ"\n      coverArt="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300&q=80"\n    />\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'scroll-split-card',
    title: 'Scroll Split Card Panel',
    description: 'A scroll-driven interactive card component separating into three individual panels and flipping 185 degrees to reveal text values.',
    category: 'Interactives',
    difficulty: 'Advanced',
    controls: [],
    codeSnippet: `import ScrollSplitCard from './ui/scroll-split-card';\n\nexport default function App() {\n  return (\n    <ScrollSplitCard\n      imageSrc="https://images.unsplash.com/photo-1773058373644-74e4120bfc77?q=80&w=1000"\n      cards={[\n        { title: "Left Tab", description: "First panel content.", bgColor: "#e2e2e2", textColor: "#111" },\n        { title: "Center Tab", description: "Second panel content.", bgColor: "#1a5bcf", textColor: "#fff" },\n        { title: "Right Tab", description: "Third panel content.", bgColor: "#1c1c1c", textColor: "#fff" }\n      ]}\n    />\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'signature',
    title: 'Signature Generator',
    description: 'An elegant vector signature rendering and masking component drawing shapes from loaded font glyphs using opentype.js.',
    category: 'Text Effects',
    difficulty: 'Elite',
    controls: [
      { label: 'Signature Text', type: 'text', key: 'text', defaultValue: 'ANSH9BOSS' },
      { label: 'Font Size (px)', type: 'number', key: 'fontSize', min: 24, max: 72, step: 2, defaultValue: 40 },
      { label: 'Draw Speed (sec)', type: 'number', key: 'duration', min: 0.5, max: 4, step: 0.2, defaultValue: 1.5 }
    ],
    codeSnippet: `import Signature from './ui/signature';\n\nexport default function App() {\n  return (\n    <Signature \n      text="ANSH9BOSS"\n      fontSize={40}\n      duration={1.5}\n    />\n  );\n}`,
    isCanvasHeavy: false,
  },
  {
    id: 'hero-geometric',
    title: 'Hero Geometric Shader',
    description: 'An elegant header presentation background displaying pixel dither grids and diagonal colors in real-time.',
    category: 'Canvas Effects',
    difficulty: 'Advanced',
    controls: [
      { label: 'Color 1', type: 'text', key: 'color1', defaultValue: '#3B82F6' },
      { label: 'Color 2', type: 'text', key: 'color2', defaultValue: '#F0F9FF' },
      { label: 'Flow Speed', type: 'number', key: 'speed', min: 0.2, max: 4, step: 0.2, defaultValue: 1.0 }
    ],
    codeSnippet: `import HeroGeometric from './ui/hero-geometric';\n\nexport default function App() {\n  return (\n    <HeroGeometric\n      title1="Aether UI"\n      title2="Design Lab"\n      description="Premium creative layout modules."\n      color1="#3B82F6"\n      color2="#F0F9FF"\n      speed={1.0}\n    />\n  );\n}`,
    isCanvasHeavy: true,
  },
  {
    id: 'dither-prism-hero',
    title: 'Dither Prism Hero Shader',
    description: 'Immersive dark dithered prism landscape shader featuring floating particles and coordinate distortion.',
    category: 'Canvas Effects',
    difficulty: 'Elite',
    controls: [
      { label: 'Dither Strength', type: 'number', key: 'ditherIntensity', min: 0.05, max: 0.8, step: 0.05, defaultValue: 0.15 },
      { label: 'Prism Intensity', type: 'number', key: 'prismIntensity', min: 0.1, max: 1.0, step: 0.1, defaultValue: 0.5 },
      { label: 'Flow Speed', type: 'number', key: 'speed', min: 0.2, max: 3, step: 0.1, defaultValue: 1.0 }
    ],
    codeSnippet: `import DitherPrismHero from './ui/dither-prism-hero';\n\nexport default function App() {\n  return (\n    <DitherPrismHero\n      title1="PRISMATIC"\n      title2="CHROMATIC"\n      color1="#0f0f23"\n      color2="#6366f1"\n      color3="#ec4899"\n      speed={1.0}\n      ditherIntensity={0.15}\n      prismIntensity={0.5}\n    />\n  );\n}`,
    isCanvasHeavy: true,
  },
  {
    id: 'webgl-liquid',
    title: 'WebGL Liquid Shader',
    description: 'A cinematic fluid background generator with custom flow strength inputs, grain shaders, and reveal logic.',
    category: 'Canvas Effects',
    difficulty: 'Elite',
    controls: [
      { label: 'Deep Tint', type: 'text', key: 'colorDeep', defaultValue: '#04050b' },
      { label: 'Mid Tint', type: 'text', key: 'colorMid', defaultValue: '#134d93' },
      { label: 'Highlight Tint', type: 'text', key: 'colorHighlight', defaultValue: '#8cecff' },
      { label: 'Flow Strength', type: 'number', key: 'flowStrength', min: 0.2, max: 3, step: 0.1, defaultValue: 1.0 },
      { label: 'Flow Speed', type: 'number', key: 'speed', min: 0.2, max: 3, step: 0.1, defaultValue: 1.0 }
    ],
    codeSnippet: `import WebGLLiquid from './ui/webgl-liquid';\n\nexport default function App() {\n  return (\n    <WebGLLiquid\n      colorDeep="#04050b"\n      colorMid="#134d93"\n      colorHighlight="#8cecff"\n      speed={1.0}\n      flowStrength={1.0}\n    />\n  );\n}`,
    isCanvasHeavy: true,
  },
  {
    id: 'silk-aurora',
    title: 'Silk Aurora Shader',
    description: 'An organic wavy silk ribbon background reacting to mouse displacement vectors.',
    category: 'Canvas Effects',
    difficulty: 'Elite',
    controls: [
      { label: 'Ribbon Base Color', type: 'text', key: 'baseColor', defaultValue: '#050507' },
      { label: 'Mid Color', type: 'text', key: 'midColor', defaultValue: '#14151d' },
      { label: 'Accent Color', type: 'text', key: 'accentColor', defaultValue: '#6ed6c9' },
      { label: 'Flow Speed', type: 'number', key: 'speed', min: 0.2, max: 3, step: 0.1, defaultValue: 1.0 }
    ],
    codeSnippet: `import SilkAurora from './ui/silk-aurora';\n\nexport default function App() {\n  return (\n    <SilkAurora\n      baseColor="#050507"\n      midColor="#14151d"\n      accentColor="#6ed6c9"\n      speed={1.0}\n    />\n  );\n}`,
    isCanvasHeavy: true,
  },
  {
    id: 'closing-plasma',
    title: 'Closing Plasma Shader',
    description: 'An interactive plasma shader morphing dynamically between dark and light themes.',
    category: 'Canvas Effects',
    difficulty: 'Advanced',
    controls: [
      { label: 'Plasma Turbulence', type: 'number', key: 'turbulence', min: 0.2, max: 3, step: 0.1, defaultValue: 1.0 },
      { label: 'Flow Speed', type: 'number', key: 'speed', min: 0.2, max: 3, step: 0.1, defaultValue: 1.0 }
    ],
    codeSnippet: `import ClosingPlasma from './ui/closing-plasma';\n\nexport default function App() {\n  return (\n    <ClosingPlasma speed={1.0} turbulence={1.0} />\n  );\n}`,
    isCanvasHeavy: true,
  },
  {
    id: 'animated-gradient',
    title: 'Animated Gradient WebGL2',
    description: 'WebGL2-based grid texture displaying rotating checks and stripes with adjustable softness.',
    category: 'Canvas Effects',
    difficulty: 'Advanced',
    controls: [
      { label: 'Preset Style', type: 'text', key: 'preset', defaultValue: 'Aurora' },
      { label: 'Flow Speed', type: 'number', key: 'speed', min: 5, max: 50, step: 5, defaultValue: 15 }
    ],
    codeSnippet: `import AnimatedGradient from './ui/animated-gradient';\n\nexport default function App() {\n  return (\n    <AnimatedGradient config={{ preset: "Aurora" }} />\n  );\n}`,
    isCanvasHeavy: true,
  },
  {
    id: 'liquid-chrome',
    title: 'Liquid Chrome Metal',
    description: 'Realistic metallic mercury-like liquid chrome shader with interactive domain warping ripples.',
    category: 'Canvas Effects',
    difficulty: 'Advanced',
    controls: [
      { label: 'Wave Amplitude', type: 'number', key: 'amplitude', min: 0.1, max: 2, step: 0.1, defaultValue: 0.6 },
      { label: 'Flow Speed', type: 'number', key: 'speed', min: 0.2, max: 3, step: 0.1, defaultValue: 1.0 }
    ],
    codeSnippet: `import LiquidChrome from './ui/liquid-chrome';\n\nexport default function App() {\n  return (\n    <LiquidChrome speed={1.0} amplitude={0.6} />\n  );\n}`,
    isCanvasHeavy: true,
  }
];

export const UIComponentsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Record<string, 'preview' | 'code'>>({});
  const [mountedSandbox, setMountedSandbox] = useState<Record<string, boolean>>({});
  const [componentState, setComponentState] = useState<Record<string, Record<string, any>>>(() => {
    const initialState: Record<string, Record<string, any>> = {};
    UI_COMPONENTS_DATA.forEach(comp => {
      initialState[comp.id] = {};
      comp.controls.forEach(ctrl => {
        initialState[comp.id][ctrl.key] = ctrl.defaultValue;
      });
    });
    return initialState;
  });

  const categories = ['All', 'Loaders', 'Text Effects', 'Interactives', 'Canvas Effects'];

  const filteredComponents = UI_COMPONENTS_DATA.filter(comp => {
    const matchesCategory = selectedCategory === 'All' || comp.category === selectedCategory;
    const matchesSearch = comp.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          comp.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleControlChange = (componentId: string, controlKey: string, value: any) => {
    setComponentState(prev => ({
      ...prev,
      [componentId]: {
        ...prev[componentId],
        [controlKey]: value
      }
    }));
  };

  return (
    <div className="relative min-h-screen pt-40 pb-20 px-4 bg-neutral-50 overflow-hidden">
      {/* Background Subtle Lines */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <SpiralAnimation />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <header className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-mono font-bold uppercase tracking-[0.4em] text-purple-600 bg-purple-100 border border-purple-200/50 px-4 py-1.5 rounded-full inline-block mb-4">
              Creative Lab
            </span>
            <h1 className="text-6xl md:text-9xl font-black text-neutral-900 tracking-tighter mb-6 uppercase italic text-balance">
              UI <span className="text-purple-600/20">COMPONENTS</span>
            </h1>
            <p className="text-neutral-500 text-xs md:text-sm font-bold uppercase tracking-[0.4em] max-w-4xl mx-auto leading-relaxed">
              Highly interactive modular animations, mathematical physics engines, and custom visual layers.
            </p>
          </motion.div>
        </header>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 bg-white/70 backdrop-blur border border-neutral-200/80 p-6 rounded-3xl shadow-xl shadow-neutral-900/5">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30 scale-105'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              placeholder="SEARCH COMPONENTS..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-100 border border-neutral-200 text-neutral-800 pl-11 pr-4 py-3 rounded-full text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all placeholder:text-neutral-400"
            />
          </div>
        </div>

        {/* Grouped Component Categories */}
        <div className="space-y-24">
          {categories.filter(cat => selectedCategory === 'All' || cat === selectedCategory).map(cat => {
            if (cat === 'All') return null;
            const catComponents = filteredComponents.filter(c => c.category === cat);
            if (catComponents.length === 0) return null;

            return (
              <div key={cat} className="space-y-10">
                {/* Category Header */}
                <div className="flex items-center gap-4 border-b border-neutral-200 pb-4 pt-6">
                  <h2 className="text-xl md:text-2xl font-black text-neutral-900 tracking-tight uppercase italic flex items-center gap-2">
                    <span className="text-purple-600">#</span> {cat}
                    <span className="font-mono font-normal not-italic text-xs text-neutral-550 bg-neutral-100 border border-neutral-200/50 px-2.5 py-0.5 rounded-full ml-2">
                      {catComponents.length} {catComponents.length === 1 ? 'component' : 'components'}
                    </span>
                  </h2>
                  <div className="flex-1 h-[1px] bg-neutral-200/60" />
                </div>

                <div className="grid grid-cols-1 gap-12">
                  {catComponents.map((comp) => {
            const tab = activeTab[comp.id] || 'preview';
            const state = componentState[comp.id];
            const isSandboxMounted = mountedSandbox[comp.id] || !comp.isCanvasHeavy;

            return (
              <motion.div
                key={comp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                id={comp.id}
                className="bg-white border border-neutral-200/80 rounded-[2.5rem] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 relative group"
              >
                {/* Visual Showcase (Preview/Code Area) - 8 cols */}
                <div className="lg:col-span-8 flex flex-col h-[480px] lg:h-[550px] border-b lg:border-b-0 lg:border-r border-neutral-100 bg-[#0a0a0a] relative overflow-hidden">
                  
                  {/* Top Bar Controls */}
                  <div className="absolute top-4 left-4 right-4 z-40 flex justify-between items-center bg-black/40 backdrop-blur-md border border-white/10 px-4 py-2 rounded-2xl">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${comp.isCanvasHeavy ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                      <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold">
                        {comp.category} • {comp.difficulty}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setActiveTab(prev => ({ ...prev, [comp.id]: 'preview' }))}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider font-bold transition-all ${
                          tab === 'preview' ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        Preview
                      </button>
                      <button
                        onClick={() => setActiveTab(prev => ({ ...prev, [comp.id]: 'code' }))}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider font-bold transition-all ${
                          tab === 'code' ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        Code
                      </button>
                    </div>
                  </div>

                  {/* Render Tab Content */}
                  <div className="flex-1 w-full h-full relative">
                    <AnimatePresence mode="wait">
                      {tab === 'preview' ? (
                        <motion.div
                          key="preview-tab"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="w-full h-full flex items-center justify-center relative overflow-hidden"
                        >
                          {isSandboxMounted ? (
                            <div className="w-full h-full flex items-center justify-center relative">
                              {/* DYNAMIC COMPONENT RESOLUTION */}
                              {comp.id === '3d-box-loader' && (
                                <div className="scale-75 md:scale-90 transform-gpu flex items-center justify-center">
                                  <Loader backgroundColor="#0a0a0a" />
                                </div>
                              )}

                              {comp.id === 'gooey-text' && (
                                <div className="w-full h-48 flex items-center justify-center text-white">
                                  <GooeyText 
                                    texts={(state.words || '').split(',').map((w: string) => w.trim())}
                                    morphTime={state.morphTime || 1.0}
                                    cooldownTime={0.25}
                                    className="h-24 w-full"
                                    textClassName="text-white font-black tracking-tight uppercase"
                                  />
                                </div>
                              )}

                              {comp.id === 'vaporize-text' && (
                                <div className="w-full h-48 flex items-center justify-center text-white">
                                  <VaporizeTextCycle 
                                    texts={(state.words || '').split(',').map((w: string) => w.trim())}
                                    font={{
                                      fontFamily: 'Inter, sans-serif',
                                      fontSize: '48px',
                                      fontWeight: 900
                                    }}
                                    color="rgb(168, 85, 247)"
                                    spread={5}
                                    density={5}
                                    animation={{
                                      vaporizeDuration: state.duration || 2.0,
                                      fadeInDuration: 1.0,
                                      waitDuration: 0.5
                                    }}
                                    alignment="center"
                                  />
                                </div>
                              )}

                              {comp.id === 'ascii-text' && (
                                <div className="absolute inset-0 w-full h-full">
                                  <ASCIIText 
                                    text={state.text || 'Aether UI'}
                                    enableWaves={state.enableWaves}
                                    asciiFontSize={7}
                                    textFontSize={160}
                                  />
                                </div>
                              )}

                              {comp.id === 'card-swap' && (
                                <div className="w-full h-full flex items-center justify-center">
                                  <div className="relative w-72 h-80 flex items-center justify-center">
                                    <CardSwap width={240} height={320} cardDistance={22} verticalDistance={28}>
                                      <Card className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 text-white flex flex-col justify-between shadow-2xl">
                                        <div className="flex justify-between items-start">
                                          <Cpu className="w-8 h-8 text-purple-400" />
                                          <span className="text-[10px] font-mono text-neutral-400 border border-white/10 px-2 py-0.5 rounded">RXP-01</span>
                                        </div>
                                        <div>
                                          <h4 className="text-lg font-bold uppercase tracking-tight mb-2">NEURAL ENGINE</h4>
                                          <p className="text-xs text-neutral-400 font-mono">GSAP dynamic spatial translates</p>
                                        </div>
                                      </Card>
                                      <Card className="bg-purple-950 border border-purple-800 rounded-3xl p-6 text-white flex flex-col justify-between shadow-2xl">
                                        <div className="flex justify-between items-start">
                                          <Sparkles className="w-8 h-8 text-purple-400" />
                                          <span className="text-[10px] font-mono text-neutral-400 border border-white/10 px-2 py-0.5 rounded">RXP-02</span>
                                        </div>
                                        <div>
                                          <h4 className="text-lg font-bold uppercase tracking-tight mb-2">SYNAPSE FLOW</h4>
                                          <p className="text-xs text-neutral-400 font-mono">Bending transforms and skews</p>
                                        </div>
                                      </Card>
                                      <Card className="bg-neutral-950 border border-neutral-800 rounded-3xl p-6 text-white flex flex-col justify-between shadow-2xl">
                                        <div className="flex justify-between items-start">
                                          <Layers className="w-8 h-8 text-purple-400" />
                                          <span className="text-[10px] font-mono text-neutral-400 border border-white/10 px-2 py-0.5 rounded">RXP-03</span>
                                        </div>
                                        <div>
                                          <h4 className="text-lg font-bold uppercase tracking-tight mb-2">HYPER DECK</h4>
                                          <p className="text-xs text-neutral-400 font-mono">Continuous infinite cycle</p>
                                        </div>
                                      </Card>
                                    </CardSwap>
                                  </div>
                                </div>
                              )}

                              {comp.id === 'physics-lanyard' && (
                                <div className="absolute inset-0 w-full h-full">
                                  <Lanyard 
                                    position={[0, 0, 20]}
                                    gravity={[0, -40, 0]}
                                    lanyardWidth={1.2}
                                    imageFit="cover"
                                  />
                                </div>
                              )}

                              {comp.id === 'spiral-background' && (
                                <div className="absolute inset-0 w-full h-full">
                                  <SpiralAnimation />
                                </div>
                              )}

                              {comp.id === 'strands' && (
                                <div className="absolute inset-0 w-full h-full bg-black">
                                  <Strands 
                                    count={state.count}
                                    speed={state.speed}
                                    thickness={state.thickness}
                                    glass={state.glass}
                                  />
                                </div>
                              )}

                              {comp.id === 'border-glow' && (
                                <div className="w-full h-full flex items-center justify-center p-6">
                                  <BorderGlow 
                                    edgeSensitivity={state.edgeSensitivity}
                                    glowRadius={state.glowRadius}
                                    glowIntensity={state.glowIntensity}
                                    colors={['#c084fc', '#f472b6', '#38bdf8']}
                                    backgroundColor="#120F17"
                                    borderRadius={24}
                                  >
                                    <div className="p-8 text-white text-center font-mono select-none">
                                      <h2 className="text-xl font-bold uppercase tracking-widest text-purple-400">Aether UI Card</h2>
                                      <p className="text-xs text-neutral-400 mt-3 max-w-xs leading-relaxed">
                                        Hover near the card perimeter to activate the directional glow cone.
                                      </p>
                                    </div>
                                  </BorderGlow>
                                </div>
                              )}

                              {comp.id === 'lightfall' && (
                                <div className="absolute inset-0 w-full h-full bg-black">
                                  <Lightfall 
                                    streakCount={state.streakCount}
                                    speed={state.speed}
                                    streakWidth={state.streakWidth}
                                  />
                                </div>
                              )}

                              {comp.id === 'scroll-based-velocity' && (
                                <div className="w-full h-full flex flex-col justify-center items-center overflow-hidden bg-white/50 border border-neutral-100 rounded-3xl p-6">
                                  <ScrollBasedVelocity 
                                    text={state.text}
                                    default_velocity={state.default_velocity}
                                    className="font-black text-3xl sm:text-5xl text-neutral-900 tracking-tighter uppercase italic py-2"
                                  />
                                </div>
                              )}

                              {comp.id === 'letter-cascade' && (
                                <div className="w-full h-full flex items-center justify-center bg-white/50 border border-neutral-100 rounded-3xl">
                                  <LetterCascade 
                                    text={state.text}
                                    staggerDuration={state.staggerDuration}
                                    triggerOnClick={state.triggerOnClick}
                                    className="text-4xl sm:text-6xl font-black tracking-tighter uppercase italic text-purple-600"
                                  />
                                </div>
                              )}

                              {comp.id === 'text-repel' && (
                                <div className="w-full h-full flex items-center justify-center px-4 bg-white/50 border border-neutral-100 rounded-3xl">
                                  <TextRepel 
                                    text={state.text}
                                    radius={state.radius}
                                    strength={state.strength}
                                    className="text-3xl sm:text-5xl font-black text-neutral-800 tracking-tight text-center"
                                  />
                                </div>
                              )}

                              {comp.id === 'kinetic-text-reveal' && (
                                <div className="w-full h-full flex items-center justify-center p-6 bg-white border border-neutral-100 rounded-3xl">
                                  <KineticTextReveal 
                                    text={state.text}
                                    splitBy={state.splitBy}
                                    direction={state.direction}
                                    stagger={state.stagger}
                                    className="text-2xl sm:text-4xl font-extrabold text-neutral-900 text-center tracking-tight text-balance leading-snug"
                                  />
                                </div>
                              )}

                              {comp.id === 'cursor-driven-particle-typography' && (
                                <div className="absolute inset-0 w-full h-full bg-[#0a0a0a]">
                                  <CursorDrivenParticleTypography 
                                    text={state.text}
                                    particleSize={state.particleSize}
                                    dispersionStrength={state.dispersionStrength}
                                    color="#a78bfa"
                                  />
                                </div>
                              )}

                              {comp.id === 'sticky-scroll-cards' && (
                                <div className="absolute inset-0 w-full h-full overflow-y-auto">
                                  <StickyScrollCards 
                                    hint={state.hint}
                                  />
                                </div>
                              )}

                              {comp.id === 'magnetic-dock' && (
                                <div className="w-full h-full flex items-center justify-center bg-neutral-900 border border-neutral-800 rounded-3xl p-6">
                                  <MagneticDock 
                                    iconSize={state.iconSize}
                                    maxScale={state.maxScale}
                                    magneticDistance={state.magneticDistance}
                                    items={[
                                      { id: 'home', label: 'Home', icon: <DockIconHome className="w-full h-full" /> },
                                      { id: 'search', label: 'Search', icon: <DockIconSearch className="w-full h-full" /> },
                                      { id: 'mail', label: 'Mail', icon: <DockIconMail className="w-full h-full" />, badge: 3 },
                                      { id: 'settings', label: 'Settings', icon: <DockIconSettings className="w-full h-full" /> },
                                      { id: 'trash', label: 'Trash', icon: <DockIconTrash className="w-full h-full" /> }
                                    ]}
                                  />
                                </div>
                              )}

                              {comp.id === 'mac-keyboard' && (
                                <div className="w-full h-full overflow-auto flex items-center justify-center p-6 bg-neutral-950 border border-neutral-900 rounded-3xl">
                                  <MacKeyboard />
                                </div>
                              )}

                              {comp.id === 'circuit-board' && (
                                <div className="w-full h-full flex items-center justify-center p-6 bg-neutral-950 border border-neutral-900 rounded-3xl overflow-hidden">
                                  <CircuitPattern 
                                    pattern={state.pattern || 'data-flow'}
                                    pulseSpeed={state.pulseSpeed}
                                    width={480}
                                    height={320}
                                  />
                                </div>
                              )}

                              {comp.id === 'flight-status-card' && (
                                <div className="w-full h-full flex items-center justify-center p-6 bg-neutral-950 border border-neutral-900 rounded-3xl">
                                  <FlightStatusCardAdaptive 
                                    departureCode={state.departureCode}
                                    arrivalCode={state.arrivalCode}
                                    progress={state.progress}
                                  />
                                </div>
                              )}

                              {comp.id === 'collection-surfer' && (
                                <div className="absolute inset-0 w-full h-full overflow-y-auto">
                                  <CollectionSurfer 
                                    variant={state.variant || 'magnetic'}
                                  />
                                </div>
                              )}

                              {comp.id === 'github-calendar' && (
                                <div className="w-full h-full overflow-x-auto flex items-center justify-center p-6 bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-900 rounded-3xl">
                                  <GithubCalendar 
                                    username={state.username || 'ANSH9BOSS'}
                                    shape={state.shape || 'rounded'}
                                    colorSchema={state.colorSchema || 'green'}
                                  />
                                </div>
                              )}

                              {comp.id === 'music-player' && (
                                <div className="w-full h-full flex items-center justify-center p-6 bg-neutral-900 border border-neutral-800 rounded-3xl">
                                  <MusicPlayer 
                                    src={state.src || 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'}
                                    coverArt={state.coverArt || 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300&q=80'}
                                  />
                                </div>
                              )}

                              {comp.id === 'scroll-split-card' && (
                                  <div className="absolute inset-0 w-full h-full overflow-y-auto">
                                    <ScrollSplitCard 
                                      imageSrc="https://images.unsplash.com/photo-1773058373644-74e4120bfc77?q=80&w=1000"
                                      cards={[
                                        { title: "Going Zero to One", description: "If you're navigating a new business... breaking into a new market.", bgColor: "#e2e2e2", textColor: "#111" },
                                        { title: "Scaling from One to N", description: "If you've achieved Product/Market Fit...", bgColor: "#1a5bcf", textColor: "#fff" },
                                        { title: "Need Quick Solutions", description: "If you know exactly what you want and need...", bgColor: "#1c1c1c", textColor: "#fff" }
                                      ]}
                                    />
                                  </div>
                              )}

                              {comp.id === 'signature' && (
                                <div className="w-full h-full flex items-center justify-center p-6 bg-neutral-950 border border-neutral-900 rounded-3xl">
                                  <Signature 
                                    text={state.text || 'ANSH9BOSS'}
                                    fontSize={state.fontSize || 40}
                                    duration={state.duration || 1.5}
                                    color="#c084fc"
                                  />
                                </div>
                              )}

                              {comp.id === 'hero-geometric' && (
                                <div className="absolute inset-0 w-full h-full">
                                  <HeroGeometric 
                                    title1="Aether UI"
                                    title2="Creative Lab"
                                    description="A premium high-fidelity React + Vite component library."
                                    color1={state.color1}
                                    color2={state.color2}
                                    speed={state.speed}
                                  />
                                </div>
                              )}

                              {comp.id === 'dither-prism-hero' && (
                                <div className="absolute inset-0 w-full h-full">
                                  <DitherPrismHero 
                                    title1="CHROMATIC"
                                    title2="DITHER LANDSCAPE"
                                    speed={state.speed}
                                    ditherIntensity={state.ditherIntensity}
                                    prismIntensity={state.prismIntensity}
                                  />
                                </div>
                              )}

                              {comp.id === 'webgl-liquid' && (
                                <div className="absolute inset-0 w-full h-full">
                                  <WebGLLiquid 
                                    title="Fluid Liquid Shader"
                                    description="Cinematic real-time domain-warped liquid field layout."
                                    colorDeep={state.colorDeep}
                                    colorMid={state.colorMid}
                                    colorHighlight={state.colorHighlight}
                                    flowStrength={state.flowStrength}
                                    speed={state.speed}
                                  />
                                </div>
                              )}

                              {comp.id === 'silk-aurora' && (
                                <div className="absolute inset-0 w-full h-full">
                                  <SilkAurora 
                                    title="Pearl Silk Ribbon"
                                    baseColor={state.baseColor}
                                    midColor={state.midColor}
                                    accentColor={state.accentColor}
                                    speed={state.speed}
                                  />
                                </div>
                              )}

                              {comp.id === 'closing-plasma' && (
                                <div className="absolute inset-0 w-full h-full">
                                  <ClosingPlasma 
                                    speed={state.speed}
                                    turbulence={state.turbulence}
                                  />
                                </div>
                              )}

                              {comp.id === 'animated-gradient' && (
                                <div className="absolute inset-0 w-full h-full">
                                  <AnimatedGradient 
                                    config={{
                                      preset: state.preset as any || 'Aurora',
                                      speed: state.speed
                                    }}
                                  />
                                </div>
                              )}

                              {comp.id === 'liquid-chrome' && (
                                <div className="absolute inset-0 w-full h-full bg-black">
                                  <LiquidChrome 
                                    speed={state.speed}
                                    amplitude={state.amplitude}
                                  />
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="text-center p-8 relative z-10 flex flex-col items-center justify-center max-w-sm">
                              <span className="w-12 h-12 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center mb-4">
                                <Cpu className="w-6 h-6 text-purple-400" />
                              </span>
                              <h4 className="text-white font-bold text-lg mb-2">Canvas Sandbox Sandboxed</h4>
                              <p className="text-xs text-neutral-400 leading-relaxed mb-6">
                                To maximize performance and prevent WebGL context overload, this graphic is suspended. Click to mount this simulation.
                              </p>
                              <button
                                onClick={() => setMountedSandbox(prev => ({ ...prev, [comp.id]: true }))}
                                className="bg-purple-600 hover:bg-purple-700 text-white font-mono text-xs px-6 py-2.5 rounded-full uppercase tracking-wider font-bold flex items-center gap-2"
                              >
                                <Play className="w-3.5 h-3.5 fill-current" /> Load Interactive Sandbox
                              </button>
                            </div>
                          )}
                        </motion.div>
                      ) : (
                        <motion.div
                          key="code-tab"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="w-full h-full p-8 pt-20 font-mono text-xs overflow-y-auto bg-[#0a0a0a] text-neutral-300 select-all scrollbar-thin"
                        >
                          <div className="absolute top-16 right-4">
                            <button
                              onClick={() => handleCopyCode(comp.id, comp.codeSnippet)}
                              className="bg-white/10 border border-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg text-[10px] font-mono text-white flex items-center gap-1.5 font-bold transition-all"
                            >
                              {copiedId === comp.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied!
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" /> Copy Code
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="p-4 rounded-xl bg-black/60 border border-white/5 whitespace-pre-wrap leading-relaxed select-text">
                            <code>{comp.codeSnippet}</code>
                          </pre>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Sidebar controls / info panel - 4 cols */}
                <div className="lg:col-span-4 p-8 flex flex-col justify-between bg-white h-auto lg:h-[550px]">
                  <div>
                    <h3 className="text-2xl font-black italic tracking-tight uppercase text-neutral-900 mb-3">
                      {comp.title}
                    </h3>
                    <p className="text-neutral-500 text-xs md:text-sm leading-relaxed mb-6">
                      {comp.description}
                    </p>

                    {/* Parameters / Adjustment Controls */}
                    {comp.controls.length > 0 && (
                      <div className="border-t border-neutral-100 pt-6 mt-6">
                        <div className="flex items-center gap-2 mb-4">
                          <Sliders className="w-4 h-4 text-purple-600" />
                          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-800">
                            Adjust Parameters
                          </h4>
                        </div>
                        <div className="space-y-4">
                          {comp.controls.map(ctrl => (
                            <div key={ctrl.key} className="space-y-1.5">
                              <label className="text-[10px] font-mono font-bold uppercase tracking-wide text-neutral-500 flex justify-between">
                                <span>{ctrl.label}</span>
                                {ctrl.type === 'number' && (
                                  <span className="text-purple-600">{state[ctrl.key]}</span>
                                )}
                              </label>

                              {ctrl.type === 'text' && (
                                <input
                                  type="text"
                                  value={state[ctrl.key]}
                                  onChange={e => handleControlChange(comp.id, ctrl.key, e.target.value)}
                                  className="w-full bg-neutral-100 border border-neutral-200 text-neutral-800 px-3 py-2 rounded-lg text-[11px] font-mono focus:outline-none focus:ring-1 focus:ring-purple-500"
                                />
                              )}

                              {ctrl.type === 'number' && (
                                <input
                                  type="range"
                                  min={ctrl.min}
                                  max={ctrl.max}
                                  step={ctrl.step}
                                  value={state[ctrl.key]}
                                  onChange={e => handleControlChange(comp.id, ctrl.key, parseFloat(e.target.value))}
                                  className="w-full accent-purple-600 h-1 bg-neutral-100 rounded-lg cursor-pointer"
                                />
                              )}

                              {ctrl.type === 'boolean' && (
                                <button
                                  onClick={() => handleControlChange(comp.id, ctrl.key, !state[ctrl.key])}
                                  className={`px-4 py-2 rounded-lg text-[10px] font-mono uppercase tracking-widest font-bold border transition-all ${
                                    state[ctrl.key]
                                      ? 'bg-purple-50 border-purple-200 text-purple-600'
                                      : 'bg-neutral-50 border-neutral-200 text-neutral-500'
                                  }`}
                                >
                                  {state[ctrl.key] ? 'ENABLED' : 'DISABLED'}
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-neutral-100 pt-6 flex justify-between items-center mt-6">
                    <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
                      PERFORMANCE: {comp.isCanvasHeavy ? 'GPU BOUND' : 'DOM FLUID'}
                    </span>
                    {comp.isCanvasHeavy && isSandboxMounted && (
                      <button
                        onClick={() => setMountedSandbox(prev => ({ ...prev, [comp.id]: false }))}
                        className="text-neutral-400 hover:text-neutral-800 text-[10px] font-mono uppercase tracking-widest font-bold flex items-center gap-1"
                        title="Suspend to save CPU/GPU cycles"
                      >
                        <Pause className="w-3 h-3" /> Suspend
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Terminal Call to Action for User Prompts */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32 p-12 bg-[#09090b] border border-neutral-800 rounded-[3rem] shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7">
              <div className="flex items-center gap-2.5 mb-6">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-[0.2em] ml-2">AWAITING DIRECTIVES</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tighter uppercase italic">
                PROMPT <span className="text-purple-500/40">NEW COMPONENTS</span>
              </h2>
              <p className="text-neutral-400 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
                This laboratory page is entirely dynamically generated! Just ask me in the chat sidebar to add a new custom UI component, card widget, or physics asset. Try something like:
              </p>
              
              <ul className="space-y-3 font-mono text-xs text-neutral-300">
                <li className="flex items-center gap-3 bg-neutral-900/50 border border-neutral-800/60 p-3 rounded-xl hover:border-purple-500/30 hover:bg-neutral-900 transition-all cursor-pointer">
                  <span className="text-purple-400 font-bold">$</span>
                  <span>"Add an interactive visual audio frequency wave bar widget"</span>
                </li>
                <li className="flex items-center gap-3 bg-neutral-900/50 border border-neutral-800/60 p-3 rounded-xl hover:border-purple-500/30 hover:bg-neutral-900 transition-all cursor-pointer">
                  <span className="text-purple-400 font-bold">$</span>
                  <span>"Create a custom Neomorphic dashboard controller with dials"</span>
                </li>
                <li className="flex items-center gap-3 bg-neutral-900/50 border border-neutral-800/60 p-3 rounded-xl hover:border-purple-500/30 hover:bg-neutral-900 transition-all cursor-pointer">
                  <span className="text-purple-400 font-bold">$</span>
                  <span>"Add a premium particles canvas background preset with wind physics"</span>
                </li>
              </ul>
            </div>

            <div className="md:col-span-5 h-full flex flex-col justify-center items-center p-8 bg-neutral-950 border border-neutral-800 rounded-2xl relative">
              <Terminal className="w-16 h-16 text-purple-500 mb-6 animate-pulse" />
              <div className="text-center font-mono text-xs">
                <span className="text-neutral-400 font-bold">CON_SYS_LISTENING</span>
                <p className="text-[10px] text-neutral-500 uppercase tracking-widest mt-1">DIRECT PORTAL CONNECTED</p>
                
                <div className="mt-6 border-t border-neutral-800 pt-6">
                  <span className="bg-neutral-900 border border-neutral-800 text-purple-400 px-4 py-1.5 rounded-full font-bold uppercase tracking-widest text-[9px]">
                    READY FOR PROMPTS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
