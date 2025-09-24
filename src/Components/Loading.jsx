import React from "react";
import { Spinner } from "@heroui/react";

export default function Loading({ fullScreen = false, color = "", size = "lg" }) {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black z-50 text-pink-600">
        <Spinner size={size} color={color} />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-1">
      <Spinner size="sm" color={color} />
    </div>
  );
}
