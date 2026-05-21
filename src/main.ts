import { frameToAscii, rampForName, type RampName } from "./ascii";
import "./styles.css";

const video = document.createElement("video");
video.autoplay = true;
video.muted = true;
video.playsInline = true;

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d", { willReadFrequently: true });
if (!ctx) throw new Error("canvas 2d context not available");

const pre = document.querySelector<HTMLPreElement>("#out")!;
const status = document.querySelector<HTMLSpanElement>("#status")!;
const columnsInput = document.querySelector<HTMLInputElement>("#columns")!;
const rampSelect = document.querySelector<HTMLSelectElement>("#ramp")!;
const invertInput = document.querySelector<HTMLInputElement>("#invert")!;
const mirrorInput = document.querySelector<HTMLInputElement>("#mirror")!;
const startButton = document.querySelector<HTMLButtonElement>("#start")!;

let running = false;

function tick() {
  if (!running) return;
  const text = frameToAscii(video, ctx!, {
    columns: Number(columnsInput.value),
    ramp: rampForName(rampSelect.value as RampName),
    invert: invertInput.checked,
  });
  if (text) pre.textContent = text;
  pre.style.transform = mirrorInput.checked ? "scaleX(-1)" : "none";
  requestAnimationFrame(tick);
}

async function start() {
  status.textContent = "requesting camera…";
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: false,
    });
    video.srcObject = stream;
    await video.play();
    running = true;
    status.textContent = "";
    startButton.textContent = "stop";
    requestAnimationFrame(tick);
  } catch (err) {
    status.textContent = `camera access denied: ${(err as Error).message}`;
  }
}

function stop() {
  running = false;
  const stream = video.srcObject as MediaStream | null;
  stream?.getTracks().forEach((track) => track.stop());
  video.srcObject = null;
  startButton.textContent = "start";
  status.textContent = "stopped";
}

startButton.addEventListener("click", () => (running ? stop() : start()));
