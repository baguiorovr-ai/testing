import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { CheckCircle2 } from 'lucide-react';

interface MaterialsListProps {
  materials: string[];
}

export function MaterialsList({ materials }: MaterialsListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-pink-600">Materials Needed</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {materials.map((material, index) => (
            <li key={index} className="flex items-start space-x-2">
              <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">{material}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
