import { useEffect, useRef, useState } from 'react';
import {
  DrawingUtils,
  FilesetResolver,
  HandLandmarker,
} from '@mediapipe/tasks-vision';

type Point = {
  x: number;
  y: number;
  z: number;
};

type RecordedFrame = {
  timeMs: number;
  hands: Point[][];
};

type Recording = {
  label: string;
  durationMs: number;
  frames: RecordedFrame[];
};

type PracticeModel = {
  centers: Record<string, number[]>;
};

type Prediction = {
  label: string;
  openDistance: number;
  fistDistance: number;
  usableFrames: number;
};

const RECORDING_DURATION_MS = 3000;
const PRACTICE_LABELS = ['practice-open', 'practice-fist'];

// Convert a recording into the same features used by the Python script.
function recordingToFeatures(recording: Recording): {
  features: number[];
  usableFrames: number;
} | null {
  const usableFrames: number[][] = [];

  for (const frame of recording.frames) {
    const hand = frame.hands[0];

    if (!hand || hand.length !== 21) continue;

    const wrist = hand[0];
    const middleKnuckle = hand[9];

    const handSize = Math.hypot(
      middleKnuckle.x - wrist.x,
      middleKnuckle.y - wrist.y,
    );

    if (handSize < 0.000001) continue;

    const features: number[] = [];

    for (const point of hand) {
      features.push((point.x - wrist.x) / handSize);
      features.push((point.y - wrist.y) / handSize);
    }

    usableFrames.push(features);
  }

  if (usableFrames.length === 0) return null;

  const featureCount = usableFrames[0].length;

  const averages = Array.from({ length: featureCount }, (_, index) => {
    const total = usableFrames.reduce(
      (sum, frameFeatures) => sum + frameFeatures[index],
      0,
    );

    return total / usableFrames.length;
  });

  return {
    features: averages,
    usableFrames: usableFrames.length,
  };
}

function vectorDistance(first: number[], second: number[]): number {
  return Math.sqrt(
    first.reduce((sum, value, index) => {
      return sum + (value - second[index]) ** 2;
    }, 0),
  );
}

function isValidModel(value: unknown): value is PracticeModel {
  if (!value || typeof value !== 'object') return false;

  const possibleModel = value as { centers?: unknown };

  if (!possibleModel.centers || typeof possibleModel.centers !== 'object') {
    return false;
  }

  const centers = possibleModel.centers as Record<string, unknown>;

  return PRACTICE_LABELS.every((label) => {
    const vector = centers[label];

    return (
      Array.isArray(vector) &&
      vector.length === 42 &&
      vector.every(
        (item) => typeof item === 'number' && Number.isFinite(item),
      )
    );
  });
}

