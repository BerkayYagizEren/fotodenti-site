import { useEffect, useRef } from 'react'
import { onTick, reducedMotion } from '../lib/scroll'

const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`
const FRAG = `#version 300 es
precision highp float;
uniform vec2 r; uniform float t; out vec4 o;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
void main(){
  vec2 u = gl_FragCoord.xy/r; vec2 q = vec2(u.x*r.x/r.y, u.y)*1.15;
  for(int i=1;i<5;i++){ float f=float(i);
    q.x += .42/f*sin(f*1.7*q.y + t*.21 + f*1.3);
    q.y += .36/f*cos(f*1.5*q.x - t*.17 + f*.7); }
  float a = .5+.5*sin(q.x*1.7+q.y*1.1);
  float b = .5+.5*sin(q.y*2.1-q.x*.6+1.7);
  vec3 c = mix(vec3(.024,.024,.035), vec3(.070,.072,.092), b);
  c = mix(c, vec3(.60,.055,.12), smoothstep(.55,1.,a)*.72);
  c = mix(c, vec3(.40,.17,.045), smoothstep(.62,1.,b)*(1.-a)*.6);
  c *= .55+.45*smoothstep(0.,.8,u.x);
  c *= smoothstep(0.,.35,u.y)*.85+.15;
  c += (h(gl_FragCoord.xy)-.5)*.022;
  o = vec4(c,1.);
}`

export function GradientSurface() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!
    const gl = cv.getContext('webgl2', { antialias: false })
    if (!gl) return
    const pr = gl.createProgram()!
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      gl.attachShader(pr, s)
    }
    gl.linkProgram(pr)
    gl.useProgram(pr)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(pr, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const ur = gl.getUniformLocation(pr, 'r'), ut = gl.getUniformLocation(pr, 't')
    const still = reducedMotion()
    let visible = false
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(cv)
    const off = onTick((time) => {
      if (!visible) return
      const w = Math.round(cv.clientWidth / 2), h = Math.round(cv.clientHeight / 2) // yumuşak yüzey, yarı çözünürlük yeter
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h) }
      gl.uniform2f(ur, w, h)
      gl.uniform1f(ut, still ? 12 : 12 + time / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    })
    return () => { off(); io.disconnect() }
  }, [])
  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />
}
