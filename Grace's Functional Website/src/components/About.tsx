import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Heart, Scissors, Palette, Users } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h2 className="text-pink-600 mb-4">About Grace's DIY Crafts</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Welcome to a creative community where imagination meets inspiration. Founded by Grace, 
          this platform brings together craft lovers from all skill levels to learn, create, and share.
        </p>
      </div>

      {/* Grace's Story */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1741466071751-c62474d2d3ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc3BhY2UlMjBjcmVhdGl2ZSUyMGRlc2t8ZW58MXx8fHwxNzYyNTM5NjcwfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Crafting workspace"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
            <div>
              <h3 className="text-pink-600 mb-3">My Story</h3>
              <p className="text-gray-700 mb-4">
                Hi, I'm Grace! I started crafting as a hobby over 10 years ago, and it quickly became my passion. 
                What began with simple paper crafts evolved into exploring knitting, painting, macramé, and so much more.
              </p>
              <p className="text-gray-700">
                I created this platform to share my love for DIY projects and to build a supportive community 
                where crafters can learn new skills, get inspired, and connect with others who share the same passion.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Mission & Values */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <Card className="text-center">
          <CardHeader>
            <div className="flex justify-center mb-2">
              <Heart className="w-10 h-10 text-pink-500" />
            </div>
            <CardTitle className="text-lg">Passion</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">We believe crafting is more than a hobby—it's a way to express creativity and bring joy.</p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <div className="flex justify-center mb-2">
              <Scissors className="w-10 h-10 text-pink-500" />
            </div>
            <CardTitle className="text-lg">Creativity</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Every project is an opportunity to explore, experiment, and create something unique.</p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <div className="flex justify-center mb-2">
              <Palette className="w-10 h-10 text-pink-500" />
            </div>
            <CardTitle className="text-lg">Learning</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">From beginner to advanced, there's always something new to learn and master.</p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <div className="flex justify-center mb-2">
              <Users className="w-10 h-10 text-pink-500" />
            </div>
            <CardTitle className="text-lg">Community</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Join a welcoming community of crafters who support and inspire each other.</p>
          </CardContent>
        </Card>
      </div>

      {/* What You'll Find */}
      <Card>
        <CardHeader>
          <CardTitle className="text-pink-600">What You'll Find Here</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            <li className="flex items-start space-x-3">
              <span className="text-pink-500 text-xl">✦</span>
              <div>
                <strong className="text-gray-900">Step-by-Step Tutorials:</strong>
                <span className="text-gray-700"> Detailed instructions with materials lists and helpful tips for every project.</span>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-pink-500 text-xl">✦</span>
              <div>
                <strong className="text-gray-900">Video Guides:</strong>
                <span className="text-gray-700"> Watch techniques demonstrated in real-time for easier learning.</span>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-pink-500 text-xl">✦</span>
              <div>
                <strong className="text-gray-900">Community Comments:</strong>
                <span className="text-gray-700"> Share your results, ask questions, and get advice from fellow crafters.</span>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-pink-500 text-xl">✦</span>
              <div>
                <strong className="text-gray-900">Projects for All Levels:</strong>
                <span className="text-gray-700"> Whether you're just starting out or looking for a challenge, we have something for you.</span>
              </div>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
