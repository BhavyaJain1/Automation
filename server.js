// server.js
// APIs:
// - POST /api/upload        -> upload .spec.js files to specs/
// - GET  /api/files         -> list .spec.js files
// - GET  /api/run/stream    -> run Playwright (all or ?file=NAME) and stream logs (SSE)
// - GET  /api/run/result    -> return JSON report produced by Playwright

const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Serve static frontend: first try ./public, then project root (for index.html in repo root)
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(__dirname));

// Root route to serve index.html if requested directly
app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Folders
const SPEC_DIR = path.join(__dirname, 'src/tests');
const OUT_DIR = path.join(__dirname, 'out');
if (!fs.existsSync(SPEC_DIR)) fs.mkdirSync(SPEC_DIR, { recursive: true });
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

// Multer storage: save uploaded files into SPEC_DIR
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, SPEC_DIR),
  filename: (_req, file, cb) => cb(null, file.originalname)
});
const upload = multer({ storage });

// 1) Upload one or more files (.spec.js recommended)
// Form field name: "files"
app.post('/api/upload', upload.array('files', 100), (req, res) => {
  const names = (req.files || []).map(f => f.originalname);
  return res.json({ message: `Uploaded ${names.length} file(s)`, files: names });
});

// 2) List uploaded spec files
app.get('/api/files', (req, res) => {
  fs.readdir(SPEC_DIR, (err, files) => {
    if (err) return res.status(500).json({ error: 'Failed to read specs dir' });
    const onlySpecs = (files || []).filter(n => n.endsWith('.spec.js'));
    res.json({ files: onlySpecs });
  });
});

// 3) Run Playwright and stream logs via SSE
// Optional query: ?file=mytest.spec.js to run a single file
let currentChild = null;
const resultPath = path.join(OUT_DIR, 'results.json');
// server.js snippet: replace /api/run/stream with this
app.get('/api/run/stream', (req, res) => {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive'
    });
    const send = (obj) => res.write(`data: ${JSON.stringify(obj)}\n\n`);
  
    if (currentChild) {
      try { currentChild.kill('SIGINT'); } catch {}
    }
  
    const target = req.query.file ? path.join(SPEC_DIR, req.query.file) : SPEC_DIR;
    console.log(target)
    if (!fs.existsSync(target)) {
      console.log("target not found")
      send({ type: 'log', stream: 'stderr', line: `Target not found: ${target}` });
      send({ type: 'end', code: 1 });
      return res.end();
    }
  
    const env = { ...process.env, PLAYWRIGHT_JSON_OUTPUT_FILE: resultPath };
    const isWin = process.platform === 'win32';
    const args = ['playwright', 'test', target, '--reporter=json'];
    // Enable headed mode via query: /api/run/stream?headed=true
    const headed = String(req.query.headed || '').toLowerCase();
    if (headed === 'true' || headed === '1' || headed === 'yes') {
      args.push('--headed');
    }
    // Enable Playwright debug via query: /api/run/stream?debug=true
    const debug = String(req.query.debug || '').toLowerCase();
    if (debug === 'true' || debug === '1' || debug === 'yes') {
      env.PWDEBUG = '1';
    }
    const child = spawn(isWin ? 'npx.cmd' : 'npx', args, { env });
    currentChild = child;
    const onLine = (chunk, stream) => {
      const text = chunk.toString();
      text.split(/\r?\n/).forEach(line => {
        if (!line.trim()) return;
        send({ type: 'log', stream, line });
      });
    };

    child.stdout.on('data', (d) => onLine(d, 'stdout'));
    child.stderr.on('data', (d) => onLine(d, 'stderr'));

    const finalize = (code) => {
      // Build a minimal .last-run.json
      let status = 'unknown';
      let failedTests = [];
      try {
        const data = fs.readFileSync(resultPath, 'utf8');
        const json = JSON.parse(data);

        status = json.status || (json.failed > 0 ? 'failed' : 'passed');
        // Extract failed test titles if present
        if (json.suites) {
          const fails = [];
          const walk = (suite) => {
            (suite.specs || []).forEach(spec => {
              (spec.tests || []).forEach(t => {
                if (t.results && t.results.some(r => r.status === 'failed')) {
                  fails.push(spec.title || t.title || 'Unnamed test');
                }
              });
            });
            (suite.suites || []).forEach(walk);
          };
          console.log("after", walk)
          json.suites.forEach(walk);
          console.log("fails", fails)
          failedTests = fails;
        }
      } catch (error) {
        console.error('Error occurred:', error);
        status = code === 0 ? 'passed' : 'failed';
      }
      try {
        fs.writeFileSync(path.join(OUT_DIR, '.last-run.json'), JSON.stringify({ status, failedTests }, null, 2));
      } catch (error) {
        console.log("error: ", error)
      }
      console.log(code)
      send({ type: 'end', code });
      res.end();
      currentChild = null;
    };
  
    child.on('close', finalize);
    child.on('error', (err) => {
      send({ type: 'log', stream: 'error', line: String((err && err.message) || err) });
      finalize(1);
    });
  
    req.on('close', () => {
      try { child.kill('SIGINT'); } catch {}
    });
  });
  

// 4) Return the final JSON report
app.get('/api/run/result', (req, res) => {
  fs.readFile(resultPath, 'utf8', (err, data) => {
    if (err) return res.status(404).json({ error: 'results.json not found' });
    try {
      const json = JSON.parse(data);
      console.log(json)
      res.json(json);
    } catch {
      res.type('text/plain').send(data);
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Server running on http://localhost:' + PORT);
});