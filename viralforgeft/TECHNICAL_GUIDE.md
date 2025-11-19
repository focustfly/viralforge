# 🔧 ViralForge - Technical Documentation

## How to Integrate Real AI & Video Processing

This document explains how to extend the current prototype with real AI services and video processing capabilities.

---

## 🎯 Current Implementation

### What's Working Now:
- ✅ Full UI/UX with dark theme and glassmorphism
- ✅ Simulated AI script generation with pre-written templates
- ✅ Interactive navigation and page switching
- ✅ Filter and search functionality
- ✅ Timeline-based editor interface
- ✅ Export simulation with progress feedback

### What's Simulated:
- ⚠️ AI script generation (uses template system)
- ⚠️ Video rendering/export
- ⚠️ Audio playback
- ⚠️ Text-to-speech voiceovers
- ⚠️ Actual video editing operations

---

## 🚀 Integration Roadmap

### Phase 1: AI Script Generation

#### Option A: OpenAI GPT API
```javascript
async function generateScriptWithAI(style, duration, topic, platform) {
    const prompt = `Generate a ${duration}-second viral ${style} video script for ${platform}.
    Topic: ${topic || 'general entertainment'}
    
    Include:
    - Opening hook (first 3 seconds)
    - Main content with timing
    - Plot twists
    - Text overlay suggestions
    - Sound effect recommendations
    - Punchline/CTA
    
    Format: Structured with timestamps and clear sections.`;
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer YOUR_API_KEY`
        },
        body: JSON.stringify({
            model: 'gpt-4',
            messages: [
                {
                    role: 'system',
                    content: 'You are a viral video script writer specializing in TikTok, Reels, and Shorts.'
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.9,
            max_tokens: 1000
        })
    });
    
    const data = await response.json();
    return data.choices[0].message.content;
}
```

#### Option B: Anthropic Claude API
```javascript
async function generateScriptWithClaude(style, duration, topic) {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': 'YOUR_API_KEY',
            'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
            model: 'claude-3-sonnet-20240229',
            max_tokens: 1024,
            messages: [{
                role: 'user',
                content: `Create a viral ${duration}s ${style} video script about ${topic}`
            }]
        })
    });
    
    const data = await response.json();
    return data.content[0].text;
}
```

---

### Phase 2: Text-to-Speech Integration

#### Option A: ElevenLabs API (High Quality)
```javascript
async function generateVoiceover(text, voiceId = 'default') {
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'xi-api-key': 'YOUR_API_KEY'
        },
        body: JSON.stringify({
            text: text,
            model_id: 'eleven_monolingual_v1',
            voice_settings: {
                stability: 0.5,
                similarity_boost: 0.75
            }
        })
    });
    
    const audioBlob = await response.blob();
    return URL.createObjectURL(audioBlob);
}
```

#### Option B: Web Speech API (Free, Browser-Based)
```javascript
function generateBrowserVoiceover(text) {
    return new Promise((resolve, reject) => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        
        utterance.onend = () => resolve();
        utterance.onerror = (e) => reject(e);
        
        speechSynthesis.speak(utterance);
    });
}
```

---

### Phase 3: Video Processing

#### Option A: FFmpeg.js (Client-Side)
```javascript
// Load FFmpeg.js
const { createFFmpeg, fetchFile } = FFmpeg;
const ffmpeg = createFFmpeg({ log: true });

async function processVideo(inputFile, options) {
    await ffmpeg.load();
    
    // Write input file
    ffmpeg.FS('writeFile', 'input.mp4', await fetchFile(inputFile));
    
    // Apply filters and effects
    await ffmpeg.run(
        '-i', 'input.mp4',
        '-vf', 'scale=1080:1920,fps=30',
        '-c:v', 'libx264',
        '-preset', 'fast',
        '-crf', '23',
        'output.mp4'
    );
    
    // Read output
    const data = ffmpeg.FS('readFile', 'output.mp4');
    return new Blob([data.buffer], { type: 'video/mp4' });
}

