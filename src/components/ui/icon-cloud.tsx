"use client"

import React, { useEffect, useRef, useState } from "react"
import { renderToString } from "react-dom/server"



interface Icon {
    x: number
    y: number
    z: number
    scale: number
    opacity: number
    id: number
}

interface IconCloudProps {
    icons?: React.ReactNode[]
    images?: string[]
}

function easeOutCubic(t: number): number {
    return 1 - Math.pow(1 - t, 3)
}

// Detect mobile device
function isMobileDevice(): boolean {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768 ||
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

export function IconCloud({ icons, images }: IconCloudProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [iconPositions, setIconPositions] = useState<Icon[]>([])
    const [isDragging, setIsDragging] = useState(false)
    const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 })
    const [mousePos, setMousePos] = useState({ x: 250, y: 150 }) // Offset from center to trigger auto-rotation
    const [targetRotation, setTargetRotation] = useState<{
        x: number
        y: number
        startX: number
        startY: number
        distance: number
        startTime: number
        duration: number
    } | null>(null)
    const animationFrameRef = useRef<number>(0)
    const rotationRef = useRef({ x: 0, y: 0 })
    const iconCanvasesRef = useRef<HTMLCanvasElement[]>([])
    const imagesLoadedRef = useRef<boolean[]>([])
    const lastFrameTimeRef = useRef<number>(0)
    const isMobileRef = useRef<boolean>(false)

    // Check if mobile on mount
    useEffect(() => {
        isMobileRef.current = isMobileDevice()
    }, [])

    // Create icon canvases once when icons/images change
    useEffect(() => {
        if (!icons && !images) return

        const items = icons || images || []
        imagesLoadedRef.current = new Array(items.length).fill(false)

        // List of icons that need a white background for visibility on dark theme
        const darkIcons = [
             "nextjs", "vercel", "openai",
            "oracle", "ios", "markdown", "flask", "unity"
        ];

        const newIconCanvases = items.map((item, index) => {
            const offscreen = document.createElement("canvas")
            offscreen.width = 45
            offscreen.height = 45
            const offCtx = offscreen.getContext("2d")

            if (offCtx) {
                if (images) {
                    const imagePath = items[index] as string;
                    const needsWhiteBg = darkIcons.some(icon => imagePath.toLowerCase().includes(icon));

                    const img = new Image()
                    img.crossOrigin = "anonymous"
                    img.src = imagePath
                    img.onload = () => {
                        offCtx.clearRect(0, 0, offscreen.width, offscreen.height)

                        // Draw background if needed
                        if (needsWhiteBg) {
                            offCtx.beginPath()
                            offCtx.arc(20, 20, 20, 0, Math.PI * 2)
                            offCtx.fillStyle = "white"
                            offCtx.fill()
                        }

                        // Create circular clipping path
                        offCtx.save()
                        offCtx.beginPath()
                        offCtx.arc(20, 20, 20, 0, Math.PI * 2)
                        offCtx.closePath()
                        offCtx.clip()

                        // Draw the image with some padding if it has a background
                        const padding = needsWhiteBg ? 6 : 0;
                        offCtx.drawImage(img, padding, padding, 40 - padding * 2, 40 - padding * 2)
                        offCtx.restore()

                        imagesLoadedRef.current[index] = true
                    }
                } else {
                    // Handle SVG icons
                    offCtx.scale(0.4, 0.4)
                    const svgString = renderToString(item as React.ReactElement)
                    const img = new Image()
                    img.src = "data:image/svg+xml;base64," + btoa(svgString)
                    img.onload = () => {
                        offCtx.clearRect(0, 0, offscreen.width, offscreen.height)
                        offCtx.drawImage(img, 0, 0)
                        imagesLoadedRef.current[index] = true
                    }
                }
            }
            return offscreen
        })

        iconCanvasesRef.current = newIconCanvases
    }, [icons, images])

    // Generate initial icon positions on a sphere
    useEffect(() => {
        const items = icons || images || []
        const newIcons: Icon[] = []
        const numIcons = items.length || 20

        // Fibonacci sphere parameters
        const offset = 2 / numIcons
        const increment = Math.PI * (3 - Math.sqrt(5))

        for (let i = 0; i < numIcons; i++) {
            const y = i * offset - 1 + offset / 2
            const r = Math.sqrt(1 - y * y)
            const phi = i * increment

            const x = Math.cos(phi) * r
            const z = Math.sin(phi) * r

            newIcons.push({
                x: x * 100,
                y: y * 100,
                z: z * 100,
                scale: 1,
                opacity: 1,
                id: i,
            })
        }
        const positionTimer = window.setTimeout(() => {
            setIconPositions(newIcons)
        }, 0)

        return () => window.clearTimeout(positionTimer)
    }, [icons, images])

    // Handle mouse events
    const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const rect = canvasRef.current?.getBoundingClientRect()
        if (!rect || !canvasRef.current) return

        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        const ctx = canvasRef.current.getContext("2d")
        if (!ctx) return

        iconPositions.forEach((icon) => {
            const cosX = Math.cos(rotationRef.current.x)
            const sinX = Math.sin(rotationRef.current.x)
            const cosY = Math.cos(rotationRef.current.y)
            const sinY = Math.sin(rotationRef.current.y)

            const rotatedX = icon.x * cosY - icon.z * sinY
            const rotatedZ = icon.x * sinY + icon.z * cosY
            const rotatedY = icon.y * cosX + rotatedZ * sinX

            const screenX = canvasRef.current!.width / 2 + rotatedX
            const screenY = canvasRef.current!.height / 2 + rotatedY

            const scale = (rotatedZ + 200) / 300
            const radius = 20 * scale
            const dx = x - screenX
            const dy = y - screenY

            if (dx * dx + dy * dy < radius * radius) {
                const targetX = -Math.atan2(
                    icon.y,
                    Math.sqrt(icon.x * icon.x + icon.z * icon.z)
                )
                const targetY = Math.atan2(icon.x, icon.z)

                const currentX = rotationRef.current.x
                const currentY = rotationRef.current.y
                const distance = Math.sqrt(
                    Math.pow(targetX - currentX, 2) + Math.pow(targetY - currentY, 2)
                )

                const duration = Math.min(2000, Math.max(800, distance * 1000))

                setTargetRotation({
                    x: targetX,
                    y: targetY,
                    startX: currentX,
                    startY: currentY,
                    distance,
                    startTime: performance.now(),
                    duration,
                })
                return
            }
        })

        setIsDragging(true)
        setLastMousePos({ x: e.clientX, y: e.clientY })
    }

    const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const rect = canvasRef.current?.getBoundingClientRect()
        if (rect) {
            const x = e.clientX - rect.left
            const y = e.clientY - rect.top
            setMousePos({ x, y })
        }

        if (isDragging) {
            const deltaX = e.clientX - lastMousePos.x
            const deltaY = e.clientY - lastMousePos.y

            rotationRef.current = {
                x: rotationRef.current.x + deltaY * 0.002,
                y: rotationRef.current.y + deltaX * 0.002,
            }

            setLastMousePos({ x: e.clientX, y: e.clientY })
        }
    }

    const handleMouseUp = () => {
        setIsDragging(false)
    }

    // Handle touch events for mobile
    const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
        if (e.touches.length === 1) {
            const touch = e.touches[0]
            setIsDragging(true)
            setLastMousePos({ x: touch.clientX, y: touch.clientY })

            // Also update mouse position for rotation effect
            const rect = canvasRef.current?.getBoundingClientRect()
            if (rect) {
                setMousePos({
                    x: touch.clientX - rect.left,
                    y: touch.clientY - rect.top
                })
            }
        }
    }

    const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
        if (e.touches.length === 1 && isDragging) {
            const touch = e.touches[0]
            const deltaX = touch.clientX - lastMousePos.x
            const deltaY = touch.clientY - lastMousePos.y

            rotationRef.current = {
                x: rotationRef.current.x + deltaY * 0.004,
                y: rotationRef.current.y + deltaX * 0.004,
            }

            setLastMousePos({ x: touch.clientX, y: touch.clientY })

            // Update mouse position for the rotation effect
            const rect = canvasRef.current?.getBoundingClientRect()
            if (rect) {
                setMousePos({
                    x: touch.clientX - rect.left,
                    y: touch.clientY - rect.top
                })
            }
        }
    }

    const handleTouchEnd = () => {
        setIsDragging(false)
    }

    // Animation and rendering
    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas?.getContext("2d")
        if (!canvas || !ctx) return

        // Frame rate limiting for mobile (30 FPS instead of 60)
        const targetFPS = isMobileRef.current ? 30 : 60
        const frameInterval = 1000 / targetFPS

        let visible = false
        let running = false
        const animate = (currentTime: number) => {
            if (!running) return
            // Frame rate limiting
            const elapsed = currentTime - lastFrameTimeRef.current
            if (elapsed >= frameInterval) {
                lastFrameTimeRef.current = currentTime - (elapsed % frameInterval)

                ctx.clearRect(0, 0, canvas.width, canvas.height)

                const centerX = canvas.width / 2
                const centerY = canvas.height / 2
                const maxDistance = Math.sqrt(centerX * centerX + centerY * centerY)
                const dx = mousePos.x - centerX
                const dy = mousePos.y - centerY
                const distance = Math.sqrt(dx * dx + dy * dy)
                const speed = 0.003 + (distance / maxDistance) * 0.01

                if (targetRotation) {
                    const animElapsed = performance.now() - targetRotation.startTime
                    const progress = Math.min(1, animElapsed / targetRotation.duration)
                    const easedProgress = easeOutCubic(progress)

                    rotationRef.current = {
                        x:
                            targetRotation.startX +
                            (targetRotation.x - targetRotation.startX) * easedProgress,
                        y:
                            targetRotation.startY +
                            (targetRotation.y - targetRotation.startY) * easedProgress,
                    }

                    if (progress >= 1) {
                        setTargetRotation(null)
                    }
                } else if (!isDragging) {
                    // Auto-rotate based on mouse position (original behavior)
                    rotationRef.current = {
                        x: rotationRef.current.x + (dy / canvas.height) * speed,
                        y: rotationRef.current.y + (dx / canvas.width) * speed,
                    }
                }

                const cosX = Math.cos(rotationRef.current.x)
                const sinX = Math.sin(rotationRef.current.x)
                const cosY = Math.cos(rotationRef.current.y)
                const sinY = Math.sin(rotationRef.current.y)
                iconPositions.forEach((icon, index) => {

                    const rotatedX = icon.x * cosY - icon.z * sinY
                    const rotatedZ = icon.x * sinY + icon.z * cosY
                    const rotatedY = icon.y * cosX + rotatedZ * sinX

                    const scale = (rotatedZ + 200) / 300
                    const opacity = Math.max(0.2, Math.min(1, (rotatedZ + 150) / 200))

                    ctx.save()
                    ctx.translate(canvas.width / 2 + rotatedX, canvas.height / 2 + rotatedY)
                    ctx.scale(scale, scale)
                    ctx.globalAlpha = opacity

                    if (icons || images) {
                        // Only try to render icons/images if they exist
                        if (
                            iconCanvasesRef.current[index] &&
                            imagesLoadedRef.current[index]
                        ) {
                            ctx.drawImage(iconCanvasesRef.current[index], -20, -20, 40, 40)
                        }
                    } else {
                        // Show numbered circles if no icons/images are provided
                        ctx.beginPath()
                        ctx.arc(0, 0, 20, 0, Math.PI * 2)
                        ctx.fillStyle = "#147B78"
                        ctx.fill()
                        ctx.fillStyle = "white"
                        ctx.textAlign = "center"
                        ctx.textBaseline = "middle"
                        ctx.font = "16px Arial"
                        ctx.fillText(`${icon.id + 1}`, 0, 0)
                    }

                    ctx.restore()
                })
            }

            // Continue animation loop
            animationFrameRef.current = requestAnimationFrame(animate)
        }

        const sync = () => {
            const shouldRun = visible && !document.hidden
            if (shouldRun === running) return
            running = shouldRun
            if (running) {
                lastFrameTimeRef.current = 0
                animationFrameRef.current = requestAnimationFrame(animate)
            } else {
                cancelAnimationFrame(animationFrameRef.current)
            }
        }
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
            sync()
        })
        observer.observe(canvas)
        document.addEventListener("visibilitychange", sync)
        return () => {
            running = false
            observer.disconnect()
            document.removeEventListener("visibilitychange", sync)
            cancelAnimationFrame(animationFrameRef.current)
        }
    }, [icons, images, iconPositions, isDragging, mousePos, targetRotation])

    return (
        <canvas
            ref={canvasRef}
            width={400}
            height={400}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="rounded-lg touch-none w-full h-full cursor-grab active:cursor-grabbing"
            aria-label="Interactive 3D Icon Cloud"
            role="img"
        />
    )
}
