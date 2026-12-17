"use client";

import { Briefcase, Compass, Cpu, GraduationCap, ShieldCheck } from "lucide-react";
import { education, experience } from "@/config/site";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export default function About() {
  const currentRole = experience[0];

  return (
    <section id="about" className="section-shell">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="01 // About Me"
          title="Engineering Trust Through Blockchain Technology."
          subtitle="Connecting deterministic Solidity smart contracts with maintainable full-stack Web3 interfaces."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Narrative (no duplicated portrait) */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <div className="space-y-5 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                <p className="text-[var(--text-primary)] text-lg sm:text-xl font-medium leading-relaxed">
                  I am Shahzaib Sarwar, a Full-Stack Blockchain Developer building
                  secure decentralized applications, smart contracts, and modern
                  Web3 platforms.
                </p>
                <p>
                  My blockchain specialization covers Solidity smart contract
                  development, Ethereum and EVM architectures, ERC-20 and ERC-721
                  token standards, staking and reward mechanisms, decentralized
                  voting, and NFT auction systems tested with Hardhat and
                  deployed on Sepolia testnet.
                </p>
                <p>
                  On the full-stack side, I connect smart contracts to responsive
                  React.js, Next.js, and Tailwind CSS interfaces using Ethers.js,
                  Web3.js, Wagmi, Viem, and MetaMask alongside Node.js and
                  Express.js backend services.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[var(--border-subtle)]">
                <div className="space-y-2">
                  <div
                    className="inline-flex items-center gap-2"
                    style={{ color: "var(--accent)" }}
                  >
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono-label text-xs uppercase tracking-wider">
                      Engineering Philosophy
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Understand problems at the architectural level first—writing
                    clean, gas-conscious contracts and predictable interfaces that
                    prioritize security and maintainability.
                  </p>
                </div>

                <div className="space-y-2">
                  <div
                    className="inline-flex items-center gap-2"
                    style={{ color: "var(--accent)" }}
                  >
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono-label text-xs uppercase tracking-wider">
                      Career Focus
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Delivering dependable decentralized products for Web3
                    startups, software houses, and international clients.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Executive Dossier */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="surface-card rounded-2xl p-6 sm:p-7 divide-y divide-[var(--border-subtle)]">
              <div className="pb-5">
                <div
                  className="flex items-center gap-2.5 mb-2.5"
                  style={{ color: "var(--accent)" }}
                >
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono-label text-xs uppercase tracking-wider">
                    Current Position
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  {currentRole.role}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                  {currentRole.company} — {currentRole.location}
                </p>
                <p
                  className="font-mono-label text-xs mt-2"
                  style={{ color: "var(--accent)" }}
                >
                  {currentRole.period}
                </p>
              </div>

              <div className="py-5">
                <div
                  className="flex items-center gap-2.5 mb-2.5"
                  style={{ color: "var(--accent)" }}
                >
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono-label text-xs uppercase tracking-wider">
                    Education Highlight
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  {education.degree}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                  {education.institution}
                </p>
                <p className="font-mono-label text-xs text-[var(--text-secondary)] mt-2">
                  {education.period} • CGPA: {education.cgpa}
                </p>
              </div>

              <div className="pt-5">
                <div
                  className="flex items-center gap-2.5 mb-2.5"
                  style={{ color: "var(--accent)" }}
                >
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono-label text-xs uppercase tracking-wider">
                    Core Capabilities
                  </span>
                </div>
                <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                  <li>• Solidity Smart Contracts &amp; Hardhat Testing</li>
                  <li>• ERC-20, ERC-721 &amp; Staking Mechanisms</li>
                  <li>• React.js, Next.js, Node.js &amp; Ethers.js Integration</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
