import DailyThought from "@/components/DailyThought";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center bg-white py-5 dark:bg-black">
      <div className="flex w-full flex-col items-center gap-2 text-center">
        <h2 className="text-3xl font-bold text-brand">
          Welcome to My Journal
        </h2>
        <h2 className="text-2xl">A Place for Competent Journal Entries</h2>
        <p>Enter your journal thoughts and choose your employability competencies below.</p>
        <DailyThought />
      </div>
    </main>
  );
}
