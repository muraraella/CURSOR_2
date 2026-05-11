/* Waits until Express answers on PORT (default 5000), then exits 0 so Vite can start. */

const http = require("node:http");

const port = Number(process.env.VITE_BACKEND_PORT || process.env.BACKEND_PORT || "5000");
const host = "127.0.0.1";
const maxAttempts = Number(process.env.BACKEND_WAIT_ATTEMPTS || "90");
let attempt = 0;

function ping() {
  attempt += 1;
  const req = http.request(
    { hostname: host, port, path: "/", method: "GET", timeout: 1500 },
    (res) => {
      res.resume();
      console.log(`[EPMS] Backend is reachable at http://${host}:${port}. Starting Vite.\n`);
      process.exit(0);
    }
  );
  req.on("timeout", () => {
    req.destroy();
    scheduleRetry();
  });
  req.on("error", () => {
    scheduleRetry();
  });
  req.end();
}

function scheduleRetry() {
  if (attempt === 1) {
    console.log(`[EPMS] Waiting for backend at http://${host}:${port} ...`);
    console.log("        Open another terminal and run:  cd backend-project  &&  npm run dev");
    console.log("        Or from the repo root:            npm run dev\n");
  }
  if (attempt >= maxAttempts) {
    console.error(
      `[EPMS] Timed out after ${maxAttempts}s — backend is not listening on ${host}:${port}.`
    );
    process.exit(1);
  }
  setTimeout(ping, 1000);
}

ping();
