import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useToast } from "@/components/ui/use-toast";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

const HeroSection = () => {
  const { isLoading } = usePreloader();
  const { toast } = useToast();

  const nameParts = config.author.trim().split(/\s+/);
  const firstName = nameParts[0] ?? "";
  const lastName = nameParts.slice(1).join(" ");

  const socialActions = [
    {
      id: "github",
      label: "GitHub",
      href: config.social.github,
      icon: <SiGithub size={24} />,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: config.social.linkedin,
      icon: <SiLinkedin size={24} />,
    },
  ];

  const resumeButton = (
    <BoxReveal delay={2} width="100%">
      <Button
        type={config.resumeUrl ? undefined : "button"}
        onClick={
          config.resumeUrl
            ? undefined
            : () =>
                toast({
                  title: "Resume PDF not supplied yet",
                  description:
                    "Set NEXT_PUBLIC_RESUME_URL or config.resumeUrl once your resume PDF is ready.",
                })
        }
        className="flex items-center justify-center gap-2 w-full transition-colors duration-200 hover:bg-primary/90"
      >
        <File size={24} />
        <p>Resume</p>
      </Button>
    </BoxReveal>
  );

  return (
    <SectionWrapper id="hero" className={cn("relative w-full min-h-[100dvh] md:h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-20 px-5 sm:pt-24 sm:px-8 sm:pb-16 md:p-10 lg:p-16 xl:p-24 2xl:p-28"
          )}
        >
          {!isLoading && (
            <div className="flex flex-col max-w-full">
              <div>
                <BlurIn delay={0.7}>
                  <p
                    className={cn(
                      "md:self-start mt-2 md:mt-4 font-medium text-base sm:text-xl text-slate-500 dark:text-zinc-400",
                      "cursor-default sm:whitespace-nowrap bg-clip-text"
                    )}
                  >
                    Hi, I&apos;m
                  </p>
                </BlurIn>

                <BlurIn delay={1}>
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <h1
                        className={cn(
                          "-ml-[2px] md:-ml-[4px] leading-none text-left",
                          "font-bold text-slate-900 dark:text-white",
                          "text-[clamp(2rem,8.5vw,3.75rem)] sm:text-[clamp(2.75rem,7.5vw,4.5rem)] md:text-[clamp(2.25rem,4.4vw,4.75rem)] xl:text-[clamp(3.25rem,4.8vw,6rem)]",
                          "cursor-default font-display"
                        )}
                      >
                        {firstName}
                        {lastName && (
                          <>
                            <br />
                            {lastName}
                          </>
                        )}
                      </h1>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      className="dark:bg-white dark:text-black"
                    >
                      theres something waiting for you in devtools
                    </TooltipContent>
                  </Tooltip>
                </BlurIn>
                <BlurIn delay={1.2}>
                  <p
                    className={cn(
                      "md:self-start mt-3 md:mt-4 font-medium text-base sm:text-xl text-slate-500 dark:text-zinc-400",
                      "cursor-default sm:whitespace-nowrap bg-clip-text"
                    )}
                  >
                    Java Full Stack Developer
                  </p>
                </BlurIn>
              </div>
              <div className="mt-6 md:mt-8 flex flex-col gap-3 w-fit max-w-full">
                {config.resumeUrl ? (
                  <Link
                    href={config.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    {resumeButton}
                  </Link>
                ) : (
                  <Tooltip delayDuration={200}>
                    <TooltipTrigger asChild>
                      <div className="flex-1">{resumeButton}</div>
                    </TooltipTrigger>
                    <TooltipContent side="top">
                      <p>Resume PDF awaiting upload</p>
                    </TooltipContent>
                  </Tooltip>
                )}
                <div className="md:self-start flex flex-wrap sm:flex-nowrap items-center gap-3">
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <Link href={"#contact"}>
                        <Button
                          variant={"outline"}
                          className="overflow-hidden transition-colors duration-200 hover:bg-accent hover:text-accent-foreground"
                        >
                          Hire Me
                        </Button>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>pls 🥹 🙏</p>
                    </TooltipContent>
                  </Tooltip>
                  <div className="flex items-center h-full gap-2">
                    {socialActions.map((action) =>
                      action.href ? (
                        <Link
                          key={action.id}
                          href={action.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${action.label} profile`}
                          className="cursor-can-hover"
                        >
                          <Button
                            variant={"outline"}
                            aria-label={action.label}
                            className="transition-colors duration-200 hover:bg-accent hover:text-accent-foreground"
                          >
                            {action.icon}
                          </Button>
                        </Link>
                      ) : (
                        <Tooltip key={action.id} delayDuration={200}>
                          <TooltipTrigger asChild>
                            <Button
                              type="button"
                              variant={"outline"}
                              aria-label={`${action.label} profile URL not configured yet`}
                              onClick={() =>
                                toast({
                                  title: `${action.label} link pending`,
                                  description: `Add your ${action.label} URL in src/data/config.ts once available.`,
                                })
                              }
                              className="transition-colors duration-200 hover:bg-accent hover:text-accent-foreground"
                            >
                              {action.icon}
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent side="bottom">
                            <p>{action.label} profile URL awaiting configuration</p>
                          </TooltipContent>
                        </Tooltip>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-6 sm:bottom-10 left-[50%] translate-x-[-50%] z-[2]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
