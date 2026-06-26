const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(express.json());

app.post('/analyze', (req, res) => {
    const { type, features } = req.body;
    const diseases = {
        cough: ['Pneumonia', 'COVID-19', 'Bronchitis', 'Common Cold'],
        voice: ['Laryngitis', 'Vocal Cord Dysfunction', 'Normal Vocal Patterns']
    };
    
    const zcr = features ? parseFloat(features['Zero Crossing Rate']) : 10;
    const rms = features ? parseFloat(features['RMS Energy']) : 30;
    const duration = features ? parseFloat(features['Duration']) : 1;
    
    let disease, confidence;
    if (type === 'cough') {
        if (zcr > 15 && rms > 50) { disease = 'Pneumonia'; confidence = 75; }
        else if (zcr > 10 && duration > 1) { disease = 'COVID-19'; confidence = 70; }
        else if (zcr > 8) { disease = 'Bronchitis'; confidence = 65; }
        else { disease = 'Common Cold'; confidence = 60; }
    } else {
        if (zcr > 12) { disease = 'Laryngitis'; confidence = 70; }
        else if (rms < 10) { disease = 'Vocal Cord Dysfunction'; confidence = 65; }
        else { disease = 'Normal Vocal Patterns'; confidence = 50; }
    }
    
    res.json({ disease, confidence, features });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});