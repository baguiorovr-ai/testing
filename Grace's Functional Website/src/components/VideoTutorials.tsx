import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Play, Clock, X } from 'lucide-react';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';

interface Video {
  id: number;
  title: string;
  description: string;
  youtubeId: string;
  thumbnail: string;
}

const videos: Video[] = [
  {
    id: 1,
    title: "DIY Yarn Wall Hanging",
    description: "Create a beautiful boho-style wall hanging using simple yarn techniques. Perfect for beginners!",
    youtubeId: "ft3TOtInYdc",
    thumbnail: "https://img.youtube.com/vi/ft3TOtInYdc/maxresdefault.jpg"
  },
  {
    id: 2,
    title: "Easy Paper Crafts Tutorial",
    description: "Learn creative paper folding and cutting techniques to make stunning decorations.",
    youtubeId: "A2c--A3TIl8",
    thumbnail: "https://img.youtube.com/vi/A2c--A3TIl8/maxresdefault.jpg"
  },
  {
    id: 3,
    title: "Handmade Gift Ideas",
    description: "Discover thoughtful DIY gift ideas that are easy to make and perfect for any occasion.",
    youtubeId: "-SxTpWmKZME",
    thumbnail: "https://img.youtube.com/vi/-SxTpWmKZME/maxresdefault.jpg"
  }
];

export function VideoTutorials() {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-pink-600 mb-2">Video Tutorials</h2>
        <p className="text-gray-600">Watch detailed video guides to master new crafting techniques</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <Card 
            key={video.id} 
            className="hover:shadow-lg transition-shadow cursor-pointer overflow-hidden group"
            onClick={() => setSelectedVideo(video)}
          >
            <div className="relative h-48 overflow-hidden bg-gray-900">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover opacity-90 group-hover:opacity-70 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-pink-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-white fill-white ml-1" />
                </div>
              </div>
            </div>
            <CardHeader>
              <CardTitle>{video.title}</CardTitle>
              <CardDescription>{video.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="outline" className="text-pink-600 border-pink-300">
                Watch on YouTube
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Video Player Dialog */}
      <Dialog open={!!selectedVideo} onOpenChange={(open) => !open && setSelectedVideo(null)}>
        <DialogContent className="max-w-4xl p-0">
          {selectedVideo && (
            <>
              <DialogHeader className="p-6 pb-4">
                <DialogTitle className="text-pink-600">{selectedVideo.title}</DialogTitle>
              </DialogHeader>
              <div className="px-6 pb-6">
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full rounded-lg"
                    src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}`}
                    title={selectedVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <p className="text-gray-600 mt-4">{selectedVideo.description}</p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
