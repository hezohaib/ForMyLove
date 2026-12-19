import { useEffect, useRef, useState } from "react";
import { Music, Pause } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.45;
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().then(() => setPlaying(true)).catch(() => {});
    else { audio.pause(); setPlaying(false); }
  };

  return (
    <>
      <audio ref={audioRef} src="/song.mp3" loop preload="auto" />
      <button type="button" className={`music-pill ${playing ? "is-playing" : ""}`} onClick={toggle} aria-label={playing ? "Pause music" : "Play music"}>
        {playing ? <Pause size={16} /> : <Music size={16} />}
      </button>
    </>
  );
}
