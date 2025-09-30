import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Check, Download, BookOpen, MonitorSmartphone, Timer, Globe, FileQuestion, Play, Star } from "lucide-react";
import { motion } from "framer-motion";

// ✅ EDIT THESE LINKS / TEXTS
const DOWNLOAD_LINK = "#"; // e.g., https://your-site.com/Cambridge-IELTS-20-Academic.pdf
const START_PRACTICE_LINK = "#"; // e.g., link to your CBT app / test runner
const AUDIO_ZIP_LINK = "#"; // e.g., listening audios zip

export default function IELTSCambridge20Page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-600" />
            <span className="font-semibold">Cambridge IELTS 20 – Academic</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#inside" className="hover:text-blue-700">What’s inside</a>
            <a href="#cbt" className="hover:text-blue-700">CBT Features</a>
            <a href="#contents" className="hover:text-blue-700">Contents</a>
            <a href="#faq" className="hover:text-blue-700">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="rounded-2xl">
              <a href={START_PRACTICE_LINK}>
                <Play className="w-4 h-4 mr-2" /> Start Practice
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1 initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.5}} className="text-3xl md:text-5xl font-extrabold leading-tight">
              Cambridge IELTS 20 — Academic (Computer‑Based)
            </motion.h1>
            <p className="mt-4 text-slate-600 text-lg">
              Four authentic practice tests from Cambridge, adapted for a smooth, exam‑style computer‑based experience. Includes audio, answer keys, sample answers, and band descriptors.
            </p>
            <div className="mt-4 flex items-center gap-1 text-amber-500">
              {[...Array(5)].map((_, i) => (<Star key={i} className="w-4 h-4 fill-current" />))}
              <span className="ml-2 text-slate-500 text-sm">Trusted by learners worldwide</span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild className="rounded-2xl">
                <a href={DOWNLOAD_LINK}>
                  <Download className="w-4 h-4 mr-2" /> Download PDF
                </a>
              </Button>
              <Button size="lg" variant="secondary" asChild className="rounded-2xl">
                <a href={START_PRACTICE_LINK}>
                  <MonitorSmartphone className="w-4 h-4 mr-2" /> Start CBT Practice
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="rounded-2xl">
                <a href={AUDIO_ZIP_LINK}>
                  <Download className="w-4 h-4 mr-2" /> Listening Audio (ZIP)
                </a>
              </Button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge variant="secondary">Academic Module</Badge>
              <Badge variant="secondary">4 Full Tests</Badge>
              <Badge variant="secondary">Computer‑based UI</Badge>
              <Badge variant="secondary">Answer Keys + Explanations</Badge>
            </div>
          </div>

          <Card className="rounded-2xl shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" /> Preview — Test 1 (Reading)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-slate-600">
                Sample passage (Section 1) — Skim the text and try questions 1–4. In the real CBT mode, you can flag, review, and navigate quickly.
              </p>
              <div className="p-4 rounded-xl border bg-slate-50 text-sm leading-relaxed max-h-56 overflow-auto">
                <p className="font-semibold">The Rise of Urban Rooftop Farming</p>
                <p className="mt-2">In recent years, cities around the world have witnessed a surge in rooftop agriculture...</p>
              </div>
              <div className="grid gap-3">
                {[1,2,3,4].map((n)=> (
                  <label key={n} className="flex items-center gap-3 p-3 rounded-xl border hover:bg-slate-50 cursor-pointer">
                    <input type="radio" name="q1" className="accent-blue-600" />
                    <span className="text-sm">Q{n}. The passage suggests that rooftop farms primarily help with…</span>
                  </label>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full rounded-2xl">
                <a href={START_PRACTICE_LINK}><Play className="w-4 h-4 mr-2"/>Try Full CBT Demo</a>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* WHAT'S INSIDE */}
      <section id="inside" className="py-12 md:py-20 border-t bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold">What’s inside</h2>
          <p className="mt-2 text-slate-600">All materials aligned with the Cambridge IELTS 20 Academic book, optimized for modern, exam‑style practice.</p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {title:"4 Full Tests", desc:"Complete Listening, Reading, Writing, and Speaking (with scripts/prompts).", icon: FileQuestion},
              {title:"Answer Keys & Explanations", desc:"Detailed keys with short rationales and model answers.", icon: Check},
              {title:"Listening Audio", desc:"High‑quality MP3s with downloadable ZIP and in‑app player.", icon: Play},
              {title:"Band Descriptors", desc:"Official‑style descriptors to self‑assess Writing & Speaking.", icon: Globe},
              {title:"CBT Interface", desc:"Flag & Review, question palette, section timers, and auto‑submit.", icon: MonitorSmartphone},
              {title:"Timing Tools", desc:"Realistic timed / untimed practice with pause & resume.", icon: Timer},
            ].map((f, i)=> (
              <Card key={i} className="rounded-2xl">
                <CardHeader className="flex flex-row items-center gap-3">
                  <f.icon className="w-5 h-5" />
                  <CardTitle className="text-lg">{f.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CBT FEATURES */}
      <section id="cbt" className="py-12 md:py-20 bg-slate-50 border-t">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold">Computer‑Based Test (CBT) Experience</h2>
          <p className="mt-2 text-slate-600">Practice in a modern interface closely mirroring official IELTS on‑screen tests.</p>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>Exam‑style Navigation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-slate-700">
                <Feature text="Question palette with flag & review" />
                <Feature text="Auto‑save answers and section progress" />
                <Feature text="Keyboard‑friendly for Writing tasks" />
                <Feature text="Audio player with markers for Listening" />
              </CardContent>
            </Card>
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>Timing & Scoring</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-slate-700">
                <Feature text="Timed / Untimed modes" />
                <Feature text="Automatic raw‑score to band conversion (LR)" />
                <Feature text="Model answers for Writing (Task 1 & 2)" />
                <Feature text="Speaking prompts & cue‑cards" />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CONTENTS */}
      <section id="contents" className="py-12 md:py-20 border-t bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold">Contents</h2>
          <p className="mt-2 text-slate-600">Each full test includes: Listening (4 sections), Academic Reading (3 passages), Academic Writing (Task 1 & Task 2), and Speaking (Parts 1–3).</p>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {[1,2,3,4].map((t) => (
              <Card key={t} className="rounded-2xl">
                <CardHeader>
                  <CardTitle>Test {t}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-700 space-y-1">
                  <li>Listening — 30 minutes (+10 min transfer if paper‑based)</li>
                  <li>Reading — 60 minutes, 40 questions</li>
                  <li>Writing — 60 minutes (Task 1 & 2)</li>
                  <li>Speaking — 11–14 minutes (Interview style)</li>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="rounded-2xl" asChild>
                    <a href={START_PRACTICE_LINK}>Open in CBT</a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-12 md:py-20 bg-slate-50 border-t">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="mt-6">
            <AccordionItem value="q1">
              <AccordionTrigger>Is this the official Cambridge book?</AccordionTrigger>
              <AccordionContent>
                This page is a course/test interface inspired by the Cambridge IELTS 20 Academic book for practice. Please purchase the official book to support the publisher.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q2">
              <AccordionTrigger>What’s different in the computer‑based version?</AccordionTrigger>
              <AccordionContent>
                The content is the same, but the delivery is optimized for on‑screen practice: timers, palette, review flags, and on‑screen typing for Writing.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q3">
              <AccordionTrigger>Can I download the listening audio?</AccordionTrigger>
              <AccordionContent>
                Yes. Use the “Listening Audio (ZIP)” button above to download all tracks for offline practice.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q4">
              <AccordionTrigger>Is there an answer key and band conversion?</AccordionTrigger>
              <AccordionContent>
                Yes. Listening/Reading keys are included with raw‑score to band guidance. Writing/Speaking have model answers and descriptors for self‑checking.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6 text-sm text-slate-600">
          <div>
            <p className="font-semibold text-slate-800">About this page</p>
            <p className="mt-2">Designed for students preparing for IELTS Academic using the Cambridge IELTS 20 book, adapted for a modern CBT‑style experience.</p>
          </div>
          <div>
            <p className="font-semibold text-slate-800">Quick Links</p>
            <ul className="mt-2 space-y-2">
              <li><a className="hover:text-blue-700" href="#inside">What’s inside</a></li>
              <li><a className="hover:text-blue-700" href="#cbt">CBT Features</a></li>
              <li><a className="hover:text-blue-700" href="#contents">Contents</a></li>
              <li><a className="hover:text-blue-700" href="#faq">FAQ</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-slate-800">Contact</p>
            <p className="mt-2">Email: hello@example.com<br/>Phone/WhatsApp: +94 7X XXX XXXX</p>
          </div>
        </div>
        <div className="text-center text-xs text-slate-500 pb-6">© {new Date().getFullYear()} Your Institute • Built with ❤️</div>
      </footer>
    </div>
  );
}

function Feature({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-2">
      <Check className="w-4 h-4 mt-1" />
      <span>{text}</span>
    </div>
  );
}
