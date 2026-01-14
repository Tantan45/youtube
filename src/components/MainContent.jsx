import { useState } from "react";
import "../App.css";

function MainContent() {
  const videos = [
    {
      id: "dQw4w9WgXcQ",
      title:
        "Rick Astley - Never Gonna Give You Up (Official Video) (4K Remaster)",
      channel: "Jurijs Jutjajevs",
      subscribers: "125k subscribers",
      views: "4.8k views",
      time: "1 year ago",
    },
    {
      id: "rmmnIzw1KlU",
      title: "Aquascape Tutorial Full Build",
      channel: "Aquascape Channel",
      subscribers: "540k subscribers",
      views: "1.1M views",
      time: "2 years ago",
    },
    {
      id: "oguRGRv59W8",
      title:
        "Shamrock - Alipin (Khel Pangilinan) | BRS Episode 1 Full Performance",
      channel: "Khel Pangilinan",
      subscribers: "200k subscribers",
      views: "300k views",
      time: "6 months ago",
    },
    {
      id: "uQL_6r1Evd8",
      title:
        "Beyond Dragon Ball Super Mastered Ultra Ego Vegeta Vs Primal Goku Conclusion! A New Enemy Emerges",
      channel: "UnrealEntGaming",
      subscribers: "150k subscribers",
      views: "250k views",
      time: "4 months ago",
    },
    {
      id: "FpJxPzveHzA",
      title: "Aquascape Mini Tank Tips",
      channel: "Mini Tank Channel",
      subscribers: "80k subscribers",
      views: "120k views",
      time: "3 months ago",
    },
    {
      id: "vvFSVIy1Nqs",
      title: "Advanced Aquascaping Techniques",
      channel: "Aqua Masters",
      subscribers: "300k subscribers",
      views: "450k views",
      time: "2 months ago",
    },
    {
      id: "l5ta60yfryc",
      title: "Top 5 Aquascape Mistakes",
      channel: "Aquascape Tips",
      subscribers: "210k subscribers",
      views: "310k views",
      time: "1 month ago",
    },
    {
      id: "Rg5CCYSX8kI",
      title: "iPhone 17 Review - LAGING SOLD OUT!",
      channel: "Unbox Diaries",
      subscribers: "100k subscribers",
      views: "180k views",
      time: "2 weeks ago",
    },
    {
      id: "AhGMZVnfmeU",
      title: "Nulbarich – Lost Game (HELLO WORLD Music Video edition)",
      channel: "Nulbarich",
      subscribers: "90k subscribers",
      views: "140k views",
      time: "1 month ago",
    },
    {
      id: "dqbflU2eijM",
      title: "PUSONG LIGAW - Jona (KARAOKE VERSION)",
      channel: "CoversPH",
      subscribers: "75k subscribers",
      views: "120k views",
      time: "3 weeks ago",
    },
    {
      id: "pySIRc4QjsY",
      title: "SPEED GOES PRO, EPISODE 5: RANDY ORTON (WWE)",
      channel: "IShowSpeed",
      subscribers: "48.6m subscribers",
      views: "7.9m views",
      time: "2 weeks ago",
    },
  ];

  const [currentVideo, setCurrentVideo] = useState(videos[0]);
  const [comments, setComments] = useState([]);
  const [commentInput, setCommentInput] = useState("");
  const [like, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  const addComment = () => {
    if (commentInput.trim() === "") return;
    setComments([{ text: commentInput, id: Date.now() }, ...comments]);
    setCommentInput("");
  };

  const handleVideoChange = (video) => {
    setCurrentVideo(video);
    setLikes(0);
    setDislikes(0);
    setComments([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleShare = () => {
    const url = `https://youtu.be/${currentVideo.id}`;
    navigator.clipboard.writeText(url);
    alert("Video link copied to clipboard!");
  };

  const handleDownload = () => {
    const url = `https://youtu.be/${currentVideo.id}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white w-full">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6 p-4 w-full">
        <div className="flex-1 w-full">
          <div className="w-full aspect-video bg-black rounded-lg overflow-hidden">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${currentVideo.id}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          <div className="mt-4">
            <h1 className="text-xl font-bold">{currentVideo.title}</h1>

            <div className="flex flex-wrap items-center justify-between mt-3 gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-purple-600 rounded-full"></div>
                <div>
                  <p className="font-semibold">{currentVideo.channel}</p>
                  <p className="text-xs text-gray-400">
                    {currentVideo.subscribers}
                  </p>
                </div>
                <button className="bg-white text-black font-semibold py-2 px-4 rounded-full hover:bg-gray-200">
                  Subscribe
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button
                  className="bg-gray-700 py-2 px-4 rounded-full hover:bg-gray-600 flex items-center gap-1"
                  onClick={() => setLikes(like + 1)}
                >
                  👍 {like}
                </button>
                <button
                  className="bg-gray-700 py-2 px-4 rounded-full hover:bg-gray-600 flex items-center gap-1"
                  onClick={() => setDislikes(dislikes + 1)}
                >
                  👎 {dislikes}
                </button>
                <button
                  className="bg-gray-700 py-2 px-4 rounded-full hover:bg-gray-600"
                  onClick={handleShare}
                >
                  Share
                </button>
                <button
                  className="bg-gray-700 py-2 px-4 rounded-full hover:bg-gray-600"
                  onClick={handleDownload}
                >
                  Download
                </button>
              </div>
            </div>

            <div className="bg-gray-800 p-3 mt-4 rounded-lg">
              <p className="text-sm">
                {currentVideo.views} • {currentVideo.time}
              </p>
            </div>

            <div className="mt-6">
              <h2 className="text-lg font-semibold mb-2">Comments</h2>
              <div className="flex gap-2 mb-4">
                <input
                  className="flex-1 p-2 rounded-lg bg-gray-800 text-white border border-gray-700"
                  placeholder="Add a comment..."
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addComment()}
                />
                <button
                  className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-500"
                  onClick={addComment}
                >
                  Post
                </button>
              </div>

              <div className="space-y-3">
                {comments.map((c) => (
                  <div key={c.id} className="bg-gray-800 p-3 rounded-lg">
                    <p className="text-sm">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-96 shrink-0 mt-6 lg:mt-0">
          <h2 className="text-lg font-semibold mb-3">Related Videos</h2>
          {videos.map((video) => (
            <div
              key={video.id}
              onClick={() => handleVideoChange(video)}
              className="flex gap-3 mb-4 cursor-pointer hover:bg-gray-800 p-2 rounded-lg"
            >
              <img
                className="w-40 aspect-video rounded-lg object-cover shrink-0"
                src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                alt={video.title}
              />
              <div>
                <p className="text-sm font-semibold line-clamp-2">
                  {video.title}
                </p>
                <p className="text-xs text-gray-400">{video.channel}</p>
                <p className="text-xs text-gray-400">
                  {video.views} • {video.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MainContent;
