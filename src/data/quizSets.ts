export interface QuizQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizSet {
  setNumber: number; // 1 to 30
  questions: [QuizQuestion, QuizQuestion, QuizQuestion];
}

/**
 * 30 unique CCNA practice sets (90 verified questions across M1–M8 + v2.0 concepts).
 * Exact subnet math, port numbers, AD values, and protocol behaviors checked.
 */
export const quizSets: QuizSet[] = [
  {
    setNumber: 1,
    questions: [
      {
        prompt: "Which protocol maps a known IPv4 address to a MAC address on a local LAN?",
        options: ["DNS", "ARP", "DHCP", "ICMP"],
        correctIndex: 1,
        explanation: "ARP discovers the Layer 2 MAC address for an IPv4 address in the local subnet.",
      },
      {
        prompt: "How many usable IPv4 host addresses fit inside a /26 subnet?",
        options: ["30", "62", "64", "126"],
        correctIndex: 1,
        explanation: "A /26 leaves 6 host bits (64 total). Minus network and broadcast gives 62 usable.",
      },
      {
        prompt: "What is the default administrative distance of OSPF on Cisco routers?",
        options: ["90", "100", "110", "120"],
        correctIndex: 2,
        explanation: "OSPF uses AD 110 (lower is preferred over RIP 120, behind EIGRP 90).",
      },
    ],
  },
  {
    setNumber: 2,
    questions: [
      {
        prompt: "Which OSI layer adds the source and destination MAC addresses?",
        options: ["Layer 1", "Layer 2", "Layer 3", "Layer 4"],
        correctIndex: 1,
        explanation: "The Data Link layer (Layer 2) encapsulates packets into frames with MAC headers.",
      },
      {
        prompt: "What is the subnet mask for a /27 prefix?",
        options: ["255.255.255.192", "255.255.255.224", "255.255.255.240", "255.255.255.248"],
        correctIndex: 1,
        explanation: "3 host-octet bits on: 128 + 64 + 32 = 224.",
      },
      {
        prompt: "Which transport protocol performs a 3-way handshake before sending data?",
        options: ["UDP", "ICMP", "TCP", "ARP"],
        correctIndex: 2,
        explanation: "TCP uses SYN, SYN-ACK, and ACK to establish a reliable session.",
      },
    ],
  },
  {
    setNumber: 3,
    questions: [
      {
        prompt: "Which IEEE standard tags VLAN frames on a switch-to-switch trunk link?",
        options: ["802.1Q", "802.1X", "802.3ad", "802.11ax"],
        correctIndex: 0,
        explanation: "IEEE 802.1Q inserts a 4-byte VLAN tag inside the Ethernet frame header.",
      },
      {
        prompt: "Which TCP port does SSH use by default?",
        options: ["21", "22", "23", "443"],
        correctIndex: 1,
        explanation: "SSH uses TCP port 22 for encrypted remote CLI management.",
      },
      {
        prompt: "What is the default administrative distance of a directly connected route?",
        options: ["0", "1", "90", "110"],
        correctIndex: 0,
        explanation: "Connected routes have AD 0; static routes default to AD 1.",
      },
    ],
  },
  {
    setNumber: 4,
    questions: [
      {
        prompt: "Which Layer 2 protocol prevents switching loops on redundant links?",
        options: ["VTP", "STP", "CDP", "DTP"],
        correctIndex: 1,
        explanation: "Spanning Tree Protocol (STP) blocks redundant paths to keep Layer 2 loop-free.",
      },
      {
        prompt: "How many usable hosts are in a /30 IPv4 point-to-point subnet?",
        options: ["2", "4", "6", "14"],
        correctIndex: 0,
        explanation: "2 host bits give 4 addresses; minus network and broadcast leaves 2 usable.",
      },
      {
        prompt: "Which NAT type lets multiple private hosts share one public IP via ports?",
        options: ["Static NAT", "Dynamic NAT", "PAT (Overload)", "Proxy ARP"],
        correctIndex: 2,
        explanation: "Port Address Translation (PAT) distinguishes sessions by unique port numbers.",
      },
    ],
  },
  {
    setNumber: 5,
    questions: [
      {
        prompt: "What is the PDU (Protocol Data Unit) name at the OSI Network layer (Layer 3)?",
        options: ["Frame", "Packet", "Segment", "Bit"],
        correctIndex: 1,
        explanation: "Layer 4 uses segments/datagrams, Layer 3 packets, Layer 2 frames, Layer 1 bits.",
      },
      {
        prompt: "Which private IPv4 block falls inside Class B?",
        options: ["10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16", "169.254.0.0/16"],
        correctIndex: 1,
        explanation: "RFC 1918 Class B private range spans 172.16.0.0 to 172.31.255.255.",
      },
      {
        prompt: "Which protocol sends ping echo request and echo reply messages?",
        options: ["ARP", "ICMP", "SNMP", "NTP"],
        correctIndex: 1,
        explanation: "ICMP carries diagnostic messages including Echo Request and Echo Reply.",
      },
    ],
  },
  {
    setNumber: 6,
    questions: [
      {
        prompt: "Which CLI prompt represents Cisco IOS privileged EXEC mode?",
        options: ["Router>", "Router#", "Router(config)#", "Router(config-if)#"],
        correctIndex: 1,
        explanation: "The '#' symbol after the hostname indicates privileged EXEC mode.",
      },
      {
        prompt: "What is the default AD of internal EIGRP routes?",
        options: ["5", "90", "110", "170"],
        correctIndex: 1,
        explanation: "Internal EIGRP routes use AD 90 (external EIGRP routes use AD 170).",
      },
      {
        prompt: "Which Cisco port-state feature disables a switch port when a BPDU arrives?",
        options: ["PortFast", "BPDU Guard", "UplinkFast", "DTP"],
        correctIndex: 1,
        explanation: "BPDU Guard protects access ports by err-disabling them on unexpected BPDUs.",
      },
    ],
  },
  {
    setNumber: 7,
    questions: [
      {
        prompt: "What is the default administrative distance of RIP?",
        options: ["90", "100", "110", "120"],
        correctIndex: 3,
        explanation: "RIP defaults to AD 120 and uses hop count as its metric (max 15 hops).",
      },
      {
        prompt: "Which TCP port does Telnet use?",
        options: ["20", "22", "23", "25"],
        correctIndex: 2,
        explanation: "Telnet listens on TCP port 23 and transmits traffic in plain text.",
      },
      {
        prompt: "Which device breaks up broadcast domains by default?",
        options: ["Hub", "Repeater", "Layer 2 Switch", "Router"],
        correctIndex: 3,
        explanation: "Routers separate both collision domains and broadcast domains.",
      },
    ],
  },
  {
    setNumber: 8,
    questions: [
      {
        prompt: "Which OSPF multicast address reaches all OSPF routers on a segment?",
        options: ["224.0.0.5", "224.0.0.6", "224.0.0.9", "224.0.0.10"],
        correctIndex: 0,
        explanation: "224.0.0.5 reaches all OSPF routers; 224.0.0.6 reaches DR/BDR routers.",
      },
      {
        prompt: "How many usable host IPv4 addresses are in a /28 subnet?",
        options: ["6", "14", "16", "30"],
        correctIndex: 1,
        explanation: "4 host bits give 16 addresses; minus network and broadcast leaves 14 usable.",
      },
      {
        prompt: "Which protocol automatically assigns IP, mask, and gateway to endpoints?",
        options: ["DNS", "SNMP", "DHCP", "TFTP"],
        correctIndex: 2,
        explanation: "DHCP assigns IP settings automatically using the DORA exchange.",
      },
    ],
  },
  {
    setNumber: 9,
    questions: [
      {
        prompt: "Which EtherChannel negotiation protocol is an open IEEE standard?",
        options: ["PAgP", "LACP", "CDP", "VTP"],
        correctIndex: 1,
        explanation: "LACP (802.3ad / 802.1AX) is the open standard; PAgP is Cisco-proprietary.",
      },
      {
        prompt: "What happens to a packet that matches no lines in an ACL?",
        options: ["Permitted", "Logged & forwarded", "Implicitly denied", "Fragmented"],
        correctIndex: 2,
        explanation: "Every Cisco ACL ends with an implicit 'deny any' statement.",
      },
      {
        prompt: "What is the standard prefix length of an IPv6 LAN subnet?",
        options: ["/32", "/48", "/64", "/128"],
        correctIndex: 2,
        explanation: "IPv6 LAN subnets almost always use /64 (64-bit network prefix).",
      },
    ],
  },
  {
    setNumber: 10,
    questions: [
      {
        prompt: "Which First Hop Redundancy Protocol is an open standard?",
        options: ["HSRP", "VRRP", "GLBP", "EIGRP"],
        correctIndex: 1,
        explanation: "VRRP is vendor-neutral; HSRP and GLBP are Cisco-proprietary.",
      },
      {
        prompt: "Which UDP port does TFTP use?",
        options: ["21", "53", "69", "161"],
        correctIndex: 2,
        explanation: "TFTP runs over UDP port 69 with no authentication or encryption.",
      },
      {
        prompt: "Which feature blocks rogue DHCP servers on untrusted switch ports?",
        options: ["DHCP Snooping", "PortFast", "NAT", "RIP"],
        correctIndex: 0,
        explanation: "DHCP Snooping drops DHCP server offers arriving on untrusted access ports.",
      },
    ],
  },
  {
    setNumber: 11,
    questions: [
      {
        prompt: "Where should an extended IPv4 ACL normally be applied?",
        options: ["Closest to destination", "Closest to source", "Only on WAN", "Only on trunk"],
        correctIndex: 1,
        explanation: "Extended ACLs filter precisely, so placing them near the source saves bandwidth.",
      },
      {
        prompt: "What is the default VLAN ID for switch ports on a new Cisco switch?",
        options: ["VLAN 0", "VLAN 1", "VLAN 10", "VLAN 99"],
        correctIndex: 1,
        explanation: "All access ports start in default VLAN 1 until reassigned.",
      },
      {
        prompt: "Which IPv4 address range is used for APIPA auto-configuration?",
        options: ["10.0.0.0/8", "127.0.0.0/8", "169.254.0.0/16", "192.0.2.0/24"],
        correctIndex: 2,
        explanation: "Clients assign themselves 169.254.x.x when they cannot reach a DHCP server.",
      },
    ],
  },
  {
    setNumber: 12,
    questions: [
      {
        prompt: "Which command shows a summary of VLANs and assigned access ports?",
        options: ["show vlan brief", "show ip route", "show arp", "show cdp"],
        correctIndex: 0,
        explanation: "'show vlan brief' lists active VLANs, names, status, and access ports.",
      },
      {
        prompt: "Which routing rule selects between two matching prefixes of different lengths?",
        options: ["Lowest router ID", "Longest prefix match", "Highest MAC", "First configured"],
        correctIndex: 1,
        explanation: "Routers always prefer the most specific (longest prefix length) matching route.",
      },
      {
        prompt: "Which Wi-Fi security protocol is the modern replacement for WPA2?",
        options: ["WEP", "WPA3", "TKIP", "PPTP"],
        correctIndex: 1,
        explanation: "WPA3 replaces WPA2 with stronger authentication (SAE) and encryption.",
      },
    ],
  },
  {
    setNumber: 13,
    questions: [
      {
        prompt: "In OSPF, which neighbor state means routing databases are fully synchronized?",
        options: ["Init", "2-Way", "ExStart", "Full"],
        correctIndex: 3,
        explanation: "FULL adjacency indicates both OSPF neighbors have identical LSDBs.",
      },
      {
        prompt: "Which IPv6 address type acts as the IPv6 equivalent of an IPv4 loopback?",
        options: ["::1/128", "FE80::/10", "FF02::1", "2001:DB8::/32"],
        correctIndex: 0,
        explanation: "::1/128 is the IPv6 loopback address (like 127.0.0.1 in IPv4).",
      },
      {
        prompt: "Which Layer 2 security tool validates ARP packets against the snooping table?",
        options: ["DAI", "HSRP", "VTP", "GLBP"],
        correctIndex: 0,
        explanation: "Dynamic ARP Inspection (DAI) drops forged ARP packets.",
      },
    ],
  },
  {
    setNumber: 14,
    questions: [
      {
        prompt: "What does the 'ip helper-address' command enable on a router interface?",
        options: ["NAT overload", "DHCP relay", "SSH login", "OSPF area 0"],
        correctIndex: 1,
        explanation: "It forwards broadcast DHCP requests as unicast packets to a DHCP server.",
      },
      {
        prompt: "How many bits long is an IPv4 address?",
        options: ["16", "32", "48", "128"],
        correctIndex: 1,
        explanation: "IPv4 uses 32 bits (4 octets); IPv6 uses 128 bits.",
      },
      {
        prompt: "Which protocol collects centralized log messages from network devices?",
        options: ["FTP", "Syslog", "DNS", "ARP"],
        correctIndex: 1,
        explanation: "Syslog forwards device event logs (default UDP 514) to a central server.",
      },
    ],
  },
  {
    setNumber: 15,
    questions: [
      {
        prompt: "Which STP role offers the lowest cost path back to the Root Bridge?",
        options: ["Root Port", "Alternate Port", "Blocking Port", "Edge Port"],
        correctIndex: 0,
        explanation: "Every non-root switch selects exactly one Root Port with the lowest path cost.",
      },
      {
        prompt: "Which standard ACL number range is valid on Cisco IOS?",
        options: ["1–99", "100–199", "200–299", "500–599"],
        correctIndex: 0,
        explanation: "Standard numbered ACLs use 1–99 (and 1300–1999) and filter source IP only.",
      },
      {
        prompt: "Which port does HTTPS use by default?",
        options: ["80", "110", "443", "8443"],
        correctIndex: 2,
        explanation: "HTTPS encrypts web traffic over TCP port 443.",
      },
    ],
  },
  {
    setNumber: 16,
    questions: [
      {
        prompt: "Which protocol dynamically negotiates Cisco switch trunk links?",
        options: ["DTP", "STP", "ARP", "PAT"],
        correctIndex: 0,
        explanation: "Dynamic Trunking Protocol (DTP) negotiates trunk vs access mode.",
      },
      {
        prompt: "What is the first usable host IP in the subnet 192.168.10.64/26?",
        options: ["192.168.10.64", "192.168.10.65", "192.168.10.66", "192.168.10.126"],
        correctIndex: 1,
        explanation: "Network ID is .64, so the first usable host address is .65.",
      },
      {
        prompt: "Which protocol is used for secure file transfer over SSH?",
        options: ["TFTP", "FTP", "SFTP", "Telnet"],
        correctIndex: 2,
        explanation: "SFTP (and SCP) protect file transfers over SSH port 22.",
      },
    ],
  },
  {
    setNumber: 17,
    questions: [
      {
        prompt: "Which routing protocol uses the DUAL algorithm?",
        options: ["RIP", "OSPF", "EIGRP", "BGP"],
        correctIndex: 2,
        explanation: "EIGRP uses DUAL (Diffusing Update Algorithm) for loop-free routing.",
      },
      {
        prompt: "Which AAA component verifies who a user is (identity check)?",
        options: ["Authentication", "Authorization", "Accounting", "Auditing"],
        correctIndex: 0,
        explanation: "Authentication proves identity, Authorization sets permissions, Accounting logs actions.",
      },
      {
        prompt: "How many collision domains exist on a 24-port Layer 2 switch?",
        options: ["1", "2", "12", "24"],
        correctIndex: 3,
        explanation: "Each switch port forms its own separate collision domain.",
      },
    ],
  },
  {
    setNumber: 18,
    questions: [
      {
        prompt: "Which command verifies active trunk links and allowed VLANs?",
        options: ["show interfaces trunk", "show ip ospf", "show users", "show version"],
        correctIndex: 0,
        explanation: "'show interfaces trunk' lists encapsulation, native VLAN, and allowed VLANs.",
      },
      {
        prompt: "What is the broadcast address of 10.0.0.0/24?",
        options: ["10.0.0.0", "10.0.0.1", "10.0.0.254", "10.0.0.255"],
        correctIndex: 3,
        explanation: "With all 8 host bits set to 1, the broadcast address is 10.0.0.255.",
      },
      {
        prompt: "Which DNS record maps a hostname directly to an IPv4 address?",
        options: ["A record", "AAAA record", "MX record", "PTR record"],
        correctIndex: 0,
        explanation: "A records resolve to IPv4; AAAA records resolve to IPv6.",
      },
    ],
  },
  {
    setNumber: 19,
    questions: [
      {
        prompt: "What is the default priority of a Cisco switch in classic STP?",
        options: ["0", "4096", "32768", "65535"],
        correctIndex: 2,
        explanation: "Default STP bridge priority is 32768 (plus extended system ID VLAN number).",
      },
      {
        prompt: "Which IPv6 address prefix identifies a link-local address?",
        options: ["FC00::/7", "FE80::/10", "FF00::/8", "2000::/3"],
        correctIndex: 1,
        explanation: "IPv6 link-local addresses start with FE80:: and stay within the local link.",
      },
      {
        prompt: "Which protocol uses UDP port 161 for network device polling?",
        options: ["SNMP", "Syslog", "DHCP", "SSH"],
        correctIndex: 0,
        explanation: "SNMP managers poll agents on UDP 161; traps use UDP 162.",
      },
    ],
  },
  {
    setNumber: 20,
    questions: [
      {
        prompt: "Which port-security violation mode drops bad traffic and sends a syslog/SNMP alert?",
        options: ["Protect", "Restrict", "Shutdown", "Disabled"],
        correctIndex: 1,
        explanation: "Restrict drops frames, increments violation count, and logs; Protect drops silently.",
      },
      {
        prompt: "What is the wildcard mask equivalent of subnet mask 255.255.255.192?",
        options: ["0.0.0.31", "0.0.0.63", "0.0.0.127", "0.0.0.255"],
        correctIndex: 1,
        explanation: "Subtract from 255.255.255.255: 255 − 192 = 63.",
      },
      {
        prompt: "Which routing protocol uses Link-State Advertisements (LSAs)?",
        options: ["RIP", "OSPF", "Static", "Default"],
        correctIndex: 1,
        explanation: "OSPF floods LSAs inside an area to build every router's LSDB.",
      },
    ],
  },
  {
    setNumber: 21,
    questions: [
      {
        prompt: "Which Cisco IOS command saves running configuration to NVRAM?",
        options: ["show running-config", "copy run start", "reload", "erase startup"],
        correctIndex: 1,
        explanation: "'copy running-config startup-config' saves changes across reboots.",
      },
      {
        prompt: "In the TCP 3-way handshake, what packet does the server reply with first?",
        options: ["ACK", "SYN-ACK", "FIN", "RST"],
        correctIndex: 1,
        explanation: "Client sends SYN, server replies SYN-ACK, client completes with ACK.",
      },
      {
        prompt: "Which campus layer aggregates traffic from multiple access switches?",
        options: ["Access", "Distribution", "Internet", "Endpoint"],
        correctIndex: 1,
        explanation: "The Distribution layer aggregates access switches and enforces policy/routing.",
      },
    ],
  },
  {
    setNumber: 22,
    questions: [
      {
        prompt: "How many bits long is an Ethernet MAC address?",
        options: ["32", "48", "64", "128"],
        correctIndex: 1,
        explanation: "MAC addresses are 48 bits (6 bytes), written as 12 hex digits.",
      },
      {
        prompt: "Which FHRP allows load balancing across multiple active gateways by default?",
        options: ["HSRP", "VRRP", "GLBP", "CDP"],
        correctIndex: 2,
        explanation: "GLBP (Gateway Load Balancing Protocol) distributes traffic across AVFs.",
      },
      {
        prompt: "Which command traces each Layer 3 hop to a destination IP?",
        options: ["ping", "traceroute", "show mac", "ipconfig"],
        correctIndex: 1,
        explanation: "Traceroute increments TTL to reveal every router hop along the path.",
      },
    ],
  },
  {
    setNumber: 23,
    questions: [
      {
        prompt: "Which subnet mask matches a /25 network?",
        options: ["255.255.255.0", "255.255.255.128", "255.255.255.192", "255.255.255.224"],
        correctIndex: 1,
        explanation: "1 host-octet bit turned on gives 128.",
      },
      {
        prompt: "Which protocol distributes VLAN database info between Cisco switches?",
        options: ["VTP", "DTP", "STP", "NTP"],
        correctIndex: 0,
        explanation: "VLAN Trunking Protocol (VTP) synchronizes VLAN definitions in a domain.",
      },
      {
        prompt: "What does UDP sacrifice to offer lower overhead and faster delivery?",
        options: ["IP addresses", "Port numbers", "Connection setup & retransmits", "Checksums"],
        correctIndex: 2,
        explanation: "UDP is connectionless and does not guarantee delivery or order.",
      },
    ],
  },
  {
    setNumber: 24,
    questions: [
      {
        prompt: "Which OSPF packet discovers neighbors on a link?",
        options: ["Hello", "DBD", "LSR", "LSU"],
        correctIndex: 0,
        explanation: "OSPF Hello packets discover neighbors and maintain adjacency keepalives.",
      },
      {
        prompt: "What is the main purpose of QoS on an enterprise network?",
        options: ["Encrypt payloads", "Prioritize time-sensitive traffic", "Assign IPs", "Stop loops"],
        correctIndex: 1,
        explanation: "QoS manages congestion so voice/video traffic gets timely forwarding.",
      },
      {
        prompt: "Which Layer 2 method connects multiple VLANs through a single router interface?",
        options: ["Static NAT", "Router-on-a-Stick", "Split Horizon", "Proxy ARP"],
        correctIndex: 1,
        explanation: "Router-on-a-Stick uses 802.1Q subinterfaces on one physical trunk link.",
      },
    ],
  },
  {
    setNumber: 25,
    questions: [
      {
        prompt: "Which class covers IPv4 addresses starting with 192 through 223?",
        options: ["Class A", "Class B", "Class C", "Class D"],
        correctIndex: 2,
        explanation: "First octet 192–223 defines Class C (default mask /24).",
      },
      {
        prompt: "Which IPv6 routing protocol corresponds to OSPFv2 for IPv4?",
        options: ["RIPng", "OSPFv3", "IS-ISv1", "GLBP"],
        correctIndex: 1,
        explanation: "OSPFv3 provides link-state routing for IPv6 (introduced in CCNA v2.0).",
      },
      {
        prompt: "Which port does standard DNS use for normal lookups?",
        options: ["53", "67", "69", "123"],
        correctIndex: 0,
        explanation: "DNS uses port 53 (UDP for most queries, TCP for large replies/zone transfers).",
      },
    ],
  },
  {
    setNumber: 26,
    questions: [
      {
        prompt: "What is the metric used by OSPF to pick the best route?",
        options: ["Hop count", "Cost (bandwidth-based)", "Jitter", "MAC order"],
        correctIndex: 1,
        explanation: "OSPF calculates cost from interface reference bandwidth divided by link speed.",
      },
      {
        prompt: "What does SDN separate inside a network device?",
        options: ["Power & fans", "Control plane & data plane", "Copper & fiber", "RAM & CPU"],
        correctIndex: 1,
        explanation: "Software-Defined Networking centralizes the control plane in a controller.",
      },
      {
        prompt: "Which feature limits broadcast/multicast traffic bursts on a switch port?",
        options: ["Storm Control", "CDP", "VTP", "DTP"],
        correctIndex: 0,
        explanation: "Storm Control mitigates traffic storms by capping broadcast/multicast rates.",
      },
    ],
  },
  {
    setNumber: 27,
    questions: [
      {
        prompt: "Which cable type is best for long-distance campus backbones immune to EMI?",
        options: ["UTP Cat5e", "Coaxial", "Fiber-optic", "Console rollover"],
        correctIndex: 2,
        explanation: "Fiber uses light pulses, enabling long runs with zero electromagnetic interference.",
      },
      {
        prompt: "Which NAT address represents a host's real private IP inside the LAN?",
        options: ["Inside Local", "Inside Global", "Outside Local", "Outside Global"],
        correctIndex: 0,
        explanation: "Inside Local is the private IP before translation; Inside Global is the public IP.",
      },
      {
        prompt: "What does the first octet of a Class A unicast IPv4 address range from?",
        options: ["1–126", "128–191", "192–223", "224–239"],
        correctIndex: 0,
        explanation: "Class A spans 1–126 (127 is reserved for loopback).",
      },
    ],
  },
  {
    setNumber: 28,
    questions: [
      {
        prompt: "In Rapid STP (802.1w), which port role replaces classic STP's disabled/blocking backup for Root Port?",
        options: ["Alternate Port", "Trunk Port", "Access Port", "Routed Port"],
        correctIndex: 0,
        explanation: "An Alternate Port stands ready to take over immediately if the Root Port fails.",
      },
      {
        prompt: "Which VPN technology commonly secures site-to-site tunnels over the internet?",
        options: ["Telnet", "IPsec", "SNMPv1", "TFTP"],
        correctIndex: 1,
        explanation: "IPsec encrypts and authenticates IP traffic across untrusted networks.",
      },
      {
        prompt: "What is the default Administrative Distance of a static route?",
        options: ["0", "1", "90", "110"],
        correctIndex: 1,
        explanation: "Static routes default to AD 1 unless overridden for a floating static route.",
      },
    ],
  },
  {
    setNumber: 29,
    questions: [
      {
        prompt: "Which switch table determines which port to forward a unicast Ethernet frame out of?",
        options: ["Routing table", "MAC address table", "NAT table", "ACL table"],
        correctIndex: 1,
        explanation: "Switches learn source MACs and forward frames using the MAC address (CAM) table.",
      },
      {
        prompt: "How many usable hosts are in a /29 IPv4 subnet?",
        options: ["2", "6", "14", "30"],
        correctIndex: 1,
        explanation: "3 host bits give 8 addresses; subtracting network and broadcast leaves 6 usable.",
      },
      {
        prompt: "Which security feature blocks unauthorized IPv6 Router Advertisement messages?",
        options: ["IPv6 RA Guard", "PortFast", "DTP", "NAT64"],
        correctIndex: 0,
        explanation: "IPv6 RA Guard stops rogue endpoints from sending spoofed Router Advertisements.",
      },
    ],
  },
  {
    setNumber: 30,
    questions: [
      {
        prompt: "What is the highest value tie-breaker for OSPF Router ID selection (if no manual ID or loopback exists)?",
        options: ["Lowest IP", "Highest active physical IP", "MAC address", "Hostname"],
        correctIndex: 1,
        explanation: "OSPF checks manual router-id first, then highest loopback IP, then highest active interface IP.",
      },
      {
        prompt: "Which command shows brief IP status of every interface on a Cisco router?",
        options: ["show ip interface brief", "show vlan brief", "show flash", "show clock"],
        correctIndex: 0,
        explanation: "'show ip interface brief' gives quick IP, Layer 1 status, and Layer 2 protocol state.",
      },
      {
        prompt: "Which wireless band generally travels farther through walls at lower max speed?",
        options: ["2.4 GHz", "5 GHz", "6 GHz", "60 GHz"],
        correctIndex: 0,
        explanation: "2.4 GHz penetrates obstacles better with greater range; 5/6 GHz offer higher throughput.",
      },
    ],
  },
];
