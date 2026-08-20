// import { useEffect } from "react";
// import * as faceapi from "face-api.js";

interface WebcamFaceDetectionProps {
  // ageGender: {
  //   age: number;
  //   gender: string;
  // };
  setAgeGender: (ageGender: { age: number; gender: string }) => void;
  // detecting: boolean;
  // setDetecting: any;
}

const WebcamFaceDetection: React.FC<WebcamFaceDetectionProps> = ({
  // // ageGender,
  // setAgeGender,
  // // setDetecting,
  // // detecting,
}) => {
  // const startWebcam = async () => {
  //   if (navigator.mediaDevices.getUserMedia) {
  //     const stream = await navigator.mediaDevices.getUserMedia({ video: {} });
  //     const video = document.createElement("video");
  //     video.srcObject = stream;
  //     video.play();

  //     const detectFace = async () => {
  //       // Check if detection is still needed
  //       // if (detecting) {
  //         const detections: any = await faceapi
  //           .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
  //           .withFaceLandmarks()
  //           .withAgeAndGender();

  //         detections.forEach((detection: any) => {
  //           const { age, gender } = detection;
  //           setAgeGender({ age, gender });
  //           // Set detecting to false if ageGender is valid
  //           // if (age && gender) {
  //           //   setDetecting(false);
  //           //   stream.getTracks().forEach((track) => track.stop());
  //           //   video.pause();
  //           // }
  //         });

  //         // Call detectFace again for continuous detection
  //         // requestAnimationFrame(detectFace);
  //       // } else {
  //       //   // Stop the webcam stream if detection is not needed
  //       //   stream.getTracks().forEach((track) => track.stop());
  //       //   video.pause();
  //       // }
  //     };

  //     video.addEventListener("playing", () => {
  //       detectFace();
  //     });
  //   }
  // };

  // useEffect(() => {
  //   const loadModels = async () => {
  //     await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
  //     await faceapi.nets.faceLandmark68Net.loadFromUri("/models");
  //     await faceapi.nets.ageGenderNet.loadFromUri("/models");
  //   };

  //   loadModels().then(() => {
  //     startWebcam();
  //     // if (detecting) {
  //     // }
  //   });
  // }, []);

  return null; // No need to render any JSX
};

export default WebcamFaceDetection;
