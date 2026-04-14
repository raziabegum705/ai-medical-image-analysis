"""
app.py - FastAPI Backend for AI Medical Image Analysis
Run: uvicorn app:app --reload --port 8000
"""

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import tensorflow as tf
import numpy as np
from PIL import Image
import io
import os
import time

app = FastAPI(
    title="AI Medical Image Analysis",
    description="Chest X-Ray Pneumonia Detection using MobileNetV2",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model on startup
model = None
MODEL_PATH = "model/chest_xray_model.h5"

@app.on_event("startup")
async def load_model():
    global model
    print("\n" + "="*55)
    print("   AI Medical Image Analysis System - Starting")
    print("="*55)
    if os.path.exists(MODEL_PATH):
        model = tf.keras.models.load_model(MODEL_PATH)
        print(f"✅ Model loaded from {MODEL_PATH}")
    else:
        print("⚠️  Model not found! Run model_trainer.py first.")
        print(f"   Expected: {MODEL_PATH}")
    print("="*55 + "\n")

@app.get("/")
def root():
    return {
        "project": "AI Medical Image Analysis System",
        "status": "running",
        "model_loaded": model is not None,
        "docs": "/docs",
        "endpoints": {
            "predict": "POST /predict - Upload chest X-ray for analysis",
            "health": "GET /health - Check API health",
            "info": "GET /info - Model information"
        }
    }

@app.get("/health")
def health():
    return {
        "status": "online",
        "model_ready": model is not None,
        "timestamp": time.time()
    }

@app.get("/info")
def info():
    return {
        "model": "MobileNetV2 (Transfer Learning)",
        "task": "Binary Classification - Pneumonia Detection",
        "input": "Chest X-Ray Image (JPEG/PNG)",
        "output": "NORMAL or PNEUMONIA with confidence score",
        "dataset": "Chest X-Ray Images (Kaggle)",
        "image_size": "224x224 pixels",
        "classes": {"0": "NORMAL", "1": "PNEUMONIA"}
    }

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    # Validate file type
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400,
            detail="File must be an image (JPEG/PNG)")

    if model is None:
        raise HTTPException(status_code=503,
            detail="Model not loaded. Run model_trainer.py first!")

    try:
        # Read and preprocess image
        contents = await file.read()
        img = Image.open(io.BytesIO(contents)).convert('RGB')
        original_size = img.size
        img_resized = img.resize((224, 224))

        arr = np.array(img_resized) / 255.0
        arr = np.expand_dims(arr, axis=0)

        # Predict
        start = time.time()
        prediction = model.predict(arr, verbose=0)[0][0]
        inference_time = round((time.time() - start) * 1000, 2)

        label = "PNEUMONIA" if prediction > 0.5 else "NORMAL"
        confidence = float(prediction) if prediction > 0.5 else float(1 - prediction)

        # Risk level
        if confidence > 0.90:
            risk = "HIGH"
        elif confidence > 0.75:
            risk = "MEDIUM"
        else:
            risk = "LOW"

        return {
            "prediction": label,
            "confidence": round(confidence * 100, 2),
            "risk_level": risk,
            "raw_score": round(float(prediction), 4),
            "message": "⚠️ Pneumonia detected. Please consult a doctor immediately." 
                       if label == "PNEUMONIA" 
                       else "✅ Lungs appear normal. No pneumonia detected.",
            "recommendation": "Immediate medical attention recommended" 
                              if label == "PNEUMONIA" 
                              else "Regular health checkup advised",
            "inference_time_ms": inference_time,
            "image_info": {
                "filename": file.filename,
                "original_size": f"{original_size[0]}x{original_size[1]}",
                "processed_size": "224x224"
            }
        }

    except Exception as e:
        raise HTTPException(status_code=500,
            detail=f"Prediction failed: {str(e)}")

@app.post("/predict/batch")
async def predict_batch(files: list[UploadFile] = File(...)):
    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded!")

    results = []
    for file in files:
        try:
            contents = await file.read()
            img = Image.open(io.BytesIO(contents)).convert('RGB')
            img = img.resize((224, 224))
            arr = np.array(img) / 255.0
            arr = np.expand_dims(arr, axis=0)
            pred = model.predict(arr, verbose=0)[0][0]
            label = "PNEUMONIA" if pred > 0.5 else "NORMAL"
            confidence = float(pred) if pred > 0.5 else float(1 - pred)
            results.append({
                "filename": file.filename,
                "prediction": label,
                "confidence": round(confidence * 100, 2)
            })
        except Exception as e:
            results.append({"filename": file.filename, "error": str(e)})

    return {"total": len(results), "results": results}
