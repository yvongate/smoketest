"use client";

import React, { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  CheckCircle,
  Globe,
  Zap,
  Facebook,
  Twitter,
  Youtube,
  Menu,
  X,
  Instagram,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import { sora } from "./fonts";
import Header from "@/components/header";

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await fetch("/api", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email }),
    });
    if (response.ok) {
      setSubmitted(true);
    } else {
      setIsError(true);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Head>
        <meta property="og:title" content="Infrench" />
        <meta
          property="og:description"
          content="Infrench Un site Pour generer les sous-titres Grâce a l'IA pour vos viéos."
        />
        <meta property="og:image" content="/logo.jpg" />
      </Head>
      <Header />
      <main className="flex-1 pt-16">
        <section
          className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-cover bg-center"
          style={{ backgroundImage: 'url("/banner.jpg")' }}
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1
                  className={`text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl text-white ${sora.className} `}
                >
                  Offrir aux étudiants un accès aux contenus en anglais à
                  travers des sous-titres en français
                </h1>
                <p className="mx-auto max-w-[800px] text-zinc-200 md:text-xl">
                  Nous exploitons l'intelligence artificielle pour permettre aux
                  étudiants d'accéder facilement aux contenus en anglais, en
                  sous-titrant en français afin de lever la barriere de la
                  langue dans leur apprentissage
                </p>
              </div>
              <div className="w-full max-w-sm space-y-2">
                <a
                  href="#signup"
                  className="inline-flex h-10 items-center justify-center rounded-md bg-white px-8 text-sm font-medium text-primary shadow transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-300 disabled:pointer-events-none disabled:opacity-50"
                >
                  Rejoignez la liste d'attente
                </a>
              </div>
            </div>
          </div>
        </section>
        <section
          id="signup"
          className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-blue-100 to-indigo-800"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h2
                  className={`text-3xl font-bold tracking-tighter sm:text-5xl text-white`}
                >
                  Plus aucune excuse pour ne pas apprendre
                </h2>
                <p className="mx-auto max-w-[600px] text-gray-200 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Soyez parmi les premiers à essayer notre outil !
                </p>
              </div>
              <div className="w-full max-w-sm space-y-2">
                {!submitted ? (
                  <form
                    onSubmit={(e: React.FormEvent) => {
                      startTransition(() => handleSubmit(e));
                    }}
                    className="flex flex-col space-y-4"
                  >
                    <Input
                      type="text"
                      className="bg-white"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Votre Nom"
                    />
                    <Input
                      type="email"
                      className="bg-white"
                      placeholder="Votre adresse email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <Button type="submit">
                      {isPending ? "...." : "S'inscrire"}{" "}
                    </Button>
                  </form>
                ) : (
                  <div className="text-green-800 font-medium">
                    Merci votre soutien !
                  </div>
                )}
                {isError && (
                  <div className="text-red-800 font-medium">
                    Une erreur est survenue
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
        <section id="stat" className="py-16 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-2xl gap-2">
                <h2 className="text-5xl font-bold tracking-tighter text-blue-600 sm:text-4xl md:text-5xl lg:text-6xl/none">
                  +65%
                </h2>
                <p className="text-gray-600 text-xl">
                  Il s'agit du pourcentage des ressources pédagogiques en ligne
                  disponibles uniquement en anglais. De nombreux étudiants
                  francophones n'ont pas accès à ces ressources en raison de la
                  barrière linguistique. Conçu pour répondre à ce besoin,
                  Infrench est la solution . Sous-titrant les contenus
                  anglophones en français, permettant ainsi aux étudiants
                  d'accéder plus facilement à ces ressources sans obstacle
                  linguistique.
                </p>
              </div>
              <Image
                alt="Afrique"
                src="/afrique.jpg"
                width={400}
                height={600}
                className="rounded-full"
              />
            </div>
          </div>
        </section>

        <section
          id="features"
          className="w-full py-12 md:py-24 lg:py-32 bg-white"
        >
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-center mb-12">
              Fonctionnalités principales
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-lg shadow-md">
                <Globe className="h-12 w-12 mb-4 text-blue-600" />
                <h3 className="text-xl font-bold mb-2">Traduction précise</h3>
                <p className="text-gray-600">
                  Utilise une IA avancée pour des traductions de haute qualité
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-lg shadow-md">
                <Zap className="h-12 w-12 mb-4 text-blue-600" />
                <h3 className="text-xl font-bold mb-2">Rapide et efficace</h3>
                <p className="text-gray-600">
                  Sous-titrez vos vidéos en un temps record
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-lg shadow-md">
                <CheckCircle className="h-12 w-12 mb-4 text-blue-600" />
                <h3 className="text-xl font-bold mb-2">Facile à utiliser</h3>
                <p className="text-gray-600">Interface intuitive</p>
              </div>
            </div>
          </div>
        </section>
        <section
          id="demo"
          className="w-full py-12 md:py-24 lg:py-32 bg-gray-100"
        >
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-center mb-12">
              Presentation Infrench
            </h2>
            <div className="flex justify-center">
              <div className="w-full max-w-3xl aspect-video rounded-xl overflow-hidden shadow-xl">
                <video autoPlay controls playsInline>
                  <source src="/demo.mp4" />
                </video>
              </div>
            </div>
          </div>
        </section>
        <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-white">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-center mb-12">
              Questions fréquentes
            </h2>
            <Accordion
              type="single"
              collapsible
              className="w-full max-w-3xl mx-auto"
            >
              <AccordionItem value="item-1">
                <AccordionTrigger>Quand sera lancé Infrench ?</AccordionTrigger>
                <AccordionContent>
                  Nous prévoyons de lancer notre Infrench dans les prochains
                  mois. Les inscrits à la liste d'attente seront les premiers
                  informés de la date exacte.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>
                  Infrench sera-t-il gratuit ?
                </AccordionTrigger>
                <AccordionContent>
                  Nous proposerons une version d'essai gratuite pour les
                  premiers utilisateurs.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>
                  Quels formats de vidéo seront supportés ?
                </AccordionTrigger>
                <AccordionContent>
                  Notre outil supportera les vidéos de format MP4
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>
      <footer className="bg-gray-900 text-white py-12">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">À propos</h3>
              <p className="text-sm text-gray-400">
                Nous utilisons l'IA pour rendre les contenus anglophones
                compréhensibles et accessibles à tous.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Suivez-nous</h3>
              <div className="flex space-x-4">
                <a
                  href="https://www.instagram.com/infrenchapp/?hl=fr"
                  className="text-gray-400 hover:text-white"
                >
                  <Instagram className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-xs text-gray-400">
              © 2024 Infrench. Tous droits réservés.
            </p>
            <nav className="flex gap-4 sm:gap-6 mt-4 sm:mt-0">
              <Link
                className="text-xs text-gray-400 hover:text-white"
                href="/privacy"
              >
                Politique de confidentialité
              </Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
