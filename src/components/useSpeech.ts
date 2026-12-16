import { useCallback, useEffect, useRef, useState } from "react";

/** Minimal shape of the Web Speech API we use. */
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
}

type Ctor = new () => SpeechRecognitionLike;

function getCtor(): Ctor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: Ctor; webkitSpeechRecognition?: Ctor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/**
 * Dictation via the Web Speech API. `supported` is false where the API is
 * missing (e.g. Firefox), so the caller can hide the mic. `onResult` fires
 * with the running transcript; `onFinal` once when speech ends.
 */
export function useSpeech({ onResult, onFinal }: { onResult: (text: string) => void; onFinal: (text: string) => void }) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const rec = useRef<SpeechRecognitionLike | null>(null);
  const latest = useRef("");

  // Detect support after mount, so SSR and the first client render agree
  // (the API is absent on the server) and no hydration mismatch occurs.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setSupported(getCtor() !== null), []);

  const stop = useCallback(() => {
    rec.current?.stop();
  }, []);

  const start = useCallback(() => {
    const Ctor = getCtor();
    if (!Ctor) return;
    if (rec.current) {
      rec.current.abort();
      rec.current = null;
      setListening(false);
      return;
    }
    const r = new Ctor();
    r.lang = "en-US";
    r.interimResults = true;
    r.continuous = false;
    latest.current = "";
    r.onresult = (e) => {
      let text = "";
      for (let i = 0; i < e.results.length; i++) text += e.results[i][0].transcript;
      latest.current = text;
      onResult(text);
    };
    r.onerror = () => r.stop();
    r.onend = () => {
      setListening(false);
      rec.current = null;
      if (latest.current.trim()) onFinal(latest.current.trim());
    };
    rec.current = r;
    setListening(true);
    r.start();
  }, [onResult, onFinal]);

  useEffect(() => () => rec.current?.abort(), []);

  return { supported, listening, start, stop };
}
