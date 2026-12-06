# AgriSage Vision

**An agentic AI system for decision oriented precision rice farming.**

Most precision agriculture tools stop at a prediction: *"this leaf has brown spot."* AgriSage Vision goes one step further. Deep learning models detect **rice leaf diseases** and estimate the **crop growth stage** from a phone photo, and a team of AI agents turns those outputs into **practical management advice** for the farmer.

This repository contains the **mobile app** (React Native). It is the final year project of our team at FAST NUCES, Karachi.

▶️ **[Watch the demo](https://drive.google.com/file/d/1SdoLVmhN1ey3YQPTifUmrbG5Ah45nGI8/view?usp=sharing)** &nbsp;|&nbsp; 📄 **[Project poster](https://drive.google.com/file/d/1QtvEeJxCSL4uug32RMSf5_l_IV8_Xj9R/view?usp=sharing)**

---

## Why this project

Rice diseases can cut yields by around **10 to 15%**. Many farmers cannot reliably identify a disease from its symptoms, so the wrong pesticide is often used, or the right one too late, which harms both the harvest and the soil.

Earlier work shows that CNNs can classify plant diseases with very high accuracy in controlled conditions, but accuracy drops on real field photos with **background clutter, changing light and small lesions**. Most systems also look at one image in isolation and ignore the **growth stage**, even though symptoms and risks change as the crop develops.

AgriSage Vision combines both signals, disease and growth stage, and lets agents reason over them to give advice instead of just a label.

## System overview

The system has three layers:

| Layer | Role |
|---|---|
| 📷 **Data acquisition** | The farmer takes a photo of rice leaves in the field with a phone |
| 👁️ **Perception** | Deep learning models identify the disease and estimate the growth stage |
| 🤖 **Agentic reasoning** | A team of agents (CrewAI) combines these outputs into recommendations |

```mermaid
flowchart LR
    A[Farmer takes photo] --> B[AgriSage Vision app]
    B --> C[Disease model<br/>YOLOv11m]
    B --> D[Growth stage model<br/>YOLOv11n / GoogleNet]
    C --> E[Coordinating Agent]
    D --> E
    E --> F[Fertilizer Recommender Agent]
    F -->|advice| B
```

### The agents

| Agent | Responsibility |
|---|---|
| **Coordinating Agent** | Assigns tasks and manages communication between all agents |
| **Disease Detection Agent** | Classifies rice leaf diseases and reports crop health |
| **Growth Stage Tracking Agent** | Estimates the rice growth stage for crop monitoring |
| **Fertilizer Recommender Agent** | Suggests fertilization based on disease and growth stage |

The vision models act as tools for the agents. Agents pass messages in sequence, and the Coordinating Agent controls the flow, adding context to each visual result so that a plain detection becomes an actionable recommendation.

## What the models detect

**Diseases:** Rice Blast · Bacterial Blight · Tungro · Brown Spot

**Growth stages:** Seedling · Tillering · Heading · Ripening

## Data

- Two **public field datasets**: one for rice leaf diseases and one for rice growth stages.
- Images were taken in real fields, so they vary in **lighting, background and photo quality**.
- Split used in our experiments:

| Split | Images |
|---|---|
| Training | 2,100 |
| Validation | 450 |
| Test | 450 |
| **Total** | **3,000** |

**Preprocessing:** all images resized to 640 × 640, with flipping, rotation and brightness augmentation to help the models cope with real field conditions.

## Results

### Disease detection

We compared five architectures. **YOLOv11m** was chosen for its best balance of accuracy and speed, fine tuned for 50 epochs.

| Model | Inference (ms/image) | Accuracy |
|---|---|---|
| **YOLOv11** | 44.66 | **99.01%** |
| YOLOv8 | 45.12 | 98.55% |
| EfficientNetB0 | 16.43 | 98.52% |
| GoogleNet (InceptionV3) | 21.34 | 98.10% |
| MobileNetV2 | **13.22** | 97.15% |

### Growth stage estimation

Lightweight models were preferred so the system can run on mobile devices.

**Classification models**

| Model | Training (s) | Memory (MB) | Inference (ms) | Accuracy |
|---|---|---|---|---|
| MobileNetV2 | 616.25 | **2,992.76** | 15.22 | 97.02% |
| **GoogleNet** | 620.91 | 4,097.09 | **12.08** | **99.47%** |
| EfficientNet | 658.20 | 4,716.14 | 18.73 | 98.68% |

**Object detection**

| Model | Accuracy | Pre-process (ms) | Inference (ms) |
|---|---|---|---|
| YOLOv11n | 87.5% | 0.92 | 68.28 |

## App features

| Feature | What it does |
|---|---|
| 🌱 **Growth stage tracking** | Returns the detected stages with bounding boxes drawn on the photo |
| 🍂 **Disease detection** | Shows the predicted disease and its confidence |
| 📷 **Camera or gallery** | Capture a new photo in the field or upload an existing one |
| 🏡 **Farm dashboard** | Farm details, live weather (Open-Meteo) and rice market news |
| 🔐 **Accounts** | Sign up and log in with Firebase Authentication |

## Tech stack

- **App:** React Native 0.82, TypeScript, React Navigation, React Native Paper
- **Vision models:** YOLOv11, YOLOv8, GoogleNet, EfficientNet, MobileNetV2
- **Agents:** CrewAI
- **Model serving:** FastAPI
- **Auth and data:** Firebase Authentication, Open-Meteo, NewsAPI

## Project structure

```
src/
├── App.tsx                     # Navigation between screens
├── screens/
│   ├── LoginScreen.tsx         # Login
│   ├── SignupScreen.tsx        # Sign up (Firebase)
│   ├── HomeScreen.tsx          # Farm dashboard: farm info, weather, news
│   ├── AgentScreen.tsx         # Choose an agent: growth stages or diseases
│   ├── GrowthStagesScreen.tsx  # Calls the growth stage API
│   └── DiseaseDetect.tsx       # Calls the disease detection API
├── components/
│   ├── footer.tsx              # Bottom tab bar
│   └── ScreenLayout.tsx
└── assets/                     # Images and icons
```

## Getting started

### Prerequisites

- Node.js 20 or newer
- React Native environment ([setup guide](https://reactnative.dev/docs/set-up-your-environment))
- Android Studio (Android) or Xcode with CocoaPods (iOS)
- The two model APIs running locally

### Install and run

```sh
git clone https://github.com/khair01/AgriSage-Vision-App.git
cd AgriSage-Vision-App
npm install

npm start          # start Metro
npm run android    # in a second terminal
# iOS: cd ios && bundle install && bundle exec pod install && cd .. && npm run ios
```

### Model APIs

| Service | Default URL | Set in |
|---|---|---|
| Growth stage | `http://10.0.2.2:8000/predict` | `src/screens/GrowthStagesScreen.tsx` |
| Disease | `http://10.0.2.2:8001/predict` | `src/screens/DiseaseDetect.tsx` |

`10.0.2.2` is how the Android emulator reaches `localhost` on your computer. On a real phone, use your computer's local IP address. Both endpoints take an image as `multipart/form-data` in a `file` field and return JSON.

## Future work

- New agents for **yield prediction**, **irrigation scheduling** and **market advice**
- **Drone (UAV) imagery** instead of handheld photos, to monitor large farms automatically

## Team

- **Khair Muhammad** ([LinkedIn](https://www.linkedin.com/in/khair01/))
- Muhammad Haris
- Hassan Ali Khan
- Muhammad Farrukh Shahid, Department of Artificial Intelligence

FAST National University of Computer and Emerging Sciences, Karachi

A paper on this work, *"AgriSage Vision: An Agentic AI System for Decision Oriented Precision Rice Farming"*, is in preparation.

## Key references

1. S. P. Mohanty, D. P. Hughes and M. Salathé, "Using deep learning for image based plant disease detection," *Frontiers in Plant Science*, 2016.
2. J. G. A. Barbedo, "Factors influencing the use of deep learning for plant disease recognition," *Biosystems Engineering*, 2018.
3. A. Too et al., "A comparative study of fine tuning deep learning models for plant disease identification," *Computers and Electronics in Agriculture*, 2019.
4. K. P. Ferentinos, "Deep learning models for plant disease detection and diagnosis," *Computers and Electronics in Agriculture*, 2018.
5. M. Wooldridge, *An Introduction to MultiAgent Systems*, 2nd ed., Wiley, 2009.
