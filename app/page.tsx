import Editor from "@/components/Editor";
import DarkModeToggle from "@/components/DarkModeToggle";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center py-8 px-4 md:py-12">
      <div className="w-full max-w-3xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold">Word Counter</h1>
          <div className="shrink-0">
            <DarkModeToggle />
          </div>
        </div>
        <Editor />
      </div>
    </main>
  );
}
