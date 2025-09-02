# YouTube Analysis Service - README

# YouTube Analysis Service

**A Node.js service for automated YouTube video analysis with transcription and AI detection**

## Key Features

- **Accept YouTube URLs** via web form or API endpoint
- **Screenshot capture** with Puppeteer playback validation
- **Audio extraction** using `ytdl-core` + FFmpeg processing (wav 16 kHz, mono)
- **AI Transcription** with ElevenLabs Scribe (including speaker diarization)
- **AI Detection** via Sapling AI Detector to calculate AI probability *(chose Sapling because GPTZero doesn't offer free API, Sapling still meets workflow requirements)*
- **Result storage** (JSON + screenshot) with query API

---

## System Requirements

### Prerequisites

- **Node.js 18+**
- **FFmpeg** installed (check: `ffmpeg -version`)
- **Docker & Docker Compose** (if running containerized)

### Required API Keys

- `ELEVENLABS_API_KEY` - For audio transcription
- `SAPLING_API_KEY` - For AI content detection

---

## Installation & Setup

### 1. Environment Configuration

Create `.env` file in project root:

```bash
PORT=8080
ELEVENLABS_API_KEY=your_elevenlabs_key_here
SAPLING_API_KEY=your_sapling_key_here
```

### 2. Run Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 3. Run with Docker

```bash
# Build and run containers
docker-compose up --build

# Run in background
docker-compose up -d --build
```

**Service will be available at:** [`](http://0.0.0.0:8080)http://0.0.0.0:8080`

---

## API Endpoints

### POST `/api/analyze`

**Analyze YouTube video**

**Request Body:**

```json
{
  "url": "
```

**Response:**

```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "status": "processing",
  "message": "Analysis started"
}
```

### GET `/api/result/:id`

**Retrieve analysis results**

**Response:**

```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "sourceUrl": "
```

---

## Deployment

### VPS Linux Setup

> **Note:** Originally planned for Google Cloud Engine deployment, but due to account limitations (requires international VISA card), the project is deployed on VPS Linux instead.
> 

### 1. SSH into VPS

```bash
ssh user@your-vps-ip
```

### 2. Environment Setup

- Install Node.js 18+
- Install Docker & Docker Compose
- Clone repository
- Configure `.env` file with API keys

### 3. Deploy Service

```bash
# Clone repository
git clone your-repo-url
cd youtube-analysis-service

# Setup environment
cp .env.example .env
# Edit .env with actual API keys

# Build and run
docker-compose up -d --build
```

### 4. Firewall Configuration

```bash
# Open port 8080 for public access
sudo ufw allow 8080/tcp
```

### 5. SSH Port-Forward (Fallback)

If firewall isn't configured yet, access via port-forward:

```bash
# From local machine
ssh -L 8080:
```

Then access: [`](http://localhost:8080)http://localhost:8080`

---

## Project Structure

```jsx
youtube-analysis-service/
├── src/
│   ├── routes/
│   ├── services/
│   └── utils/
├── screenshots/           # Thumbnail screenshots storage
├── results/              # JSON results storage
├── audio/                # Temporary audio files
├── docker-compose.yml
├── Dockerfile
├── package.json
└── 
```

---

## Workflow

1. **Input:** Receive YouTube URL from form or API
2. **Validation:** Puppeteer validates video playability
3. **Screenshot:** Capture video thumbnail
4. **Audio:** Download and convert audio to wav 16kHz mono
5. **Transcription:** Send audio to ElevenLabs Scribe
6. **AI Detection:** Analyze transcript via Sapling AI
7. **Storage:** Save results and provide query API

---

## Tech Stack

- **Backend:** Node.js + Express
- **Browser Automation:** Puppeteer
- **Audio Processing:** ytdl-core + FFmpeg
- **AI Services:** ElevenLabs Scribe, Sapling AI
- **Containerization:** Docker & Docker Compose

---

## Technical Notes

- Service automatically cleans up temporary audio files after processing
- Screenshots are stored permanently in `screenshots/` directory
- JSON results are cached for fast retrieval
- Supports speaker diarization (speaker identification)
- AI probability score ranges from 0.0 (human) to 1.0 (AI generated)

---

**Developed by:** Bùi Nhân

**Created:** August 31, 2025