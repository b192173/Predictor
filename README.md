# AI Disease Predictor

A web application for AI-based disease detection using cough and voice analysis.

## Features

- **Cough Analysis**: Record cough sounds to detect respiratory conditions
- **Voice Analysis**: Record voice samples to detect vocal health issues
- **Real-time Visualization**: Audio visualizer during recording
- **Hospital Finder**: Location-based hospital recommendations
- **Try Again Button**: Reset and analyze multiple times

## How It Works

The application uses **audio signal processing features** (not an external dataset) to analyze recorded sounds:

- **Zero Crossing Rate**: Measures how often the signal crosses zero - higher rates indicate more turbulent airflow
- **RMS Energy**: Root Mean Square energy - indicates amplitude/power of the sound
- **Duration**: Length of the recording
- **Peak Amplitude**: Maximum amplitude in the signal

Based on these features, the algorithm predicts:
- **Cough Analysis**: Pneumonia, COVID-19, Bronchitis, or Common Cold
- **Voice Analysis**: Laryngitis, Vocal Cord Dysfunction, or Normal patterns

## Installation

```bash
npm install
```

## Running the Application

```bash
npm start
```

Visit `http://localhost:3000` in your browser.

## Usage

1. Select either "Cough Analysis" or "Voice Analysis" tab
2. Click "Start Recording" and allow microphone access
3. Record your cough or voice sample (say "ahhh" for voice analysis)
4. Click "Stop" when finished
5. Click "Analyze" to see results
6. Click "Try Again" to reset for another analysis
7. Find nearby hospitals if needed

## Disclaimer

This tool is for educational purposes only. Not a substitute for professional medical diagnosis.

## Tech Stack

- Frontend: HTML, CSS, JavaScript (Web Audio API)
- Backend: Node.js, Express
- Audio Processing: Web Audio API for client-side feature extraction