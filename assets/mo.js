// 3D study companion, drawn with a WebGL shader. No libraries, no model files.
window.Mascot = (() => {
  'use strict';
  const FRAG = String.raw`
precision highp float;
uniform vec2 res, look;
uniform float time, blink, joy, gloom, puzzled, hop;

mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
float smin(float a,float b,float k){ float h=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }
float ball(vec3 p,float r){ return length(p)-r; }
float egg(vec3 p,vec3 r){ float k0=length(p/r), k1=length(p/(r*r)); return k0*(k0-1.)/k1; }
float capsule(vec3 p,vec3 a,vec3 b,float ra,float rb){
  vec3 pa=p-a, ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); return length(pa-ba*h)-mix(ra,rb,h);
}
vec2 pick(vec2 a, vec2 b){ return a.x<b.x?a:b; }

// returns (distance, material): 1 skin, 2 inner ear, 3 eye, 4 frame, 5 brow, 6 tusk
vec2 mapElephant(vec3 p){
  p.y -= hop + .012*sin(time*1.7);
  float body = egg(p-vec3(0.,-.86,-.18), vec3(.52,.4,.42));
  body = min(body, capsule(vec3(abs(p.x),p.yz), vec3(.27,-1.0,.05), vec3(.29,-1.17,.1), .15,.16));

  p.yz *= rot(look.y - .12*gloom);
  p.xz *= rot(look.x);
  p.xy *= rot(.17*puzzled);

  float skin = egg(p-vec3(0.,.08,0.), vec3(.6,.62,.55));

  vec3 e = p; e.x = abs(e.x);
  e -= vec3(.46,.14,-.12);
  e.xz *= rot(.28 + .22*joy*sin(time*14.) + .05*sin(time*1.3) - .18*gloom);
  e.xy *= rot(-.22*gloom);
  e.x -= .32;
  float ear = egg(e, vec3(.42,.5,.085));
  float inner = egg(e-vec3(.01,-.01,.07), vec3(.3,.37,.045));

  // trunk: six segments, curls up when happy, hangs when sad
  vec3 a = vec3(0.,-.08,.46);
  float ang = .42 - .3*gloom, curl = .13 + .34*joy - .12*gloom, sway = .03*sin(time*1.1) + .1*puzzled;
  float trunk = 10.;
  for(int i=0;i<6;i++){
    float f = float(i);
    vec3 b = a + vec3(sway*f*.25, -cos(ang), sin(ang))*.15;
    trunk = smin(trunk, capsule(p,a,b, .175-f*.017, .158-f*.017), .03);
    a = b; ang += curl;
  }
  skin = smin(skin, trunk, .09);
  skin = smin(skin, ear, .05);
  skin = smin(skin, body, .07);
  vec2 m = vec2(skin, 1.);
  m = pick(m, vec2(max(inner, -skin), 2.));

  vec3 q = p; q.x = abs(q.x);
  float open = max(.08, 1.-blink) * (1.-.35*gloom);
  vec3 ey = q - vec3(.23,.16,.52);
  m = pick(m, vec2(egg(ey, vec3(.062,.078*open,.05)), 3.));
  vec3 g = q - vec3(.23,.155,.6);
  float rim = length(vec2(length(g.xy)-.145, g.z))-.014;
  rim = min(rim, capsule(q, vec3(0.,.19,.61), vec3(.09,.19,.61), .012,.012));
  rim = min(rim, capsule(q, vec3(.375,.17,.59), vec3(.57,.2,.2), .012,.012));
  m = pick(m, vec2(rim, 4.));

  float lift = p.x>0. ? .09*puzzled : 0.;
  m = pick(m, vec2(capsule(q, vec3(.11,.36+.08*gloom+lift,.55), vec3(.35,.37-.04*gloom+lift,.49), .026,.02), 5.));
  m = pick(m, vec2(capsule(q, vec3(.2,-.18,.43), vec3(.26,-.42,.66), .05,.016), 6.));
  return m;
}

vec3 pose(vec3 p){
  p.yz *= rot(look.y - .12*gloom);
  p.xz *= rot(look.x);
  p.xy *= rot(.17*puzzled);
  return p;
}
vec2 mapOwl(vec3 p){
  p.y -= hop + .012*sin(time*1.7);
  vec3 s = p; s.x = abs(s.x);
  float feet = capsule(s, vec3(.2,-1.08,.12), vec3(.22,-1.14,.34), .07,.05);
  float body = egg(p-vec3(0.,-.62,-.1), vec3(.56,.55,.46));
  vec3 w = s - vec3(.5,-.5,-.05);
  w.xy *= rot(-.18 - joy*(.6+.35*sin(time*13.)));
  float wing = egg(w-vec3(.08,-.14,0.), vec3(.14,.4,.24));
  vec3 q = pose(p);
  float head = egg(q-vec3(0.,.14,0.), vec3(.64,.55,.52));
  vec3 a = q; a.x = abs(a.x);
  float tuft = capsule(a, vec3(.32,.55,0.), vec3(.58+.05*gloom,.84-.22*gloom,-.04), .13,.012);
  float skin = smin(smin(head, body, .14), tuft, .08);
  skin = smin(skin, wing, .03);
  vec2 m = vec2(min(skin, 9.), 1.);
  m = pick(m, vec2(feet, 7.));
  m = pick(m, vec2(egg(a-vec3(.23,.17,.43), vec3(.25,.26,.11)), 9.));
  float open = max(.08,1.-blink)*(1.-.45*gloom);
  m = pick(m, vec2(egg(a-vec3(.23,.17,.53), vec3(.145,.145*open,.06)), 8.));
  float lid = q.x>0. ? 1.-.55*puzzled : 1.;
  m = pick(m, vec2(egg(a-vec3(.22,.17,.58), vec3(.075,.085*open*lid,.035)), 3.));
  m = pick(m, vec2(capsule(q, vec3(0.,.09,.55), vec3(0.,-.09,.65), .085,.012), 7.));
  float lift = q.x>0. ? .1*puzzled : 0.;
  m = pick(m, vec2(capsule(a, vec3(.06,.38+.02*joy,.55), vec3(.45,.47-.1*gloom+lift,.4), .04,.02), 5.));
  m = pick(m, vec2(egg(p-vec3(0.,-.66,.2), vec3(.34,.38,.19)), 9.));
  return m;
}
vec2 mapCat(vec3 p){
  p.y -= hop + .012*sin(time*1.9);
  vec3 s = p; s.x = abs(s.x);
  float body = egg(p-vec3(0.,-.74,-.16), vec3(.44,.5,.4));
  body = smin(body, capsule(s, vec3(.17,-.75,.14), vec3(.19,-1.15,.26), .12,.13), .05);
  vec3 a = vec3(.3,-1.05,-.3); float ang = 1.45, tail = 10.;
  for(int i=0;i<7;i++){
    float f=float(i);
    vec3 b = a + vec3(sin(ang), -cos(ang), .02)*.17;
    tail = smin(tail, capsule(p,a,b,.1-f*.006,.094-f*.006), .03);
    a = b; ang += .22 + .2*joy - .14*gloom + .05*sin(time*2.+f*.6);
  }
  body = smin(body, tail, .04);
  vec3 q = pose(p);
  float head = egg(q-vec3(0.,.1,0.), vec3(.6,.5,.48));
  vec3 e = q; e.x = abs(e.x);
  vec3 tip = vec3(.55+.22*gloom, .78-.3*gloom, -.02);
  float ear = capsule(e, vec3(.34,.38,0.), tip, .2,.015);
  float inner = capsule(e, vec3(.35,.42,.14), mix(vec3(.35,.42,.14),tip+vec3(0.,0.,.04),.72), .09,.008);
  float skin = smin(smin(head, ear, .06), body, .08);
  vec2 m = vec2(skin, 1.);
  m = pick(m, vec2(inner, 2.));
  m = pick(m, vec2(egg(e-vec3(.09,-.08,.43), vec3(.13,.1,.09)), 9.));
  float open = max(.08,1.-blink)*(1.-.4*gloom);
  float lid = q.x>0. ? 1.-.5*puzzled : 1.;
  vec3 ey = e - vec3(.23,.15,.42);
  m = pick(m, vec2(egg(ey, vec3(.12,.125*open*lid,.07)), 8.));
  m = pick(m, vec2(egg(ey-vec3(0.,0.,.062), vec3(.03+.035*joy,.1*open*lid,.02)), 3.));
  m = pick(m, vec2(ball(q-vec3(0.,-.01,.53), .045), 2.));
  float w = capsule(e, vec3(.16,-.07,.5), vec3(.82,-.02+.06*joy-.1*gloom,.36), .007,.003);
  w = min(w, capsule(e, vec3(.16,-.12,.5), vec3(.8,-.19+.06*joy-.1*gloom,.36), .007,.003));
  m = pick(m, vec2(w, 4.));
  return m;
}
vec2 map(vec3 p){
#if WHO==1
  return mapOwl(p);
#elif WHO==2
  return mapCat(p);
#else
  return mapElephant(p);
#endif
}

vec3 normalAt(vec3 p){
  vec2 k=vec2(1.,-1.)*.002;
  return normalize(k.xyy*map(p+k.xyy).x + k.yyx*map(p+k.yyx).x + k.yxy*map(p+k.yxy).x + k.xxx*map(p+k.xxx).x);
}

void main(){
  vec2 uv = (gl_FragCoord.xy*2.-res)/res.y;
  vec3 ro = vec3(0.,-.22,4.2), rd = normalize(vec3(uv,-3.));
  float t = 2.4; vec2 h; float near = 10.;
  for(int i=0;i<90;i++){
    h = map(ro+rd*t); near = min(near, h.x);
    if(h.x<.001 || t>6.) break;
    t += h.x*.85;
  }
  if(h.x>=.01){ gl_FragColor = vec4(0.); return; }
  vec3 p = ro+rd*t, n = normalAt(p);
  vec3 col = vec3(.50,.55,.66);
#if WHO==1
  col = vec3(.46,.32,.24);
#elif WHO==2
  col = vec3(.30,.31,.36);
#endif
  if(h.y>1.5) col = vec3(.82,.55,.57);
  if(h.y>2.5) col = vec3(.02,.025,.04);
  if(h.y>3.5) col = vec3(.10,.09,.09);
  if(h.y>4.5) col = vec3(.25,.27,.34);
  if(h.y>5.5) col = vec3(.93,.90,.82);
  if(h.y>6.5) col = vec3(.93,.58,.16);
  if(h.y>7.5) col = vec3(.98,.73,.12);
  if(h.y>8.5) col = vec3(.88,.80,.68);
  vec3 sun = normalize(vec3(-.55,.7,.6));
  float dif = clamp(dot(n,sun)*.75+.25, 0., 1.);
  float ao = clamp(.35 + .65*map(p+n*.14).x/.14, 0., 1.);
  float sh = 1.;
  for(float d=.04; d<.8; d+=.07) sh = min(sh, clamp(10.*map(p+sun*d).x/d, 0., 1.));
  vec3 c = col*(dif*(.55+.45*sh)*vec3(1.18,1.08,.98) + (.32+.2*n.y)*vec3(.75,.82,1.))*ao;
  c += pow(1.-max(dot(n,-rd),0.),3.)*.28*vec3(.8,.87,1.)*ao;
  float spec = max(dot(reflect(rd,n),sun),0.);
  c += (h.y>2.5 && h.y<4.5) || (h.y>7.5 && h.y<8.5) ? vec3(pow(spec,40.)*1.4) : vec3(pow(spec,18.)*.09);
  gl_FragColor = vec4(pow(c, vec3(.92)), 1.);
}
`;
  const CAST = [
    { name: 'Mo', role: 'memory reviewer', poke: 'Yes? I am working. Sort of.' },
    { name: 'Sage', role: 'code reviewer', poke: 'Ask your question. I have seen worse code.' },
    { name: 'Pixel', role: 'quality tester', poke: 'Careful. I push buttons to see what breaks.' }
  ];
  const KEY = 'mobile-academy-mascot';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = s => document.querySelector(s);
  let who = 0, mood = 'idle', moodUntil = 0, hopAt = -9999, use = () => {};
  try { who = Number(localStorage.getItem(KEY)) % 3 || 0; } catch { /* storage blocked */ }

  function say(text, m = 'idle') {
    mood = m; moodUntil = performance.now() + 5000;
    if (m === 'happy') hopAt = performance.now();
    $('#mo-say').textContent = text;
  }
  function choose(n) {
    who = n;
    try { localStorage.setItem(KEY, n); } catch { /* storage blocked */ }
    $('#mo-name').textContent = CAST[n].name + ', ' + CAST[n].role;
    $('#mo')?.setAttribute('aria-label', CAST[n].name + ', a 3D study companion');
    document.querySelectorAll('[data-who]').forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.who) === n));
    use(n);
  }

  function start() {
    const canvas = $('#mo');
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true });
    const off = () => { canvas.outerHTML = '<p class="muted">3D is turned off in this browser. Lessons still work.</p>'; use = () => {}; };
    if (!gl) return off();
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const cache = [];
    let U = null;
    use = n => {
      if (!cache[n]) {
        const prog = gl.createProgram();
        for (const [type, src] of [[gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'], [gl.FRAGMENT_SHADER, '#define WHO ' + n + '\n' + FRAG]]) {
          const sh = gl.createShader(type);
          gl.shaderSource(sh, src); gl.compileShader(sh);
          if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(sh)); window.shaderError = gl.getShaderInfoLog(sh); return off(); }
          gl.attachShader(prog, sh);
        }
        gl.bindAttribLocation(prog, 0, 'a'); gl.linkProgram(prog);
        cache[n] = { prog, U: Object.fromEntries(['res', 'look', 'time', 'blink', 'joy', 'gloom', 'puzzled', 'hop'].map(k => [k, gl.getUniformLocation(prog, k)])) };
      }
      gl.useProgram(cache[n].prog); U = cache[n].U;
    };
    use(who);

    const now = { x: 0, y: 0, joy: 0, gloom: 0, puzzled: 0 }, aim = { x: 0, y: 0 };
    addEventListener('pointermove', e => {
      const r = canvas.getBoundingClientRect();
      aim.x = Math.max(-.55, Math.min(.55, (e.clientX - r.x - r.width / 2) / 700));
      aim.y = Math.max(-.25, Math.min(.3, (e.clientY - r.y - r.height / 2) / 900));
    });
    canvas.onclick = () => say(CAST[who].poke, 'happy');
    let visible = true, prev = 0;
    new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(canvas);
    requestAnimationFrame(function frame(ms) {
      requestAnimationFrame(frame);
      if (!visible || !U || ms - prev < 30) return;
      prev = ms;
      if (mood !== 'idle' && ms > moodUntil) mood = 'idle';
      const ease = (k, v) => { now[k] += (v - now[k]) * (calm ? 1 : .14); };
      ease('x', -aim.x); ease('y', -aim.y);
      for (const [k, m] of [['joy', 'happy'], ['gloom', 'sad'], ['puzzled', 'puzzled']]) ease(k, mood === m ? 1 : 0);
      const t = calm ? 0 : ms / 1000, b = t % 3.7, age = (ms - hopAt) / 600;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(U.res, canvas.width, canvas.height);
      gl.uniform2f(U.look, now.x, now.y);
      gl.uniform1f(U.time, t);
      gl.uniform1f(U.blink, b < .16 ? Math.sin(b / .16 * Math.PI) : 0);
      gl.uniform1f(U.joy, now.joy); gl.uniform1f(U.gloom, now.gloom); gl.uniform1f(U.puzzled, now.puzzled);
      gl.uniform1f(U.hop, !calm && age >= 0 && age < 1 ? Math.sin(age * Math.PI) * .11 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    });
  }

  document.querySelectorAll('[data-who]').forEach(b => { b.onclick = () => { choose(Number(b.dataset.who)); say('Hello, I am ' + CAST[who].name + '.', 'happy'); }; });
  choose(who);
  start();
  return { say };
})();
