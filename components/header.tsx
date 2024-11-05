"use client";

import React from "react";
import Image from "next/image";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center fixed w-full bg-white z-50 shadow-md">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <Image
            src="/logo.jpg"
            width={30}
            height={30}
            className="rounded-md"
            alt="Logo Infrench"
          />
          <span className="text-xl font-bold">INFRENCH</span>
        </div>
        <nav
          className={`${
            isMenuOpen ? "flex" : "hidden"
          } flex-col absolute top-16 left-0 w-full bg-white p-4 lg:static lg:flex lg:flex-row lg:w-auto lg:space-x-6 lg:p-0`}
        >
          <a
            href="#features"
            className="text-sm font-medium hover:text-primary py-2"
            onClick={toggleMenu}
          >
            Fonctionnalités
          </a>
          <a
            href="#demo"
            className="text-sm font-medium hover:text-primary py-2"
            onClick={toggleMenu}
          >
            Démo
          </a>
          <a
            href="#signup"
            className="text-sm font-medium hover:text-primary py-2"
            onClick={toggleMenu}
          >
            S'inscrire
          </a>
          <a
            href="#faq"
            className="text-sm font-medium hover:text-primary py-2"
            onClick={toggleMenu}
          >
            FAQ
          </a>
        </nav>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={toggleMenu}
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </Button>
      </div>
    </header>
  );
}
