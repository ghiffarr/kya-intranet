import {
  Home,
  FolderOpen,
  BookOpen,
  CalendarDays,
  Users,
  MessagesSquare,
  Sparkles,
  Layers3,
} from "lucide-react";
export function NavIcon({ name, size = 19 }: { name: string; size?: number }) {
  const Icon =
    {
      home: Home,
      folder: FolderOpen,
      book: BookOpen,
      calendar: CalendarDays,
      people: Users,
      message: MessagesSquare,
      sparkles: Sparkles,
      layers: Layers3,
    }[name] ?? Home;
  return <Icon size={size} strokeWidth={1.7} aria-hidden="true" />;
}
