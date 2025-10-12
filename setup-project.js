// setup-project.js
// Ensures all required folders and placeholder files exist
// Works on Windows, macOS, and Linux

import fs from "fs";
import path from "path";

const folders = [
  "src/app",
  "src/components",
  "src/lib",
  "src/schemas",
  "src/styles",
  "public",
];

const files = {
  "src/app/page.tsx": `export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center p-8">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">
        Citizens For Good Governance
      </h1>
      <p className="text-gray-600 max-w-xl">
        Empowering transparency and accountability through open civic technology.
      </p>
    </main>
  );
}
`,
  "src/app/layout.tsx": `import "./globals.css";

export const metadata = {
  title: "Citizens For Good Governance",
  description: "C4GG - IT For Good Governance initiative",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
`,
  "src/lib/supabase.ts": `import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
`,
  "src/schemas/userSchema.ts": `import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().optional(),
});
`,
  "src/styles/globals.css": `@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply bg-gray-50 text-gray-800;
}`,
  ".env.local": `NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
`,
};

folders.forEach((folder) => {
  if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, { recursive: true });
    console.log("✅ Created folder:", folder);
  }
});

for (const [file, content] of Object.entries(files)) {
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, content.trimStart());
    console.log("📝 Created file:", file);
  }
}

console.log("\n🚀 Project folders and placeholder files are ready!\n");
