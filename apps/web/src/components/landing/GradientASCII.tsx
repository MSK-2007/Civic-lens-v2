'use client';

import { useEffect, useRef } from 'react';
import './GradientASCII.css';

export type GradientAsciiShape = 'horizon' | 'wave' | 'radial';
export type GradientAsciiClickEffect = 'wave' | 'none';

export interface GradientASCIIProps {
  colors?: readonly [string, string, string, string, string];
  shape?: GradientAsciiShape;
  cellSize?: number;
  density?: number;
  glow?: number;
  flow?: number;
  speed?: number;
  mouseInteraction?: boolean;
  clickEffect?: GradientAsciiClickEffect;
  className?: string;
}

const DEFAULT_COLORS: readonly [string, string, string, string, string] = [
  '#10142B',
  '#7657FF',
  '#38BDF8',
  '#D9D5FF',
  '#FFFFFF',
];

const ASCII_CHARS = ' .:-=+*#%@';

const VERTEX_SHADER_SOURCE = `#version 300 es
in vec2 a_position;
out vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SOURCE = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_cellSize;
uniform float u_density;
uniform float u_glow;
uniform float u_flow;
uniform float u_speed;
uniform int u_shape;
uniform vec2 u_mouse;
uniform float u_mouseActive;
uniform vec2 u_clickPos;
uniform float u_clickAge;
uniform sampler2D u_atlas;
uniform float u_charCount;
uniform vec3 u_c0;
uniform vec3 u_c1;
uniform vec3 u_c2;
uniform vec3 u_c3;
uniform vec3 u_c4;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

vec3 samplePalette(float t) {
  t = clamp(t, 0.0, 1.0);
  if (t < 0.28) return mix(u_c0, u_c1, t / 0.28);
  if (t < 0.58) return mix(u_c1, u_c2, (t - 0.28) / 0.30);
  if (t < 0.84) return mix(u_c2, u_c3, (t - 0.58) / 0.26);
  return mix(u_c3, u_c4, (t - 0.84) / 0.16);
}

void main() {
  vec2 fragCoord = v_uv * u_resolution;
  vec2 cellIndex = floor(fragCoord / u_cellSize);
  vec2 cellCount = max(vec2(1.0), floor(u_resolution / u_cellSize));
  vec2 cellUv = (cellIndex + 0.5) / cellCount;
  vec2 localUv = fract(fragCoord / u_cellSize);

  float t = u_time * u_speed;
  float n1 = noise(cellUv * vec2(3.5, 2.5) + vec2(t * u_flow * 0.45, -t * 0.18));
  float n2 = noise(cellUv * vec2(7.0, 5.0) - vec2(t * u_flow * 0.3, t * 0.22));
  float fbm = n1 * 0.65 + n2 * 0.35;

  float field = 0.0;
  if (u_shape == 0) {
    // Horizon band rising across the lower-to-mid viewport
    float horizonCurve = 0.34 + 0.08 * sin(cellUv.x * 5.0 + t * 0.6) + (fbm - 0.5) * 0.22;
    float dist = abs(cellUv.y - horizonCurve);
    field = exp(-dist * 5.5) * 0.92 + (1.0 - smoothstep(0.0, 0.72, cellUv.y)) * 0.28;
  } else if (u_shape == 1) {
    float waveVal = 0.5 + 0.22 * sin(cellUv.x * 7.0 + t) * cos(cellUv.y * 4.0 - t * 0.5);
    field = smoothstep(0.15, 0.95, waveVal * 0.7 + fbm * 0.45);
  } else {
    float d = length(cellUv - vec2(0.5, 0.5));
    field = exp(-d * 3.2) * 0.85 + fbm * 0.3;
  }

  // Interactive mouse highlight
  if (u_mouseActive > 0.5) {
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 diff = (cellUv - u_mouse) * vec2(aspect, 1.0);
    float mDist = length(diff);
    field += exp(-mDist * 6.5) * 0.34;
  }

  // Click wave ripple
  if (u_clickAge >= 0.0 && u_clickAge < 2.2) {
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 cDiff = (cellUv - u_clickPos) * vec2(aspect, 1.0);
    float cDist = length(cDiff);
    float ring = exp(-pow((cDist - u_clickAge * 0.48) * 11.0, 2.0));
    field += ring * (1.0 - u_clickAge / 2.2) * 0.55;
  }

  float intensity = clamp(field * u_density + (fbm - 0.4) * 0.24, 0.0, 1.0);

  float charIdx = floor(clamp(intensity, 0.0, 0.999) * u_charCount);
  float atlasU = (charIdx + localUv.x) / u_charCount;
  float glyph = texture(u_atlas, vec2(atlasU, 1.0 - localUv.y)).r;

  vec3 baseColor = samplePalette(intensity);
  vec3 bg = u_c0;
  vec3 glowColor = mix(u_c1, u_c2, fbm) * intensity * u_glow;
  vec3 finalColor = bg + glowColor + baseColor * glyph * (0.55 + intensity * 0.65);

  outColor = vec4(finalColor, 1.0);
}
`;

