# 🏥 AI-Powered Medical Image Analysis System

> Chest X-Ray Pneumonia Detection using MobileNetV2 + FastAPI + React

![Python](https://img.shields.io/badge/Python-3.10-blue)
![TensorFlow](https://img.shields.io/badge/TensorFlow-2.13-orange)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-green)
![React](https://img.shields.io/badge/React-18-blue)

---

## 🚀 Quick Start

### Step 1 — Download Dataset
- Go to: https://www.kaggle.com/datasets/paultimothymooney/chest-xray-pneumonia
- Download and extract into `backend/data/` folder
- Structure should be: `backend/data/train/` and `backend/data/test/`

### Step 2 — Backend Setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
python model_trainer.py      # Train the model (~10 mins)
uvicorn app:app --reload --port 8000
```

### Step 3 — Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Step 4 — Open App
- Frontend: http://localhost:5173
- API Docs: http://localhost:8000/docs

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| ML Model | MobileNetV2 (Transfer Learning) |
| Backend | FastAPI + Uvicorn |
| Frontend | React + Tailwind CSS + Vite |
| Dataset | Chest X-Ray (Kaggle) |

---

## 📊 Features
- ✅ Upload chest X-ray image
- ✅ Real-time AI prediction (Normal/Pneumonia)
- ✅ Confidence score & risk level
- ✅ REST API with Swagger docs
- ✅ Drag & drop image upload


