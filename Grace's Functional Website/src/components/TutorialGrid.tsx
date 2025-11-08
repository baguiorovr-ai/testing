import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { CommentSection } from './CommentSection';
import { MaterialsList } from './MaterialsList';
import { Clock, Users } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Tutorial {
  id: number;
  title: string;
  description: string;
  image: string;
  difficulty: string;
  time: string;
  category: string;
  materials: string[];
  instructions: string[];
}

const tutorials: Tutorial[] = [
  {
    id: 1,
    title: "Paper Flower Bouquet",
    description: "Create beautiful, long-lasting flowers using colorful paper and simple folding techniques.",
    image: "https://images.unsplash.com/photo-1611473444630-a88ba23e7fb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY3JhcGJvb2tpbmclMjBwYXBlciUyMGNyYWZ0fGVufDF8fHx8MTc2MjU5ODQ1OXww&ixlib=rb-4.1.0&q=80&w=1080",
    difficulty: "Beginner",
    time: "30 mins",
    category: "Paper Crafts",
    materials: ["Colored paper", "Scissors", "Glue stick", "Wire stems", "Green floral tape"],
    instructions: [
      "Cut paper into petal shapes",
      "Fold each petal to create dimension",
      "Attach petals to wire stem with glue",
      "Wrap stem with green floral tape",
      "Arrange multiple flowers into a bouquet"
    ]
  },
  {
    id: 2,
    title: "Macramé Wall Hanging",
    description: "Learn basic macramé knots to create a stunning boho wall decoration for your home.",
    image: "https://images.unsplash.com/photo-1759523146335-0069847ceb16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxESVklMjBoYW5kbWFkZSUyMHByb2plY3R8ZW58MXx8fHwxNzYyNTk4NDU4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    difficulty: "Intermediate",
    time: "2 hours",
    category: "Fiber Arts",
    materials: ["Cotton cord (3mm)", "Wooden dowel", "Scissors", "Measuring tape", "Comb for fringe"],
    instructions: [
      "Cut cord into equal lengths",
      "Attach cords to dowel using lark's head knots",
      "Create square knot pattern",
      "Add diagonal double half hitch knots",
      "Trim and comb out the fringe at bottom"
    ]
  },
  {
    id: 3,
    title: "Hand-Painted Tote Bag",
    description: "Transform a plain canvas tote into a personalized accessory with fabric paint.",
    image: "https://images.unsplash.com/photo-1513738260158-30e559c10093?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWludGluZyUyMGFydCUyMHN1cHBsaWVzfGVufDF8fHx8MTc2MjU5ODAwN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    difficulty: "Beginner",
    time: "1 hour",
    category: "Painting",
    materials: ["Plain canvas tote", "Fabric paint", "Paint brushes", "Stencils (optional)", "Cardboard insert"],
    instructions: [
      "Insert cardboard inside bag to prevent bleed-through",
      "Sketch your design lightly with pencil",
      "Apply fabric paint in thin, even layers",
      "Let each color dry before adding details",
      "Heat-set with iron according to paint instructions"
    ]
  },
  {
    id: 4,
    title: "Cozy Knitted Scarf",
    description: "Perfect beginner knitting project - make a warm, stylish scarf with basic stitches.",
    image: "https://images.unsplash.com/photo-1706864685950-c7db14f24290?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrbml0dGluZyUyMHlhcm4lMjBjcmFmdHxlbnwxfHx8fDE3NjI1NTE5OTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    difficulty: "Beginner",
    time: "3 hours",
    category: "Knitting",
    materials: ["Chunky yarn (2 skeins)", "Size 10 knitting needles", "Scissors", "Yarn needle"],
    instructions: [
      "Cast on 20 stitches",
      "Knit every row (garter stitch) until desired length",
      "Cast off all stitches",
      "Weave in loose ends with yarn needle",
      "Optional: add fringe to ends"
    ]
  },
  {
    id: 5,
    title: "Mason Jar Herb Garden",
    description: "Create a charming indoor herb garden using recycled mason jars.",
    image: "https://images.unsplash.com/photo-1758221311831-25a3ec89253d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFmdCUyMHN1cHBsaWVzJTIwY29sb3JmdWx8ZW58MXx8fHwxNzYyNDkxMTkyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    difficulty: "Beginner",
    time: "45 mins",
    category: "Home Decor",
    materials: ["Mason jars (3-4)", "Small pebbles", "Potting soil", "Herb seeds or seedlings", "Decorative labels"],
    instructions: [
      "Add layer of pebbles to jar bottom for drainage",
      "Fill jar 3/4 with potting soil",
      "Plant seeds or seedlings according to package directions",
      "Water lightly and place in sunny window",
      "Add decorative labels to identify herbs"
    ]
  },
  {
    id: 6,
    title: "Watercolor Greeting Cards",
    description: "Make personalized greeting cards with beautiful watercolor designs.",
    image: "https://images.unsplash.com/photo-1741466071751-c62474d2d3ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc3BhY2UlMjBjcmVhdGl2ZSUyMGRlc2t8ZW58MXx8fHwxNzYyNTM5NjcwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    difficulty: "Intermediate",
    time: "1 hour",
    category: "Paper Crafts",
    materials: ["Watercolor paper", "Watercolor paints", "Paint brushes", "Water container", "Blank card bases"],
    instructions: [
      "Cut watercolor paper to fit card front",
      "Create simple watercolor design (florals, abstract, etc)",
      "Let painting dry completely",
      "Trim edges if needed",
      "Attach to card base with glue or double-sided tape"
    ]
  }
];

