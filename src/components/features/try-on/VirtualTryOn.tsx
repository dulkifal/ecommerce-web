'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, Environment, Float } from '@react-three/drei'
import * as THREE from 'three'
import { AlertCircle, CameraOff, Loader2 } from 'lucide-react'
import { loadFaceModels, detectFace } from '@/lib/face-tracking'

// Placeholder Glasses Model Component
function GlassesPlaceholder({
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    scale = [1, 1, 1]
}: {
    position: [number, number, number],
    rotation: [number, number, number],
    scale: [number, number, number]
}) {
    return (
        <group position={position} rotation={rotation} scale={scale} dispose={null}>
            {/* Frame - Left Rim */}
            <mesh position={[-0.7, 0, 0]}>
                <torusGeometry args={[0.5, 0.05, 16, 32]} />
                <meshStandardMaterial color="black" roughness={0.5} />
            </mesh>
            {/* Frame - Right Rim */}
            <mesh position={[0.7, 0, 0]}>
                <torusGeometry args={[0.5, 0.05, 16, 32]} />
                <meshStandardMaterial color="black" roughness={0.5} />
            </mesh>
            {/* Bridge */}
            <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.04, 0.04, 0.4, 8]} />
                <meshStandardMaterial color="black" />
            </mesh>
            {/* Left Temple */}
            <mesh position={[-1.2, 0, -0.5]} rotation={[0, -Math.PI / 6, 0]}>
                <boxGeometry args={[0.05, 0.05, 1.5]} />
                <meshStandardMaterial color="black" />
            </mesh>
            {/* Right Temple */}
            <mesh position={[1.2, 0, -0.5]} rotation={[0, Math.PI / 6, 0]}>
                <boxGeometry args={[0.05, 0.05, 1.5]} />
                <meshStandardMaterial color="black" />
            </mesh>
            {/* Lenses (semi-transparent) */}
            <mesh position={[-0.7, 0, 0.02]}>
                <circleGeometry args={[0.48, 32]} />
                <meshStandardMaterial color="cyan" transparent opacity={0.3} metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0.7, 0, 0.02]}>
                <circleGeometry args={[0.48, 32]} />
                <meshStandardMaterial color="cyan" transparent opacity={0.3} metalness={0.8} roughness={0.2} />
            </mesh>
        </group>
    )
}

interface VirtualTryOnProps {
    onClose?: () => void
}

