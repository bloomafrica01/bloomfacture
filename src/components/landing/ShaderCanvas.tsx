'use client';

import { useEffect, useRef } from 'react';

export default function ShaderCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Sync the WebGL drawing-buffer size with the CSS-driven layout size.
    function syncSize() {
      if (!canvas) return;
      const w = canvas.clientWidth || 1280;
      const h = canvas.clientHeight || 720;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(syncSize);
      resizeObserver.observe(canvas);
    }
    syncSize();

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;
    
    // WebGL type asserting
    const webgl = gl as WebGLRenderingContext;

    const vs = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

    const fs = `precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
varying vec2 v_texCoord;

void main() {
    vec2 uv = v_texCoord;
    
    // Create a fluid, optimistic motion using sine waves
    float motion = sin(uv.x * 3.0 + u_time * 0.5) * cos(uv.y * 2.0 + u_time * 0.3);
    motion += sin(uv.y * 4.0 - u_time * 0.4) * 0.5;
    
    // Palette: Soft Purples and Blues (Optimistic & Professional)
    vec3 color1 = vec3(0.31, 0.27, 0.96); // Primary Indigo
    vec3 color2 = vec3(0.5, 0.8, 1.0);    // Soft Blue
    vec3 color3 = vec3(0.95, 0.9, 1.0);   // Very Light Purple
    
    vec3 finalColor = mix(color1, color2, uv.x + motion * 0.2);
    finalColor = mix(finalColor, color3, uv.y - motion * 0.1);
    
    // Add a soft glow effect
    float glow = 1.0 - length(uv - 0.5);
    finalColor += color2 * pow(glow, 3.0) * 0.2;
    
    gl_FragColor = vec4(finalColor, 1.0);
}`;

    function cs(type: number, src: string) {
      const s = webgl.createShader(type);
      if (!s) throw new Error('Could not create shader');
      webgl.shaderSource(s, src);
      webgl.compileShader(s);
      return s;
    }

    const prog = webgl.createProgram();
    if (!prog) return;
    
    webgl.attachShader(prog, cs(webgl.VERTEX_SHADER, vs));
    webgl.attachShader(prog, cs(webgl.FRAGMENT_SHADER, fs));
    webgl.linkProgram(prog);
    webgl.useProgram(prog);

    const buf = webgl.createBuffer();
    webgl.bindBuffer(webgl.ARRAY_BUFFER, buf);
    webgl.bufferData(webgl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), webgl.STATIC_DRAW);

    const pos = webgl.getAttribLocation(prog, 'a_position');
    webgl.enableVertexAttribArray(pos);
    webgl.vertexAttribPointer(pos, 2, webgl.FLOAT, false, 0, 0);

    const uTime = webgl.getUniformLocation(prog, 'u_time');
    const uRes = webgl.getUniformLocation(prog, 'u_resolution');
    const uMouse = webgl.getUniformLocation(prog, 'u_mouse');

    const mouse = { x: canvas.width / 2, y: canvas.height / 2 };
    
    const handleMouseMove = (event: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        const nx = (event.clientX - rect.left) / rect.width;
        const ny = 1.0 - (event.clientY - rect.top) / rect.height;
        mouse.x = nx * canvas.width;
        mouse.y = ny * canvas.height;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId: number;

    function render(t: number) {
      if (typeof ResizeObserver === 'undefined') syncSize();
      if (!canvas) return;
      webgl.viewport(0, 0, canvas.width, canvas.height);
      if (uTime) webgl.uniform1f(uTime, t * 0.001);
      if (uRes) webgl.uniform2f(uRes, canvas.width, canvas.height);
      if (uMouse) webgl.uniform2f(uMouse, mouse.x, mouse.y);
      webgl.drawArrays(webgl.TRIANGLE_STRIP, 0, 4);
      animationFrameId = requestAnimationFrame(render);
    }
    
    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      if (resizeObserver && canvas) {
        resizeObserver.unobserve(canvas);
        resizeObserver.disconnect();
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="shader-canvas"
      style={{ display: 'block', width: '100%', height: '100%' }}
    />
  );
}
