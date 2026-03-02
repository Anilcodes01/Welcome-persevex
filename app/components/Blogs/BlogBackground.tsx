"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import StarField from "@/app/components/StarField";

export default function BlogBackground() {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <color attach="background" args={["#000000"]} />
        <Suspense fallback={null}>
          <StarField hover={false} />
        </Suspense>
      </Canvas>
    </div>
  );
}