export default function VirtualTryOn({ onClose }: VirtualTryOnProps) {
    const videoRef = useRef<HTMLVideoElement>(null)
    const [permissionError, setPermissionError] = useState<boolean>(false)
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [modelsLoaded, setModelsLoaded] = useState<boolean>(false)

    // Tracking State
    const [glassesPosition, setGlassesPosition] = useState<[number, number, number]>([0, 0, 0])
    const [glassesRotation, setGlassesRotation] = useState<[number, number, number]>([0, 0, 0])
    const [glassesScale, setGlassesScale] = useState<[number, number, number]>([1, 1, 1])

    useEffect(() => {
        let stream: MediaStream | null = null
        let trackingInterval: NodeJS.Timeout

        const init = async () => {
            try {
                setIsLoading(true)

                // 1. Load Models
                const loaded = await loadFaceModels()
                if (!loaded) {
                    console.warn("Models failed to load. Ensure files are in /public/models")
                    // We continue anyway, provided basic camera works, but tracking won't happen
                }
                setModelsLoaded(loaded)

                // 2. Start Camera
                stream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        facingMode: 'user',
                        width: { ideal: 640 }, // Lower Res for better performance
                        height: { ideal: 480 }
                    }
                })

                if (videoRef.current) {
                    videoRef.current.srcObject = stream

                    videoRef.current.onloadedmetadata = () => {
                        if (videoRef.current) {
                            videoRef.current.play()
                            setIsLoading(false)

                            // 3. Start Tracking Loop only if models loaded
                            if (loaded) {
                                startTracking()
                            }
                        }
                    }
                }
            } catch (err) {
                console.error("Error accessing camera:", err)
                setPermissionError(true)
                setIsLoading(false)
            }
        }

        const startTracking = () => {
            trackingInterval = setInterval(async () => {
                if (videoRef.current && !videoRef.current.paused && !videoRef.current.ended) {
                    const detections = await detectFace(videoRef.current)

                    if (detections) {
                        const landmarks = detections.landmarks
                        const leftEye = landmarks.getLeftEye()
                        const rightEye = landmarks.getRightEye()
                        const nose = landmarks.getNose()

                        // Simple geometry math to position glasses
                        // Midpoint between eyes
                        const leftEyeCenter = leftEye[0]
                        const rightEyeCenter = rightEye[3] // outer corner

                        // This needs calibration based on 3D scene scale vs Video pixel scale
                        // For now, we normalize relative to video center
                        const videoWidth = videoRef.current.videoWidth
                        const videoHeight = videoRef.current.videoHeight

                        // Get nose bridge position (roughly index 27-30 in 68 points)
                        const noseBridge = nose[0]

                        // Normalize to -1 to 1 (R3F coordinates)
                        // Note: Video is mirrored in CSS, but landmarks are from raw video.
                        // We need to invert X if we are rendering on top of a mirrored video? 
                        // Actually, if we mirror the container, we might not need to invert.
                        // Let's assume standard mapping first.

                        const x = (noseBridge.x / videoWidth) * 2 - 1
                        const y = -(noseBridge.y / videoHeight) * 2 + 1

                        // Scale factor based on eye distance
                        const eyeDist = Math.hypot(rightEye[0].x - leftEye[0].x, rightEye[0].y - leftEye[0].y)
                        const scaleMultiplier = eyeDist / 100 // Arbitrary calibration

                        // Rotation (Head tilt)
                        const angle = Math.atan2(rightEye[0].y - leftEye[0].y, rightEye[0].x - leftEye[0].x)

                        // Smoothing could be added here (lerp)

                        // Update State (In a real high-perf app, useRefs + useFrame, but setState is ok for MVP)
                        // We invert X because the video element is transformed scale-x-[-1]
                        setGlassesPosition([-x * 4, y * 3, 0]) // Multipliers are approximate FOV calibration
                        setGlassesRotation([0, 0, -angle])
                        setGlassesScale([scaleMultiplier, scaleMultiplier, scaleMultiplier])
                    }
                }
            }, 100) // 10 FPS tracking
        }

        init()

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop())
            }
            if (trackingInterval) clearInterval(trackingInterval)
        }
    }, [])

    if (permissionError) {
        return (
            <div className="flex flex-col items-center justify-center w-full h-full bg-zinc-900 text-white p-6 text-center">
                <CameraOff className="h-12 w-12 text-red-500 mb-4" />
                <h3 className="text-xl font-bold mb-2">Camera Access Denied</h3>
                <p className="text-zinc-400 max-w-md">
                    We need access to your camera to enable the Virtual Try-On experience.
                </p>
            </div>
        )
    }

    return (
        <div className="relative w-full h-full overflow-hidden bg-black rounded-lg">
            <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover transform scale-x-[-1]"
                playsInline
                muted
            />

            {isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900/80 z-20">
                    <Loader2 className="h-10 w-10 text-primary animate-spin mb-4" />
                    <p className="text-white font-medium">Initializing AI Models...</p>
                </div>
            )}

            {!isLoading && (
                <div className="absolute inset-0 z-10 pointer-events-none">
                    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                        <ambientLight intensity={0.5} />
                        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />

                        {modelsLoaded ? (
                            // Tracked Model
                            <GlassesPlaceholder
                                position={glassesPosition}
                                rotation={glassesRotation}
                                scale={glassesScale}
                            />
                        ) : (
                            // Floating Fallback
                            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                                <GlassesPlaceholder position={[0, 0, 0]} rotation={[0, 0, 0]} scale={[1.2, 1.2, 1.2]} />
                            </Float>
                        )}

                        <Environment preset="city" />
                    </Canvas>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-white text-sm whitespace-nowrap">
                        <div className="flex items-center gap-2">
                            <AlertCircle className={`h-4 w-4 ${modelsLoaded ? 'text-green-400' : 'text-yellow-400'}`} />
                            <span>
                                {modelsLoaded
                                    ? "AI Tracking Active"
                                    : "Tracking unavailable (Models missing in /public/models)"}
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
