export interface SecurityFeature {
  title: string;
  description: string;
  iconName:
    | "cpu"
    | "lock"
    | "shield"
    | "triangle-alert"
    | "globe"
    | "key"
    | "refresh-cw"
    | "terminal"
    | "monitor"
    | "activity"
    | "zap"
    | "file-check"
    | "network"
    | "radio"
    | "layers"
    | "disc"
    | "cloud"
    | "gauge"
    | "layout-dashboard"
    | "database"
    | "house"
    | "usb"
    | "chart-column"
    | "clock";
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  billingNote: string;
  groupLabel: string;
  recommended?: boolean;
  features: string[];
}

export const HERO_HIGHLIGHTS = [
  "24/7 Threat Isolation",
  "uniFLOW Cloud Defense",
  "TPM 2.0 Shielding",
  "Zero-Day Response",
];

export const SECURITY_FEATURES: SecurityFeature[] = [
  {
    title: "IP Address Filtering & Range Control",
    description:
      "Restrict network communication by defining allowed or blocked IPv4/IPv6 addresses and continuous subnet ranges so only trusted corporate hosts can reach your Canon devices.",
    iconName: "network",
  },
  {
    title: "IP Protection & Encrypted Tunnels",
    description:
      "Masks public IP exposure through encrypted TLS 1.3 and IPsec tunnels, improving network privacy, reducing unauthorized tracking, and protecting traffic across distributed offices.",
    iconName: "lock",
  },
  {
    title: "Verify System at Startup",
    description:
      "Automatically validates BIOS, operating system, and device firmware integrity against a golden master signature on every boot, halting execution if tampering is detected.",
    iconName: "refresh-cw",
  },
  {
    title: "Trellix Embedded Control",
    description:
      "Enforces strict application whitelisting on imageRUNNER ADVANCE systems to block unauthorized executables, scripts, and zero-day malware from running.",
    iconName: "shield",
  },
  {
    title: "Zero Trust Architecture Alignment",
    description:
      "Continuously verifies device health, session encryption, and least-privilege user identity across every network request to eliminate implicit trust.",
    iconName: "cpu",
  },
  {
    title: "Ransomware & Encryption Guard",
    description:
      "Monitors suspicious file encryption and unauthorized SMB/network activity in real time to halt ransomware before sensitive documents or print queues are locked.",
    iconName: "triangle-alert",
  },
  {
    title: "IEEE 802.1X Network Authentication",
    description:
      "Authenticates every wired and wireless Canon endpoint against your enterprise RADIUS server before granting access to the corporate LAN.",
    iconName: "radio",
  },
  {
    title: "TPM 2.0 Hardware Key Vault",
    description:
      "Isolates cryptographic keys, digital certificates, and administrator credentials inside a dedicated Trusted Platform Module hardware chip.",
    iconName: "key",
  },
  {
    title: "AES-256 Local Storage Encryption",
    description:
      "Automatically encrypts all cached print, scan, and copy data on internal SSD/HDD storage with automated Job Erase immediately after task completion.",
    iconName: "database",
  },
  {
    title: "uniFLOW Secure Pull Printing",
    description:
      "Holds submitted documents in an encrypted cloud or on-premise queue until the authorized user authenticates at any supported Canon device.",
    iconName: "file-check",
  },
  {
    title: "Browser & Web Portal Isolation",
    description:
      "Renders web-based print submissions, cloud connectors, and remote UI sessions inside isolated containers so malicious payloads cannot reach the host network.",
    iconName: "globe",
  },
  {
    title: "Low-Level Firmware Protection",
    description:
      "Defends embedded controller firmware and network interface cards against persistent low-level exploits that traditional endpoint software misses.",
    iconName: "terminal",
  },
  {
    title: "Multi-Factor Device Authentication",
    description:
      "Requires proximity card tap (HID/Mifare), PIN, corporate SSO, or mobile authentication at the control panel before unlocking print and scan workflows.",
    iconName: "monitor",
  },
  {
    title: "Real-Time Threat Monitoring",
    description:
      "Continuously inspects packet flows, authentication attempts, and system processes for anomalies, triggering instant containment alerts.",
    iconName: "activity",
  },
  {
    title: "Zero-Day Attack Protection",
    description:
      "Neutralizes previously unknown vulnerabilities and emerging network exploits before vendor security patches are even deployed.",
    iconName: "zap",
  },
  {
    title: "Firewall & Port Hardening",
    description:
      "Disables unused ports and legacy protocols while configuring granular packet filter exceptions strictly for Active Directory and SIEM infrastructure.",
    iconName: "layers",
  },
  {
    title: "Automated Device Isolation",
    description:
      "Quarantines compromised endpoints or anomalous network sessions automatically to prevent lateral movement across your corporate subnet.",
    iconName: "disc",
  },
  {
    title: "Cloud-Based Threat Intelligence",
    description:
      "Leverages continuously updated global threat feeds to identify and block malicious IP addresses, C2 domains, and emerging malware signatures.",
    iconName: "cloud",
  },
  {
    title: "Performance Optimization",
    description:
      "Delivers hardware-accelerated cryptographic inspection and malware scanning with near-zero impact on print spooling and scan throughput.",
    iconName: "gauge",
  },
  {
    title: "Centralized Security Dashboard",
    description:
      "Provides a unified management console to monitor fleet-wide IP policies, certificate expirations, firmware compliance, and live security alerts.",
    iconName: "layout-dashboard",
  },
  {
    title: "Role-Based Access Control (RBAC)",
    description:
      "Restricts color printing, external USB scanning, and administrative settings by user group, keeping unauthorized menus completely hidden.",
    iconName: "lock",
  },
  {
    title: "Remote & Hybrid Work Security",
    description:
      "Secures mobile and remote document submission via encrypted cloud relays without exposing internal corporate network topology.",
    iconName: "house",
  },
  {
    title: "USB & External Media Protection",
    description:
      "Scans removable USB drives and restricts unauthorized peripheral connections to prevent physical malware injection at the device.",
    iconName: "usb",
  },
  {
    title: "SIEM Audit Trails & Analytics",
    description:
      "Streams structured security logs and document audit trails to enterprise SIEM platforms for GDPR, HIPAA, and SOX compliance reporting.",
    iconName: "chart-column",
  },
  {
    title: "24/7 Continuous Protection",
    description:
      "Maintains around-the-clock autonomous defense across your Canon IP infrastructure against ransomware, spoofing, and evolving cyber threats.",
    iconName: "clock",
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "3-year",
    name: "3-Year Protection Plan",
    price: "359.99",
    billingNote: "Billed terms complete upfront",
    groupLabel: "Core Threat Defense Module",
    features: [
      "IP Address Filtering & Range Rules",
      "TLS 1.3 & IPsec Encryption",
      "Verify System at Startup",
      "Trellix Embedded Control",
      "Phishing & Malicious Link Defense",
      "Public IP & Network Privacy",
      "TPM 2.0 Credential Security",
      "Real-Time Security Monitoring",
      "Automatic Firmware Updates",
      "Priority Technical Support",
    ],
  },
  {
    id: "5-year",
    name: "5-Year Protection Plan",
    price: "469.99",
    billingNote: "Optimal long-term commercial value",
    groupLabel: "Everything in the 3-Year Plan, plus:",
    recommended: true,
    features: [
      "Advanced SIEM Threat Analytics",
      "IEEE 802.1X Network Access Control",
      "Zero-Day Attack Defense",
      "uniFLOW Secure Pull Printing",
      "AES-256 Encrypted Local Storage",
      "Multi-Factor Device Authentication",
      "Device Health & Compliance Reports",
      "Premium Support",
    ],
  },
  {
    id: "lifetime",
    name: "Life Time Access Plan",
    price: "599.99",
    billingNote: "Continuous hardware lifespan deployment",
    groupLabel: "Everything in the 5-Year Plan, plus:",
    features: [
      "Lifetime Security Updates",
      "Lifetime Zero-Trust IP Protection",
      "Lifetime Firmware Integrity Guard",
      "Role-Based Access Control (RBAC)",
      "Automated Job Erase & Data Wipe",
      "Premium Privacy & Guest Print Shield",
      "Exclusive Feature Updates",
      "Highest Priority Support",
    ],
  },
];
