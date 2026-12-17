/**
 * Central portfolio configuration — Shahzaib Sarwar
 */

export const siteConfig = {
  brand: "SHAHZAIB SARWAR",
  name: "Shahzaib Sarwar",
  role: "Full-Stack Blockchain Developer | Solidity & Web3 Engineer",
  headline: "Building Secure Blockchain Solutions for the Decentralized Future.",
  positioning:
    "I build secure Solidity smart contracts, decentralized applications, Ethereum-based protocols, and modern full-stack Web3 experiences.",
  availability: "AVAILABLE FOR WEB3 & FULL-STACK OPPORTUNITIES",
  location: "Pakistan",
  resumeUrl: "/files/Shahzaib-Sarwar-CV.pdf",
  resumeFilename: "Shahzaib-Sarwar-CV.pdf",
  portraitUrl: "/images/profile.png",
  links: {
    github: "https://github.com/00000-collab",
    linkedin: "https://linkedin.com/in/shahzaib-s-702a962ab",
    fiverr: process.env.NEXT_PUBLIC_FIVERR_URL || "https://www.fiverr.com/s/gvN8eKY",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "shahzaibsarwar598@gmail.com",
    phone: "+923060658708",
  },
};

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Expertise", href: "/#skills" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];

export const heroTechIndicators = [
  "Solidity",
  "Ethereum",
  "React.js",
  "Next.js",
  "Hardhat",
  "Ethers.js",
];

export const verifiedMetrics = [
  {
    id: "projects",
    numericValue: 4,
    suffix: "",
    label: "Verified Web3 Projects",
    detail: "Open-source on GitHub",
  },
  {
    id: "tech",
    numericValue: 19,
    suffix: "+",
    label: "Core Technologies",
    detail: "Solidity, EVM & Full-Stack",
  },
  {
    id: "role",
    displayValue: "TelGates LLC",
    label: "Current Professional Role",
    detail: "Blockchain Developer (Jan 2026–Present)",
  },
  {
    id: "education",
    displayValue: "3.43 CGPA",
    label: "BS Computer Science",
    detail: "University of Education (2022–2026)",
  },
];

export const education = {
  degree: "BS Computer Science",
  institution: "University of Education, Vehari Campus",
  period: "2022–2026",
  cgpa: "3.43",
};

export const certifications = [
  {
    id: "althash-web3",
    title: "Blockchain Engineer",
    institution: "Althash University Chicago",
    location: "Michigan Ave Suite, United States",
    dates: "05/10/2026 – 05/12/2026",
    level: "EQF Level 7 (CV)",
    verificationNote:
      "Dates and institution verified from uploaded CV; certificate ID and verification URL not listed on CV.",
    focus:
      "Blockchain & DApp development, Solidity smart contracts, Ethereum & EVM, ERC-20/ERC-721 standards, Hardhat, Ethers.js, and Sepolia testnet deployment.",
  },
];

export const experience = [
  {
    id: "telgates",
    role: "Blockchain Developer",
    company: "TelGates LLC",
    location: "Islamabad, Pakistan",
    period: "January 2026 – Present",
    status: "Current Role",
    focusAreas: [
      "Developed blockchain-based applications and decentralized solutions using Solidity, Ethereum, and Web3 technologies.",
      "Designed, implemented, tested, and deployed smart contracts using Hardhat and Remix IDE on Ethereum Sepolia Testnet.",
      "Built ERC-20 and ERC-721 smart contracts covering token transfers, minting, burning, approvals, and staking functionality.",
      "Integrated smart contracts with React.js applications using Ethers.js, MetaMask wallet connectivity, and transaction handling.",
      "Developed responsive frontend interfaces with React.js, JavaScript, and Tailwind CSS alongside Node.js and Express.js backend APIs.",
      "Debugged, tested, and maintained application functionality and source code using Git and GitHub.",
    ],
  },
];

