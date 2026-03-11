"use client";

import { Briefcase, Home, MessageCircleMore, User } from "lucide-react";

import { NavBar } from "@/components/ui/tubelight-navbar";

export function NavBarDemo() {
  const navItems = [
    { name: "Menu", url: "#inicio", icon: Home },
    { name: "About", url: "#about", icon: User },
    { name: "Projects", url: "#projetos", icon: Briefcase },
    { name: "Connect", url: "#contato", icon: MessageCircleMore },
  ];

  return <NavBar items={navItems} />;
}
