export interface ResourceArticle {
  slug: string;
  category: string;
  title: string;
  summary: string;
  readTime: string;
  publishedLabel: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

/**
 * Original beginner-friendly starter guides (100% original wording — zero copied Cisco material).
 */
export const resourceArticles: ResourceArticle[] = [
  {
    slug: "ccna-v1-1-vs-v2-0-guide",
    category: "Exam Roadmap",
    title: "CCNA 200-301 v1.1 vs v2.0: What Learners Should Know",
    summary:
      "A plain-language overview of Cisco's February 2027 CCNA blueprint transition, core overlapping fundamentals, and how to plan your preparation calmly.",
    readTime: "4 min read",
    publishedLabel: "PINGLABS Study Guide",
    sections: [
      {
        heading: "Key transition dates",
        paragraphs: [
          "Both versions use the same exam code (200-301), 120-minute exam length, and three-year certification validity. Cisco's v1.1 blueprint remains testable through February 2, 2027, and v2.0 becomes active on February 3, 2027.",
          "Because PINGLABS treats core networking fundamentals as timeless skills, most of what you master—IPv4/IPv6 subnetting, VLANs, trunking, Spanning Tree, static routing, OSPFv2, NAT, ACLs, and wireless basics—remains essential under both versions.",
        ],
      },
      {
        heading: "What shifts in v2.0",
        paragraphs: [
          "Rather than six domains, v2.0 organizes topics into five domains with a stronger emphasis on active troubleshooting, reading device outputs, and modern operations.",
        ],
        bullets: [
          "Added emphasis: OSPFv3 basics, VRRP overview, Storm Control, IPv6 RA Guard, SFTP/SCP, virtualization concepts, and evaluating AI-assisted network operations.",
          "Streamlined/removed from v2.0: QoS concepts, NTP, legacy TFTP/FTP, Puppet/Chef, and explicit REST API/JSON objectives.",
          "PINGLABS covers v1.1 thoroughly as the core curriculum while clearly tagging v2.0 bridge topics so you understand what applies to your exam timeline.",
        ],
      },
      {
        heading: "Always verify on Cisco's official portal",
        paragraphs: [
          "PINGLABS is an independent training institute. Before booking your exam, always check the latest official exam topics, policies, and Pearson VUE exam fees directly on the Cisco Learning Network.",
        ],
      },
    ],
  },
  {
    slug: "ipv4-subnetting-explained-simply",
    category: "Fundamentals",
    title: "IPv4 Subnetting Without Memorizing Random Tables",
    summary:
      "How to think about network prefixes, host bits, and subnet boundaries logically so subnetting clicks during labs and technical interviews.",
    readTime: "5 min read",
    publishedLabel: "PINGLABS Study Guide",
    sections: [
      {
        heading: "Start with what a subnet mask actually does",
        paragraphs: [
          "Every IPv4 address has 32 bits. The prefix length (like /24 or /26) tells a device how many bits on the left identify the network and how many bits on the right identify hosts inside that network.",
          "Instead of memorizing long lists of numbers, focus on the boundary octet where the mask splits between network bits (1s) and host bits (0s).",
        ],
      },
      {
        heading: "The three-question habit",
        paragraphs: [
          "When you solve a subnetting question in a lab or interview, answer three simple questions in order:",
        ],
        bullets: [
          "How many host bits remain? (32 minus prefix length, e.g., /26 leaves 6 host bits.)",
          "What is the block size in the interesting octet? (For /26, 256 − 192 = 64, giving networks .0, .64, .128, .192.)",
          "What are the network, usable range, and broadcast addresses? (First is network ID, last is broadcast, usable hosts sit between them.)",
        ],
      },
      {
        heading: "Practice beats speed tricks",
        paragraphs: [
          "Build small topologies in Cisco Packet Tracer, assign addresses from different subnets to routers and PCs, and test connectivity with ping and show ip route. Seeing how a real topology behaves helps subnetting click much faster.",
        ],
      },
    ],
  },
  {
    slug: "packet-tracer-vs-eve-ng-for-beginners",
    category: "Lab Setup",
    title: "Cisco Packet Tracer vs EVE-NG: Which Lab Tool Should You Use?",
    summary:
      "How PINGLABS uses both Cisco Packet Tracer and EVE-NG to balance beginner accessibility with deeper enterprise lab practice.",
    readTime: "4 min read",
    publishedLabel: "PINGLABS Study Guide",
    sections: [
      {
        heading: "Why start with Cisco Packet Tracer",
        paragraphs: [
          "Packet Tracer is lightweight, runs comfortably on standard student laptops, and offers visual packet-walkthrough tools (Simulation Mode). That makes it ideal when learning how ARP, DNS, VLAN tags, STP states, and OSPF packets move step by step.",
        ],
      },
      {
        heading: "Where EVE-NG adds realism",
        paragraphs: [
          "As your fundamentals grow, EVE-NG lets you build richer multi-device enterprise topologies and work closer to real network operating system behaviors, CLI workflows, and complex troubleshooting scenarios.",
        ],
        bullets: [
          "Packet Tracer: lightweight hardware needs, great for fast concept visualization and early CCNA exercises.",
          "EVE-NG: stronger fidelity for realistic troubleshooting, integrated lab topologies, and growth beyond CCNA.",
          "Combining both lets beginners start smoothly without hardware frustration while still preparing for real-world environments.",
        ],
      },
    ],
  },
];

export function getResourceBySlug(slug: string): ResourceArticle | undefined {
  return resourceArticles.find((article) => article.slug === slug);
}