function hexToRgbTuple(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const parsed = Number.parseInt(clean, 16);
  if (Number.isNaN(parsed) || clean.length !== 6) {
    return [0.06, 0.08, 0.17];
  }
  return [((parsed >> 16) & 255) / 255, ((parsed >> 8) & 255) / 255, (parsed & 255) / 255];
}

function createAsciiAtlasCanvas(chars: string): HTMLCanvasElement {
  const glyphSize = 32;
  const atlas = document.createElement('canvas');
  atlas.width = glyphSize * chars.length;
  atlas.height = glyphSize;
  const ctx = atlas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, atlas.width, atlas.height);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i] ?? ' ', i * glyphSize + glyphSize / 2, glyphSize / 2 + 1);
    }
  }
  return atlas;
}

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function GradientASCII({
  colors = DEFAULT_COLORS,
  shape = 'horizon',
  cellSize = 18,
  density = 0.8,
  glow = 0.3,
  flow = 0.5,
  speed = 0.5,
  mouseInteraction = true,
  clickEffect = 'wave',
  className = '',
}: GradientASCIIProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || typeof window === 'undefined') {
      return;
    }

    const showFallback = () => {
      canvas.style.display = 'none';
    };

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      showFallback();
      return;
    }

    let gl: WebGL2RenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl2', {
        alpha: false,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      gl = null;
    }

    if (!gl) {
      showFallback();
      return;
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      showFallback();
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      showFallback();
      return;
    }

    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      showFallback();
      return;
    }

    const vao = gl.createVertexArray();
    const vbo = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const atlasCanvas = createAsciiAtlasCanvas(ASCII_CHARS);
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);

    const uniforms = {
      resolution: gl.getUniformLocation(program, 'u_resolution'),
      time: gl.getUniformLocation(program, 'u_time'),
      cellSize: gl.getUniformLocation(program, 'u_cellSize'),
      density: gl.getUniformLocation(program, 'u_density'),
      glow: gl.getUniformLocation(program, 'u_glow'),
      flow: gl.getUniformLocation(program, 'u_flow'),
      speed: gl.getUniformLocation(program, 'u_speed'),
      shape: gl.getUniformLocation(program, 'u_shape'),
      mouse: gl.getUniformLocation(program, 'u_mouse'),
      mouseActive: gl.getUniformLocation(program, 'u_mouseActive'),
      clickPos: gl.getUniformLocation(program, 'u_clickPos'),
      clickAge: gl.getUniformLocation(program, 'u_clickAge'),
      atlas: gl.getUniformLocation(program, 'u_atlas'),
      charCount: gl.getUniformLocation(program, 'u_charCount'),
      c0: gl.getUniformLocation(program, 'u_c0'),
      c1: gl.getUniformLocation(program, 'u_c1'),
      c2: gl.getUniformLocation(program, 'u_c2'),
      c3: gl.getUniformLocation(program, 'u_c3'),
      c4: gl.getUniformLocation(program, 'u_c4'),
    };

    const mousePos = { x: 0.5, y: 0.5, active: 0 };
    const clickState = { x: 0.5, y: 0.5, startMs: -1 };

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl?.viewport(0, 0, canvas.width, canvas.height);
    };

    updateSize();
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateSize) : null;
    resizeObserver?.observe(container);
    window.addEventListener('resize', updateSize, { passive: true });

    const onPointerMove = (e: PointerEvent) => {
      if (!mouseInteraction) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      mousePos.x = (e.clientX - rect.left) / rect.width;
      mousePos.y = 1 - (e.clientY - rect.top) / rect.height;
      mousePos.active = 1;
    };

    const onPointerLeave = () => {
      mousePos.active = 0;
    };

    const onClick = (e: MouseEvent) => {
      if (clickEffect !== 'wave') return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      clickState.x = (e.clientX - rect.left) / rect.width;
      clickState.y = 1 - (e.clientY - rect.top) / rect.height;
      clickState.startMs = performance.now();
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });
    container.addEventListener('click', onClick, { passive: true });

    const shapeIndex = shape === 'horizon' ? 0 : shape === 'wave' ? 1 : 2;
    const rgb0 = hexToRgbTuple(colors[0]);
    const rgb1 = hexToRgbTuple(colors[1]);
    const rgb2 = hexToRgbTuple(colors[2]);
    const rgb3 = hexToRgbTuple(colors[3]);
    const rgb4 = hexToRgbTuple(colors[4]);

    let rafId = 0;
    const startMs = performance.now();

    const renderFrame = (now: number) => {
      if (!gl) return;
      const elapsedSec = (now - startMs) / 1000;
      const clickAge = clickState.startMs >= 0 ? (now - clickState.startMs) / 1000 : -1;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      gl.useProgram(program);
      gl.bindVertexArray(vao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);

      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
      gl.uniform1f(uniforms.time, elapsedSec);
      gl.uniform1f(uniforms.cellSize, Math.max(8, cellSize * dpr));
      gl.uniform1f(uniforms.density, density);
      gl.uniform1f(uniforms.glow, glow);
      gl.uniform1f(uniforms.flow, flow);
      gl.uniform1f(uniforms.speed, speed);
      gl.uniform1i(uniforms.shape, shapeIndex);
      gl.uniform2f(uniforms.mouse, mousePos.x, mousePos.y);
      gl.uniform1f(uniforms.mouseActive, mousePos.active);
      gl.uniform2f(uniforms.clickPos, clickState.x, clickState.y);
      gl.uniform1f(uniforms.clickAge, clickAge);
      gl.uniform1i(uniforms.atlas, 0);
      gl.uniform1f(uniforms.charCount, ASCII_CHARS.length);
      gl.uniform3f(uniforms.c0, rgb0[0], rgb0[1], rgb0[2]);
      gl.uniform3f(uniforms.c1, rgb1[0], rgb1[1], rgb1[2]);
      gl.uniform3f(uniforms.c2, rgb2[0], rgb2[1], rgb2[2]);
      gl.uniform3f(uniforms.c3, rgb3[0], rgb3[1], rgb3[2]);
      gl.uniform3f(uniforms.c4, rgb4[0], rgb4[1], rgb4[2]);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', updateSize);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('click', onClick);

      if (gl) {
        if (texture) gl.deleteTexture(texture);
        if (vbo) gl.deleteBuffer(vbo);
        if (vao) gl.deleteVertexArray(vao);
        gl.deleteProgram(program);
        gl.deleteShader(vert);
        gl.deleteShader(frag);
      }
    };
  }, [cellSize, clickEffect, colors, density, flow, glow, mouseInteraction, shape, speed]);

  return (
    <div ref={containerRef} className={`cl-gradient-ascii-root ${className}`} aria-hidden="true">
      <div className="cl-gradient-ascii-fallback" />
      <canvas ref={canvasRef} className="cl-gradient-ascii-canvas" />
      <div className="cl-gradient-ascii-scrim" />
    </div>
  );
}
