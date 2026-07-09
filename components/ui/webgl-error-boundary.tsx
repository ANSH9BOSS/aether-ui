"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class WebGLErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("WebGL error caught by boundary:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <WebGLFallback />;
    }

    return this.props.children;
  }
}

interface FallbackProps {
  className?: string;
}

export function WebGLFallback({ className }: FallbackProps) {
  return (
    <div
      className={cn(
        "w-full h-full flex flex-col items-center justify-center bg-neutral-950 text-neutral-400 font-mono text-center p-6 select-none",
        className
      )}
    >
      <div className="p-4 rounded-xl border border-white/5 bg-white/5 backdrop-blur-sm max-w-sm">
        <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-2">WebGL Unavailable</h4>
        <p className="text-[11px] leading-relaxed text-neutral-400">
          Your browser or graphics card does not support hardware accelerated WebGL rendering. Using high-fidelity static CSS gradient fallback.
        </p>
      </div>
    </div>
  );
}

export default WebGLErrorBoundary;
