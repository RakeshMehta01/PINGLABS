import type { CourseDefinition } from "@/types";

/**
 * PINGLABS CCNA Curriculum — Founder-confirmed course outline (Dec 21, 2026).
 * Core tracks cover all topics specified by the founder + Cisco CCNA 200-301 v1.1 fundamentals,
 * with clearly marked CCNA 200-301 v2.0 bridge topics introduced alongside the course (honest scope, no overpromising).
 */
export const ccnaCourse: CourseDefinition = {
  slug: "ccna",
  shortTitle: "CCNA",
  title: "Cisco CCNA Training",
  examCode: "200-301",
  status: "active",
  category: "Networking",
  tagline: "Build strong networking fundamentals and real troubleshooting confidence.",
  description:
    "40 live hours covering core routing, switching, IP services, security, wireless, automation, and clearly marked CCNA 200-301 v2.0 transition topics — taught in simple English.",
  deliveryMode: "Live online classes",
  recordingPlatform: "Recorded sessions",
  recordingPolicySummary:
    "Lifetime access to completed course recordings after course completion, subject to PINGLABS' recording-access policy.",
  blueprintStatus: "v1.1",
  blueprintNote:
    "Core syllabus follows Cisco CCNA 200-301 v1.1 (active through February 2, 2027) and all course topics listed below, with clearly marked CCNA v2.0 (effective February 3, 2027) bridge topics included at a practical overview level within the 40 live hours.",
  /** Calendar duration (weeks) remains TBC; founder confirmed 40 live hours, Simple English, Packet Tracer & EVE-NG */
  durationLabel: null,
  liveHoursLabel: "40 Live Hours",
  batchSizeLabel: null,
  languageLabel: "Simple English",
  labToolsLabel: "Cisco Packet Tracer & EVE-NG",
  learningOutcomes: [
    "Understand topologies, collision/broadcast domains, OSI encapsulation, TCP/UDP, and Cisco CLI modes.",
    "Calculate and apply classful, classless (CIDR/VLSM), IPv4, and IPv6 addressing cleanly.",
    "Configure routers, default gateways, Telnet/SSH, static routes, RIP, EIGRP, and OSPF (incl. DR/BDR & LSAs).",
    "Implement VLANs, 802.1Q trunking, DTP/VTP, STP variations, EtherChannel, Port Security, and inter-VLAN routing.",
    "Configure standard/extended ACLs, HSRP/VRRP/GLBP, NAT/PAT, DHCP, DNS, FTP/TFTP, and L2 security controls.",
    "Explain wireless LANs, QoS, VPN basics, SNMP, Syslog, AAA, campus architecture, and SDN/automation concepts.",
    "Build awareness of key CCNA v2.0 transition topics including OSPFv3, SFTP/SCP, Storm Control, RA Guard, and AI in network ops.",
  ],
  prerequisites: [
    "Basic computer literacy — no prior networking certification or coding required.",
    "A reliable internet connection and laptop/desktop suitable for lab practice.",
    "Willingness to practice hands-on labs in Packet Tracer / EVE-NG between live sessions.",
  ],
  modules: [
    {
      id: "M1",
      title: "Foundations, Models & Core Protocols",
      blueprintTag: "both",
      v1DomainRef: "1.0 Network Fundamentals",
      v2DomainRef: "1.0 Network Infrastructure & Connectivity",
      summary:
        "Cisco tracks, network topologies, layered communication, headers, and essential diagnostic tools.",
      topics: [
        { label: "Cisco Devices and Certification Tracks Overview", blueprintTag: "v1.1" },
        { label: "Network Fundamentals: Topologies, Domains, Devices", blueprintTag: "both" },
        { label: "OSI Model and Data Encapsulation", blueprintTag: "both" },
        { label: "TCP, UDP, Headers, Handshakes, and Router CLI Modes", blueprintTag: "both" },
        { label: "ICMP, Ping, Traceroute, and ARP", blueprintTag: "both" },
        { label: "Interface & cable issue diagnostics (copper/fiber) & virtualization overview (hypervisors, VMs, containers)", blueprintTag: "v2.0" },
      ],
    },
    {
      id: "M2",
      title: "IPv4 Addressing & Subnetting",
      blueprintTag: "both",
      v1DomainRef: "1.0 Network Fundamentals",
      v2DomainRef: "1.0 Network Infrastructure & Connectivity",
      summary:
        "IP address structure, public vs private ranges, and classful/classless subnetting practice.",
      topics: [
        { label: "IP Addressing: Types, Versions, and Classes", blueprintTag: "v1.1" },
        { label: "IPv4 Addressing: Structure, Subnets, Public/Private", blueprintTag: "both" },
        { label: "Classful and Classless Subnetting", blueprintTag: "both" },
        { label: "Client OS IP & reachability troubleshooting (Windows, macOS, Linux)", blueprintTag: "v2.0" },
      ],
    },
    {
      id: "M3",
      title: "Device Access, Routing & Redundancy",
      blueprintTag: "both",
      v1DomainRef: "3.0 IP Connectivity",
      v2DomainRef: "3.0 IP Routing",
      summary:
        "Router configuration, static and dynamic routing protocols, OSPF internals, and first-hop redundancy.",
      topics: [
        { label: "Router Configuration, Default Gateway, Telnet, and SSH", blueprintTag: "both" },
        { label: "Routing Fundamentals and Static Routing", blueprintTag: "both" },
        { label: "Configuring RIP, EIGRP, and OSPF Routing Protocols", blueprintTag: "v1.1" },
        { label: "OSPF Neighbor States, Router ID, DR/BDR & LSAs", blueprintTag: "both" },
        { label: "First Hop Redundancy Protocols: HSRP, VRRP, GLBP", blueprintTag: "both" },
      ],
    },
    {
      id: "M4",
      title: "Switching, VLANs, STP & Inter-VLAN",
      blueprintTag: "both",
      v1DomainRef: "2.0 Network Access",
      v2DomainRef: "2.0 Switching & Network Access",
      summary:
        "Layer 2 segmentation, trunking protocols, loop prevention, link aggregation, and switchport protection.",
      topics: [
        { label: "VLAN Concepts, Configuration, and Access Ports", blueprintTag: "both" },
        { label: "VLAN Trunking, Tagging, DTP, and VTP", blueprintTag: "both" },
        { label: "STP: Concepts, Enhancements, and Protocol Variations", blueprintTag: "both" },
        { label: "EtherChannel, Port Security, and Inter-VLAN Routing", blueprintTag: "both" },
        { label: "Layer 2 hardening overview: Storm Control & IPv6 RA Guard", blueprintTag: "v2.0" },
      ],
    },
    {
      id: "M5",
      title: "ACLs, NAT & Core IP Services",
      blueprintTag: "both",
      v1DomainRef: "4.0 IP Services & 5.0 Security",
      v2DomainRef: "4.0 Network Services & Security",
      summary:
        "Packet filtering, address translation, core infrastructure services, monitoring, and secure transfers.",
      topics: [
        { label: "Configuring Standard and Extended ACLs", blueprintTag: "both" },
        { label: "NAT Concepts: Static, Dynamic, and PAT", blueprintTag: "both" },
        { label: "DHCP, DNS, FTP, and TFTP Protocols", blueprintTag: "v1.1" },
        { label: "DHCP Relay, Snooping, DAI, SNMP, Syslog, and AAA", blueprintTag: "both" },
        { label: "Secure file transfer (SFTP/SCP) & DNS/DHCP troubleshooting overview", blueprintTag: "v2.0" },
      ],
    },
    {
      id: "M6",
      title: "IPv6 & Campus Architecture",
      blueprintTag: "both",
      v1DomainRef: "1.0 & 3.0 IPv6 Fundamentals",
      v2DomainRef: "1.0 & 3.0 IPv6 Routing",
      summary:
        "IPv6 addressing, routing concepts, and structured enterprise campus design.",
      topics: [
        { label: "IPv6 Addressing, Routing, and Campus Architecture", blueprintTag: "both" },
        { label: "OSPFv3 concepts for IPv6 & EUI-64 prefix review", blueprintTag: "v2.0" },
      ],
    },
    {
      id: "M7",
      title: "Wireless, QoS & VPN Fundamentals",
      blueprintTag: "both",
      v1DomainRef: "2.0, 4.0 & 5.0",
      v2DomainRef: "1.0, 2.0 & 4.0",
      summary:
        "Wireless LAN fundamentals, modern Wi-Fi security, traffic prioritization basics, and VPN concepts.",
      topics: [
        { label: "Wireless LANs and Security Protocols", blueprintTag: "both" },
        { label: "Quality of Service and VPN Fundamentals", blueprintTag: "v1.1" },
      ],
    },
    {
      id: "M8",
      title: "Automation, SDN & v2.0 Operations",
      blueprintTag: "both",
      v1DomainRef: "6.0 Automation & Programmability",
      v2DomainRef: "5.0 AI, Network Operations & Management",
      summary:
        "Introduction to modern network automation, SDN controllers, troubleshooting outputs, and AI-assisted ops.",
      topics: [
        { label: "Network Automation and SDN Concepts", blueprintTag: "both" },
        { label: "Overview of monitoring/telemetry & packet-capture reading for troubleshooting", blueprintTag: "v2.0" },
        { label: "Introductory awareness of generative/agentic AI outputs & safe prompting in network ops", blueprintTag: "v2.0" },
      ],
    },
  ],
  faqs: [
    {
      question: "Is the official Cisco CCNA exam voucher included in ₹3,999?",
      answer:
        "The ₹3,999 Founding Batch Fee (discounted from ₹14,999) covers PINGLABS live online training and learning activities. The official Cisco CCNA 200-301 exam fee is paid separately to Cisco / Pearson VUE.",
    },
    {
      question: "Does the course cover both CCNA v1.1 and v2.0?",
      answer:
        "Core topics follow Cisco CCNA 200-301 v1.1 along with practical fundamentals like RIP, EIGRP, and GLBP for broader understanding. Key CCNA v2.0 transition topics (such as OSPFv3, SFTP/SCP, Storm Control, RA Guard, and AI-assisted ops awareness) are included at an introductory/overview level within the 40 live hours.",
    },
    {
      question: "Are instalment plans available?",
      answer:
        "Enrolment uses a single full payment before batch confirmation. Instalment plans are not currently available.",
    },
    {
      question: "Do you guarantee a job or placement after completion?",
      answer:
        "PINGLABS provides career guidance, technical mock interview preparation, and may recommend technically ready learners when a suitable opportunity exists. Jobs, placements, and interviews are not guaranteed.",
    },
    {
      question: "What happens if I miss a live class?",
      answer:
        "Live sessions are recorded. Enrolled learners receive lifetime access to completed course recordings after course completion, subject to the recording-access policy.",
    },
    {
      question: "When does the next batch start and what are the timings?",
      answer:
        "Exact start dates, class days, timings, time zone, and total calendar duration have not been finalized yet. Submit an enquiry selecting Weekday or Weekend preference to receive confirmed details when announced.",
    },
  ],
};
