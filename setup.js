import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const backendExamplePath = path.join(__dirname, 'Backend', '.env.example');
const backendEnvPath = path.join(__dirname, 'Backend', '.env');
const frontendExamplePath = path.join(__dirname, 'Frontend', '.env.example');
const frontendEnvPath = path.join(__dirname, 'Frontend', '.env');

console.log('--- Web Chat App Setup Script ---');

// Setup Backend Env
if (!fs.existsSync(backendEnvPath)) {
  if (fs.existsSync(backendExamplePath)) {
    let content = fs.readFileSync(backendExamplePath, 'utf8');
    // Replace with sensible local defaults
    content = content.replace('Mongo_URI=mongodb://localhost:27017/webchat', 'Mongo_URI=mongodb://127.0.0.1:27017/webchat');
    content = content.replace('your_jwt_secret_here', 'local_development_jwt_secret_123456');
    fs.writeFileSync(backendEnvPath, content, 'utf8');
    console.log('✅ Created Backend/.env file with local development defaults.');
  } else {
    console.log('❌ Backend/.env.example not found. Please create Backend/.env manually.');
  }
} else {
  console.log('ℹ️ Backend/.env already exists.');
}

// Setup Frontend Env
if (!fs.existsSync(frontendEnvPath)) {
  if (fs.existsSync(frontendExamplePath)) {
    fs.copyFileSync(frontendExamplePath, frontendEnvPath);
    console.log('✅ Created Frontend/.env file.');
  } else {
    console.log('❌ Frontend/.env.example not found. Please create Frontend/.env manually.');
  }
} else {
  console.log('ℹ️ Frontend/.env already exists.');
}

console.log('Setup finished! Now run: npm run install-all && npm run dev');
