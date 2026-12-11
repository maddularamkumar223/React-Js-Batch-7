import { useRef, useState } from "react";

const Audio = () => {
  let audioRef = useRef();
  let [play, setPlay] = useState(true);
  let [songPath, setSongPath] = useState(null);
  let playSong = () => {
    audioRef.current.play();
  };
  let pauseSong = () => {
    audioRef.current.pause();
  };
  // let handleSongPlay = () => {
  //   setPlay(!play);
  //   if (play) {
  //     playSong();
  //   } else {
  //     pauseSong();
  //   }
  // };
  console.log(songPath);

  let handleSong = (path) => {
    audioRef.current.src = path;
    setSongPath(path);

    if (path === songPath) {
      pauseSong();
      setSongPath(null);
    } else {
      playSong();
    }
  };
  return (
    <div>
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNcmfGLZF0_yuh8aPWISGYX43kRnS9syY-mWSOfgroFg&s=10"
        alt=""
        height={"200px"}
        width={"200px"}
        onClick={() => handleSong("../public/Mallepoola Pallaki.mp3")}
      />
      <audio ref={audioRef}></audio>
      {/* <button onClick={() => handleSong("../public/Mallepoola Pallaki.mp3")}> */}
      {/* {play ? "Play" : "Pause"}
      </button> */}
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK1xe2XGZmQTloHncCNNeRGNQWYvMY5VsjItE8S--GoA&s=10"
        alt=""
        height={"200px"}
        width={"200px"}
        onClick={() => handleSong("../public/Irumudi Kattu.mp3")}
      />
      //{" "}
      {/* <button onClick={() => handleSong("../public/Irumudi Kattu.mp3")}> */}
      {/* // {play ? "Play" : "Pause"}
        //{" "}
      </button> */}
    </div>
  );
};
export default Audio;
