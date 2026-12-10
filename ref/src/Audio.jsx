import { useRef, useState } from "react";

const Audio = () => {
  let audioRef = useRef();
  let [play, setPlay] = useState(true);
  let playSong = () => {
    audioRef.current.play();
  };
  let pauseSong = () => {
    audioRef.current.pause();
  };
  let handleSongPlay = () => {
    setPlay(!play);
    if (play) {
      playSong();
    } else {
      pauseSong();
    }
  };
  return (
    <div>
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNcmfGLZF0_yuh8aPWISGYX43kRnS9syY-mWSOfgroFg&s=10"
        alt=""
        height={"200px"}
        width={"200px"}
      />
      <audio src="../public/Mallepoola Pallaki.mp3" ref={audioRef}></audio>
      <button onClick={handleSongPlay}>{play ? "Play" : "Pause"}</button>
    </div>
  );
};
export default Audio;
