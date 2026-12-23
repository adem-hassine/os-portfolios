import { useCallback, useEffect, useRef, useState } from 'react';
import { useStore } from '@/stores';


type PermState = 'idle' | 'requesting' | 'granted' | 'denied' | 'no-camera' | 'error';

const UB_ORANGE = '#E95420';

function CameraIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
            <path
                d="M4 8a2 2 0 0 1 2-2h1.2l.9-1.4a2 2 0 0 1 1.7-.9h4.4a2 2 0 0 1 1.7.9L18.8 6H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8Z"
                stroke="currentColor"
                strokeWidth="1.6"
            />
            <circle cx="12" cy="12.5" r="3.6" stroke="currentColor" strokeWidth="1.6" />
        </svg>
    );
}

function TrashIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
            <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    );
}

export function Camera() {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const streamRef = useRef<MediaStream | null>(null);

    const [perm, setPerm] = useState<PermState>('idle');
    const [preview, setPreview] = useState<string | null>(null);
    const [flash, setFlash] = useState(false);

    const gallery = useStore(s => s.faceTimeImages);
    const addImage = useStore(s => s.addFaceTimeImage);
    const delImage = useStore(s => s.delFaceTimeImage);

    const shots = Object.entries(gallery).sort((a, b) => Number(b[0]) - Number(a[0]));

    const attach = useCallback(async (stream: MediaStream) => {
        streamRef.current = stream;
        if (videoRef.current) {
            videoRef.current.srcObject = stream;
            await videoRef.current.play().catch(() => {});
        }
    }, []);

    const requestCamera = useCallback(async () => {
        setPerm('requesting');
        try {
            const stream = await navigator.mediaDevices
                .getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 } }, audio: false })
                .catch(() => navigator.mediaDevices.getUserMedia({ video: true, audio: false }));
            await attach(stream);
            setPerm('granted');
        } catch (err: unknown) {
            if (err instanceof DOMException && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError')) {
                setPerm('denied');
            } else if (err instanceof DOMException && err.name === 'NotFoundError') {
                setPerm('no-camera');
            } else {
                console.error('Camera error:', err);
                setPerm('error');
            }
        }
    }, [attach]);

    // Release the webcam when the window closes / unmounts.
    useEffect(() => {
        return () => {
            streamRef.current?.getTracks().forEach(track => track.stop());
        };
    }, []);

    // Re-bind the live stream after dismissing a captured preview.
    useEffect(() => {
        if (!preview && perm === 'granted' && videoRef.current && streamRef.current) {
            videoRef.current.srcObject = streamRef.current;
            videoRef.current.play().catch(() => {});
        }
    }, [preview, perm]);

    const capture = useCallback(() => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (!video || !canvas) return;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        // Mirror so the saved shot matches the mirrored live preview.
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0);
        const src = canvas.toDataURL('image/jpeg', 0.92);

        setFlash(true);
        setTimeout(() => setFlash(false), 90);
        addImage(src);
        setPreview(src);
    }, [addImage]);

    const isLive = perm === 'granted';

    return (
        <div className="relative flex h-full w-full flex-col select-none bg-black text-white" style={{ fontFamily: 'Ubuntu, "Segoe UI", sans-serif' }}>
            <canvas ref={canvasRef} className="hidden" />

            {/* Stage */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#0b0b0b]">
                {!isLive ? (
                    <PermissionScreen perm={perm} onRequest={requestCamera} />
                ) : (
                    <>
                        <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            muted
                            className="h-full w-full object-cover"
                            style={{ transform: 'scaleX(-1)', display: preview ? 'none' : 'block' }}
                        />
                        {preview && <img src={preview} alt="Captured" className="h-full w-full object-contain" />}

                        {/* Shutter flash */}
                        <div
                            className="pointer-events-none absolute inset-0 bg-white transition-opacity duration-100"
                            style={{ opacity: flash ? 0.85 : 0 }}
                        />

                        {preview ? (
                            <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3">
                                <button
                                    onClick={() => setPreview(null)}
                                    className="rounded-full bg-white/15 px-5 py-2 text-sm font-medium backdrop-blur hover:bg-white/25"
                                >
                                    Back to camera
                                </button>
                            </div>
                        ) : (
                            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/45 px-4 py-1.5 text-xs text-white/70 backdrop-blur">
                                Cheese! 📸
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Photo strip */}
            {isLive && shots.length > 0 && (
                <div className="flex items-center gap-2 overflow-x-auto border-t border-white/10 bg-[#1b1b1b] px-3 py-2 no-scroll-bar">
                    {shots.map(([key, src]) => (
                        <div key={key} className="group relative h-14 w-20 shrink-0 overflow-hidden rounded-md ring-1 ring-white/10">
                            <img
                                src={src}
                                alt="Snapshot"
                                onClick={() => setPreview(src)}
                                className="h-full w-full cursor-pointer object-cover transition group-hover:brightness-75"
                            />
                            <button
                                onClick={() => {
                                    delImage(key);
                                    if (preview === src) setPreview(null);
                                }}
                                className="absolute right-1 top-1 hidden rounded-full bg-black/60 p-1 text-white hover:bg-red-600 group-hover:block"
                                aria-label="Delete snapshot"
                            >
                                <TrashIcon className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Control bar */}
            <div className="flex items-center justify-center border-t border-white/10 bg-[#2c2c2c] py-3">
                <button
                    onClick={capture}
                    disabled={!isLive}
                    aria-label="Take photo"
                    className="group relative flex h-16 w-16 items-center justify-center rounded-full ring-4 ring-white/25 transition disabled:cursor-not-allowed disabled:opacity-40"
                    style={{ background: isLive ? UB_ORANGE : '#555' }}
                >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 transition group-active:scale-90">
                        <CameraIcon className="h-6 w-6 text-[#2c2c2c]" />
                    </span>
                </button>
            </div>
        </div>
    );
}

function PermissionScreen({ perm, onRequest }: { perm: PermState; onRequest: () => void }) {
    const messages: Record<PermState, { title: string; body: string; retry: boolean }> = {
        idle: { title: 'Ubuntu Camera', body: 'Take a snapshot with your webcam. Your photos stay on this device.', retry: true },
        requesting: { title: 'Waiting for camera…', body: 'Allow access in your browser prompt to continue.', retry: false },
        denied: { title: 'Camera blocked', body: 'Access was denied. Enable the camera in your browser site settings, then try again.', retry: true },
        'no-camera': { title: 'No camera found', body: 'We could not detect a webcam connected to this device.', retry: true },
        error: { title: 'Something went wrong', body: 'The camera could not be started. Please try again.', retry: true },
        granted: { title: '', body: '', retry: false },
    };
    const { title, body, retry } = messages[perm];

    return (
        <div className="flex max-w-sm flex-col items-center px-8 text-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl" style={{ background: 'rgba(233,84,32,0.15)' }}>
                <CameraIcon className="h-10 w-10" />
            </div>
            <div className="text-lg font-semibold">{title}</div>
            <p className="mt-2 text-sm text-white/60">{body}</p>
            {retry && (
                <button
                    onClick={onRequest}
                    className="mt-6 rounded-full px-6 py-2 text-sm font-medium text-white transition hover:brightness-110"
                    style={{ background: UB_ORANGE }}
                >
                    {perm === 'idle' ? 'Enable Camera' : 'Try again'}
                </button>
            )}
            {perm === 'requesting' && (
                <div className="mt-6 h-6 w-6 animate-spin rounded-full border-2 border-white/20 border-t-white" />
            )}
        </div>
    );
}

export default Camera;

export const displayCamera = () => <Camera />;
