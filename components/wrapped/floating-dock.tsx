"use client";
import React from "react";
import { FloatingDock } from "@/components/ui/floating-dock";
import { useTheme } from "@/components/theme-provider";
import {
  IconBrandGithub,
  IconBrandGmail,
  IconBrandLinkedin,
  IconBrandX,
  IconHome,
  IconMoon,
  IconSun,
  IconWorld,
} from "@tabler/icons-react";

const iconClass = "h-full w-full";

export function FloatingDockDemo() {
  const { theme, toggle } = useTheme();

  const links = [
    {
      title: "Home",
      icon: <IconHome className={iconClass} style={{ color: "var(--p-muted)" }} />,
      href: "#",
    },
    {
      title: "GitHub",
      icon: <IconBrandGithub className={iconClass} style={{ color: "var(--p-muted)" }} />,
      href: "https://github.com/Anas-Altaf",
    },
    {
      title: "LinkedIn",
      icon: <IconBrandLinkedin className={iconClass} style={{ color: "var(--p-muted)" }} />,
      href: "https://www.linkedin.com/in/anasaltaf",
    },
    {
      title: "Email",
      icon: <IconBrandGmail className={iconClass} style={{ color: "var(--p-muted)" }} />,
      href: "mailto:anasaltaf35@gmail.com",
    },
    {
      title: "X",
      icon: <IconBrandX className={iconClass} style={{ color: "var(--p-muted)" }} />,
      href: "https://twitter.com/anas0altaf",
    },
    {
      title: "Website",
      icon: <IconWorld className={iconClass} style={{ color: "var(--p-muted)" }} />,
      href: "https://anasaltaf.dev",
    },
    {
      title: theme === "dark" ? "Light Mode" : "Dark Mode",
      icon:
        theme === "dark" ? (
          <IconSun className={iconClass} style={{ color: "var(--p-primary)" }} />
        ) : (
          <IconMoon className={iconClass} style={{ color: "var(--p-primary)" }} />
        ),
      href: "#",
      onClick: toggle,
    },
  ];

  return (
    <div className="fixed z-50 bottom-5 left-0 right-0 sm:left-1/2 sm:transform sm:-translate-x-1/2 sm:right-auto w-fit sm:mx-auto mx-0 ml-10">
      <FloatingDock items={links} />
    </div>
  );
}
