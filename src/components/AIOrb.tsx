"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { prefersReducedMotion } from "@/lib/gsap";

/**
 * The AI section's single focal object: a breathing sphere of light points.
 * Noise displaces the surface; the pointer pulls a bright bulge toward itself.
 * Renders only while on screen and the tab is visible; disposes everything on unmount.
 * A CSS glow underneath is the static poster for reduced motion / no WebGL.
 */

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const vertexShader = /* glsl */ `
uniform float uTime; uniform vec3 uPointer; uniform float uPR; uniform float uPull;
attribute float aRand;
varying float vGlow; varying float vFront;
${NOISE}
void main(){
  vec3 n = normalize(position);
  float d = 0.16*snoise(position*1.3 + vec3(0.0,0.0,uTime*0.22)) + 0.05*snoise(position*3.4 - uTime*0.12);
  float facing = max(dot(n, normalize(uPointer)), 0.0);
  d += pow(facing, 8.0) * 0.32 * uPull;
  vec3 p = position + n*d;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (1.4 + aRand*2.0 + max(d,0.0)*9.0) * uPR * (6.0 / -mv.z);
  vGlow = smoothstep(-0.05, 0.32, d);
  vFront = smoothstep(-1.4, 1.2, (modelViewMatrix*vec4(n,0.0)).z * 1.4);
}`;

const fragmentShader = /* glsl */ `
varying float vGlow; varying float vFront;
void main(){
  float r = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, r);
  vec3 deep = vec3(0.102, 0.278, 0.816);   // #1A47D0
  vec3 ice  = vec3(0.616, 0.714, 1.0);     // #9DB6FF
  vec3 col = mix(deep, ice, vGlow);
  col = mix(col, vec3(1.0), pow(vGlow, 3.0) * 0.7);
  gl_FragColor = vec4(col, a * (0.18 + 0.82*vFront));
}`;

export default function AIOrb({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    // Without motion or WebGL the canvas is removed and the static poster carries the section.
    const fallback = () => {
      canvas.style.display = "none";
    };
    if (prefersReducedMotion()) return fallback();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      return fallback();
    }
    const pr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(pr);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.z = 6.2;

    // Fibonacci sphere: evenly spread points, no clumping at the poles.
    const COUNT = window.innerWidth < 768 ? 5000 : 9000;
    const pos = new Float32Array(COUNT * 3);
    const rnd = new Float32Array(COUNT);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      pos.set([Math.cos(t) * r * 1.35, y * 1.35, Math.sin(t) * r * 1.35], i * 3);
      rnd[i] = Math.random();
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geometry.setAttribute("aRand", new THREE.BufferAttribute(rnd, 1));

    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector3(0.4, 0.3, 1) },
      uPR: { value: pr },
      uPull: { value: 0.35 },
    };
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    // Pointer target (throttled to one read per frame via lerp).
    const target = new THREE.Vector3(0.4, 0.3, 1);
    let pull = 0.35;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      target.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1), 0.9);
      pull = 1;
    };
    const onLeave = () => {
      target.set(0.4, 0.3, 1);
      pull = 0.35;
    };
    if (fine) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      window.addEventListener("blur", onLeave);
    }

    let raf = 0;
    let visible = false;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      uniforms.uTime.value += dt;
      uniforms.uPointer.value.lerp(target, 0.06);
      uniforms.uPull.value += (pull - uniforms.uPull.value) * 0.05;
      points.rotation.y += dt * 0.07;
      points.rotation.x += ((target.y * 0.25) - points.rotation.x) * 0.03;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    const onLost = (e: Event) => {
      e.preventDefault();
      stop();
      fallback();
    };
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("webglcontextlost", onLost);
      if (fine) {
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
        window.removeEventListener("blur", onLeave);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className={`relative ${className}`} aria-hidden="true">
      {/* Static poster: always present, the canvas paints over it. */}
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle_at_40%_35%,rgb(157_182_255/0.55),rgb(26_71_208/0.35)_40%,transparent_70%)] blur-2xl" />
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  );
}
