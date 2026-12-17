import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata = {
  title: "Projects & Case Studies | Shahzaib Sarwar",
  description:
    "Explore Web3 and Solidity smart contract case studies by Shahzaib Sarwar: Aetheron Airdrop, International Voting System, CyberDice, and NFT Marketplace.",
};

export default function ProjectsIndexPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1 pt-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-mono-label text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
