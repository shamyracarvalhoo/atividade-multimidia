"use client"

import { useRef, useState } from "react";

export default function Home() {

  const audioRef = useRef<HTMLAudioElement>(null);
  const [volume, setVolume] = useState(1);

  const playAudio = () => {
    audioRef.current?.play();
  };

  const pauseAudio = () => {
    audioRef.current?.pause();
  };

  const changeVolume = (value: number) => {
    if (!audioRef.current) return;

    audioRef.current.volume = value;
    setVolume(value);
  };

  return (
    <main style={{padding:"30px"}}>

      <h1>Player de Áudio</h1>

      <audio
        ref={audioRef}
        src="/musica.mp3"
      />

      <br /><br />

      <button onClick={playAudio}>
        Play
      </button>

      <button
        onClick={pauseAudio}
        style={{marginLeft:"10px"}}
      >
        Pause
      </button>

      <br /><br />

      <label>Volume:</label>

      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={volume}
        onChange={(e) =>
          changeVolume(Number(e.target.value))
        }
      />

    </main>
  );
}