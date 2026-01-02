import fs from 'fs';
import path from 'path';
import https from 'https';

const MODELS_DIR = path.join(process.cwd(), 'public', 'models');
const BASE_URL = 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights';

const FILES = [
  'tiny_face_detector_model-weights_manifest.json',
  'tiny_face_detector_model-shard1',
  'face_landmark_68_model-weights_manifest.json',
  'face_landmark_68_model-shard1',
];

if (!fs.existsSync(MODELS_DIR)) {
  fs.mkdirSync(MODELS_DIR, { recursive: true });
}

console.log('Downloading face-api models...');

FILES.forEach((file) => {
  const filePath = path.join(MODELS_DIR, file);
  const fileUrl = `${BASE_URL}/${file}`;

  if (fs.existsSync(filePath)) {
    console.log(`Skipping ${file} - already exists`);
    return;
  }

  const fileStream = fs.createWriteStream(filePath);
  https.get(fileUrl, (response) => {
    response.pipe(fileStream);
    fileStream.on('finish', () => {
      fileStream.close();
      console.log(`Downloaded ${file}`);
    });
  }).on('error', (err) => {
    console.error(`Error downloading ${file}:`, err.message);
    fs.unlink(filePath, () => {}); // Delete partial file
  });
});
