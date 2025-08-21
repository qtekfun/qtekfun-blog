import { Button } from '@/components/ui/button';
import { Download, Rocket, Code } from 'lucide-react';
import Image from 'next/image';

const AboutPage = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="w-full md:w-1/3 flex justify-center">
            <Image
              src="https://placehold.co/400x400.png"
              alt="Profile Picture"
              width={250}
              height={250}
              className="rounded-full shadow-lg"
              data-ai-hint="portrait professional"
            />
        </div>
        <div className="w-full md:w-2/3">
          <h1 className="text-4xl font-headline font-bold mb-4">About AstroJournal</h1>
          <p className="text-muted-foreground mb-6">
            AstroJournal is a digital canvas where the wonders of the cosmos meet the art of software development. This blog is a personal journey exploring the latest in space exploration, astrophysics, and the technologies that power our discoveries.
          </p>
          <div className="flex items-start gap-4 mb-4">
            <Rocket className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
            <p>Passionate about making the complexities of space accessible to everyone, from casual stargazers to seasoned developers.</p>
          </div>
          <div className="flex items-start gap-4 mb-6">
            <Code className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
            <p>Dedicated to crafting clean, efficient, and beautiful code, primarily using modern web technologies like Next.js and Tailwind CSS.</p>
          </div>
          <Button asChild>
            <a href="/AstroJournal-CV.pdf" download>
              <Download className="mr-2 h-4 w-4" />
              Download CV
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
