import { TutorialGrid } from './TutorialGrid';
import { VideoTutorials } from './VideoTutorials';
import { Sparkles } from 'lucide-react';

export function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Sparkles className="w-16 h-16 text-pink-500" />
          </div>
          <h2 className="text-pink-600 mb-4">
            Welcome to Grace's Creative Corner
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover amazing DIY craft tutorials, share your creations, and join a community of passionate crafters. 
            From beginner-friendly projects to advanced techniques, there's something for everyone!
          </p>
        </div>
      </section>

      {/* Tutorial Grid */}
      <section className="py-8">
        <TutorialGrid />
      </section>

      {/* Video Tutorials */}
      <section className="py-8 bg-white/50">
        <VideoTutorials />
      </section>
    </div>
  );
}
