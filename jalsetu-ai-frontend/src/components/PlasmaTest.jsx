import { useEffect, useRef } from 'react';

const PlasmaTest = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Test WebGL support
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      console.error('WebGL not supported');
      return;
    }

    console.log('WebGL is supported!');
    console.log('WebGL Version:', gl.getParameter(gl.VERSION));
    console.log('Vendor:', gl.getParameter(gl.VENDOR));
    console.log('Renderer:', gl.getParameter(gl.RENDERER));

    // Simple test - clear canvas with blue color
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const animate = () => {
      const time = Date.now() * 0.001;
      const r = Math.sin(time) * 0.5 + 0.5;
      const g = Math.sin(time + 2) * 0.5 + 0.5;
      const b = Math.sin(time + 4) * 0.5 + 0.5;
      
      gl.clearColor(r * 0.2, g * 0.4, b * 0.8, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      
      requestAnimationFrame(animate);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <div className="w-full h-full relative">
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ background: 'linear-gradient(45deg, #0ea5e9, #06b6d4)' }}
      />
      <div className="absolute top-4 left-4 text-white bg-black/50 p-2 rounded">
        WebGL Test Canvas
      </div>
    </div>
  );
};

export default PlasmaTest;
