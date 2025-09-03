// FacialExpression.jsx
import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import "./facialExpression.css";
import axios from "axios";

export default function FacialExpression({setSongs}) {
  const videoRef = useRef(null);
  const [status, setStatus] = useState("Loading models...");
  const [expression, setExpression] = useState("");

  const loadModels = async () => {
      try {
        const MODEL_URL = "/models";
        await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
        await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
        console.log("✅ Models loaded");
        setStatus("Models loaded. Starting camera...");
        startVideo();
      } catch (err) {
        console.error("❌ Model loading failed:", err);
        setStatus("Failed to load models");
      }
    };

  // Start webcam
  const startVideo = () => {
    setStatus("Requesting camera access...");
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setStatus("Camera started");
        }
      })
      .catch((err) => {
        console.error("❌ Camera access error:", err);
        setStatus("Camera access denied or unavailable");
      });
  };

 async function detectMood(){
   const detections = await faceapi
          .detectSingleFace(
            videoRef.current,
            new faceapi.TinyFaceDetectorOptions()
          )
          .withFaceExpressions();
        let mostProbableExpression = 0
        let _expression = '';

        if(!detections || detections.length === 0) {
          setExpression("No face detected");
          return;
        }

        for (const expression of Object.keys(detections.expressions)) {
          if (detections.expressions[expression] > mostProbableExpression) {
            mostProbableExpression = detections.expressions[expression]
            _expression = expression;
          }
        }
        axios.get(`https://moody-player-backend-3aug.onrender.com/songs?mood=${_expression}`)
          .then(response => {
            setSongs(response.data.songs);
          })
          .catch(error => {
            console.error("Error fetching songs:", error);
          });
 }


  // Load face-api models
  useEffect(() => {
    
    loadModels();
  }, []);

  // Detect expressions

  return (
   <div className="mood-element">
    <video 
    ref={videoRef}
    autoPlay
    muted
    className="user-video-feed"
    />
    <button onClick={detectMood}>Detect Mood</button>

   </div>
  );
}