export function TutorialGrid() {
  const [selectedTutorial, setSelectedTutorial] = useState<Tutorial | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h2 className="text-pink-600 mb-2">DIY Tutorial Library</h2>
        <p className="text-gray-600">Click on any project to see materials, instructions, and community comments</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tutorials.map((tutorial) => (
          <Card key={tutorial.id} className="hover:shadow-lg transition-shadow cursor-pointer overflow-hidden">
            <div className="relative h-48 overflow-hidden">
              <ImageWithFallback
                src={tutorial.image}
                alt={tutorial.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <CardHeader>
              <div className="flex justify-between items-start mb-2">
                <Badge variant={tutorial.difficulty === 'Beginner' ? 'default' : 'secondary'}>
                  {tutorial.difficulty}
                </Badge>
                <Badge variant="outline">{tutorial.category}</Badge>
              </div>
              <CardTitle>{tutorial.title}</CardTitle>
              <CardDescription>{tutorial.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4 text-gray-600">
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{tutorial.time}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">{Math.floor(Math.random() * 50) + 10} crafters</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full bg-pink-500 hover:bg-pink-600"
                onClick={() => setSelectedTutorial(tutorial)}
              >
                View Tutorial
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Tutorial Detail Dialog */}
      <Dialog open={!!selectedTutorial} onOpenChange={(open) => !open && setSelectedTutorial(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedTutorial && (
            <>
              <DialogHeader>
                <DialogTitle className="text-pink-600">{selectedTutorial.title}</DialogTitle>
                <DialogDescription>{selectedTutorial.description}</DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                <ImageWithFallback
                  src={selectedTutorial.image}
                  alt={selectedTutorial.title}
                  className="w-full h-64 object-cover rounded-lg"
                />

                <div className="flex gap-2">
                  <Badge>{selectedTutorial.difficulty}</Badge>
                  <Badge variant="outline">{selectedTutorial.time}</Badge>
                  <Badge variant="secondary">{selectedTutorial.category}</Badge>
                </div>

                <MaterialsList materials={selectedTutorial.materials} />

                <div>
                  <h3 className="text-pink-600 mb-3">Instructions</h3>
                  <ol className="space-y-2">
                    {selectedTutorial.instructions.map((instruction, index) => (
                      <li key={index} className="flex space-x-3">
                        <span className="flex-shrink-0 w-6 h-6 bg-pink-500 text-white rounded-full flex items-center justify-center text-sm">
                          {index + 1}
                        </span>
                        <span className="text-gray-700">{instruction}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <CommentSection tutorialId={selectedTutorial.id} />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