export function LandmarkPractice() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const landmarkerRef = useRef<HandLandmarker | null>(null);
  const animationRef = useRef<number | null>(null);
  const requestIdRef = useRef(0);

  const recordingStartRef = useRef<number | null>(null);
  const recordingFramesRef = useRef<RecordedFrame[]>([]);
  const recordingLabelRef = useRef('');

  const [label, setLabel] = useState('');
  const [status, setStatus] = useState('Camera is off.');
  const [cameraActive, setCameraActive] = useState(false);
  const [starting, setStarting] = useState(false);
  const [recording, setRecording] = useState(false);

  const [latestRecording, setLatestRecording] = useState<Recording | null>(
    null,
  );

  const [model, setModel] = useState<PracticeModel | null>(null);
  const [modelStatus, setModelStatus] = useState('No practice model loaded.');
  const [prediction, setPrediction] = useState<Prediction | null>(null);

  const stopResources = () => {
    requestIdRef.current += 1;

    if (animationRef.current !== null) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }

    landmarkerRef.current?.close();
    landmarkerRef.current = null;

    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');

    if (canvas && context) {
      context.clearRect(0, 0, canvas.width, canvas.height);
    }

    recordingStartRef.current = null;
    recordingFramesRef.current = [];
  };

  useEffect(() => {
    return () => {
      stopResources();
    };
  }, []);

  const stopCamera = () => {
    stopResources();

    setCameraActive(false);
    setStarting(false);
    setRecording(false);
    setStatus('Camera is off. Any unfinished recording was discarded.');
  };

  const startCamera = async () => {
    setStarting(true);
    setStatus('Opening camera and loading hand tracking…');

    const requestId = ++requestIdRef.current;

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Camera access is unavailable.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });

      if (requestId !== requestIdRef.current || !videoRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      await videoRef.current.play();

      const vision = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0/wasm',
      );

      if (requestId !== requestIdRef.current) return;

      const landmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
        },
        runningMode: 'VIDEO',
        numHands: 2,
      });

      if (requestId !== requestIdRef.current) {
        landmarker.close();
        return;
      }

      landmarkerRef.current = landmarker;
      setCameraActive(true);
      setStatus('Ready! Hold your hands in front of the camera.');

      let lastVideoTime = -1;

      const drawFrame = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        const currentLandmarker = landmarkerRef.current;

        if (!video || !canvas || !currentLandmarker) return;

        const context = canvas.getContext('2d');

        if (!context) {
          setStatus('Could not draw hand landmarks.');
          return;
        }

        if (
          video.readyState >= 2 &&
          video.videoWidth > 0 &&
          video.videoHeight > 0
        ) {
          if (
            canvas.width !== video.videoWidth ||
            canvas.height !== video.videoHeight
          ) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
          }

          if (video.currentTime !== lastVideoTime) {
            lastVideoTime = video.currentTime;

            try {
              const now = performance.now();
              const result = currentLandmarker.detectForVideo(video, now);

              context.clearRect(0, 0, canvas.width, canvas.height);

              const drawingUtils = new DrawingUtils(context);

              for (const hand of result.landmarks) {
                drawingUtils.drawConnectors(
                  hand,
                  HandLandmarker.HAND_CONNECTIONS,
                  { color: '#8B5CF6', lineWidth: 3 },
                );

                drawingUtils.drawLandmarks(hand, {
                  color: '#19B99A',
                  lineWidth: 1,
                  radius: 4,
                });
              }

              const startTime = recordingStartRef.current;

              if (startTime !== null) {
                const elapsed = now - startTime;

                recordingFramesRef.current.push({
                  timeMs: Math.round(elapsed),
                  hands: result.landmarks.map((hand) =>
                    hand.map((point) => ({
                      x: point.x,
                      y: point.y,
                      z: point.z,
                    })),
                  ),
                });

                if (elapsed >= RECORDING_DURATION_MS) {
                  const finished: Recording = {
                    label: recordingLabelRef.current,
                    durationMs: Math.round(elapsed),
                    frames: [...recordingFramesRef.current],
                  };

                  recordingStartRef.current = null;
                  recordingFramesRef.current = [];

                  setLatestRecording(finished);
                  setRecording(false);
                  setStatus(
                    `Recording complete: ${finished.frames.length} frames. You can now predict or download it.`,
                  );
                }
              }
            } catch (error) {
              console.error('Hand tracking failed:', error);

              stopResources();
              setCameraActive(false);
              setRecording(false);
              setStatus('Hand tracking failed. Please restart the camera.');
              return;
            }
          }
        }

        animationRef.current = requestAnimationFrame(drawFrame);
      };

      animationRef.current = requestAnimationFrame(drawFrame);
    } catch (error) {
      console.error('Could not start camera or hand tracking:', error);

      if (requestId === requestIdRef.current) {
        stopResources();
        setCameraActive(false);
        setRecording(false);
        setStarting(false);
        setStatus(
          'Could not start the camera or load hand tracking. Check camera permission and internet, then try again.',
        );
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setStarting(false);
      }
    }
  };

  const startRecording = () => {
    const cleanLabel = label.trim();

    if (!cleanLabel) {
      setStatus('Please enter a label first. You can use "test".');
      return;
    }

    recordingLabelRef.current = cleanLabel;
    recordingFramesRef.current = [];
    recordingStartRef.current = performance.now();

    setLatestRecording(null);
    setPrediction(null);
    setRecording(true);
    setStatus('Recording for 3 seconds. Show your practice hand shape now!');
  };

  const downloadRecording = () => {
    if (!latestRecording) return;

    const blob = new Blob([JSON.stringify(latestRecording, null, 2)], {
      type: 'application/json',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    const safeLabel =
      latestRecording.label.replace(/[^a-zA-Z0-9_-]/g, '_') || 'practice';

    link.href = url;
    link.download = `${safeLabel}-${Date.now()}.json`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const loadModel = async (file: File | undefined) => {
    setModel(null);
    setPrediction(null);

    if (!file) {
      setModelStatus('No practice model loaded.');
      return;
    }

    try {
      const parsed: unknown = JSON.parse(await file.text());

      if (!isValidModel(parsed)) {
        throw new Error('Invalid practice model.');
      }

      setModel(parsed);
      setModelStatus(`Model loaded: ${file.name}`);
    } catch (error) {
      console.error('Could not load the practice model:', error);
      setModelStatus(
        'Could not load that file. Please select practice-model.json.',
      );
    }
  };

  const predictRecording = () => {
    setPrediction(null);

    if (!model || !latestRecording) return;

    const result = recordingToFeatures(latestRecording);

    if (!result) {
      setStatus('No usable hand landmarks were found. Please record again.');
      return;
    }

    const openDistance = vectorDistance(
      result.features,
      model.centers['practice-open'],
    );

    const fistDistance = vectorDistance(
      result.features,
      model.centers['practice-fist'],
    );

    setPrediction({
      label: openDistance <= fistDistance ? 'practice-open' : 'practice-fist',
      openDistance,
      fistDistance,
      usableFrames: result.usableFrames,
    });
  };

  return (
    <main
      style={{
        maxWidth: '720px',
        margin: '0 auto',
        padding: '24px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h1>Hand Landmark Practice</h1>

      <p>
        This is a hand-shape experiment. It does not recognise or translate
        Indian Sign Language.
      </p>

      <p>
        The model only compares an open hand with a fist. It may still choose
        one of those labels for a different hand shape.
      </p>

      <p>
        Camera video is used for the preview and is not saved in the recording.
      </p>

      <a href="/">← Back to Project Unheard</a>

      <div style={{ marginTop: '24px' }}>
        <h2>1. Load your practice model</h2>

        <label htmlFor="model-file">Choose practice-model.json</label>

        <input
          id="model-file"
          type="file"
          accept=".json,application/json"
          onChange={(event) => {
            void loadModel(event.target.files?.[0]);
          }}
          style={{ display: 'block', marginTop: '8px' }}
        />

        <p role="status">{modelStatus}</p>
      </div>

      <h2>2. Start the camera</h2>

      <div
        style={{
          position: 'relative',
          width: '100%',
          marginTop: '12px',
          background: '#16162b',
          borderRadius: '12px',
          overflow: 'hidden',
        }}
      >
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{
            display: 'block',
            width: '100%',
            minHeight: '180px',
          }}
        />

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        />
      </div>

      <p role="status">{status}</p>

      <button
        type="button"
        onClick={cameraActive ? stopCamera : startCamera}
        disabled={starting}
      >
        {starting ? 'Starting…' : cameraActive ? 'Stop camera' : 'Start camera'}
      </button>

      <div style={{ marginTop: '24px' }}>
        <h2>3. Make a new recording</h2>

        <label htmlFor="practice-label">Recording label</label>

        <input
          id="practice-label"
          value={label}
          onChange={(event) => setLabel(event.target.value)}
          placeholder='e.g. test'
          disabled={recording}
          style={{
            display: 'block',
            width: '100%',
            padding: '10px',
            marginTop: '6px',
            marginBottom: '12px',
          }}
        />

        <button
          type="button"
          onClick={startRecording}
          disabled={!cameraActive || recording}
        >
          {recording ? 'Recording…' : 'Record 3 seconds'}
        </button>
      </div>

      {latestRecording && (
        <div style={{ marginTop: '24px' }}>
          <h2>4. Check the result</h2>

          <p>
            Frames recorded: <strong>{latestRecording.frames.length}</strong>
          </p>

          <p>
            Frames with at least one detected hand:{' '}
            <strong>
              {
                latestRecording.frames.filter((frame) => frame.hands.length > 0)
                  .length
              }
            </strong>
          </p>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={predictRecording}
              disabled={!model}
            >
              Predict hand shape
            </button>

            <button type="button" onClick={downloadRecording}>
              Download recording
            </button>
          </div>

          {!model && <p>Load your practice model to enable prediction.</p>}

          {prediction && (
            <div
              role="status"
              style={{
                marginTop: '16px',
                padding: '16px',
                background: '#eee8ff',
                borderRadius: '12px',
              }}
            >
              <h3>Practice prediction: {prediction.label}</h3>

              <p>
                Distance to open: {prediction.openDistance.toFixed(2)}
              </p>

              <p>
                Distance to fist: {prediction.fistDistance.toFixed(2)}
              </p>

              <p>Usable frames: {prediction.usableFrames}</p>

              <p>
                The smaller distance is the closer match. This is not an ISL
                translation or a reliable result.
              </p>
            </div>
          )}
        </div>
      )}
    </main>
  );
}