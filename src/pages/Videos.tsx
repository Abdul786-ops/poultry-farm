import { useState } from "react";
import { Play, Heart, Share2, Eye, ThumbsUp, Grid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";
import TikTokStylePlayer from "@/components/Video/TikTokStylePlayer";

const Videos = () => {
  const [selectedVideo, setSelectedVideo] = useState(0);
  const [viewMode, setViewMode] = useState<'grid' | 'tiktok'>('grid');
  const [likedVideos, setLikedVideos] = useState<Set<number>>(new Set());
  const { toast } = useToast();

  const videos = [
  {
    id: 1,
    title: "Day-Old Chick Care Essentials",
    thumbnail: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=600&h=400&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
    duration: "5:32",
    views: "12.3K",
    likes: 234,
    comments: 45,
    description: "Complete guide on caring for day-old chicks in their first week",
    category: "Chick Care",
    uploadedBy: "Muku's Farm Team",
    creator: "mukufarm",
    uploadDate: "2 days ago"
  },
  {
    id: 2,
    title: "Building Modern Poultry Houses",
    thumbnail: "https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=600&h=400&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/sample-5s.mp4",
    duration: "8:45",
    views: "8.7K",
    likes: 156,
    comments: 32,
    description: "Step-by-step guide to constructing efficient poultry structures",
    category: "Construction",
    uploadedBy: "Construction Team",
    creator: "buildteam",
    uploadDate: "5 days ago"
  },
  {
    id: 3,
    title: "Vaccination Schedule for Chickens",
    thumbnail: "https://images.unsplash.com/photo-1562843676-e08d0b2cd399?w=600&h=400&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/sample-10s.mp4",
    duration: "6:18",
    views: "15.2K",
    likes: 298,
    comments: 67,
    description: "Essential vaccination timeline to keep your flock healthy",
    category: "Health",
    uploadedBy: "Dr. Mukasa",
    creator: "drmukasa",
    uploadDate: "1 week ago"
  },
  {
    id: 4,
    title: "Feed Formulation Basics",
    thumbnail: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=600&h=400&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/sample-15s.mp4",
    duration: "7:22",
    views: "9.4K",
    likes: 187,
    comments: 28,
    description: "How to create nutritious feed formulations for different growth stages",
    category: "Nutrition",
    uploadedBy: "Nutrition Expert",
    creator: "feedexpert",
    uploadDate: "1 week ago"
  },
  {
    id: 5,
    title: "Egg Collection Best Practices",
    thumbnail: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=600&h=400&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/sample-20s.mp4",
    duration: "4:15",
    views: "6.8K",
    likes: 123,
    comments: 19,
    description: "Proper techniques for collecting and storing fresh eggs",
    category: "Management",
    uploadedBy: "Farm Manager",
    creator: "farmmanager",
    uploadDate: "2 weeks ago"
  },
  {
    id: 6,
    title: "Disease Prevention Strategies",
    thumbnail: "https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=600&h=400&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/sample-30s.mp4",
    duration: "9:33",
    views: "11.1K",
    likes: 245,
    comments: 53,
    description: "Comprehensive disease prevention measures for poultry farms",
    category: "Health",
    uploadedBy: "Veterinarian",
    creator: "vetdoc",
    uploadDate: "2 weeks ago"
  }
];


  const categories = ["All", "Chick Care", "Construction", "Health", "Nutrition", "Management"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredVideos = videos.filter(video => 
    selectedCategory === "All" || video.category === selectedCategory
  );

  const handleLike = (videoId: number) => {
    const newLikedVideos = new Set(likedVideos);
    if (likedVideos.has(videoId)) {
      newLikedVideos.delete(videoId);
      toast({
        title: "Like removed",
        description: "Video removed from your favorites"
      });
    } else {
      newLikedVideos.add(videoId);
      toast({
        title: "Video liked!",
        description: "Added to your favorites"
      });
    }
    setLikedVideos(newLikedVideos);
  };

  const handleShare = (video: typeof videos[0]) => {
    if (navigator.share) {
      navigator.share({
        title: video.title,
        text: video.description,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied!",
        description: "Video link copied to clipboard"
      });
    }
  };

  // Show TikTok-style player
  if (viewMode === 'tiktok') {
    return (
      <div className="fixed inset-0 bg-black z-50">
        <div className="absolute top-4 left-4 z-10">
          <Button
            onClick={() => setViewMode('grid')}
            variant="ghost"
            className="text-white hover:bg-white/20"
          >
            <Grid className="h-5 w-5 mr-2" />
            Grid View
          </Button>
        </div>
        <TikTokStylePlayer 
          videos={videos}
          currentIndex={selectedVideo}
          onIndexChange={setSelectedVideo}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold mb-4">Poultry Video Library</h1>
              <p className="text-xl text-white/90">Learn from experts with our educational video collection</p>
            </div>
            <Button
              onClick={() => setViewMode('tiktok')}
              className="bg-white text-primary hover:bg-white/90"
            >
              <List className="h-5 w-5 mr-2" />
              TikTok View
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Video Player */}
          <div className="lg:w-2/3">
            <div className="mb-8">
              <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
                <img
                  src={videos[selectedVideo].thumbnail}
                  alt={videos[selectedVideo].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <Button className="bg-white/20 hover:bg-white/30 text-white rounded-full p-6">
                    <Play className="h-12 w-12" />
                  </Button>
                </div>
                <div className="absolute bottom-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                  {videos[selectedVideo].duration}
                </div>
              </div>
              
              {/* Video Info */}
              <div className="mt-6">
                <Badge className="mb-3 bg-primary text-primary-foreground">
                  {videos[selectedVideo].category}
                </Badge>
                <h1 className="text-2xl font-bold mb-3">{videos[selectedVideo].title}</h1>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-muted-foreground">
                    <span className="flex items-center">
                      <Eye className="h-4 w-4 mr-1" />
                      {videos[selectedVideo].views} views
                    </span>
                    <span>•</span>
                    <span>{videos[selectedVideo].uploadDate}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleLike(videos[selectedVideo].id)}
                      className={likedVideos.has(videos[selectedVideo].id) ? "bg-red-50 text-red-600 border-red-200" : ""}
                    >
                      <Heart className={`h-4 w-4 mr-2 ${likedVideos.has(videos[selectedVideo].id) ? "fill-current" : ""}`} />
                      {videos[selectedVideo].likes + (likedVideos.has(videos[selectedVideo].id) ? 1 : 0)}
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleShare(videos[selectedVideo])}
                    >
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">{videos[selectedVideo].description}</p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                    {videos[selectedVideo].uploadedBy.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold">{videos[selectedVideo].uploadedBy}</div>
                    <div className="text-sm text-muted-foreground">Verified Contributor</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3">
            {/* Categories */}
            <Card className="card-elegant mb-6">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Categories</h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                      className="text-xs"
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Video List */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">
                {selectedCategory === "All" ? "All Videos" : selectedCategory} 
                ({filteredVideos.length})
              </h3>
              <div className="video-feed max-h-[600px] overflow-y-auto space-y-4">
                {filteredVideos.map((video, index) => (
                  <Card 
                    key={video.id} 
                    className={`video-item cursor-pointer transition-all duration-300 ${
                      selectedVideo === videos.indexOf(video) ? 'ring-2 ring-primary' : 'hover:shadow-lg'
                    }`}
                    onClick={() => setSelectedVideo(videos.indexOf(video))}
                  >
                    <CardContent className="p-0">
                      <div className="flex space-x-3 p-3">
                        <div className="relative flex-shrink-0">
                          <img
                            src={video.thumbnail}
                            alt={video.title}
                            className="w-32 h-20 object-cover rounded"
                          />
                          <div className="absolute bottom-1 right-1 bg-black/70 text-white px-1 text-xs rounded">
                            {video.duration}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm line-clamp-2 mb-1">{video.title}</h4>
                          <p className="text-xs text-muted-foreground mb-1">{video.uploadedBy}</p>
                          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                            <span>{video.views} views</span>
                            <span>•</span>
                            <span>{video.uploadDate}</span>
                          </div>
                          <Badge variant="outline" className="mt-2 text-xs">
                            {video.category}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Featured Series */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Featured Series</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Poultry Farming Basics",
                episodes: 8,
                thumbnail: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&h=250&fit=crop"
              },
              {
                title: "Disease Management",
                episodes: 6,
                thumbnail: "https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=400&h=250&fit=crop"
              },
              {
                title: "Advanced Techniques",
                episodes: 10,
                thumbnail: "https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=400&h=250&fit=crop"
              }
            ].map((series, index) => (
              <Card key={index} className="product-card">
                <CardContent className="p-0">
                  <div className="relative">
                    <img
                      src={series.thumbnail}
                      alt={series.title}
                      className="w-full h-40 object-cover rounded-t-xl"
                    />
                    <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded text-sm">
                      {series.episodes} Episodes
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{series.title}</h3>
                    <Button className="w-full">Watch Series</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Videos;