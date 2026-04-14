"""
model_trainer.py - Train MobileNetV2 on Chest X-Ray dataset
Run: python model_trainer.py
Dataset: https://www.kaggle.com/datasets/paultimothymooney/chest-xray-pneumonia
"""

import os
import tensorflow as tf
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout
from tensorflow.keras.models import Model
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.callbacks import ModelCheckpoint, EarlyStopping
import numpy as np

IMG_SIZE = (224, 224)
BATCH_SIZE = 32
EPOCHS = 10
DATA_DIR = "data"

print("=" * 55)
print("   AI Medical Image Analysis - Model Trainer")
print("=" * 55)

# Check if data exists
if not os.path.exists(DATA_DIR):
    print("❌ ERROR: 'data/' folder not found!")
    print("👉 Download dataset from Kaggle:")
    print("   https://www.kaggle.com/datasets/paultimothymooney/chest-xray-pneumonia")
    print("   Extract and place as: data/train/ and data/test/")
    exit(1)

print("✅ Dataset found!")
print("📦 Loading data...")

# Data augmentation for training
train_datagen = ImageDataGenerator(
    rescale=1./255,
    rotation_range=15,
    width_shift_range=0.1,
    height_shift_range=0.1,
    horizontal_flip=True,
    zoom_range=0.1,
    validation_split=0.2
)

test_datagen = ImageDataGenerator(rescale=1./255)

train_data = train_datagen.flow_from_directory(
    os.path.join(DATA_DIR, 'train'),
    target_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    class_mode='binary',
    subset='training'
)

val_data = train_datagen.flow_from_directory(
    os.path.join(DATA_DIR, 'train'),
    target_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    class_mode='binary',
    subset='validation'
)

print(f"✅ Training samples: {train_data.samples}")
print(f"✅ Validation samples: {val_data.samples}")
print(f"✅ Classes: {train_data.class_indices}")

print("\n🧠 Building MobileNetV2 model...")

# Load MobileNetV2 pretrained on ImageNet
base_model = MobileNetV2(
    weights='imagenet',
    include_top=False,
    input_shape=(224, 224, 3)
)
base_model.trainable = False  # Freeze base layers

# Add custom classification head
x = GlobalAveragePooling2D()(base_model.output)
x = Dense(256, activation='relu')(x)
x = Dropout(0.3)(x)
x = Dense(128, activation='relu')(x)
x = Dropout(0.2)(x)
output = Dense(1, activation='sigmoid')(x)

model = Model(base_model.input, output)

model.compile(
    optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
    loss='binary_crossentropy',
    metrics=['accuracy', tf.keras.metrics.AUC(name='auc')]
)

print(f"✅ Model built! Total params: {model.count_params():,}")

# Callbacks
os.makedirs('model', exist_ok=True)
callbacks = [
    ModelCheckpoint('model/chest_xray_model.h5',
                    save_best_only=True, monitor='val_accuracy', verbose=1),
    EarlyStopping(patience=3, monitor='val_accuracy',
                  restore_best_weights=True, verbose=1)
]

print("\n🚀 Starting training...")
history = model.fit(
    train_data,
    validation_data=val_data,
    epochs=EPOCHS,
    callbacks=callbacks
)

# Final evaluation
print("\n📊 Evaluating on test set...")
if os.path.exists(os.path.join(DATA_DIR, 'test')):
    test_data = test_datagen.flow_from_directory(
        os.path.join(DATA_DIR, 'test'),
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='binary'
    )
    loss, acc, auc = model.evaluate(test_data)
    print(f"\n✅ Test Accuracy: {acc*100:.2f}%")
    print(f"✅ Test AUC: {auc:.4f}")

print("\n✅ Model saved to: model/chest_xray_model.h5")
print("🎉 Training complete! Now run: uvicorn app:app --reload --port 8000")