async function addTextOverlay(videoFile, text, position) {
    await ffmpeg.load();
    ffmpeg.FS('writeFile', 'input.mp4', await fetchFile(videoFile));
    
    await ffmpeg.run(
        '-i', 'input.mp4',
        '-vf', `drawtext=text='${text}':fontsize=48:fontcolor=white:x=(w-text_w)/2:y=${position}`,
        'output.mp4'
    );
    
    const data = ffmpeg.FS('readFile', 'output.mp4');
    return new Blob([data.buffer], { type: 'video/mp4' });
}
```

#### Option B: Server-Side Processing (Node.js + FFmpeg)
```javascript
// Backend API endpoint
const express = require('express');
const multer = require('multer');
const ffmpeg = require('fluent-ffmpeg');
const app = express();

const upload = multer({ dest: 'uploads/' });

app.post('/api/process-video', upload.single('video'), async (req, res) => {
    const { overlays, effects } = req.body;
    const inputPath = req.file.path;
    const outputPath = `output/${Date.now()}.mp4`;
    
    let command = ffmpeg(inputPath)
        .size('1080x1920')
        .fps(30);
    
    // Add text overlays
    if (overlays) {
        overlays.forEach(overlay => {
            command = command.drawText({
                text: overlay.text,
                fontsize: overlay.fontSize,
                x: overlay.x,
                y: overlay.y
            });
        });
    }
    
    // Apply effects
    if (effects.includes('glitch')) {
        command = command.videoFilters('noise=alls=20');
    }
    
    command
        .output(outputPath)
        .on('end', () => {
            res.download(outputPath);
        })
        .run();
});
```

---

### Phase 4: Timeline Implementation

#### Real Timeline with Fabric.js
```javascript
// Install: npm install fabric
import { Canvas } from 'fabric';

class VideoTimeline {
    constructor(canvasId) {
        this.canvas = new Canvas(canvasId, {
            width: 1000,
            height: 200,
            backgroundColor: '#141414'
        });
        
        this.clips = [];
        this.playhead = 0;
    }
    
    addClip(clipData, trackIndex) {
        const clip = new fabric.Rect({
            left: clipData.startTime * 100, // 100px per second
            top: trackIndex * 70,
            width: clipData.duration * 100,
            height: 60,
            fill: '#6D28D9',
            stroke: '#8B5CF6',
            strokeWidth: 2,
            rx: 8,
            ry: 8
        });
        
        clip.clipData = clipData;
        this.canvas.add(clip);
        this.clips.push(clip);
        
        // Make draggable
        clip.on('moving', () => this.snapToGrid(clip));
        clip.on('modified', () => this.updateClipData(clip));
        
        this.canvas.renderAll();
    }
    
    snapToGrid(clip) {
        clip.left = Math.round(clip.left / 10) * 10;
        clip.top = Math.round(clip.top / 70) * 70;
    }
    
    updateClipData(clip) {
        clip.clipData.startTime = clip.left / 100;
        clip.clipData.trackIndex = Math.round(clip.top / 70);
    }
    
    getTimelineData() {
        return this.clips.map(clip => clip.clipData);
    }
}

// Usage
const timeline = new VideoTimeline('timeline-canvas');
timeline.addClip({
    id: 'clip1',
    startTime: 0,
    duration: 5,
    src: 'video1.mp4'
}, 0);
```

---

### Phase 5: Real-Time Video Preview

#### Using Video.js
```html
<link href="https://vjs.zencdn.net/7.20.3/video-js.css" rel="stylesheet" />
<script src="https://vjs.zencdn.net/7.20.3/video.min.js"></script>

<video id="preview-player" class="video-js vjs-default-skin" controls>
    <source src="" type="video/mp4">
</video>
```

```javascript
const player = videojs('preview-player', {
    controls: true,
    autoplay: false,
    preload: 'auto',
    aspectRatio: '9:16'
});

