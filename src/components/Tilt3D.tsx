import { useState, useRef, MouseEvent, ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
}

export default function Tilt3D({ children, className = "", intensity = 12 }: Tilt3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Smooth springs for 3D rotation angles
  const rotateX = useSpring(useTransform(y, [0, 1], [intensity, -intensity]), { damping: 25, stiffness: 120 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-intensity, intensity]), { damping: 25, stiffness: 120 });

  // Smooth springs for dynamic overlay glare coordinates
  const glareX = useSpring(useTransform(x, [0, 1], [0, 100]), { damping: 25, stiffness: 120 });
  const glareY = useSpring(useTransform(y, [0, 1], [0, 100]), { damping: 25, stiffness: 120 });

  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Normalize coordinates between 0 and 1
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative perspective-1000 ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <motion.div
        style={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          transformStyle: "preserve-3d"
        }}
        className="w-full h-full"
      >
        {children}

        {/* Dynamic glossy glare highlight to enhance 3D realism */}
        <motion.div
          className="absolute inset-0 pointer-events-none z-30 transition-opacity duration-500 rounded-inherit"
          style={{
            background: `radial-gradient(circle 220px at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.08), transparent)`,
            opacity: isHovered ? 1 : 0,
            mixBlendMode: "overlay"
          }}
        />
      </motion.div>
    </div>
  );
}
