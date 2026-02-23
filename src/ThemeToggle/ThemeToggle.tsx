import { Switch } from "@/components/ui/switch";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  // Set default dark theme on load
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("dark");
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.remove("dark");
    } else {
      html.classList.add("dark");
    }
    setIsDark(!isDark);
  };

  return (
    <div className="flex items-center gap-2">
      <span>🌙</span>
      <Switch checked={isDark} onCheckedChange={toggleTheme} />
    </div>
  );
}