import Video1 from "../assets/parnashala--karthikeya--anyuktha-nallani--yg-bharath-vinay-sasidhar---jim-jim-tara-lyrical-video.mp4";
import Video2 from "../assets/peddi--ram-charan--buchi-babu--janhvi--ar-rahman-vishal-mishra---full-video-massa-massa.mp4";
import Video3 from "../assets/tamasha--alka-yagnik-arijit-singh--lyrics-song---agar-tum-saath-ho.mp4";
import Video4 from "../assets/video-song--the-paradise--nani-kayadu-lohar--anirudh-ravichander--srikanth---anjaana-anjaani.mp4";
import DisplayVideo from "../components/DisplayVideo";

const MultipleVideo = ({ updatePath }) => {
  let videoData = [
    {
      id: 1,
      path: Video1,
    },
    {
      id: 2,
      path: Video2,
    },
    {
      id: 3,
      path: Video3,
    },
    {
      id: 4,
      path: Video4,
    },
  ];
  return (
    <div>
      {videoData.map((value, index) => {
        return (
          <DisplayVideo
            path={value.path}
            index={index}
            updatePath={updatePath}
          />
        );
      })}
    </div>
  );
};

export default MultipleVideo;
