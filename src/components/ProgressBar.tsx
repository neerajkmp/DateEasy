import React from "react";
import { View } from "react-native";
import Svg, { Circle } from "react-native-svg";

export default function ProgressBar({ progress = 75 }) {
  const strokeWidth = 10; // Thickness of the circular border
  const radius = 30; // Radius of the circle
  const circumference = 2 * Math.PI * radius; // Total circumference of the circle
  const progressStroke = (progress / 100) * circumference; // Stroke length for the progress

  return (
    <View className="flex justify-center items-center bg-gray-100">
      <Svg width={100} height={100} viewBox="0 0 120 120">
        {/* Background Circle */}
        <Circle
          cx="60"
          cy="60"
          r={radius}
          stroke="#d1d5db" // Light gray for background
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Progress Circle */}
        <Circle
          cx="60"
          cy="60"
          r={radius}
          stroke="#7c3aed" // Purple color
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={circumference - progressStroke} // Dynamic offset for progress
          strokeLinecap="round"
          fill="none"
          rotation="-90"
          origin="60, 60"
        />
      </Svg>
    </View>
  );
}
