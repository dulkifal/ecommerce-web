import * as faceapi from 'face-api.js';

// Configuration for models
const MODEL_URL = '/models';

export async function loadFaceModels() {
  try {
    await Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
      faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
    ]);
    return true;
  } catch (error) {
    console.error("Failed to load face-api models:", error);
    return false;
  }
}

export async function detectFace(video: HTMLVideoElement) {
  const detections = await faceapi.detectSingleFace(
    video, 
    new faceapi.TinyFaceDetectorOptions()
  ).withFaceLandmarks();
  
  return detections;
}
