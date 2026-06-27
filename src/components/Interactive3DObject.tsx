import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Box, Sun, Shield, Layers } from "lucide-react";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Edge {
  a: number;
  b: number;
}

export default function Interactive3DObject({ isBackground = false }: { isBackground?: boolean } = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [shape, setShape] = useState<"icosahedron" | "cube" | "torus">("icosahedron");
  const [rotationSpeed, setRotationSpeed] = useState(0.01);
  const [hovered, setHovered] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  // Generate 3D coordinates for Icosahedron (Crystalline Sphere)
  const getIcosahedronPoints = (): Point3D[] => {
    const t = (1.0 + Math.sqrt(5.0)) / 2.0;
    return [
      { x: -1, y: t, z: 0 },
      { x: 1, y: t, z: 0 },
      { x: -1, y: -t, z: 0 },
      { x: 1, y: -t, z: 0 },
      { x: 0, y: -1, z: t },
      { x: 0, y: 1, z: t },
      { x: 0, y: -1, z: -t },
      { x: 0, y: 1, z: -t },
      { x: t, y: 0, z: -1 },
      { x: t, y: 0, z: 1 },
      { x: -t, y: 0, z: -1 },
      { x: -t, y: 0, z: 1 },
    ].map(p => {
      // Normalize to unit sphere and scale
      const length = Math.sqrt(p.x * p.x + p.y * p.y + p.z * p.z);
      return { x: (p.x / length) * 110, y: (p.y / length) * 110, z: (p.z / length) * 110 };
    });
  };

  const getIcosahedronEdges = (): Edge[] => {
    const edges: Edge[] = [];
    const points = getIcosahedronPoints();
    // Connect points that are close to each other (golden ratio distance)
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const dz = points[i].z - points[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 190) {
          edges.push({ a: i, b: j });
        }
      }
    }
    return edges;
  };

  // Generate 3D coordinates for a 3D Cube
  const getCubePoints = (): Point3D[] => {
    const size = 80;
    return [
      { x: -size, y: -size, z: -size },
      { x: size, y: -size, z: -size },
      { x: size, y: size, z: -size },
      { x: -size, y: size, z: -size },
      { x: -size, y: -size, z: size },
      { x: size, y: -size, z: size },
      { x: size, y: size, z: size },
      { x: -size, y: size, z: size },
    ];
  };

  const getCubeEdges = (): Edge[] => {
    return [
      { a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 0 }, // Back face
      { a: 4, b: 5 }, { a: 5, b: 6 }, { a: 6, b: 7 }, { a: 7, b: 4 }, // Front face
      { a: 0, b: 4 }, { a: 1, b: 5 }, { a: 2, b: 6 }, { a: 3, b: 7 }, // Columns
    ];
  };

  // Generate 3D coordinates for a Torus (Donut Mesh)
  const getTorusPoints = (): Point3D[] => {
    const points: Point3D[] = [];
    const R = 85; // Major radius
    const r = 30; // Minor radius
    const segmentsU = 12;
    const segmentsV = 8;

    for (let i = 0; i < segmentsU; i++) {
      const u = (i / segmentsU) * Math.PI * 2;
      for (let j = 0; j < segmentsV; j++) {
        const v = (j / segmentsV) * Math.PI * 2;
        const x = (R + r * Math.cos(v)) * Math.cos(u);
        const y = (R + r * Math.cos(v)) * Math.sin(u);
        const z = r * Math.sin(v);
        points.push({ x, y, z });
      }
    }
    return points;
  };

  const getTorusEdges = (): Edge[] => {
    const edges: Edge[] = [];
    const segmentsU = 12;
    const segmentsV = 8;

    for (let i = 0; i < segmentsU; i++) {
      const nextI = (i + 1) % segmentsU;
      for (let j = 0; j < segmentsV; j++) {
        const nextJ = (j + 1) % segmentsV;
        const currentIdx = i * segmentsV + j;
        const rightIdx = nextI * segmentsV + j;
        const downIdx = i * segmentsV + nextJ;

        edges.push({ a: currentIdx, b: rightIdx });
        edges.push({ a: currentIdx, b: downIdx });
      }
    }
    return edges;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let angleX = 0;
    let angleY = 0;
    let angleZ = 0;

    // Handle high DPI screens
    const resizeCanvas = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      const size = rect ? Math.min(rect.width, rect.height, 420) : 380;
      canvas.width = size * window.devicePixelRatio;
      canvas.height = size * window.devicePixelRatio;
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Mouse tracker
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      mouseRef.current.targetX = x * 0.005;
      mouseRef.current.targetY = y * 0.005;
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove as any);
    }

    const render = () => {
      const width = canvas.width / window.devicePixelRatio;
      const height = canvas.height / window.devicePixelRatio;

      ctx.clearRect(0, 0, width, height);

      // Smooth mouse interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.1;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.1;

      // Update rotation angles with automatic + mouse influence
      angleY += rotationSpeed + mouseRef.current.x * 0.05;
      angleX += rotationSpeed * 0.6 + mouseRef.current.y * 0.05;
      angleZ += 0.002;

      // Get points & edges
      let points: Point3D[] = [];
      let edges: Edge[] = [];

      if (shape === "icosahedron") {
        points = getIcosahedronPoints();
        edges = getIcosahedronEdges();
      } else if (shape === "cube") {
        points = getCubePoints();
        edges = getCubeEdges();
      } else if (shape === "torus") {
        points = getTorusPoints();
        edges = getTorusEdges();
      }

      // Rotate and project points
      const projectedPoints = points.map(p => {
        // Rotate around X axis
        let y1 = p.y * Math.cos(angleX) - p.z * Math.sin(angleX);
        let z1 = p.y * Math.sin(angleX) + p.z * Math.cos(angleX);

        // Rotate around Y axis
        let x2 = p.x * Math.cos(angleY) + z1 * Math.sin(angleY);
        let z2 = -p.x * Math.sin(angleY) + z1 * Math.cos(angleY);

        // Rotate around Z axis
        let x3 = x2 * Math.cos(angleZ) - y1 * Math.sin(angleZ);
        let y3 = x2 * Math.sin(angleZ) + y1 * Math.cos(angleZ);

        // Perspective projection
        const cameraDistance = 350;
        const scale = cameraDistance / (cameraDistance + z2);
        const projX = x3 * scale + width / 2;
        const projY = y3 * scale + height / 2;

        return { x: projX, y: projY, z: z2 };
      });

      // Draw background ambient light inside canvas
      const grad = ctx.createRadialGradient(width / 2, height / 2, 10, width / 2, height / 2, width / 2);
      grad.addColorStop(0, "rgba(212, 175, 55, 0.04)");
      grad.addColorStop(0.5, "rgba(20, 184, 166, 0.02)");
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, width / 2, 0, Math.PI * 2);
      ctx.fill();

      // Draw edges with depth sorting (Z-index simulation)
      edges.forEach(edge => {
        const p1 = projectedPoints[edge.a];
        const p2 = projectedPoints[edge.b];

        // Only draw if within bounds
        if (!p1 || !p2) return;

        const avgZ = (p1.z + p2.z) / 2;
        // Map Z coordinate to opacity
        const opacity = Math.max(0.08, Math.min(0.85, (120 - avgZ) / 200));

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);

        // Dual neon stroke colors depending on shape
        if (shape === "icosahedron") {
          ctx.strokeStyle = `rgba(212, 175, 55, ${opacity})`;
        } else if (shape === "cube") {
          ctx.strokeStyle = `rgba(20, 184, 166, ${opacity})`;
        } else {
          ctx.strokeStyle = `rgba(244, 63, 94, ${opacity})`;
        }

        ctx.lineWidth = 1 + (120 - avgZ) / 180;
        ctx.stroke();
      });

      // Draw glowing vertices (nodes)
      projectedPoints.forEach(p => {
        const radius = Math.max(2, 4 + (100 - p.z) / 40);
        const opacity = Math.max(0.15, Math.min(0.9, (120 - p.z) / 180));

        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);

        if (shape === "icosahedron") {
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
          ctx.shadowColor = "rgba(212, 175, 55, 0.8)";
        } else if (shape === "cube") {
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
          ctx.shadowColor = "rgba(20, 184, 166, 0.8)";
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
          ctx.shadowColor = "rgba(244, 63, 94, 0.8)";
        }

        ctx.shadowBlur = hovered ? 12 : 4;
        ctx.fill();
        ctx.shadowBlur = 0; // Reset
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove as any);
      }
    };
  }, [shape, rotationSpeed, hovered]);

  if (isBackground) {
    return (
      <div 
        ref={containerRef}
        className="w-full h-full flex items-center justify-center overflow-hidden pointer-events-none"
      >
        <canvas ref={canvasRef} className="pointer-events-none opacity-35" />
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      onMouseEnter={() => { setHovered(true); setRotationSpeed(0.003); }}
      onMouseLeave={() => { setHovered(false); setRotationSpeed(0.01); mouseRef.current.targetX = 0; mouseRef.current.targetY = 0; }}
      className="relative w-full aspect-square max-w-[420px] rounded-3xl border border-white/5 bg-dark-card/30 flex items-center justify-center p-6 shadow-2xl backdrop-blur-xl overflow-hidden group/canvas"
    >
      {/* Decorative Cybernetic Frame Accents */}
      <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-white/20 rounded-tl" />
      <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-white/20 rounded-tr" />
      <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-white/20 rounded-bl" />
      <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-white/20 rounded-br" />

      {/* Grid crosshairs */}
      <div className="absolute top-1/2 left-4 right-4 h-[1px] bg-white/[0.02] pointer-events-none" />
      <div className="absolute left-1/2 top-4 bottom-4 w-[1px] bg-white/[0.02] pointer-events-none" />

      {/* Main rotating webgl-style canvas */}
      <canvas ref={canvasRef} className="z-10 cursor-grab active:cursor-grabbing" />

      {/* Shape selection controls (3D control deck) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-dark-obsidian/90 border border-white/10 p-1.5 rounded-full flex gap-1 z-20 shadow-xl">
        <button 
          onClick={() => setShape("icosahedron")}
          className={`p-2 rounded-full transition-all text-xs flex items-center justify-center ${shape === "icosahedron" ? "bg-gold-500/20 text-gold-400 font-bold scale-105 border border-gold-500/30" : "text-white/40 hover:text-white"}`}
          title="Icosahedron Crystal"
        >
          <Sun className="w-3.5 h-3.5" />
        </button>
        <button 
          onClick={() => setShape("cube")}
          className={`p-2 rounded-full transition-all text-xs flex items-center justify-center ${shape === "cube" ? "bg-teal-500/20 text-teal-400 font-bold scale-105 border border-teal-500/30" : "text-white/40 hover:text-white"}`}
          title="Isometric Cube"
        >
          <Box className="w-3.5 h-3.5" />
        </button>
        <button 
          onClick={() => setShape("torus")}
          className={`p-2 rounded-full transition-all text-xs flex items-center justify-center ${shape === "torus" ? "bg-rose-500/20 text-rose-400 font-bold scale-105 border border-rose-500/30" : "text-white/40 hover:text-white"}`}
          title="Hyper Torus"
        >
          <Layers className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Floating 3D Metadata display overlay */}
      <div className="absolute top-4 left-4 font-mono text-[9px] text-white/40 tracking-wider space-y-0.5 pointer-events-none select-none">
        <div>3D CORE_ENGINE: ACTIVE</div>
        <div>MATRIX: {shape.toUpperCase()}</div>
        <div>RENDER: CANVAS2D_DEPTH</div>
      </div>

      <div className="absolute top-4 right-4 font-mono text-[9px] text-white/40 tracking-wider pointer-events-none select-none flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
        <span>INTERACTIVE</span>
      </div>
    </div>
  );
}
