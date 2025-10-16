import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface EventCardProps {
  title: string;
  description: string;
  image: string;
}

export default function EventCard({ title, description, image }: EventCardProps) {
  return (
    <Card className="overflow-hidden bg-white shadow-lg dark:bg-slate-800 transition-transform duration-300 hover:scale-105">
      <div
        className="h-48 w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      ></div>
      <CardHeader>
        <CardTitle className="text-lg font-bold text-slate-900 dark:text-white">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
