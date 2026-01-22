export interface Demo {
  id: string;
  title: string;
  description: string;
  category: "Productivity" | "Game" | "Utility" | "UI" | "App";
  path: string;
  featured?: boolean;
}

export const demos: Demo[] = [
  // Major Apps
  { id: "e-commerce", title: "Modern E-Commerce", description: "Full product grid with cart functionality.", category: "App", path: "/demos/e-commerce", featured: true },
  { id: "dashboard", title: "Analytics Dashboard", description: "Data visualization with charts and stats.", category: "App", path: "/demos/dashboard", featured: true },
  { id: "task-manager", title: "Task Manager", description: "Kanban board for task management.", category: "Productivity", path: "/demos/task-manager", featured: true },
  { id: "social-feed", title: "Social Feed", description: "A twitter-like social media feed.", category: "App", path: "/demos/social-feed" },
  { id: "music-player", title: "Music Player", description: "Interactive audio player UI.", category: "App", path: "/demos/music-player" },

  // Tools
  { id: "calculator", title: "Calculator", description: "Standard and scientific calculator.", category: "Utility", path: "/demos/calculator" },
  { id: "weather", title: "Weather Widget", description: "Real-time weather display.", category: "Utility", path: "/demos/weather" },
  { id: "markdown", title: "Markdown Editor", description: "Live markdown previewer.", category: "Utility", path: "/demos/markdown" },
  { id: "pomodoro", title: "Pomodoro Timer", description: "Focus timer with breaks.", category: "Productivity", path: "/demos/pomodoro" },
  { id: "unit-converter", title: "Unit Converter", description: "Convert length, weight, and more.", category: "Utility", path: "/demos/unit-converter" },

  // UI Experiments
  { id: "pricing", title: "Pricing Tables", description: "Responsive pricing cards.", category: "UI", path: "/demos/pricing" },
  { id: "login", title: "Login Screens", description: "Various authentication forms.", category: "UI", path: "/demos/login" },
  { id: "gallery", title: "Image Gallery", description: "Masonry layout image grid.", category: "UI", path: "/demos/gallery" },
  { id: "modal", title: "Modal Playground", description: "Different types of modal animations.", category: "UI", path: "/demos/modal" },
  { id: "parallax", title: "Parallax Scroll", description: "Scroll-triggered animations.", category: "UI", path: "/demos/parallax" },

  // Filling more to reach 50 (Simulated for now, will implement as many as possible)
  { id: "notes", title: "Quick Notes", description: "Local storage based note taking.", category: "Productivity", path: "/demos/notes" },
  { id: "expense-tracker", title: "Expense Tracker", description: "Track your daily spending.", category: "Productivity", path: "/demos/expense-tracker" },
  { id: "quiz", title: "Quiz App", description: "Interactive quiz engine.", category: "Game", path: "/demos/quiz" },
  { id: "memory-game", title: "Memory Game", description: "Card flipping memory game.", category: "Game", path: "/demos/memory-game" },
  { id: "tic-tac-toe", title: "Tic Tac Toe", description: "Classic X and O game.", category: "Game", path: "/demos/tic-tac-toe" },
  { id: "password-gen", title: "Password Generator", description: "Secure password creator.", category: "Utility", path: "/demos/password-gen" },
  { id: "color-picker", title: "Color Picker", description: "Hex and RGB color selection.", category: "Utility", path: "/demos/color-picker" },
  { id: "stopwatch", title: "Stopwatch", description: "Precise time tracking.", category: "Utility", path: "/demos/stopwatch" },
  { id: "clock", title: "World Clock", description: "Time across different zones.", category: "Utility", path: "/demos/clock" },
  { id: "bmi", title: "BMI Calculator", description: "Body Mass Index checker.", category: "Utility", path: "/demos/bmi" },

  // 25 so far.

  { id: "typist", title: "Speed Typer", description: "Test your typing speed.", category: "Game", path: "/demos/typist" },
  { id: "drum-kit", title: "Drum Kit", description: "Play drums with keyboard.", category: "Game", path: "/demos/drum-kit" },
  { id: "quote-gen", title: "Quote Generator", description: "Random inspirational quotes.", category: "Utility", path: "/demos/quote-gen" },
  { id: "qr-code", title: "QR Code Generator", description: "Create QR codes for links.", category: "Utility", path: "/demos/qr-code" },
  { id: "text-analyze", title: "Text Analyzer", description: "Word and character count.", category: "Utility", path: "/demos/text-analyze" },

  { id: "gradient-gen", title: "Gradient Generator", description: "CSS gradient creator.", category: "Utility", path: "/demos/gradient-gen" },
  { id: "box-shadow", title: "Box Shadow Gen", description: "CSS box-shadow playground.", category: "Utility", path: "/demos/box-shadow" },
  { id: "border-radius", title: "Border Radius", description: "Visual border radius tool.", category: "Utility", path: "/demos/border-radius" },
  { id: "flexbox", title: "Flexbox Cheatsheet", description: "Interactive flexbox guide.", category: "UI", path: "/demos/flexbox" },
  { id: "grid", title: "Grid Cheatsheet", description: "Interactive CSS grid guide.", category: "UI", path: "/demos/grid" },

  // 35

  { id: "2048", title: "2048 Clone", description: "The classic number puzzle.", category: "Game", path: "/demos/2048" },
  { id: "snake", title: "Snake Game", description: "Retro snake game.", category: "Game", path: "/demos/snake" },
  { id: "breakout", title: "Breakout", description: "Brick breaking game.", category: "Game", path: "/demos/breakout" },
  { id: "minesweeper", title: "Minesweeper", description: "Avoid the mines.", category: "Game", path: "/demos/minesweeper" },
  { id: "whack-a-mole", title: "Whack-a-Mole", description: "Click the fast targets.", category: "Game", path: "/demos/whack-a-mole" },

  // 40

  { id: "accordion", title: "Accordion Component", description: "Collapsible content sections.", category: "UI", path: "/demos/accordion" },
  { id: "tabs", title: "Tabs Component", description: "Tabbed content navigation.", category: "UI", path: "/demos/tabs-demo" },
  { id: "alert", title: "Alert Components", description: "Success, error, warning alerts.", category: "UI", path: "/demos/alert" },
  { id: "badge", title: "Badge Styles", description: "Various badge designs.", category: "UI", path: "/demos/badge-demo" },
  { id: "button", title: "Button Variants", description: "All button styles.", category: "UI", path: "/demos/button-demo" },

  // 45

  { id: "avatar", title: "Avatar Group", description: "User profile image display.", category: "UI", path: "/demos/avatar" },
  { id: "tooltip", title: "Tooltip Demo", description: "Hover information popups.", category: "UI", path: "/demos/tooltip" },
  { id: "dropdown", title: "Dropdown Menu", description: "Contextual menu actions.", category: "UI", path: "/demos/dropdown" },
  { id: "slider", title: "Range Slider", description: "Value selection slider.", category: "UI", path: "/demos/slider" },
  { id: "progress", title: "Progress Bar", description: "Loading status indicators.", category: "UI", path: "/demos/progress" },

  // 50

  { id: "skeleton", title: "Skeleton Loading", description: "Placeholder loading states.", category: "UI", path: "/demos/skeleton" },
  { id: "toast", title: "Toast Notifications", description: "Non-intrusive alerts.", category: "UI", path: "/demos/toast" },
];
