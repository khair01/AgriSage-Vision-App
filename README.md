# AgriSage Vision

**A mobile app that helps rice farmers track crop growth stages and detect leaf diseases from a single phone photo.**

AgriSage Vision is the mobile front end of my final year project at FAST NUCES, Karachi. A farmer takes or uploads a photo of the field. The app sends it to deep learning models and returns the rice growth stage (with bounding boxes drawn on the image) or the leaf disease and its confidence score.

▶️ **[Watch the demo](https://drive.google.com/file/d/1SdoLVmhN1ey3YQPTifUmrbG5Ah45nGI8/view?usp=sharing)** &nbsp;|&nbsp; 📄 **[Project poster](https://drive.google.com/file/d/1QtvEeJxCSL4uug32RMSf5_l_IV8_Xj9R/view?usp=sharing)**

---

## Why this project

Rice is one of Pakistan's most important crops, but most small farmers cannot easily get expert advice on when the crop moves to its next growth stage or whether a leaf problem is a disease. Lab tools exist, but they need expensive sensors and clean data.

Real field photos are messy. They contain soil, weeds, water, shadows and uneven sunlight, and these confuse vision models. A large part of this project was about building models that still work on such images and that are **fast and light enough to be useful on a farmer's phone**.

## Features

| Feature | What it does |
|---|---|
| 🌱 **Growth stage tracking** | Detects the rice growth stage with **YOLOv11** and returns the image with bounding boxes and confidence scores |
| 🍂 **Leaf disease detection** | Classifies rice leaf diseases and shows the predicted class with its confidence |
| 📷 **Camera or gallery input** | Capture a new photo in the field or upload an existing one |
| 🏡 **Farm dashboard** | Farm details, live weather for Karachi (Open-Meteo) and rice market news |
| 🔐 **User accounts** | Sign up and log in with Firebase Authentication |

## How it works

```mermaid
flowchart LR
    A[Farmer takes photo] --> B[AgriSage Vision app<br/>React Native]
    B -->|POST /predict| C[Growth stage API<br/>FastAPI, port 8000]
    B -->|POST /predict| D[Disease API<br/>FastAPI, port 8001]
    C --> E[YOLOv11 detector]
    D --> F[Disease classifier]
    E -->|stages, boxes, annotated image| B
    F -->|class, confidence| B
```

The app sends the image as `multipart/form-data` to two separate model services. Each service runs its own model and sends back JSON.

## Research behind the app

Before building the app, we compared models to find the right balance between accuracy and speed for real farm use.

- Benchmarked **8 CNN and Vision Transformer architectures** on **accuracy, inference latency and memory use**.
- Trained on a dataset of around **3,000 real field images** of rice crops.
- Used **YOLOv11** for growth stage detection.
- Main challenge: cluttered field scenes (soil, weeds, shadows) and the small amount of labelled data.

A manuscript on this work is in preparation, with me as first author.

### Results

<!-- TODO: fill in from the poster / manuscript before publishing -->

| Task | Model | Accuracy / mAP | Latency | Size |
|---|---|---|---|---|
| Growth stage detection | YOLOv11 | _to add_ | _to add_ | _to add_ |
| Disease classification | _to add_ | _to add_ | _to add_ | _to add_ |

## Tech stack

- **App:** React Native 0.82, TypeScript, React Navigation, React Native Paper
- **Auth:** Firebase Authentication
- **Models:** YOLOv11 (growth stages), CNN / ViT classifier (diseases)
- **Model serving:** FastAPI
- **Data APIs:** Open-Meteo (weather), NewsAPI (market news)

## Project structure

```
src/
├── App.tsx                  # Navigation between screens
├── screens/
│   ├── LoginScreen.tsx      # Login
│   ├── SignupScreen.tsx     # Sign up (Firebase)
│   ├── HomeScreen.tsx       # Farm dashboard: farm info, weather, news
│   ├── AgentScreen.tsx      # Choose a tool: growth stages or diseases
│   ├── GrowthStagesScreen.tsx  # Calls the YOLOv11 growth stage API
│   └── DiseaseDetect.tsx    # Calls the disease classification API
├── components/
│   ├── footer.tsx           # Bottom tab bar
│   └── ScreenLayout.tsx
└── assets/                  # Images and icons
```

## Getting started

### Prerequisites

- Node.js 20 or newer
- React Native development environment ([setup guide](https://reactnative.dev/docs/set-up-your-environment))
- Android Studio (for Android) or Xcode with CocoaPods (for iOS)
- The two model APIs running on your machine (see below)

### 1. Install

```sh
git clone https://github.com/khair01/AgriSage-Vision-App.git
cd AgriSage-Vision-App
npm install
```

### 2. Start the model APIs

The app expects two FastAPI services:

| Service | Default URL | Set in |
|---|---|---|
| Growth stage detection | `http://10.0.2.2:8000/predict` | `src/screens/GrowthStagesScreen.tsx` |
| Disease detection | `http://10.0.2.2:8001/predict` | `src/screens/DiseaseDetect.tsx` |

`10.0.2.2` is how the Android emulator reaches `localhost` on your computer. On a real phone, replace it with your computer's local IP address.

### 3. Run the app

```sh
npm start          # start Metro
npm run android    # in a second terminal
# or, for iOS
cd ios && bundle install && bundle exec pod install && cd ..
npm run ios
```

## API format

**Growth stage:** `POST /predict` with a `file` field (example response)

```json
{
  "detections": [{ "class_name": "heading", "confidence": 0.91 }],
  "image_base64": "<annotated image>"
}
```

**Disease:** `POST /predict` with a `file` field (example response)

```json
{ "predicted_class": "brown_spot", "confidence": 0.87 }
```

## Future work

- Run the models on the phone itself so the app works without internet in the field
- Make the models more robust to shadows, weeds and changing light
- Add an AI chatbot that gives farmers advice in Urdu
- Save each farm's history of growth stages and diseases over the season

## Author

**Khair Muhammad**, BS Computer Science, FAST NUCES Karachi
[LinkedIn](https://www.linkedin.com/in/khair01/)

Final year project, FAST NUCES Karachi.