function updatePreview(videoSrc) {
    player.src({ type: 'video/mp4', src: videoSrc });
    player.load();
}

function addTextOverlayToPreview(text, time) {
    const textTrack = player.addRemoteTextTrack({
        kind: 'captions',
        srclang: 'en',
        label: 'English'
    }, false);
    
    textTrack.addCue(new VTTCue(time, time + 3, text));
}
```

---

### Phase 6: Audio Visualization

#### Using WaveSurfer.js
```javascript
import WaveSurfer from 'wavesurfer.js';

function createAudioWaveform(audioUrl, containerId) {
    const wavesurfer = WaveSurfer.create({
        container: `#${containerId}`,
        waveColor: '#A78BFA',
        progressColor: '#8B5CF6',
        cursorColor: '#8B5CF6',
        barWidth: 3,
        barRadius: 2,
        responsive: true,
        height: 80,
        normalize: true
    });
    
    wavesurfer.load(audioUrl);
    
    return wavesurfer;
}

// Usage
const waveform = createAudioWaveform('/audio/track1.mp3', 'waveform-1');
waveform.on('ready', () => {
    console.log('Audio ready to play');
});
```

---

## 🔐 API Keys Setup

### Environment Variables (.env file)
```env
# AI Services
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
ELEVENLABS_API_KEY=...

# Cloud Storage (for assets)
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
S3_BUCKET_NAME=viral-video-assets

# Database (for user projects)
MONGODB_URI=mongodb://...
```

### Secure Key Management
```javascript
// Never expose keys in frontend
// Use backend proxy for API calls

// Frontend
async function generateScript(params) {
    const response = await fetch('/api/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params)
    });
    return response.json();
}

// Backend (Node.js/Express)
app.post('/api/generate-script', async (req, res) => {
    const { style, duration, topic } = req.body;
    
    const completion = await openai.createChatCompletion({
        model: 'gpt-4',
        messages: [{
            role: 'user',
            content: `Generate ${duration}s ${style} script about ${topic}`
        }]
    });
    
    res.json({ script: completion.data.choices[0].message.content });
});
```

---

## 📦 Recommended Tech Stack Upgrade

### Frontend:
- **React** or **Vue.js** for better state management
- **Fabric.js** for timeline canvas
- **Video.js** for video playback
- **WaveSurfer.js** for audio visualization
- **FFmpeg.js** for client-side video processing

### Backend:
- **Node.js + Express** for API server
- **FFmpeg** for video processing
- **MongoDB** for user data and projects
- **AWS S3** or **Cloudinary** for asset storage
- **Redis** for caching and job queues

### AI Services:
- **OpenAI GPT-4** for script generation
- **ElevenLabs** for voiceovers
- **RunwayML** or **Pika** for AI video generation (optional)

---

## 🎬 Video Rendering Pipeline

### Complete Workflow:
```javascript
async function renderFinalVideo(project) {
    // 1. Collect all timeline data
    const timelineData = timeline.getTimelineData();
    
    // 2. Send to backend for processing
    const response = await fetch('/api/render-video', {
        method: 'POST',
        body: JSON.stringify({
            clips: timelineData.clips,
            textOverlays: timelineData.textOverlays,
            audioTracks: timelineData.audioTracks,
            effects: timelineData.effects,
            exportSettings: {
                resolution: '1080x1920',
                fps: 30,
                format: 'mp4'
            }
        })
    });
    
    // 3. Poll for render status
    const jobId = await response.json();
    const videoUrl = await pollRenderStatus(jobId);
    
    // 4. Download final video
    return videoUrl;
}

