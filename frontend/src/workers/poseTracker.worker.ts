/**
 * On-device MediaPipe Pose Landmarker Web Worker (NFR-1 < 200ms, NFR-7 no video upload).
 * Receives ImageBitmap frames from usePoseSession and returns joint landmarks.
 */

export interface PoseWorkerFrameMessage {
  type: 'PROCESS_FRAME';
  timestampMs: number;
  bitmap: ImageBitmap;
}

self.onmessage = (event: MessageEvent<PoseWorkerFrameMessage>) => {
  const { type, timestampMs, bitmap } = event.data;
  if (type !== 'PROCESS_FRAME') return;

  // Close transferred ImageBitmap to prevent GPU/memory leaks between frames.
  bitmap.close();

  // Placeholder response until @mediapipe/tasks-vision PoseLandmarker model asset is wired.
  self.postMessage({
    type: 'LANDMARKS',
    timestampMs,
    landmarks: [],
  });
};
