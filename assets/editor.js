// Online code editor. Python runs in your browser (Pyodide). Kotlin runs on JetBrains' playground servers.
window.Editor = (() => {
  'use strict';
  const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/';
  const KOTLIN = 'https://unpkg.com/kotlin-playground@1.34.0/dist/playground.min.js';
  const SAMPLES = {
    python: 'name = input() or "friend"\nprint(f"Hello, {name}!")\n\nfor i in range(1, 4):\n    print(i * i)',
    kotlin: 'fun main() {\n    val numbers = listOf(1, 2, 3, 4)\n    println(numbers.filter { it % 2 == 0 }.map { it * 10 })\n}'
  };
  // Stand-in for one hashlib function that browser Python does not include.
  const SHIM = `import hashlib

if not hasattr(hashlib, "pbkdf2_hmac"):   # browser Python has no OpenSSL
    def pbkdf2_hmac(name, password, salt, iterations, dklen=None):
        block = hashlib.new(name).block_size
        key = bytes(password)
        if len(key) > block:
            key = hashlib.new(name, key).digest()
        key = key.ljust(block, bytes(1))
        inner = hashlib.new(name, bytes(b ^ 0x36 for b in key))
        outer = hashlib.new(name, bytes(b ^ 0x5C for b in key))
        def prf(data):
            i, o = inner.copy(), outer.copy()
            i.update(data)
            o.update(i.digest())
            return o.digest()
        size = inner.digest_size
        dklen = dklen or size
        out, index = b"", 1
        while len(out) < dklen:
            u = prf(bytes(salt) + index.to_bytes(4, "big"))
            total = int.from_bytes(u, "big")
            for _ in range(iterations - 1):
                u = prf(u)
                total ^= int.from_bytes(u, "big")
            out += total.to_bytes(size, "big")
            index += 1
        return out[:dklen]
    hashlib.pbkdf2_hmac = pbkdf2_hmac
`;
  // The worker keeps your program away from the page and lets the Stop button end endless loops.
  const WORKER = `
    let py;
    onmessage = async ({ data }) => {
      try {
        if (!py) {
          const { loadPyodide } = await import('${PYODIDE}pyodide.mjs');
          py = await loadPyodide({ indexURL: '${PYODIDE}' });
          py.setStdout({ batched: t => postMessage({ out: t }) });
          py.setStderr({ batched: t => postMessage({ out: t }) });
          py.runPython(data.shim);
        }
        const lines = data.input ? data.input.split('\\n') : [];
        py.setStdin({ stdin: () => lines.length ? lines.shift() : '' });
        await py.loadPackagesFromImports(data.code);
        const globals = py.toPy({ __name__: '__main__' });
        try { await py.runPythonAsync(data.code, { globals }); } finally { globals.destroy(); }
        postMessage({ done: true });
      } catch (error) {
        postMessage({ out: String(error.message || error), done: true, failed: true });
      }
    };`;

  let worker = null, lang = 'python';
  const get = (k, d) => { try { return localStorage.getItem('mobile-academy-code-' + k) ?? d; } catch { return d; } };
  const set = (k, v) => { try { localStorage.setItem('mobile-academy-code-' + k, v); } catch { /* storage blocked */ } };

  function stopWorker() { worker?.terminate(); worker = null; }

  function python(el, say) {
    el.innerHTML = `
      <label class="muted" for="code">Your Python code (Ctrl or ⌘ + Enter runs it)</label>
      <textarea id="code" class="code" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
      <label class="muted" for="stdin">Input for input(), one line each</label>
      <textarea id="stdin" class="stdin" spellcheck="false"></textarea>
      <p class="row"><button type="button" class="btn main" data-run>▶ Run</button><button type="button" class="btn" data-stop disabled>■ Stop</button><button type="button" class="btn" data-reset>Reset sample</button></p>
      <pre class="output" aria-live="polite">Output appears here. The first run downloads Python (a few MB).</pre>`;
    const code = el.querySelector('#code'), stdin = el.querySelector('#stdin'), out = el.querySelector('.output');
    const run = el.querySelector('[data-run]'), stop = el.querySelector('[data-stop]');
    code.value = get('python', SAMPLES.python);
    code.oninput = () => set('python', code.value);
    const idle = () => { run.disabled = false; stop.disabled = true; };
    const print = t => { if (out.textContent.length < 20000) out.textContent += t + '\n'; };
    if (location.protocol === 'file:') out.textContent = 'Python cannot run when this page is opened as a file. Open the published website, or serve this folder (see README).';
    run.onclick = () => {
      if (location.protocol === 'file:') return;
      run.disabled = true; stop.disabled = false;
      out.textContent = '';
      if (!worker) {
        print('Loading Python…');
        worker = new Worker(URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' })), { type: 'module' });
      }
      let first = true;
      worker.onmessage = ({ data }) => {
        if (first) { out.textContent = ''; first = false; }
        if (data.out !== undefined) print(data.out);
        if (data.done) { idle(); say(data.failed ? 'An error. Read the last line first: it names the problem.' : 'It ran. Change something and run it again.', data.failed ? 'sad' : 'happy'); }
      };
      worker.onerror = () => { print('Could not load Python. Check your internet connection.'); stopWorker(); idle(); };
      worker.postMessage({ code: code.value, input: stdin.value, shim: SHIM });
    };
    stop.onclick = () => { stopWorker(); print('Stopped.'); idle(); };
    el.querySelector('[data-reset]').onclick = () => { code.value = SAMPLES.python; set('python', code.value); };
    code.onkeydown = e => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); if (!run.disabled) run.click(); }
      else if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); code.setRangeText('    ', code.selectionStart, code.selectionEnd, 'end'); set('python', code.value); }
      else if (e.key === 'Escape') code.blur();
    };
  }

  function kotlin(el) {
    el.innerHTML = `
      <p class="muted">Kotlin is compiled and run on JetBrains' servers, so do not type passwords or keys. Plain Kotlin only: Android and Compose screens need Android Studio.</p>
      <div class="kp-box"><code class="kp" theme="darcula"></code></div>
      <p class="row"><button type="button" class="btn" data-reset>Reset sample</button><a href="https://play.kotlinlang.org/" target="_blank" rel="noopener noreferrer">Open the full Kotlin Playground</a></p>`;
    const node = el.querySelector('.kp');
    node.textContent = get('kotlin', SAMPLES.kotlin);
    el.querySelector('[data-reset]').onclick = () => { set('kotlin', SAMPLES.kotlin); kotlin(el); };
    const begin = () => { if (node.isConnected) window.KotlinPlayground(node, { onChange: v => set('kotlin', v) }); };
    if (window.KotlinPlayground) return begin();
    const script = document.createElement('script');
    script.src = KOTLIN;
    script.onload = begin;
    script.onerror = () => { node.textContent = 'Could not load the Kotlin runner. Check your internet connection.'; script.remove(); };
    document.head.append(script);
  }

  function page(root, chosen, say) {
    lang = chosen === 'kotlin' || chosen === 'python' ? chosen : lang;
    root.innerHTML = `
      <h1 class="in">Code editor</h1>
      <p class="muted in">Write code, run it, break it. Your code is saved in this browser.</p>
      <div class="card">
        <p class="row"><a class="btn" data-lang="python" href="#/editor/python">Python</a><a class="btn" data-lang="kotlin" href="#/editor/kotlin">Kotlin</a></p>
        <div id="runner"></div>
      </div>`;
    root.querySelector(`[data-lang="${lang}"]`).classList.add('main');
    (lang === 'python' ? python : kotlin)(root.querySelector('#runner'), say);
  }

  return { page, stop: stopWorker, load: (l, code) => set(l, code) };
})();
