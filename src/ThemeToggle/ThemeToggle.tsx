import { Switch } from "@/components/ui/switch";

export default function ThemeToggle() {
  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div className="flex items-center gap-2">
      <span>🌙</span>
      <Switch onCheckedChange={toggleTheme} />
    </div>
  );
}