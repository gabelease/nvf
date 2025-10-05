import { useEffect, useRef } from "react";

interface CircleCanvasProps {
  width?: number;
  height?: number;
  circleRadius?: number;
  circleColor?: string;
}

export default function CircleCanvas({
  width = 400,
  height = 400,
  circleRadius = 80,
  circleColor = "#3b82f6",
}: CircleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear the canvas
    ctx.clearRect(0, 0, width, height);

    // Draw a circle in the center
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, circleRadius, 0, 2 * Math.PI);
    ctx.fillStyle = circleColor;
    ctx.fill();
    ctx.strokeStyle = "#1e40af";
    ctx.lineWidth = 3;
    ctx.stroke();
  }, [width, height, circleRadius, circleColor]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className="border-2 border-gray-300 rounded-lg shadow-lg"
    />
  );
}
