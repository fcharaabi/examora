"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type RecorderStatus = "idle" | "recording" | "processing" | "error";

export function useMockRecorder() {
  const [status, setStatus] = useState<RecorderStatus>("idle");
  const [duration, setDuration] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => stopTimer(), []);

  const start = useCallback(() => {
    setStatus("recording");
    setDuration(0);
    setAudioUrl(null);
    stopTimer();
    timerRef.current = setInterval(() => {
      setDuration((prev) => prev + 1);
    }, 1000);
  }, []);

  const stop = useCallback(() => {
    stopTimer();
    setStatus("processing");
    const blob = new Blob(["Mock audio"], { type: "audio/wav" });
    const url = URL.createObjectURL(blob);
    setTimeout(() => {
      setAudioUrl(url);
      setStatus("idle");
    }, 800);
  }, []);

  return {
    status,
    duration,
    audioUrl,
    start,
    stop
  };
}