async function pollRenderStatus(jobId) {
    return new Promise((resolve, reject) => {
        const interval = setInterval(async () => {
            const status = await fetch(`/api/render-status/${jobId}`);
            const data = await status.json();
            
            if (data.status === 'complete') {
                clearInterval(interval);
                resolve(data.videoUrl);
            } else if (data.status === 'error') {
                clearInterval(interval);
                reject(data.error);
            }
            
            // Update progress UI
            updateProgress(data.progress);
        }, 2000);
    });
}
```

---

## 🌐 Deployment Options

### Option 1: Static Hosting (Current Prototype)
- **Netlify** or **Vercel**: Free tier available
- Perfect for the current HTML/CSS/JS version
- No backend needed yet

### Option 2: Full-Stack Deployment
- **Frontend**: Vercel or Netlify
- **Backend**: AWS EC2, DigitalOcean, or Railway
- **Database**: MongoDB Atlas (free tier)
- **Storage**: AWS S3 or Cloudinary

### Option 3: Serverless
- **Frontend**: Vercel
- **API**: AWS Lambda or Vercel Functions
- **Video Processing**: AWS MediaConvert
- **Storage**: S3

---

## 💰 Cost Estimation

### Minimal Setup (Getting Started):
- **OpenAI API**: ~$10/month (100 script generations)
- **Static Hosting**: Free (Netlify/Vercel)
- **MongoDB Atlas**: Free tier
- **Total**: ~$10/month

### Production Setup (1000 users):
- **OpenAI API**: ~$200/month
- **ElevenLabs**: ~$50/month
- **AWS S3**: ~$50/month
- **Server**: ~$100/month
- **Total**: ~$400/month

---

## 🔄 Next Development Steps

### Immediate (Week 1):
1. Set up backend API with Express
2. Integrate OpenAI for script generation
3. Add user authentication (Firebase Auth)
4. Implement project save/load

### Short-term (Month 1):
1. Integrate FFmpeg for basic video editing
2. Add real audio playback
3. Implement drag-and-drop timeline
4. Add video preview functionality

### Long-term (Month 3+):
1. Full video rendering pipeline
2. AI-generated video clips (RunwayML)
3. Collaborative editing
4. Analytics dashboard
5. Mobile app version

---

## 📚 Learning Resources

### Video Processing:
- FFmpeg Documentation
- Video.js Guides
- WebRTC tutorials

### AI Integration:
- OpenAI Cookbook
- ElevenLabs API Docs
- Anthropic Claude Guide

### Canvas/Timeline:
- Fabric.js Tutorials
- Canvas API MDN Docs

---

## ⚡ Performance Optimization

### Client-Side:
```javascript
// Lazy load heavy libraries
const loadFFmpeg = async () => {
    const { createFFmpeg } = await import('@ffmpeg/ffmpeg');
    return createFFmpeg();
};

// Compress assets before upload
async function compressImage(file) {
    const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1920
    };
    return await imageCompression(file, options);
}

// Use Web Workers for heavy tasks
const worker = new Worker('video-processor.worker.js');
worker.postMessage({ video: videoData });
worker.onmessage = (e) => {
    const processedVideo = e.data;
};
```

### Server-Side:
```javascript
// Queue system for video rendering
const Queue = require('bull');
const videoQueue = new Queue('video-processing');

videoQueue.process(async (job) => {
    const { projectId, settings } = job.data;
    return await renderVideo(projectId, settings);
});

// Cache generated scripts
const redis = require('redis');
const client = redis.createClient();

async function getCachedScript(params) {
    const cacheKey = JSON.stringify(params);
    const cached = await client.get(cacheKey);
    if (cached) return JSON.parse(cached);
    
    const script = await generateScriptWithAI(params);
    await client.setex(cacheKey, 3600, JSON.stringify(script));
    return script;
}
```

---

## 🎯 Conclusion

This prototype provides a solid foundation. To make it production-ready:

1. **Start small**: Integrate AI script generation first
2. **Add backend**: Set up Express server with MongoDB
3. **Video processing**: Use FFmpeg.js for basic editing
4. **Scale gradually**: Add advanced features as needed

The current UI/UX is production-ready - focus on backend integration!

---

*For questions or support, consult the documentation of each service or library mentioned above.*
