import Script from "next/script";
import { CalIcon } from "@/components/icons/cal-icon";
import { GitHubIcon } from "@/components/icons/github-icon";
import { LinkedInIcon } from "@/components/icons/linkedin-icon";
import { TwitterIcon } from "@/components/icons/twitter-icon";
import { ModeToggle } from "@/components/mode-toggle";
import { SectionTabs } from "@/components/sections/section-tabs";




export default function ContentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="relative min-h-screen w-full overflow-hidden bg-zinc-50 dark:bg-zinc-900">
        <main className="relative z-10 mx-auto mt-16 max-w-xl px-4 py-4 text-zinc-900 dark:text-zinc-100">
          <section className="mb-8 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-gambarino font-medium text-2xl tracking-tight">
                Hi, I'm Umar Irale
              </h2>
              <div className="flex items-center gap-4">
                <ModeToggle />
              </div>
            </div>
            <p className="text-md">
              Software Engineer based in Lagos,{" "} with a passion for Design. Self proclaimed 10x
              engineer Leading @salesjinja.
            </p>
            <div className="flex flex-row gap-4">
              <a
                className="overflow-hidden text-zinc-900/60 transition-all hover:text-zinc-900 dark:text-zinc-100/60 dark:hover:text-zinc-100"
                href="https://cal.com/umar-irale-ncwpow/"
                rel="noopener"
                target="_blank"
              >
                <p className="sr-only">Cal.com</p>
                <CalIcon className="h-5 w-5 transition-all" />
              </a>
              <a
                className="overflow-hidden text-zinc-900/60 transition-all hover:text-zinc-900 dark:text-zinc-100/60 dark:hover:text-zinc-100"
                href="https://github.com/umar-io"
                rel="noopener"
                target="_blank"
              >
                <p className="sr-only">GitHub</p>
                <GitHubIcon className="h-5 w-5 transition-all" />
              </a>
              <a
                className="overflow-hidden text-zinc-900/60 transition-all hover:text-zinc-900 dark:text-zinc-100/60 dark:hover:text-zinc-100"
                href="https://twitter.com/umar_d3v"
                rel="noopener"
                target="_blank"
              >
                <p className="sr-only">Twitter</p>
                <TwitterIcon className="h-5 w-5 transition-all" />
              </a>
              <a
                className="overflow-hidden text-zinc-900/60 transition-all hover:text-zinc-900 dark:text-zinc-100/60 dark:hover:text-zinc-100"
                href="https://linkedin.com/in/umard3v"
                rel="noopener"
                target="_blank"
              >
                <p className="sr-only">LinkedIn</p>
                <LinkedInIcon className="h-5 w-5 transition-all" />
              </a>
             
            </div>
          </section>

          <section className="mt-8 flex flex-col gap-8">
            <SectionTabs />
            {children}
          </section>

        </main>
        <footer className="relative z-50 mt-8">
          <div className="mx-auto flex max-w-xl flex-col items-center gap-2 px-4 py-4 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-0 sm:text-left">
            <p className="text-sm text-zinc-900 dark:text-muted-foreground">
              Made with ❤️ by{" "}
              <span className="font-bold text-black/90 dark:text-zinc-100">
                Umar Irale
              </span>
            </p>
          </div>
        </footer>
      </div>
      <Script src="/age.js" />
    </>
  );
}
