import React from "react";
import { cn } from "@/lib/utils";
import {
  IconTerminal2,
  IconCloud,
  IconCode,
  IconCpu,
  IconDatabase,
  IconMessageCircle,
  IconShieldCheck,
  IconBolt,
} from "@tabler/icons-react";

export function FeaturesSectionWithHoverEffects() {
  const features = [
    {
      title: "Interactive Physics",
      description:
        "Declare mouse joint anchors, rigid weights, and elastic joint cords easily inside clean React parameters.",
      icon: <IconTerminal2 />,
    },
    {
      title: "GPU Shaders",
      description:
        "Hardware-accelerated pixel dithering, mathematical wave formulas, and raw GLSL fragment calculations.",
      icon: <IconMessageCircle />,
    },
    {
      title: "Copy-Paste Integration",
      description:
        "Directly install layout primitives or copy standalone modular file components into your repository.",
      icon: <IconCode />,
    },
    {
      title: "Kinetic Animations",
      description: "Layout-preserving transforms, elastic snaps, card swaps, and coordinate-aware eased movements.",
      icon: <IconCloud />,
    },
    {
      title: "Universal Design",
      description: "High-contrast responsive grids designed to look distinctive on ultra-wide and mobile screens.",
      icon: <IconCpu />,
    },
    {
      title: "Zero SSR Flicker",
      description:
        "Selective client-side rendering bridges preventing layout shifting, hydration mismatches, and page delay.",
      icon: <IconDatabase />,
    },
    {
      title: "Optimized File Bundles",
      description:
        "Lightweight structures with direct tree-shaking that only fetch heavy libraries when rendered.",
      icon: <IconShieldCheck />,
    },
    {
      title: "GPU Sandbox Loading",
      description: "Smart viewport observers that suspend rendering when graphics are outside active views.",
      icon: <IconBolt />,
    },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 relative z-10 py-10 max-w-7xl mx-auto">
      {features.map((feature, index) => (
        /* Passing props explicitly to resolve the TypeScript error regarding the reserved 'key' property when using spread operator */
        <Feature 
          key={feature.title} 
          title={feature.title}
          description={feature.description}
          icon={feature.icon}
          index={index} 
        />
      ))}
    </div>
  );
}

// Fix: Added key to the props type definition to satisfy TypeScript's JSX property checking
const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
  key?: React.Key;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col lg:border-r py-10 relative group/feature dark:border-neutral-800",
        (index === 0 || index === 4) && "lg:border-l dark:border-neutral-800",
        index < 4 && "lg:border-b dark:border-neutral-800"
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      <div className="mb-4 relative z-10 px-10 text-neutral-600 dark:text-neutral-400">
        {icon}
      </div>
      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 dark:bg-neutral-700 group-hover/feature:bg-blue-500 transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-neutral-800 dark:text-neutral-100">
          {title}
        </span>
      </div>
      <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-xs relative z-10 px-10">
        {description}
      </p>
    </div>
  );
};