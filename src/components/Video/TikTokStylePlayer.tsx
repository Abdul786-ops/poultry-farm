import { useState, useRef, useEffect } from "react";
import { Play, Pause, Heart, Share2, MessageCircle, ThumbsUp, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface VideoData {
  id: number;
  title: string;
  videoUrl: string;
  thumbnail: string;
  views: string;
  likes: number;
  comments: number;
  creator: string;
  description: string;
  category: string;
}

interface TikTokStylePlayerProps {
  videos: VideoData[];
  currentIndex: number;
  onIndexChange: (index: number) => void;
}

const TikTokStylePlayer = ({ videos, currentIndex, onIndexChange }: TikTokStylePlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [liked, setLiked] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentVideo = videos[currentIndex];

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex]);

  useEffect(() => {
    // Auto-play when video changes
    setIsPlaying(true);
  }, [currentIndex]);

  const handleScroll = () => {
    if (!containerRef.current) return;
    
    const container = containerRef.current;
    const scrollTop = container.scrollTop;
    const videoHeight = container.clientHeight;
    const newIndex = Math.round(scrollTop / videoHeight);
    
    if (newIndex !== currentIndex && newIndex >= 0 && newIndex < videos.length) {
      onIndexChange(newIndex);
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
  };

  const goToNext = () => {
    if (currentIndex < videos.length - 1) {
      onIndexChange(currentIndex + 1);
      if (containerRef.current) {
        containerRef.current.scrollTo({
          top: (currentIndex + 1) * containerRef.current.clientHeight,
          behavior: 'smooth'
        });
      }
    }
  };

  const goToPrevious = () => {
    if (currentIndex > 0) {
      onIndexChange(currentIndex - 1);
      if (containerRef.current) {
        containerRef.current.scrollTo({
          top: (currentIndex - 1) * containerRef.current.clientHeight,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <div 
      ref={containerRef}
      className="relative h-screen overflow-y-scroll snap-y snap-mandatory"
      onScroll={handleScroll}
    >
      {videos.map((video, index) => (
        <div 
          key={video.id}
          className="relative w-full h-screen snap-start flex items-center justify-center bg-black"
        >
          {/* Video Player */}
          <div className="relative w-full h-full max-w-md mx-auto">
            {index === currentIndex ? (
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                loop
                muted={isMuted}
                playsInline
                poster={video.thumbnail}
                onEnded={goToNext}
                onClick={togglePlay}
              >
                <source src={video.videoUrl} type="video/mp4" />
                {/* Fallback to image if video doesn't load */}
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
              </video>
            ) : (
              <img 
                src={video.thumbnail} 
                alt={video.title}
                className="w-full h-full object-cover"
              />
            )}

            {/* Play/Pause Overlay */}
            {index === currentIndex && !isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <Button
                  onClick={togglePlay}
                  className="bg-white/20 hover:bg-white/30 text-white rounded-full p-6"
                >
                  <Play className="h-12 w-12" />
                </Button>
              </div>
            )}

            {/* Video Info - Left Side */}
            <div className="absolute bottom-0 left-0 p-4 text-white max-w-[70%]">
              <Badge className="mb-2 bg-primary/80">
                {video.category}
              </Badge>
              <h3 className="text-lg font-bold mb-2">{video.title}</h3>
              <p className="text-sm opacity-90 mb-2">{video.description}</p>
              <div className="flex items-center space-x-4 text-sm">
                <span>@{video.creator}</span>
                <span>•</span>
                <span>{video.views} views</span>
              </div>
            </div>

            {/* Action Buttons - Right Side */}
            <div className="absolute bottom-20 right-4 flex flex-col space-y-4 items-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLiked(!liked)}
                className={`rounded-full p-3 text-white ${liked ? 'bg-red-500/80' : 'bg-black/20'}`}
              >
                <Heart className={`h-6 w-6 ${liked ? 'fill-white' : ''}`} />
              </Button>
              <span className="text-white text-sm">{video.likes + (liked ? 1 : 0)}</span>

              <Button
                variant="ghost"
                size="sm"
                className="rounded-full p-3 bg-black/20 text-white"
              >
                <MessageCircle className="h-6 w-6" />
              </Button>
              <span className="text-white text-sm">{video.comments}</span>

              <Button
                variant="ghost"
                size="sm"
                className="rounded-full p-3 bg-black/20 text-white"
              >
                <Share2 className="h-6 w-6" />
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMute}
                className="rounded-full p-3 bg-black/20 text-white"
              >
                {isMuted ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}
              </Button>
            </div>

            {/* Navigation Indicators */}
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex flex-col space-y-2">
              {videos.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-1 h-8 rounded-full transition-colors ${
                    idx === currentIndex ? 'bg-white' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TikTokStylePlayer;