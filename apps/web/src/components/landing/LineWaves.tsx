'use client';

import { useEffect, useRef } from 'react';

export interface LineWavesProps {
  className?: string;
  speed?: number;
  innerLineCount?: number;
  outerLineCount?: number;
  warpIntensity?: number;
  rotation?: number;
  edgeFadeWidth?: number;
  colorCycleSpeed?: number;
  brightness?: number;
  color1?: string;
  color2?: string;
  color3?: string;
  enableMouseInteraction?: boolean;
  mouseInfluence?: number;
}

function hexToVec3(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return [0, 0.28, 1];
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function LineWaves({
  className = '',
  speed = 0.28,
  innerLineCount = 26,
  outerLineCount = 30,
  warpIntensity = 1.0,
  rotation = -38,
  edgeFadeWidth = 0.14,
  colorCycleSpeed = 0.7,
  brightness = 0.22,
  color1 = '#0047ff',
  color2 = '#efff00',
  color3 = '#8da5ff',
  enableMouseInteraction = true,
  mouseInfluence = 1.4,
}: LineWavesProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    });
    if (!gl) return;

    container.appendChild(canvas);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const vsSource = `#version 300 es
      in vec2 position;
      in vec2 uv;
      out vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const fsSource = `#version 300 es
      precision highp float;
      uniform float uTime;
      uniform vec3 uResolution;
      uniform float uSpeed;
      uniform float uInnerLines;
      uniform float uOuterLines;
      uniform float uWarpIntensity;
      uniform float uRotation;
      uniform float uEdgeFade;
      uniform float uColorCycleSpeed;
      uniform float uBrightness;
      uniform vec3 uColor1;
      uniform vec3 uColor2;
      uniform vec3 uColor3;
      uniform vec2 uMouse;
      uniform float uMouseInfluence;
      uniform bool uEnableMouse;
      out vec4 fragColor;

      #define HALF_PI 1.57079632679

      float hashF(float n) { return fract(sin(n) * 43758.5453123); }

      float noiseF(float x) {
        float i = floor(x);
        float f = fract(x);
        float u = f * f * (3.0 - 2.0 * f);
        return mix(hashF(i), hashF(i + 1.0), u);
      }

      vec3 hsl2rgb(vec3 c) {
        vec3 rgb = clamp(abs(mod(c.x * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
        return c.z + c.y * (rgb - 0.5) * (1.0 - abs(2.0 * c.z - 1.0));
      }

      vec3 rgb2hsl(vec3 c) {
        float maxC = max(max(c.r, c.g), c.b);
        float minC = min(min(c.r, c.g), c.b);
        float l = (maxC + minC) * 0.5;
        if (maxC == minC) return vec3(0.0, 0.0, l);
        float d = maxC - minC;
        float s = l > 0.5 ? d / (2.0 - maxC - minC) : d / (maxC + minC);
        float h = 0.0;
        if (maxC == c.r) h = (c.g - c.b) / d + (c.g < c.b ? 6.0 : 0.0);
        else if (maxC == c.g) h = (c.b - c.r) / d + 2.0;
        else h = (c.r - c.g) / d + 4.0;
        return vec3(h / 6.0, s, l);
      }

      vec3 cycleColor(vec3 baseColor, float time) {
        vec3 hsl = rgb2hsl(baseColor);
        hsl.x = fract(hsl.x + time * 0.04);
        return hsl2rgb(hsl);
      }

      float drawLine(float pos, float thickness, float blur) {
        float halfT = thickness * 0.5;
        float d = abs(pos);
        return smoothstep(halfT + blur, halfT, d);
      }

      float computeFade(vec2 uv) {
        float edgeX = min(uv.x, 1.0 - uv.x);
        float edgeY = min(uv.y, 1.0 - uv.y);
        return smoothstep(0.0, max(uEdgeFade, 0.001), min(edgeX, edgeY));
      }

      void main() {
        vec2 fragCoord = gl_FragCoord.xy;
        vec2 uv = fragCoord / uResolution.xy;
        vec2 p = (fragCoord - 0.5 * uResolution.xy) / uResolution.y;

        float angle = uRotation;
        mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
        p = rot * p;

        float t = uTime * uSpeed;
        vec3 col1 = cycleColor(uColor1, t * uColorCycleSpeed);
        vec3 col2 = cycleColor(uColor2, t * uColorCycleSpeed + 0.35);
        vec3 col3 = cycleColor(uColor3, t * uColorCycleSpeed + 0.65);

        float mouseDist = 0.0;
        if (uEnableMouse) {
          vec2 mp = (uMouse - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);
          mp = rot * mp;
          float d = length(p - mp);
          mouseDist = exp(-d * 3.0) * uMouseInfluence * 0.14;
        }

        float warp = sin(p.x * 2.4 + t * 1.1) * 0.18 * uWarpIntensity
                   + cos(p.x * 4.5 - t * 0.8) * 0.08 * uWarpIntensity
                   + (noiseF(p.x * 3.0 + t * 0.6) - 0.5) * 0.14 * uWarpIntensity
                   + mouseDist;

        vec3 accum = vec3(0.0);
        float alphaAccum = 0.0;

        for (float i = 0.0; i < 40.0; i += 1.0) {
          if (i >= uInnerLines) break;
          float norm = i / max(uInnerLines - 1.0, 1.0);
          float yOffset = (norm - 0.5) * 0.85;
          float wave = sin(p.x * 3.2 + t + norm * 3.5) * 0.07 * uWarpIntensity;
          float pos = p.y - yOffset - warp - wave;
          float line = drawLine(pos, 0.0028, 0.0035);
          vec3 lineCol = mix(col1, col3, norm);
          accum += lineCol * line * 0.32;
          alphaAccum += line * 0.14;
        }

        for (float j = 0.0; j < 40.0; j += 1.0) {
          if (j >= uOuterLines) break;
          float norm = j / max(uOuterLines - 1.0, 1.0);
          float yOffset = (norm - 0.5) * 1.45;
          float wave = cos(p.x * 2.1 - t * 0.7 + norm * 4.2) * 0.11 * uWarpIntensity;
          float pos = p.y - yOffset - warp * 0.7 - wave;
          float line = drawLine(pos, 0.0022, 0.0045);
          vec3 lineCol = mix(col2, col1, norm);
          accum += lineCol * line * 0.24;
          alphaAccum += line * 0.10;
        }

        float fade = computeFade(uv);
        vec3 finalCol = accum * uBrightness * 3.2;
        float finalAlpha = clamp(alphaAccum * uBrightness * 2.2, 0.0, 0.65) * fade;
        fragColor = vec4(finalCol, finalAlpha);
      }
    `;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vsSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    const vertices = new Float32Array([
      -1, -1, 0, 0,
       3, -1, 2, 0,
      -1,  3, 0, 2,
    ]);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(program, 'position');
    const uvLoc = gl.getAttribLocation(program, 'uv');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(uvLoc);
    gl.vertexAttribPointer(uvLoc, 2, gl.FLOAT, false, 16, 8);

    const uTime = gl.getUniformLocation(program, 'uTime');
    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uSpeed = gl.getUniformLocation(program, 'uSpeed');
    const uInnerLines = gl.getUniformLocation(program, 'uInnerLines');
    const uOuterLines = gl.getUniformLocation(program, 'uOuterLines');
    const uWarpIntensity = gl.getUniformLocation(program, 'uWarpIntensity');
    const uRotation = gl.getUniformLocation(program, 'uRotation');
    const uEdgeFade = gl.getUniformLocation(program, 'uEdgeFade');
    const uColorCycleSpeed = gl.getUniformLocation(program, 'uColorCycleSpeed');
    const uBrightness = gl.getUniformLocation(program, 'uBrightness');
    const uColor1 = gl.getUniformLocation(program, 'uColor1');
    const uColor2 = gl.getUniformLocation(program, 'uColor2');
    const uColor3 = gl.getUniformLocation(program, 'uColor3');
    const uMouse = gl.getUniformLocation(program, 'uMouse');
    const uMouseInfluence = gl.getUniformLocation(program, 'uMouseInfluence');
    const uEnableMouse = gl.getUniformLocation(program, 'uEnableMouse');

    gl.uniform1f(uSpeed, speed);
    gl.uniform1f(uInnerLines, innerLineCount);
    gl.uniform1f(uOuterLines, outerLineCount);
    gl.uniform1f(uWarpIntensity, warpIntensity);
    gl.uniform1f(uRotation, (rotation * Math.PI) / 180);
    gl.uniform1f(uEdgeFade, edgeFadeWidth);
    gl.uniform1f(uColorCycleSpeed, colorCycleSpeed);
    gl.uniform1f(uBrightness, brightness);
    gl.uniform3fv(uColor1, hexToVec3(color1));
    gl.uniform3fv(uColor2, hexToVec3(color2));
    gl.uniform3fv(uColor3, hexToVec3(color3));
    gl.uniform1f(uMouseInfluence, mouseInfluence);
    gl.uniform1i(uEnableMouse, enableMouseInteraction ? 1 : 0);

    const currentMouse: [number, number] = [0.5, 0.5];
    let targetMouse: [number, number] = [0.5, 0.5];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform3f(uResolution, canvas.width, canvas.height, canvas.width / Math.max(canvas.height, 1));
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetMouse = [
        (e.clientX - rect.left) / rect.width,
        1 - (e.clientY - rect.top) / rect.height,
      ];
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (enableMouseInteraction) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    let rafId = 0;
    const render = (now: number) => {
      currentMouse[0] += (targetMouse[0] - currentMouse[0]) * 0.08;
      currentMouse[1] += (targetMouse[1] - currentMouse[1]) * 0.08;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, now * 0.001);
      gl.uniform2f(uMouse, currentMouse[0], currentMouse[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      rafId = window.requestAnimationFrame(render);
    };
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [
    brightness,
    color1,
    color2,
    color3,
    colorCycleSpeed,
    edgeFadeWidth,
    enableMouseInteraction,
    innerLineCount,
    mouseInfluence,
    outerLineCount,
    rotation,
    speed,
    warpIntensity,
  ]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
}
