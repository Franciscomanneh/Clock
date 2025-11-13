import { Clock } from '@/components/clock';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-4 font-body">
      <header className="absolute top-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground/80 tracking-wider font-headline">
          Gambian Time
        </h1>
      </header>
      <main className="flex flex-col items-center justify-center flex-grow w-full">
        <Clock />
      </main>
      <footer className="w-full text-center text-muted-foreground text-xs md:text-sm py-4">
        <p>This is a demo Digital Clock App created by Francisco Manneh.</p>
      </footer>
    </div>
  );
}