export const skillCategories = [
  {
    id: "blockchain",
    label: "Blockchain Development",
    subtitle: "Decentralized protocols, EVM networks, and token standards",
    items: [
      {
        name: "Ethereum",
        category: "Network",
        description: "EVM-compatible decentralized execution, gas mechanics, and Sepolia testnet workflows.",
      },
      {
        name: "ERC-20",
        category: "Token Standard",
        description: "Fungible token contracts with minting, burning, approvals, and airdrop distribution.",
      },
      {
        name: "ERC-721",
        category: "NFT Standard",
        description: "Non-fungible asset ownership, minting, and on-chain auction lifecycle contracts.",
      },
      {
        name: "Decentralized Applications",
        category: "Architecture",
        description: "End-to-end dApps uniting on-chain state machines with responsive web clients.",
      },
    ],
  },
  {
    id: "smart-contracts",
    label: "Smart Contracts",
    subtitle: "Deterministic Solidity logic and on-chain security patterns",
    items: [
      {
        name: "Solidity",
        category: "Language",
        description: "Modular 0.8.x smart contracts with role-based access control and custom errors.",
      },
      {
        name: "Smart Contracts",
        category: "Core",
        description: "Auctions, decentralized governance voting, staking pools, and game settlement.",
      },
      {
        name: "OpenZeppelin",
        category: "Security",
        description: "Audited standard primitives for ERC tokens, ownership, and reentrancy guards.",
      },
      {
        name: "Hardhat",
        category: "Testing",
        description: "Local EVM simulation, automated unit tests, and contract deployment scripts.",
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend Development",
    subtitle: "Modern, accessible interfaces and interactive 3D experiences",
    items: [
      {
        name: "React.js",
        category: "Library",
        description: "Component-driven Web3 dashboards, wallet modals, and live transaction state.",
      },
      {
        name: "Next.js",
        category: "Framework",
        description: "App Router architecture, SSR/static optimization, and full-stack API routes.",
      },
      {
        name: "JavaScript",
        category: "Language",
        description: "Modern ES6+ application logic, async RPC flows, and clean state management.",
      },
      {
        name: "Tailwind CSS",
        category: "Styling",
        description: "Tokenized responsive design systems across desktop, tablet, and mobile.",
      },
    ],
  },
  {
    id: "web3",
    label: "Web3 Integration",
    subtitle: "Wallet connectivity, RPC providers, and contract bindings",
    items: [
      {
        name: "Ethers.js",
        category: "SDK",
        description: "Contract ABI bindings, provider/signer management, and transaction receipts.",
      },
      {
        name: "Web3.js",
        category: "SDK",
        description: "EVM JSON-RPC interaction, event listeners, and account state synchronization.",
      },
      {
        name: "Wagmi",
        category: "React Hooks",
        description: "Declarative wallet connection, chain switching, and contract read/write hooks.",
      },
      {
        name: "Viem",
        category: "RPC Client",
        description: "Lightweight low-level EVM encoding, ABI parsing, and deterministic RPC calls.",
      },
      {
        name: "MetaMask",
        category: "Wallet",
        description: "Browser wallet onboarding, network detection, and user signature flows.",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend Development",
    subtitle: "REST APIs and off-chain blockchain service coordination",
    items: [
      {
        name: "Node.js",
        category: "Runtime",
        description: "Server-side JavaScript services coordinating off-chain logic and Web3 APIs.",
      },
      {
        name: "Express.js",
        category: "Framework",
        description: "Structured REST API endpoints for airdrop management and dApp backends.",
      },
    ],
  },
  {
    id: "tools",
    label: "Development Tools",
    subtitle: "Version control, IDEs, and contract debugging workflow",
    items: [
      {
        name: "Git",
        category: "VCS",
        description: "Branching, clean commit history, and collaborative source management.",
      },
      {
        name: "GitHub",
        category: "Platform",
        description: "Open-source repositories, project documentation, and code hosting.",
      },
      {
        name: "Hardhat",
        category: "Suite",
        description: "Contract compilation, local node testing, and Sepolia deployment pipelines.",
      },
    ],
  },
];

export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "tokens", label: "Tokens & DeFi" },
  { id: "governance", label: "Governance" },
  { id: "gaming", label: "3D & Gaming" },
  { id: "nft", label: "NFTs" },
];

export const projects = [
  {
    id: "aetheron-airdrop",
    number: "01",
    title: "Aetheron Airdrop",
    category: "Token Distribution Platform",
    filterCategory: "tokens",
    overview:
      "An Ethereum-based ERC-20 token distribution platform built to manage token allocations, wallet-based claims, approvals, and airdrop administration.",
    problem:
      "Token launches and community distributions require a reliable, transparent mechanism to manage ERC-20 allocations, user claims, and token lifecycle operations without error-prone manual transfers.",
    solution:
      "Built a full-stack Ethereum airdrop platform uniting Solidity smart contracts (ShahzaibToken, Airdrop, AirdropDistributor) with a Node.js/Express.js API layer and a React.js + Vite frontend connected via Ethers.js and MetaMask.",
    features: [
      "ERC-20 token management supporting minting, burning, approvals, and transfers.",
      "On-chain airdrop distribution and wallet-connected claim workflows.",
      "MetaMask wallet integration and live transaction status handling in React.js + Vite.",
      "Backend REST APIs built with Node.js and Express.js for off-chain coordination.",
    ],
    architectureWorkflow: [
      "User connects MetaMask wallet on the React.js + Vite client.",
      "Frontend queries eligibility and token balances via Ethers.js and the Express.js API.",
      "Claim and approval transactions are signed by the user and executed against Airdrop / AirdropDistributor contracts.",
      "On-chain events confirm distribution and update UI state.",
    ],
    techByLayer: {
      smartContract: ["Solidity", "Ethereum", "ERC-20", "Hardhat"],
      frontend: ["React.js", "Vite", "Ethers.js", "MetaMask"],
      backend: ["Node.js", "Express.js"],
    },
    smartContractDetails: [
      "Repository contracts: ShahzaibToken.sol, Airdrop.sol, and AirdropDistributor.sol under hardhat/contracts/.",
      "Implements ERC-20 token standard operations (transfer, approve, mint, burn) alongside controlled distribution logic.",
    ],
    securityConsiderations: [
      "Role/owner restrictions on administrative minting, burning, and distribution configuration.",
      "Allowance and balance checks prior to token transfer execution.",
    ],
    contribution:
      "Developed the ERC-20 and airdrop smart contracts, Node.js/Express.js backend APIs, and Ethers.js + MetaMask frontend integration.",
    tech: [
      "Solidity",
      "Ethereum",
      "React.js",
      "Vite",
      "Node.js",
      "Express.js",
      "Ethers.js",
      "Hardhat",
    ],
    githubUrl: "https://github.com/00000-collab/Aetheron-Airdrop",
    liveUrl: "https://aetheron-airdrop.vercel.app",
  },
  {
    id: "international-voting-system",
    number: "02",
    title: "International Voting System",
    category: "Decentralized Governance",
    filterCategory: "governance",
    overview:
      "A decentralized election and governance platform engineered to enforce verified voter participation, candidate management, and tamper-resistant ballot tallying on Ethereum.",
    problem:
      "Conventional voting processes lack transparent public auditability and rely on centralized administrators to enforce voter eligibility and election timelines.",
    solution:
      "Designed a Solidity-based decentralized voting system with role-based permissions for administrators and verifiers, anti-fraud voter verification, election time-window management, and one-vote-per-registered-voter enforcement.",
    features: [
      "Candidate registration and structured election lifecycle management.",
      "Role-based access control separating election administrators and voter verifiers.",
      "One-vote-per-registered-voter enforcement and election time extension controls.",
      "Transparent on-chain vote tallying integrated with React.js, Tailwind CSS, and Ethers.js.",
    ],
    architectureWorkflow: [
      "Administrators configure election parameters, candidates, and voting windows.",
      "Verifiers validate eligible voters using the anti-fraud verification interface.",
      "Verified voters connect MetaMask and cast a single immutable ballot on-chain.",
      "Smart contract enforces eligibility and time bounds before recording the vote.",
    ],
    techByLayer: {
      smartContract: ["Solidity", "Ethereum", "Hardhat"],
      frontend: ["React.js", "Tailwind CSS", "Ethers.js", "MetaMask"],
      backend: ["On-Chain State"],
    },
    smartContractDetails: [
      "Enforces strict role-based modifiers for admin and verifier actions.",
      "Tracks voter registration status and prevents duplicate voting per election.",
    ],
    securityConsiderations: [
      "Strict separation of duties between election admins, verifiers, and voters.",
      "Time-bound voting windows with controlled admin time-extension capability.",
    ],
    contribution:
      "Authored the election management smart contracts, Hardhat test workflows, and the React.js + Tailwind CSS admin, verifier, and voter interfaces.",
    tech: [
      "Solidity",
      "Ethereum",
      "React.js",
      "Ethers.js",
      "Hardhat",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/00000-collab/International-Voting-System",
    liveUrl: "https://international-voting-system.vercel.app/",
  },
  {
    id: "cyberdice",
    number: "03",
    title: "CyberDice",
    category: "3D On-Chain Gaming",
    filterCategory: "gaming",
    overview:
      "An interactive multiplayer dice application combining Solidity smart contract game logic with real-time 3D dice visuals in Three.js and React Three Fiber.",
    problem:
      "Blockchain games often pair on-chain settlement with static 2D interfaces that lack engaging visual feedback during multiplayer rounds.",
    solution:
      "Combined Solidity smart contracts for game state and payout handling with an interactive 3D React.js frontend built using Three.js and React Three Fiber, complete with player history and leaderboard views.",
    features: [
      "On-chain multiplayer dice game state and settlement logic in Solidity.",
      "Interactive 3D dice animations rendered with Three.js and React Three Fiber.",
      "Player history tracking, leaderboard, and multiplayer game interfaces.",
    ],
    architectureWorkflow: [
      "Players connect wallets and initiate or join a dice round in React.js.",
      "Smart contract records round state and settles outcomes on-chain.",
      "Three.js and React Three Fiber animate the 3D dice roll synchronized with game state.",
      "Player history and leaderboard update from contract events.",
    ],
    techByLayer: {
      smartContract: ["Solidity", "Ethereum"],
      frontend: ["React.js", "Three.js", "React Three Fiber", "JavaScript"],
      backend: ["On-Chain Game State"],
    },
    smartContractDetails: [
      "Handles multiplayer game-state transitions and automated payout logic.",
    ],
    securityConsiderations: [
      "Deterministic game-state validation and controlled payout execution in Solidity.",
    ],
    contribution:
      "Worked on blockchain game logic, Three.js / React Three Fiber 3D dice animations, and multiplayer React.js UI integration.",
    tech: [
      "React.js",
      "Three.js",
      "React Three Fiber",
      "JavaScript",
      "Solidity",
    ],
    githubUrl: "https://github.com/00000-collab/CyberDice",
    liveUrl: "https://cyberdice-frontend-uz4p.vercel.app/",
  },
  {
    id: "nft-marketplace",
    number: "04",
    title: "NFT Marketplace",
    category: "ERC-721 Auction Exchange",
    filterCategory: "nft",
    overview:
      "An Ethereum-based decentralized NFT trading and auction marketplace supporting ERC-721 minting, ownership transfers, ETH-based auctions, auction extensions, and marketplace fee management.",
    problem:
      "Digital asset marketplaces require trustless escrow for NFTs and ETH bids, fair auction closing rules, and automated fee settlement without a centralized custodian.",
    solution:
      "Engineered ERC-721 and auction smart contracts using Solidity and OpenZeppelin, tested with Hardhat, and integrated with a React.js frontend via Ethers.js and MetaMask.",
    features: [
      "ERC-721 NFT minting, ownership tracking, and marketplace listing.",
      "ETH-based auction bidding with automatic auction time extensions.",
      "Automated marketplace fee calculation and escrow settlement.",
      "MetaMask wallet connectivity and transaction feedback in React.js.",
    ],
    architectureWorkflow: [
      "Creators mint ERC-721 tokens and approve the marketplace contract.",
      "Sellers list NFTs for timed ETH auctions; bidders submit bids escrowed on-chain.",
      "Late bids trigger auction extension rules; highest bidder claims NFT upon settlement.",
      "Marketplace fees and seller proceeds are distributed automatically.",
    ],
    techByLayer: {
      smartContract: ["Solidity", "ERC-721", "OpenZeppelin", "Hardhat"],
      frontend: ["React.js", "Ethers.js", "MetaMask"],
      backend: ["On-Chain Escrow"],
    },
    smartContractDetails: [
      "Implements ERC-721 standard with OpenZeppelin primitives.",
      "Supports bidding, refund/withdrawal patterns, auction extensions, and fee splits.",
    ],
    securityConsiderations: [
      "Escrow handling for ETH bids and safe transfer checks for ERC-721 tokens.",
      "Validated against edge cases using Hardhat test suites.",
    ],
    contribution:
      "Built the ERC-721 and auction smart contracts with Hardhat and integrated wallet connectivity and bidding workflows in React.js via Ethers.js.",
    tech: [
      "Solidity",
      "ERC-721",
      "React.js",
      "Ethers.js",
      "Hardhat",
    ],
    githubUrl: "https://github.com/00000-collab/NFT-Marketplace",
    liveUrl: "https://nft-marketplace-omega-lyart.vercel.app/",
  },
];

export const services = [
  {
    id: "solidity-dev",
    title: "Solidity Smart Contract Development",
    description:
      "Writing clean, gas-conscious Solidity 0.8.x smart contracts with deterministic state transitions and security best practices.",
    icon: "ShieldCheck",
  },
  {
    id: "erc20-dev",
    title: "ERC-20 Token Development",
    description:
      "Implementing compliant ERC-20 tokens with minting, burning, approvals, and airdrop distribution mechanics.",
    icon: "Coins",
  },
  {
    id: "contract-arch",
    title: "Smart Contract Architecture",
    description:
      "Designing modular contract systems, role-based access controls, and clear on-chain/off-chain boundaries.",
    icon: "FileCode2",
  },
  {
    id: "staking-dapp",
    title: "Staking DApp Development",
    description:
      "Building token staking mechanisms, reward distribution flows, and user-friendly staking dashboards.",
    icon: "Layers",
  },
  {
    id: "nft-marketplace",
    title: "NFT Marketplace Development",
    description:
      "Developing ERC-721 marketplaces with minting, ETH-based auctions, bidding, auction extensions, and fee management.",
    icon: "Hexagon",
  },
  {
    id: "web3-frontend",
    title: "Web3 Frontend Integration",
    description:
      "Connecting React.js and Next.js interfaces to EVM networks via Ethers.js, Web3.js, Wagmi, Viem, and MetaMask.",
    icon: "Wallet",
  },
  {
    id: "fullstack-blockchain",
    title: "Full-Stack Blockchain Development",
    description:
      "Delivering complete decentralized applications combining Solidity contracts, Node.js/Express.js APIs, and responsive UIs.",
    icon: "Blocks",
  },
  {
    id: "contract-testing",
    title: "Smart Contract Testing and Integration",
    description:
      "Writing Hardhat unit tests, verifying edge cases on Sepolia testnet, and ensuring reliable frontend-to-contract flows.",
    icon: "Terminal",
  },
];
