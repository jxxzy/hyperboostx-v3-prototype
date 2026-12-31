window.HBX_ACTION_CONTRACT = {
  "schema": "hbx-prototype-action-contract-v1",
  "product": "HyperBoostX V3 Complete Standalone Edition",
  "prototypeOnly": true,
  "counts": {
    "routes": 73,
    "workspaces": 8,
    "navigationGroups": 14
  },
  "workspaces": [
    "Command Center",
    "Optimize",
    "Gaming",
    "Hardware",
    "Network",
    "Storage & Cleanup",
    "Privacy, Startup & System",
    "Creator, Recovery & Settings"
  ],
  "groups": {
    "COMMAND CENTER": [
      "dashboard",
      "smart-scan",
      "one-click-boost",
      "hyperboost-score",
      "activity-and-notifications"
    ],
    "AI INTELLIGENCE": [
      "ai-assistant",
      "ai-provider-center",
      "gpu-ai-assistant"
    ],
    "OPTIMIZATION": [
      "performance-profiles",
      "safe-tweak-library",
      "advanced-tweaks",
      "cpu-optimization",
      "cpu-turbo-diagnostics",
      "smart-memory-guard",
      "power-optimization",
      "hardware-tuner"
    ],
    "GAMING": [
      "game-boost-engine",
      "game-library",
      "per-game-profiles",
      "auto-gaming-mode",
      "fps-and-frame-time",
      "stutter-analyzer",
      "overlay-conflict-detector"
    ],
    "HARDWARE": [
      "hardware-inventory",
      "gpu-center",
      "hardware-vendor-center",
      "driver-health",
      "device-manager",
      "rgb-software-detector",
      "msi-safe-optimizer",
      "laptop-and-battery"
    ],
    "WINDOWS": [
      "windows-optimization",
      "startup-manager",
      "boot-optimizer",
      "app-load-optimizer",
      "process-and-task-manager",
      "windows-services",
      "scheduled-tasks",
      "debloat-center",
      "windows-update",
      "repair-and-troubleshooting"
    ],
    "STORAGE": [
      "storage-center",
      "cleanup-center",
      "duplicate-and-large-files",
      "drive-optimization"
    ],
    "NETWORK": [
      "network-center",
      "dns-and-latency",
      "network-profiles"
    ],
    "CREATOR": [
      "streaming-center",
      "audio-and-dj-performance",
      "webcam-diagnostics"
    ],
    "PRIVACY & SECURITY": [
      "privacy-center",
      "security-health",
      "lcd-performance-guard",
      "trust-center"
    ],
    "AUTOMATION": [
      "scheduled-automation",
      "task-and-rule-system"
    ],
    "BACKUP & RECOVERY": [
      "backup-snapshot-center",
      "restore-and-rollback",
      "emergency-recovery"
    ],
    "REPORTS & TESTS": [
      "benchmark-center",
      "before-after-report",
      "research-mode",
      "application-health"
    ],
    "TOOLS & SETTINGS": [
      "update-center",
      "settings",
      "reports-center",
      "test-center",
      "plugin-manager",
      "discord-webhook",
      "license-center",
      "knowledge-base",
      "about-hyperboostx"
    ]
  },
  "routes": [
    {
      "id": "dashboard",
      "name": "Dashboard",
      "group": "COMMAND CENTER",
      "workspace": "Command Center",
      "order": 1,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Run Smart Scan",
      "provider": "Core orchestration + native telemetry",
      "evidence": "health snapshot + action journal",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Application workspace"
    },
    {
      "id": "smart-scan",
      "name": "Smart Scan",
      "group": "COMMAND CENTER",
      "workspace": "Command Center",
      "order": 2,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Scan Windows & hardware",
      "provider": "Core orchestration + native telemetry",
      "evidence": "health snapshot + action journal",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "one-click-boost",
      "name": "One Click Boost",
      "group": "COMMAND CENTER",
      "workspace": "Command Center",
      "order": 3,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Plan One Click Boost",
      "provider": "Core orchestration + native telemetry",
      "evidence": "health snapshot + action journal",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "hyperboost-score",
      "name": "HyperBoost Score",
      "group": "COMMAND CENTER",
      "workspace": "Command Center",
      "order": 4,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Recalculate score",
      "provider": "Core orchestration + native telemetry",
      "evidence": "health snapshot + action journal",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "activity-and-notifications",
      "name": "Activity & Notifications",
      "group": "COMMAND CENTER",
      "workspace": "Command Center",
      "order": 5,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Review activity & notifications",
      "provider": "Core orchestration + native telemetry",
      "evidence": "health snapshot + action journal",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "ai-assistant",
      "name": "AI Assistant",
      "group": "AI INTELLIGENCE",
      "workspace": "Optimize",
      "order": 1,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Analyze my PC",
      "provider": "Local rules + provider registry",
      "evidence": "recommendation explanation + provider evidence",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "ai-provider-center",
      "name": "AI Provider Center",
      "group": "AI INTELLIGENCE",
      "workspace": "Optimize",
      "order": 2,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Validate provider configuration",
      "provider": "Local rules + provider registry",
      "evidence": "recommendation explanation + provider evidence",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "gpu-ai-assistant",
      "name": "GPU AI Assistant",
      "group": "AI INTELLIGENCE",
      "workspace": "Optimize",
      "order": 3,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Analyze GPU workload",
      "provider": "Local rules + provider registry",
      "evidence": "recommendation explanation + provider evidence",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "performance-profiles",
      "name": "Performance Profiles",
      "group": "OPTIMIZATION",
      "workspace": "Optimize",
      "order": 1,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Apply performance profile",
      "provider": "Power/Registry/Process native providers",
      "evidence": "before/after configuration + rollback journal",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "safe-tweak-library",
      "name": "Safe Tweak Library",
      "group": "OPTIMIZATION",
      "workspace": "Optimize",
      "order": 2,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Preview safe tweak set",
      "provider": "Power/Registry/Process native providers",
      "evidence": "before/after configuration + rollback journal",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "advanced-tweaks",
      "name": "Advanced Tweaks",
      "group": "OPTIMIZATION",
      "workspace": "Optimize",
      "order": 3,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Preview advanced configuration",
      "provider": "Power/Registry/Process native providers",
      "evidence": "before/after configuration + rollback journal",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "cpu-optimization",
      "name": "CPU Optimization",
      "group": "OPTIMIZATION",
      "workspace": "Optimize",
      "order": 4,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Apply CPU policy",
      "provider": "Power/Registry/Process native providers",
      "evidence": "before/after configuration + rollback journal",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "cpu-turbo-diagnostics",
      "name": "CPU Turbo Diagnostics",
      "group": "OPTIMIZATION",
      "workspace": "Optimize",
      "order": 5,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Run CPU turbo diagnosis",
      "provider": "Power/Registry/Process native providers",
      "evidence": "before/after configuration + rollback journal",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "smart-memory-guard",
      "name": "Smart Memory Guard",
      "group": "OPTIMIZATION",
      "workspace": "Optimize",
      "order": 6,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Apply memory guard policy",
      "provider": "Power/Registry/Process native providers",
      "evidence": "before/after configuration + rollback journal",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "power-optimization",
      "name": "Power Optimization",
      "group": "OPTIMIZATION",
      "workspace": "Optimize",
      "order": 7,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Apply power plan",
      "provider": "Power/Registry/Process native providers",
      "evidence": "before/after configuration + rollback journal",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "hardware-tuner",
      "name": "Hardware Tuner",
      "group": "OPTIMIZATION",
      "workspace": "Optimize",
      "order": 8,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Apply hardware policy",
      "provider": "Power/Registry/Process native providers",
      "evidence": "before/after configuration + rollback journal",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "game-boost-engine",
      "name": "Game Boost Engine",
      "group": "GAMING",
      "workspace": "Gaming",
      "order": 1,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Start game session boost",
      "provider": "Game discovery + session runtime",
      "evidence": "game session report + frame-time evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "game-library",
      "name": "Game Library",
      "group": "GAMING",
      "workspace": "Gaming",
      "order": 2,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Discover installed games",
      "provider": "Game discovery + session runtime",
      "evidence": "game session report + frame-time evidence",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "per-game-profiles",
      "name": "Per-Game Profiles",
      "group": "GAMING",
      "workspace": "Gaming",
      "order": 3,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Apply game profile",
      "provider": "Game discovery + session runtime",
      "evidence": "game session report + frame-time evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "auto-gaming-mode",
      "name": "Auto Gaming Mode",
      "group": "GAMING",
      "workspace": "Gaming",
      "order": 4,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Enable automatic game mode",
      "provider": "Game discovery + session runtime",
      "evidence": "game session report + frame-time evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "fps-and-frame-time",
      "name": "FPS & Frame Time",
      "group": "GAMING",
      "workspace": "Gaming",
      "order": 5,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Start frame-time capture",
      "provider": "Game discovery + session runtime",
      "evidence": "game session report + frame-time evidence",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "stutter-analyzer",
      "name": "Stutter Analyzer",
      "group": "GAMING",
      "workspace": "Gaming",
      "order": 6,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Analyze stutter session",
      "provider": "Game discovery + session runtime",
      "evidence": "game session report + frame-time evidence",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "overlay-conflict-detector",
      "name": "Overlay Conflict Detector",
      "group": "GAMING",
      "workspace": "Gaming",
      "order": 7,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Scan overlay conflicts",
      "provider": "Game discovery + session runtime",
      "evidence": "game session report + frame-time evidence",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "hardware-inventory",
      "name": "Hardware Inventory",
      "group": "HARDWARE",
      "workspace": "Hardware",
      "order": 1,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Scan hardware inventory",
      "provider": "WMI/PDH/DXGI/NVML/ACPI providers",
      "evidence": "provider readings + hardware identity",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "gpu-center",
      "name": "GPU Center",
      "group": "HARDWARE",
      "workspace": "Hardware",
      "order": 2,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Refresh GPU telemetry",
      "provider": "WMI/PDH/DXGI/NVML/ACPI providers",
      "evidence": "provider readings + hardware identity",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "hardware-vendor-center",
      "name": "Hardware Vendor Center",
      "group": "HARDWARE",
      "workspace": "Hardware",
      "order": 3,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Detect vendor utilities",
      "provider": "WMI/PDH/DXGI/NVML/ACPI providers",
      "evidence": "provider readings + hardware identity",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "driver-health",
      "name": "Driver Health",
      "group": "HARDWARE",
      "workspace": "Hardware",
      "order": 4,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Check driver health",
      "provider": "WMI/PDH/DXGI/NVML/ACPI providers",
      "evidence": "provider readings + hardware identity",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "device-manager",
      "name": "Device Manager",
      "group": "HARDWARE",
      "workspace": "Hardware",
      "order": 5,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Inspect device errors",
      "provider": "WMI/PDH/DXGI/NVML/ACPI providers",
      "evidence": "provider readings + hardware identity",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "rgb-software-detector",
      "name": "RGB Software Detector",
      "group": "HARDWARE",
      "workspace": "Hardware",
      "order": 6,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Detect RGB overhead",
      "provider": "WMI/PDH/DXGI/NVML/ACPI providers",
      "evidence": "provider readings + hardware identity",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "msi-safe-optimizer",
      "name": "MSI Safe Optimizer",
      "group": "HARDWARE",
      "workspace": "Hardware",
      "order": 7,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Inspect MSI safe profile",
      "provider": "WMI/PDH/DXGI/NVML/ACPI providers",
      "evidence": "provider readings + hardware identity",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "laptop-and-battery",
      "name": "Laptop & Battery",
      "group": "HARDWARE",
      "workspace": "Hardware",
      "order": 8,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Analyze battery & AC/DC policy",
      "provider": "WMI/PDH/DXGI/NVML/ACPI providers",
      "evidence": "provider readings + hardware identity",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "windows-optimization",
      "name": "Windows Optimization",
      "group": "WINDOWS",
      "workspace": "Privacy, Startup & System",
      "order": 1,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Preview Windows preferences",
      "provider": "Registry/WMI/COM/Event Log + elevated Worker",
      "evidence": "configuration diff + Windows event evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Guarded mutation",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "startup-manager",
      "name": "Startup Manager",
      "group": "WINDOWS",
      "workspace": "Privacy, Startup & System",
      "order": 2,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Apply startup policy",
      "provider": "Registry/WMI/COM/Event Log + elevated Worker",
      "evidence": "configuration diff + Windows event evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Guarded mutation",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "boot-optimizer",
      "name": "Boot Optimizer",
      "group": "WINDOWS",
      "workspace": "Privacy, Startup & System",
      "order": 3,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Analyze boot timeline",
      "provider": "Registry/WMI/COM/Event Log + elevated Worker",
      "evidence": "configuration diff + Windows event evidence",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "app-load-optimizer",
      "name": "App Load Optimizer",
      "group": "WINDOWS",
      "workspace": "Privacy, Startup & System",
      "order": 4,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Measure application launch",
      "provider": "Registry/WMI/COM/Event Log + elevated Worker",
      "evidence": "configuration diff + Windows event evidence",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "process-and-task-manager",
      "name": "Process & Task Manager",
      "group": "WINDOWS",
      "workspace": "Privacy, Startup & System",
      "order": 5,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Apply process policy",
      "provider": "Registry/WMI/COM/Event Log + elevated Worker",
      "evidence": "configuration diff + Windows event evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Guarded mutation",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "windows-services",
      "name": "Windows Services",
      "group": "WINDOWS",
      "workspace": "Privacy, Startup & System",
      "order": 6,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Apply service policy",
      "provider": "Registry/WMI/COM/Event Log + elevated Worker",
      "evidence": "configuration diff + Windows event evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Guarded mutation",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "scheduled-tasks",
      "name": "Scheduled Tasks",
      "group": "WINDOWS",
      "workspace": "Privacy, Startup & System",
      "order": 7,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Run or restore scheduled task",
      "provider": "Registry/WMI/COM/Event Log + elevated Worker",
      "evidence": "configuration diff + Windows event evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Guarded mutation",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "debloat-center",
      "name": "Debloat Center",
      "group": "WINDOWS",
      "workspace": "Privacy, Startup & System",
      "order": 8,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Preview app removal",
      "provider": "Registry/WMI/COM/Event Log + elevated Worker",
      "evidence": "configuration diff + Windows event evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Guarded mutation",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "windows-update",
      "name": "Windows Update",
      "group": "WINDOWS",
      "workspace": "Privacy, Startup & System",
      "order": 9,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Check Windows Update state",
      "provider": "Registry/WMI/COM/Event Log + elevated Worker",
      "evidence": "configuration diff + Windows event evidence",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "repair-and-troubleshooting",
      "name": "Repair & Troubleshooting",
      "group": "WINDOWS",
      "workspace": "Privacy, Startup & System",
      "order": 10,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Run repair workflow",
      "provider": "Registry/WMI/COM/Event Log + elevated Worker",
      "evidence": "configuration diff + Windows event evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Guarded mutation",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "storage-center",
      "name": "Storage Center",
      "group": "STORAGE",
      "workspace": "Storage & Cleanup",
      "order": 1,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Analyze storage",
      "provider": "Storage API + safe file operations",
      "evidence": "path manifest + hash/size evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "cleanup-center",
      "name": "Cleanup Center",
      "group": "STORAGE",
      "workspace": "Storage & Cleanup",
      "order": 2,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Preview cleanup",
      "provider": "Storage API + safe file operations",
      "evidence": "path manifest + hash/size evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "duplicate-and-large-files",
      "name": "Duplicate & Large Files",
      "group": "STORAGE",
      "workspace": "Storage & Cleanup",
      "order": 3,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Quarantine duplicate safely",
      "provider": "Storage API + safe file operations",
      "evidence": "path manifest + hash/size evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "drive-optimization",
      "name": "Drive Optimization",
      "group": "STORAGE",
      "workspace": "Storage & Cleanup",
      "order": 4,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Optimize selected volume",
      "provider": "Storage API + safe file operations",
      "evidence": "path manifest + hash/size evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "network-center",
      "name": "Network Center",
      "group": "NETWORK",
      "workspace": "Network",
      "order": 1,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Run network diagnostics",
      "provider": "WinSock/IP Helper/DNS native providers",
      "evidence": "probe results + route/DNS evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "dns-and-latency",
      "name": "DNS & Latency",
      "group": "NETWORK",
      "workspace": "Network",
      "order": 2,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Apply DNS profile",
      "provider": "WinSock/IP Helper/DNS native providers",
      "evidence": "probe results + route/DNS evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "network-profiles",
      "name": "Network Profiles",
      "group": "NETWORK",
      "workspace": "Network",
      "order": 3,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Apply network profile",
      "provider": "WinSock/IP Helper/DNS native providers",
      "evidence": "probe results + route/DNS evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "streaming-center",
      "name": "Streaming Center",
      "group": "CREATOR",
      "workspace": "Creator, Recovery & Settings",
      "order": 1,
      "surface": "APPLICATION_WORKFLOW",
      "primaryAction": "Open creator workspace",
      "provider": "WASAPI/MIDI/Media Foundation/creator adapters",
      "evidence": "device/session report + export evidence",
      "controls": [
        "Run",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Configure",
        "Run",
        "Verify",
        "Export"
      ],
      "rollback": false,
      "risk": "Informational / bounded",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "audio-and-dj-performance",
      "name": "Audio & DJ Performance",
      "group": "CREATOR",
      "workspace": "Creator, Recovery & Settings",
      "order": 2,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Configure audio/DJ session",
      "provider": "WASAPI/MIDI/Media Foundation/creator adapters",
      "evidence": "device/session report + export evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "webcam-diagnostics",
      "name": "Webcam Diagnostics",
      "group": "CREATOR",
      "workspace": "Creator, Recovery & Settings",
      "order": 3,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Run webcam diagnostics",
      "provider": "WASAPI/MIDI/Media Foundation/creator adapters",
      "evidence": "device/session report + export evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "privacy-center",
      "name": "Privacy Center",
      "group": "PRIVACY & SECURITY",
      "workspace": "Privacy, Startup & System",
      "order": 1,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Apply privacy profile",
      "provider": "Windows Security/Registry/Trust APIs",
      "evidence": "policy diff + trust/security evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Guarded mutation",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "security-health",
      "name": "Security Health",
      "group": "PRIVACY & SECURITY",
      "workspace": "Privacy, Startup & System",
      "order": 2,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Run security health fix",
      "provider": "Windows Security/Registry/Trust APIs",
      "evidence": "policy diff + trust/security evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Guarded mutation",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "lcd-performance-guard",
      "name": "LCD Performance Guard",
      "group": "PRIVACY & SECURITY",
      "workspace": "Privacy, Startup & System",
      "order": 3,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Apply display policy",
      "provider": "Windows Security/Registry/Trust APIs",
      "evidence": "policy diff + trust/security evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Guarded mutation",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "trust-center",
      "name": "Trust Center",
      "group": "PRIVACY & SECURITY",
      "workspace": "Privacy, Startup & System",
      "order": 4,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Run trust audit",
      "provider": "Windows Security/Registry/Trust APIs",
      "evidence": "policy diff + trust/security evidence",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Guarded mutation",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "scheduled-automation",
      "name": "Scheduled Automation",
      "group": "AUTOMATION",
      "workspace": "Optimize",
      "order": 1,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Create automation rule",
      "provider": "Rule engine + typed ActionId scheduler",
      "evidence": "rule conflict report + execution history",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "task-and-rule-system",
      "name": "Task & Rule System",
      "group": "AUTOMATION",
      "workspace": "Optimize",
      "order": 2,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Apply rule set",
      "provider": "Rule engine + typed ActionId scheduler",
      "evidence": "rule conflict report + execution history",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "backup-snapshot-center",
      "name": "Backup Snapshot Center",
      "group": "BACKUP & RECOVERY",
      "workspace": "Creator, Recovery & Settings",
      "order": 1,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Create configuration snapshot",
      "provider": "Encrypted journal + snapshot/recovery engine",
      "evidence": "encrypted snapshot + integrity result",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "restore-and-rollback",
      "name": "Restore & Rollback",
      "group": "BACKUP & RECOVERY",
      "workspace": "Creator, Recovery & Settings",
      "order": 2,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Restore selected change",
      "provider": "Encrypted journal + snapshot/recovery engine",
      "evidence": "encrypted snapshot + integrity result",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "emergency-recovery",
      "name": "Emergency Recovery",
      "group": "BACKUP & RECOVERY",
      "workspace": "Creator, Recovery & Settings",
      "order": 3,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Run recovery reconcile",
      "provider": "Encrypted journal + snapshot/recovery engine",
      "evidence": "encrypted snapshot + integrity result",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "benchmark-center",
      "name": "Benchmark Center",
      "group": "REPORTS & TESTS",
      "workspace": "Creator, Recovery & Settings",
      "order": 1,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Run benchmark suite",
      "provider": "Benchmark/evidence/report engine",
      "evidence": "benchmark dataset + comparison report",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "before-after-report",
      "name": "Before / After Report",
      "group": "REPORTS & TESTS",
      "workspace": "Creator, Recovery & Settings",
      "order": 2,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Compare before/after evidence",
      "provider": "Benchmark/evidence/report engine",
      "evidence": "benchmark dataset + comparison report",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "research-mode",
      "name": "Research Mode",
      "group": "REPORTS & TESTS",
      "workspace": "Creator, Recovery & Settings",
      "order": 3,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Start research protocol",
      "provider": "Benchmark/evidence/report engine",
      "evidence": "benchmark dataset + comparison report",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "application-health",
      "name": "Application Health",
      "group": "REPORTS & TESTS",
      "workspace": "Creator, Recovery & Settings",
      "order": 4,
      "surface": "NATIVE_ANALYSIS",
      "primaryAction": "Run application health check",
      "provider": "Benchmark/evidence/report engine",
      "evidence": "benchmark dataset + comparison report",
      "controls": [
        "Run analysis",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Run",
        "Verify",
        "Save Evidence"
      ],
      "rollback": false,
      "risk": "Bounded native analysis",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "update-center",
      "name": "Update Center",
      "group": "TOOLS & SETTINGS",
      "workspace": "Creator, Recovery & Settings",
      "order": 1,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Check application updates",
      "provider": "Application services + policy boundaries",
      "evidence": "configuration/audit record",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "settings",
      "name": "Settings",
      "group": "TOOLS & SETTINGS",
      "workspace": "Creator, Recovery & Settings",
      "order": 2,
      "surface": "WINDOWS_CONFIGURATION",
      "primaryAction": "Save application configuration",
      "provider": "Application services + policy boundaries",
      "evidence": "configuration/audit record",
      "controls": [
        "Preview change",
        "Consent",
        "Backup snapshot",
        "Apply",
        "Verify",
        "Rollback",
        "Export evidence"
      ],
      "lifecycle": [
        "Discover",
        "Analyze",
        "Preview",
        "Consent",
        "Backup",
        "Apply",
        "Verify",
        "Recover"
      ],
      "rollback": true,
      "risk": "Safe, typed, reversible",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "reports-center",
      "name": "Reports Center",
      "group": "TOOLS & SETTINGS",
      "workspace": "Creator, Recovery & Settings",
      "order": 3,
      "surface": "APPLICATION_WORKFLOW",
      "primaryAction": "Open report center",
      "provider": "Application services + policy boundaries",
      "evidence": "configuration/audit record",
      "controls": [
        "Run",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Configure",
        "Run",
        "Verify",
        "Export"
      ],
      "rollback": false,
      "risk": "Informational / bounded",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "test-center",
      "name": "Test Center",
      "group": "TOOLS & SETTINGS",
      "workspace": "Creator, Recovery & Settings",
      "order": 4,
      "surface": "APPLICATION_WORKFLOW",
      "primaryAction": "Run product self-test",
      "provider": "Application services + policy boundaries",
      "evidence": "configuration/audit record",
      "controls": [
        "Run",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Configure",
        "Run",
        "Verify",
        "Export"
      ],
      "rollback": false,
      "risk": "Informational / bounded",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "plugin-manager",
      "name": "Plugin Manager",
      "group": "TOOLS & SETTINGS",
      "workspace": "Creator, Recovery & Settings",
      "order": 5,
      "surface": "APPLICATION_WORKFLOW",
      "primaryAction": "Validate plugin policy",
      "provider": "Application services + policy boundaries",
      "evidence": "configuration/audit record",
      "controls": [
        "Run",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Configure",
        "Run",
        "Verify",
        "Export"
      ],
      "rollback": false,
      "risk": "Informational / bounded",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "discord-webhook",
      "name": "Discord Webhook",
      "group": "TOOLS & SETTINGS",
      "workspace": "Creator, Recovery & Settings",
      "order": 6,
      "surface": "APPLICATION_WORKFLOW",
      "primaryAction": "Test webhook configuration",
      "provider": "Application services + policy boundaries",
      "evidence": "configuration/audit record",
      "controls": [
        "Run",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Configure",
        "Run",
        "Verify",
        "Export"
      ],
      "rollback": false,
      "risk": "Informational / bounded",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "license-center",
      "name": "License Center",
      "group": "TOOLS & SETTINGS",
      "workspace": "Creator, Recovery & Settings",
      "order": 7,
      "surface": "APPLICATION_WORKFLOW",
      "primaryAction": "Validate license state",
      "provider": "Application services + policy boundaries",
      "evidence": "configuration/audit record",
      "controls": [
        "Run",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Configure",
        "Run",
        "Verify",
        "Export"
      ],
      "rollback": false,
      "risk": "Informational / bounded",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "knowledge-base",
      "name": "Knowledge Base",
      "group": "TOOLS & SETTINGS",
      "workspace": "Creator, Recovery & Settings",
      "order": 8,
      "surface": "APPLICATION_WORKFLOW",
      "primaryAction": "Search help center",
      "provider": "Application services + policy boundaries",
      "evidence": "configuration/audit record",
      "controls": [
        "Run",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Configure",
        "Run",
        "Verify",
        "Export"
      ],
      "rollback": false,
      "risk": "Informational / bounded",
      "target": "Windows/user configuration or selected device scope"
    },
    {
      "id": "about-hyperboostx",
      "name": "About HyperBoostX",
      "group": "TOOLS & SETTINGS",
      "workspace": "Creator, Recovery & Settings",
      "order": 9,
      "surface": "APPLICATION_WORKFLOW",
      "primaryAction": "Open product information",
      "provider": "Application services + policy boundaries",
      "evidence": "configuration/audit record",
      "controls": [
        "Run",
        "Inspect result",
        "Save evidence",
        "Export report"
      ],
      "lifecycle": [
        "Discover",
        "Configure",
        "Run",
        "Verify",
        "Export"
      ],
      "rollback": false,
      "risk": "Informational / bounded",
      "target": "Application workspace"
    }
  ]
};
