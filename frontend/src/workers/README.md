# `src/workers/`

Browser Web Workers for CPU/ML workloads off the main UI thread.

## Files to Build Here
- `poseTracker.worker.ts` — Runs MediaPipe Pose Landmarker (`@mediapipe/tasks-vision`) on transferred `ImageBitmap` frames so video stays on-device (NFR-7) and latency stays under `200 ms` (NFR-1).
