"use client";

import { useEffect, useRef } from "react";

interface Atom {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  color: string;
}

interface DNode {
  angle: number;
  y: number;
  color1: string;
  color2: string;
}

export default function MolecularCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const scrollYRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Responsive sizing
    const isMobile = width < 768;
    const atomCount = isMobile ? 35 : 75;
    const bondDistance = isMobile ? 90 : 130;
    const dnaRadius = isMobile ? 35 : 60;
    const dnaNodeSpacing = isMobile ? 12 : 16;
    const dnaCount = isMobile ? 18 : 28;

    const atoms: Atom[] = [];
    const dnaNodes: DNode[] = [];

    const colors = [
      "rgba(255, 163, 196, 0.75)", // Blush Pink
      "rgba(255, 120, 185, 0.75)", // Rose Pink
      "rgba(214, 199, 255, 0.75)", // Soft Lavender
      "rgba(192, 132, 252, 0.75)", // Soft Purple
    ];

    // Initialize 3D Atoms
    for (let i = 0; i < atomCount; i++) {
      const x = Math.random() * width - width / 2;
      const y = Math.random() * height * 1.5 - (height * 1.5) / 2; // Extra height for scroll parallax
      const z = Math.random() * 400 - 200; // Depth coordinate

      atoms.push({
        x,
        y,
        z,
        baseX: x,
        baseY: y,
        baseZ: z,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        vz: (Math.random() - 0.5) * 0.2,
        radius: Math.random() * 2.5 + 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Initialize DNA nodes
    // The DNA double helix will float vertically, slightly offset to the right or left depending on screen width
    for (let i = 0; i < dnaCount; i++) {
      const verticalOffset = -height * 0.2 + i * dnaNodeSpacing * 2;
      dnaNodes.push({
        angle: i * 0.25,
        y: verticalOffset,
        color1: "rgba(255, 120, 185, 0.8)", // neon pink strand
        color2: "rgba(192, 132, 252, 0.8)", // purple strand
      });
    }

    // 3D rotation functions
    const rotateY = (atom: Atom, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const x = atom.x * cos - atom.z * sin;
      const z = atom.z * cos + atom.x * sin;
      atom.x = x;
      atom.z = z;
    };

    const rotateX = (atom: Atom, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const y = atom.y * cos - atom.z * sin;
      const z = atom.z * cos + atom.y * sin;
      atom.y = y;
      atom.z = z;
    };

    // Handle mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    // Handle scroll tracking for parallax
    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("scroll", handleScroll);

    // Handle Resize
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Projection constants
    const focalLength = 350;

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw faint background grids/auroras
      const bgGrad = ctx.createRadialGradient(
        width * 0.8,
        height * 0.2,
        10,
        width * 0.8,
        height * 0.2,
        width * 0.8
      );
      bgGrad.addColorStop(0, "rgba(255, 163, 196, 0.05)");
      bgGrad.addColorStop(0.5, "rgba(192, 132, 252, 0.02)");
      bgGrad.addColorStop(1, "rgba(7, 3, 10, 0)");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      const centerGradient = ctx.createRadialGradient(
        width * 0.2,
        height * 0.8,
        10,
        width * 0.2,
        height * 0.8,
        width * 0.7
      );
      centerGradient.addColorStop(0, "rgba(214, 199, 255, 0.04)");
      centerGradient.addColorStop(1, "rgba(7, 3, 10, 0)");
      ctx.fillStyle = centerGradient;
      ctx.fillRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Update and draw atoms
      const scrollOffset = scrollYRef.current * 0.35; // Parallax multiplier

      // Slow rotational angle changes
      const rotXSpeed = 0.0003;
      const rotYSpeed = 0.0005;

      atoms.forEach((atom) => {
        // Apply physics velocities
        atom.baseX += atom.vx;
        atom.baseY += atom.vy;
        atom.baseZ += atom.vz;

        // Loop boundaries for base coordinates
        const halfW = width / 2 + 100;
        const halfH = height + 200;

        if (atom.baseX < -halfW) atom.baseX = halfW;
        if (atom.baseX > halfW) atom.baseX = -halfW;
        if (atom.baseY < -halfH) atom.baseY = halfH;
        if (atom.baseY > halfH) atom.baseY = -halfH;
        if (atom.baseZ < -200) atom.baseZ = 200;
        if (atom.baseZ > 200) atom.baseZ = -200;

        // Dynamic 3D positioning
        atom.x = atom.baseX;
        // Shift Y position based on scrolling for parallax
        atom.y = atom.baseY - scrollOffset;
        atom.z = atom.baseZ;

        // Apply global 3D rotation
        rotateY(atom, rotYSpeed);
        rotateX(atom, rotXSpeed);

        // Apply mouse interaction in 2D space after projection
        const scale = focalLength / (focalLength + atom.z);
        const screenX = atom.x * scale + centerX;
        const screenY = atom.y * scale + centerY;

        // Draw atom if it's on screen
        if (screenX >= 0 && screenX <= width && screenY >= 0 && screenY <= height) {
          // Scale size by depth
          const drawRadius = Math.max(0.5, atom.radius * scale);
          
          // Glow effect for atoms
          ctx.beginPath();
          ctx.arc(screenX, screenY, drawRadius * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = atom.color.replace("0.75", "0.15");
          ctx.fill();

          ctx.beginPath();
          ctx.arc(screenX, screenY, drawRadius, 0, Math.PI * 2);
          ctx.fillStyle = atom.color;
          ctx.fill();
        }
      });

      // Draw Bonds (Lines) between nearby atoms
      for (let i = 0; i < atoms.length; i++) {
        const a1 = atoms[i];
        const scale1 = focalLength / (focalLength + a1.z);
        const x1 = a1.x * scale1 + centerX;
        const y1 = a1.y * scale1 + centerY;

        if (x1 < 0 || x1 > width || y1 < 0 || y1 > height) continue;

        // Draw cursor connection
        if (mouseRef.current.active) {
          const dx = x1 - mouseRef.current.x;
          const dy = y1 - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < bondDistance * 1.2) {
            const alpha = (1 - dist / (bondDistance * 1.2)) * 0.18;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
            ctx.strokeStyle = `rgba(255, 163, 196, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < atoms.length; j++) {
          const a2 = atoms[j];
          
          // Only connect atoms in similar depth layers to keep it neat
          if (Math.abs(a1.z - a2.z) > 150) continue;

          const scale2 = focalLength / (focalLength + a2.z);
          const x2 = a2.x * scale2 + centerX;
          const y2 = a2.y * scale2 + centerY;

          const dx = x1 - x2;
          const dy = y1 - y2;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < bondDistance) {
            const alpha = (1 - dist / bondDistance) * 0.15 * scale1;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            // Blend gradient for line
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.lineWidth = 0.5 * scale1;
            ctx.stroke();
          }
        }
      }

      // Draw Rotating DNA double helix on the side
      // The DNA helix scrolls down slower for a layered 3D feeling
      const dnaX = width * 0.85; // Fixed on the right 15% of screen
      const dnaScrollOffset = scrollYRef.current * 0.2;

      dnaNodes.forEach((node, idx) => {
        // Spin angle
        node.angle += 0.015;

        // DNA scrolling position
        const nodeY = centerY + node.y - dnaScrollOffset;

        if (nodeY > -50 && nodeY < height + 50) {
          // Calculate 3D rotations for the 2 nodes of base pairs
          const cos = Math.cos(node.angle);
          const sin = Math.sin(node.angle);

          // Phase-shifted coordinates
          const x1 = dnaX + cos * dnaRadius;
          const z1 = sin * dnaRadius;
          
          const x2 = dnaX + Math.cos(node.angle + Math.PI) * dnaRadius;
          const z2 = Math.sin(node.angle + Math.PI) * dnaRadius;

          // Projection scale based on Z depth
          const scale1 = focalLength / (focalLength + z1);
          const scale2 = focalLength / (focalLength + z2);

          const projX1 = (x1 - dnaX) * scale1 + dnaX;
          const projX2 = (x2 - dnaX) * scale2 + dnaX;

          // Draw the base pair connection bar
          const alpha = 0.12 + Math.min(scale1, scale2) * 0.08;
          ctx.beginPath();
          ctx.moveTo(projX1, nodeY);
          ctx.lineTo(projX2, nodeY);
          ctx.strokeStyle = `rgba(243, 168, 177, ${alpha})`; // rose gold base pairing line
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Connect backbones between successive vertical nodes
          if (idx < dnaNodes.length - 1) {
            const nextNode = dnaNodes[idx + 1];
            const nextNodeY = centerY + nextNode.y - dnaScrollOffset;

            const nextCos = Math.cos(nextNode.angle);
            const nextSin = Math.sin(nextNode.angle);

            const nx1 = dnaX + nextCos * dnaRadius;
            const nz1 = nextSin * dnaRadius;
            const nx2 = dnaX + Math.cos(nextNode.angle + Math.PI) * dnaRadius;
            const nz2 = Math.sin(nextNode.angle + Math.PI) * dnaRadius;

            const nscale1 = focalLength / (focalLength + nz1);
            const nscale2 = focalLength / (focalLength + nz2);

            const nprojX1 = (nx1 - dnaX) * nscale1 + dnaX;
            const nprojX2 = (nx2 - dnaX) * nscale2 + dnaX;

            // Draw Strand 1 Backbone
            ctx.beginPath();
            ctx.moveTo(projX1, nodeY);
            ctx.lineTo(nprojX1, nextNodeY);
            ctx.strokeStyle = `rgba(255, 120, 185, ${0.25 * scale1})`; // Neon pink backbone
            ctx.lineWidth = 2 * scale1;
            ctx.stroke();

            // Draw Strand 2 Backbone
            ctx.beginPath();
            ctx.moveTo(projX2, nodeY);
            ctx.lineTo(nprojX2, nextNodeY);
            ctx.strokeStyle = `rgba(192, 132, 252, ${0.25 * scale2})`; // Soft purple backbone
            ctx.lineWidth = 2 * scale2;
            ctx.stroke();
          }

          // Draw Nucleotide node 1
          ctx.beginPath();
          ctx.arc(projX1, nodeY, 4 * scale1, 0, Math.PI * 2);
          ctx.fillStyle = node.color1;
          ctx.shadowBlur = 10 * scale1;
          ctx.shadowColor = "rgba(255, 120, 185, 0.8)";
          ctx.fill();
          ctx.shadowBlur = 0; // reset shadow for next draw

          // Draw Nucleotide node 2
          ctx.beginPath();
          ctx.arc(projX2, nodeY, 4 * scale2, 0, Math.PI * 2);
          ctx.fillStyle = node.color2;
          ctx.shadowBlur = 10 * scale2;
          ctx.shadowColor = "rgba(192, 132, 252, 0.8)";
          ctx.fill();
          ctx.shadowBlur = 0; // reset
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none"
    />
  );
}
