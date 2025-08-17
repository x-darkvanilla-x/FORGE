"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrbitControls, useGLTF } from "@react-three/drei"
import * as THREE from "three"
import { useRef, useMemo } from "react"

type Marquee3DProps = {
  urls: string[]
}

function Model({
  url,
  position,
  rotationAxis,
}: {
  url: string
  position: [number, number, number]
  rotationAxis: "x" | "y" | "z"
}) {
  const { scene } = useGLTF(url)
  const ref = useRef<THREE.Object3D>(null)

  useFrame(() => {
    if (!ref.current) return

    switch (rotationAxis) {
      case "x":
        ref.current.rotation.x += 0.004
        break
      case "y":
        ref.current.rotation.y += 0.003
        break
      case "z":
        ref.current.rotation.z += 0.002
        break
    }
  })

  return <primitive ref={ref} object={scene} scale={2} position={position} />
}

function Models({ urls }: { urls: string[] }) {
  const { viewport } = useThree()

  const spacing = useMemo(() => {
    return viewport.width < 8 ? 3 : 8 // adjust spacing for mobile vs desktop
  }, [viewport.width])

  const axes: ("x" | "y" | "z")[] = ["x", "y", "z"]

  return (
    <>
      {urls.map((url, i) => {
        const x = (i - (urls.length - 1) / 2) * spacing
        const y = 0
        const z = 0

        return (
          <Model
            key={i}
            url={url}
            position={[x, y, z]}
            rotationAxis={axes[i % axes.length]}
          />
        )
      })}
    </>
  )
}

export default function Marquee3D({ urls }: Marquee3DProps) {
  return (
    <div className="w-full h-80">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Models urls={urls} />
        {/* <OrbitControls enableZoom={false} enablePan={false} /> */}
      </Canvas>
    </div>
  )
}
