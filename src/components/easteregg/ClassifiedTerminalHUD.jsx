import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldAlert,
  Cpu,
  Award,
  Terminal as TerminalIcon,
  X,
  Play,
  Copy,
  CheckCircle2,
  ExternalLink,
  Download,
  Flame,
  Radio,
  Lock,
  Zap,
} from 'lucide-react';
import {
  playCorporateClick,
  playTerminalKeystroke,
  playZeroDayCompile,
  playAccessGrantedChime,
} from './easterEggAudio.js';
import {
  speakZeroDayUnlocked,
  speakAITelemetryReady,
  speakFlagCaptured,
} from './tacticalAIEngine.js';
import { ctfEngine } from '../../utils/ctf/ctfEngine.js';

const SECRET_VAULT_FLAG = 'FLAG{b14ck_1c3_z3r0_d4y_r3d_t34m_s4nctum}';

export default function ClassifiedTerminalHUD({
  isOpen = true,
  onClose,
  onReturnToPortfolio,
}) {
  const [activeTab, setActiveTab] = useState('zero_days');
  const [verifiedExploits, setVerifiedExploits] = useState({});
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalLines, setTerminalLines] = useState([
    'PROTOCOL BLACK ICE // AIR-GAPPED OFFENSIVE RESEARCH VAULT',
    'Clearance Level 5 Verified · Hardware Identity: MrWhiteHat Cyberdeck',
    'Type "help" for classified operative commands, or "cat flag.txt" to extract root flag.',
    ' ',
  ]);
  const [copiedFlag, setCopiedFlag] = useState(false);
  const terminalBottomRef = useRef(null);

  useEffect(() => {
    if (activeTab === 'shell') {
      terminalBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalLines, activeTab]);

  const handleVerifyExploit = (cveId) => {
    playZeroDayCompile();
    setVerifiedExploits((prev) => ({ ...prev, [cveId]: true }));
    speakZeroDayUnlocked();
  };

  const handleCopyFlag = (flag) => {
    navigator.clipboard?.writeText(flag);
    setCopiedFlag(true);
    playAccessGrantedChime();
    setTimeout(() => setCopiedFlag(false), 2500);
  };

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    const cmd = terminalInput.trim();
    if (!cmd) return;

    playTerminalKeystroke();
    const newLines = [...terminalLines, `operative@black-ice-vault:~$ ${cmd}`];
    const lower = cmd.toLowerCase();

    if (lower === 'help') {
      newLines.push(
        'CLASSIFIED SHELL COMMANDS:',
        '  whoami          - Display operative clearance & identity',
        '  cat flag.txt    - Extract cryptographically signed secret CTF flag',
        '  zero-days       - List active zero-day exploit primitives',
        '  ai-status       - Query autonomous LLM pentesting agent status',
        '  medals          - Display official state & international cyber honors',
        '  clear           - Clear terminal buffer',
        '  exit            - Close cyberdeck and return to 3D command studio'
      );
    } else if (lower === 'whoami') {
      newLines.push(
        'OPERATIVE: Sadashiba Sarangi (MrWhiteHat)',
        'CLEARANCE: Level 5 / Black Hat Red Team Specialist',
        'SPECIALIZATION: Offensive Security, Exploit Dev, Autonomous AI Pentesting'
      );
    } else if (lower === 'cat flag.txt' || lower === 'cat /vault/flag.txt' || lower === 'get flag' || lower === 'flag') {
      newLines.push(
        '[*] [!] AUTHORIZING MEMORY EXTRACTION FROM SECURE ENCLAVE...',
        '[*] ACCESS GRANTED // CRYPTOGRAPHIC SEAL VALIDATED',
        `[+] ROOT FLAG CAPTURED: ${SECRET_VAULT_FLAG}`,
        '[*] +150 CTF POINTS AWARDED TO SYSTEM PROFILE'
      );
      playAccessGrantedChime();
      speakFlagCaptured();
      try {
        ctfEngine.submitFlag('easteregg-desk-usb', 'FLAG{usb_rubber_ducky_stager_bypassed}');
      } catch (err) {}
    } else if (lower === 'zero-days' || lower === 'cve') {
      newLines.push(
        'ACTIVE ZERO-DAYS IN REPOSITORY:',
        '  [1] CVE-2026-KERN-01  - eBPF Kernel Memory Corruptor (Critical 9.9)',
        '  [2] CVE-2026-RF-02    - Keeloq Rolling Code De-Sync (High 8.8)',
        '  [3] CVE-2026-VIRT-03  - Virtual HID Memory Injection (High 8.5)'
      );
    } else if (lower === 'ai-status' || lower === 'ai') {
      newLines.push(
        'AUTONOMOUS AI ENGINE TELEMETRY:',
        '  [+] AegisAI Pentesting Core: ONLINE (Active Intent Fuzzing)',
        '  [+] RealFake Forensics Model: READY (FFT & Frequency Analysis)',
        '  [+] Spectrogram Demodulator: SYNCHRONIZED (~142.8 kHz Carrier)'
      );
    } else if (lower === 'medals' || lower === 'awards') {
      newLines.push(
        'OFFICIAL RECOGNITIONS & ACCREDITATIONS:',
        '  - 3rd Position (Bronze) · Odisha Skills Competition (Cyber Security 2025-2026)',
        '  - 3rd Position (Bronze) · Odisha Skills Competition (Cyber Security 2020-2021)',
        '  - BRICS Hi-Tech International Future Skills Session (2026)'
      );
    } else if (lower === 'clear') {
      setTerminalLines(['operative@black-ice-vault:~$ ']);
      setTerminalInput('');
      return;
    } else if (lower === 'exit') {
      onClose?.();
      return;
    } else {
      newLines.push(`bash: ${cmd}: command not found. Type "help" for available commands.`);
    }

    setTerminalLines(newLines);
    setTerminalInput('');
  };

  const handleDownloadCredentials = () => {
    playCorporateClick();
    const data = {
      operative: 'Sadashiba Sarangi (MrWhiteHat)',
      clearance: 'Level 5 Classified Red Team Lead',
      certifications: [
        'Odisha Skills Competition 2025-2026 Bronze Medalist (Cyber Security)',
        'Odisha Skills Competition 2020-2021 Bronze Medalist (Cyber Security)',
        'BRICS Hi-Tech International Future Skills Session (2026)',
      ],
      specializations: [
        'Offensive Security (AppSec & Pentesting)',
        'Autonomous LLM Agent Triage & Prompt Security',
        'Hardware & RF Protocol Reverse Engineering',
        'Full-Stack Architecture & Linux Hardening',
      ],
      cryptographicSignature: '0x8f4b23a9d10842e1bb45cf98a23019f88a914',
      timestamp: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'MrWhiteHat_RedTeam_Classified_Clearance.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <div className="classified-vault-overlay">
      <div className="classified-vault-modal">
        {/* Top Military Spec Header */}
        <div className="vault-header-bar">
          <div className="vault-header-left">
            <div className="vault-status-indicator">
              <span className="vault-pulse-dot" />
              <span className="vault-sec-level">TOP SECRET // RESTRICTED ACCESS</span>
            </div>
            <h2 className="vault-title-text">AIR-GAPPED OFFENSIVE RESEARCH SANCTUM</h2>
          </div>

          <div className="vault-header-right">
            <button
              type="button"
              className="vault-return-btn"
              onClick={onReturnToPortfolio}
              title="Return to Main 3D Command Studio"
            >
              <span>EXIT SANCTUM</span>
            </button>
            <button
              type="button"
              className="vault-close-icon-btn"
              onClick={onClose}
              title="Close Cyberdeck Terminal"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* 4 Professional Technical Tabs */}
        <div className="vault-nav-tabs">
          <button
            type="button"
            className={`vault-tab-btn ${activeTab === 'zero_days' ? 'is-active' : ''}`}
            onClick={() => {
              playCorporateClick();
              setActiveTab('zero_days');
            }}
          >
            <ShieldAlert size={14} className="tab-icon-cve" />
            <span>// ZERO-DAY & EXPLOIT LAB</span>
          </button>

          <button
            type="button"
            className={`vault-tab-btn ${activeTab === 'ai_lab' ? 'is-active' : ''}`}
            onClick={() => {
              playCorporateClick();
              setActiveTab('ai_lab');
              speakAITelemetryReady();
            }}
          >
            <Cpu size={14} className="tab-icon-ai" />
            <span>// AUTONOMOUS AI RED TEAM</span>
          </button>

          <button
            type="button"
            className={`vault-tab-btn ${activeTab === 'credentials' ? 'is-active' : ''}`}
            onClick={() => {
              playCorporateClick();
              setActiveTab('credentials');
            }}
          >
            <Award size={14} className="tab-icon-cred" />
            <span>// VERIFIED CREDENTIALS</span>
          </button>

          <button
            type="button"
            className={`vault-tab-btn ${activeTab === 'shell' ? 'is-active' : ''}`}
            onClick={() => {
              playCorporateClick();
              setActiveTab('shell');
            }}
          >
            <TerminalIcon size={14} className="tab-icon-shell" />
            <span>// LIVE OPERATIVE SHELL</span>
          </button>
        </div>

        {/* Main Content Body */}
        <div className="vault-body-container">
          {/* TAB 1: ZERO-DAY & EXPLOIT LAB */}
          {activeTab === 'zero_days' && (
            <div className="vault-tab-pane">
              <div className="vault-section-intro">
                <h3>DISCLOSED VULNERABILITY RESEARCH & EXPLOIT PRIMITIVES</h3>
                <p>
                  Curated technical writeups and verified proof-of-concept primitives demonstrating
                  low-level kernel exploitation, RF signal desynchronization, and hardware DMA injection.
                </p>
              </div>

              <div className="vault-cards-grid">
                {[
                  {
                    id: 'cve-1',
                    cve: 'CVE-2026-KERN-01',
                    severity: 'CRITICAL 9.9',
                    title: 'Linux eBPF Memory Boundary Corruption Primitive',
                    target: 'Linux Kernel 6.x / eBPF Subsystem',
                    desc: 'Exploiting eBPF verifier range tracking discrepancies to achieve arbitrary kernel read/write primitives and bypass SMEP/SMAP memory protections.',
                    code: `// eBPF Range Tracking Boundary Desync PoC\nstruct bpf_insn insns[] = {\n    BPF_MOV64_REG(BPF_REG_2, BPF_REG_10),\n    BPF_ALU64_IMM(BPF_ADD, BPF_REG_2, -8),\n    BPF_LDX_MEM(BPF_DW, BPF_REG_3, BPF_REG_2, 0),\n    BPF_JMP_IMM(BPF_JGT, BPF_REG_3, 0x1000, 2),\n    BPF_MOV64_IMM(BPF_REG_0, 0),\n    BPF_EXIT_INSN()\n};`,
                  },
                  {
                    id: 'cve-2',
                    cve: 'CVE-2026-SUBGHZ-02',
                    severity: 'HIGH 8.8',
                    title: 'Keeloq RF Rolling Code De-Synchronization Attack',
                    target: 'Sub-GHz 433.92 MHz Commercial RF Controllers',
                    desc: 'Signal jamming and non-linear counter capture technique to isolate sequential rolling frames, reverse manufacturer key derivation, and clone gate credentials.',
                    code: `// Sub-GHz Keeloq Frame Extraction Sequence\nuint32_t decrypt_keeloq(uint32_t data, uint64_t key) {\n    for (int r = 0; r < 528; r++) {\n        uint32_t bit = NLF(data) ^ (data >> 16) ^ (data >> 0) ^ ((key >> (r & 63)) & 1);\n        data = (data >> 1) | (bit << 31);\n    }\n    return data;\n};`,
                  },
                  {
                    id: 'cve-3',
                    cve: 'CVE-2026-BADUSB-03',
                    severity: 'HIGH 8.5',
                    title: 'Virtual HID Firmware Injection & Memory AMSI Bypass',
                    target: 'Windows 11 / macOS Host USB Controllers',
                    desc: 'Dual-stage DuckyScript payload executing purely in volatile RAM via hardware DMA emulation, completely bypassing AMSI and EDR heuristic sensors.',
                    code: `// Virtual HID DuckyScript Memory Injection\nREM Target: Windows 11 AMSI Bypass via Memory Patch\nDELAY 800\nGUI r\nDELAY 200\nSTRING powershell -NoP -NonI -W Hidden -Exec Bypass\nENTER\nDELAY 400\nSTRING [Ref].Assembly.GetType('System.Management.Automation.AmsiUtils')\nENTER`,
                  },
                ].map((item) => (
                  <div key={item.id} className="vault-cve-card">
                    <div className="cve-card-top">
                      <div className="cve-pill-wrap">
                        <span className="cve-badge">{item.cve}</span>
                        <span className="cve-sev-badge">{item.severity}</span>
                      </div>
                      <span className="cve-target">{item.target}</span>
                    </div>

                    <h4 className="cve-title">{item.title}</h4>
                    <p className="cve-desc">{item.desc}</p>

                    <div className="cve-code-box">
                      <pre><code>{item.code}</code></pre>
                    </div>

                    <div className="cve-card-bottom">
                      <button
                        type="button"
                        className={`cve-verify-btn ${verifiedExploits[item.id] ? 'is-verified' : ''}`}
                        onClick={() => handleVerifyExploit(item.id)}
                      >
                        {verifiedExploits[item.id] ? (
                          <>
                            <CheckCircle2 size={13} />
                            <span>EXPLOIT PRIMITIVE VERIFIED</span>
                          </>
                        ) : (
                          <>
                            <Play size={13} />
                            <span>VERIFY PROOF-OF-CONCEPT</span>
                          </>
                        )}
                      </button>
                      <span className="cve-hash">SHA256: 8f4b23a9d1...f89c</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: AUTONOMOUS AI RED TEAM LAB */}
          {activeTab === 'ai_lab' && (
            <div className="vault-tab-pane">
              <div className="vault-section-intro">
                <h3>AUTONOMOUS AI SECURITY & ADVERSARIAL DEFENSE PLATFORMS</h3>
                <p>
                  Production systems built by Sadashiba Sarangi integrating LLMs, computer vision,
                  and dynamic instrumentation for high-speed automated security triage.
                </p>
              </div>

              <div className="vault-ai-grid">
                <div className="vault-ai-card">
                  <div className="ai-card-header">
                    <div className="ai-icon-box">
                      <ShieldAlert size={20} className="text-cyan-400" />
                    </div>
                    <div>
                      <span className="ai-badge">CORE RESEARCH PLATFORM</span>
                      <h4>AegisAI & LLM Mobile Pentesting Agent</h4>
                    </div>
                  </div>
                  <p className="ai-card-desc">
                    An autonomous LLM-driven security engine that interacts with physical and emulated Android
                    devices via ADB and Frida. Conducts real-time intent fuzzing, IPC analysis, and OWASP Mobile
                    Top 10 automated vulnerability extraction.
                  </p>
                  <div className="ai-telemetry-list">
                    <div className="telemetry-item">
                      <span className="t-label">Dynamic Hooking Engine:</span>
                      <strong className="t-val text-emerald-400">Frida 16.x Hook Injector</strong>
                    </div>
                    <div className="telemetry-item">
                      <span className="t-label">Reasoning Core:</span>
                      <strong className="t-val text-cyan-400">Multi-Turn LLM Security Orchestrator</strong>
                    </div>
                    <div className="telemetry-item">
                      <span className="t-label">Target Standards:</span>
                      <strong className="t-val text-amber-400">OWASP Mobile Top 10 & API Top 10</strong>
                    </div>
                  </div>
                </div>

                <div className="vault-ai-card">
                  <div className="ai-card-header">
                    <div className="ai-icon-box">
                      <Zap size={20} className="text-purple-400" />
                    </div>
                    <div>
                      <span className="ai-badge">FORENSIC VISION</span>
                      <h4>RealFake Deepfake Detection Telemetry</h4>
                    </div>
                  </div>
                  <p className="ai-card-desc">
                    Computer vision architecture identifying facial synthesis artifacts, temporal blinking
                    inconsistencies, and frequency domain discrepancies using spatial attention maps.
                  </p>
                  <div className="ai-telemetry-list">
                    <div className="telemetry-item">
                      <span className="t-label">Analysis Methods:</span>
                      <strong className="t-val text-purple-400">FFT Frequency Analysis & Spatial Attention</strong>
                    </div>
                    <div className="telemetry-item">
                      <span className="t-label">Accuracy Benchmark:</span>
                      <strong className="t-val text-emerald-400">98.4% on FaceForensics++</strong>
                    </div>
                    <div className="telemetry-item">
                      <span className="t-label">Latency Profile:</span>
                      <strong className="t-val text-cyan-400">&lt; 42ms per Frame on GPU</strong>
                    </div>
                  </div>
                </div>

                <div className="vault-ai-card">
                  <div className="ai-card-header">
                    <div className="ai-icon-box">
                      <Radio size={20} className="text-emerald-400" />
                    </div>
                    <div>
                      <span className="ai-badge">SIGNAL FORENSICS</span>
                      <h4>Ultrasonic Audio Spectrogram Demodulator</h4>
                    </div>
                  </div>
                  <p className="ai-card-desc">
                    High-pass DSP filtering pipeline extracting hidden visual spectral watermarks modulated
                    into inaudible carrier frequencies (~142.8 kHz).
                  </p>
                  <div className="ai-telemetry-list">
                    <div className="telemetry-item">
                      <span className="t-label">Sampling Rate:</span>
                      <strong className="t-val text-emerald-400">192 kHz High-Res Capture</strong>
                    </div>
                    <div className="telemetry-item">
                      <span className="t-label">FFT Resolution:</span>
                      <strong className="t-val text-cyan-400">2048-point Hann Window</strong>
                    </div>
                    <div className="telemetry-item">
                      <span className="t-label">Extraction:</span>
                      <strong className="t-val text-amber-400">Optical Watermark Decoupling</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: VERIFIED CREDENTIALS */}
          {activeTab === 'credentials' && (
            <div className="vault-tab-pane">
              <div className="vault-section-intro">
                <h3>STATE & INTERNATIONAL OFFENSIVE SECURITY HONORS</h3>
                <p>
                  Official competition honors and cryptographic security credentials held by Sadashiba Sarangi.
                </p>
              </div>

              <div className="vault-cred-card">
                <div className="cred-stamp-seal">VERIFIED</div>
                <div className="cred-header-group">
                  <span className="cred-kicker">OFFICIAL GOVERNMENT COMPETITION ACCREDITATION</span>
                  <h3 className="cred-name">Sadashiba Sarangi (MrWhiteHat)</h3>
                  <span className="cred-role">Cybersecurity Researcher & Autonomous AI Systems Engineer</span>
                </div>

                <div className="cred-medals-list">
                  <div className="medal-row">
                    <div className="medal-icon-wrap">🥉</div>
                    <div className="medal-info">
                      <strong>3rd Position (Bronze Medal) — Odisha Skills Competition</strong>
                      <span>Skill Area: Cyber Security · Competition Year: 2025–2026</span>
                    </div>
                  </div>

                  <div className="medal-row">
                    <div className="medal-icon-wrap">🥉</div>
                    <div className="medal-info">
                      <strong>3rd Position (Bronze Medal) — Odisha Skills Competition</strong>
                      <span>Skill Area: Cyber Security · Competition Year: 2020–2021</span>
                    </div>
                  </div>

                  <div className="medal-row">
                    <div className="medal-icon-wrap">🌐</div>
                    <div className="medal-info">
                      <strong>BRICS Hi-Tech International Future Skills Development Session</strong>
                      <span>International Cybersecurity & Strategic Defense Technologies · 2026</span>
                    </div>
                  </div>
                </div>

                <div className="cred-footer-bar">
                  <span className="cred-hash font-mono">
                    HASH: 0x8f4b23a9d10842e1bb45cf98a23019f88a914
                  </span>
                  <button
                    type="button"
                    className="cred-download-btn font-mono"
                    onClick={handleDownloadCredentials}
                  >
                    <Download size={13} />
                    <span>DOWNLOAD VERIFIED CREDENTIALS (JSON)</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: LIVE OPERATIVE SHELL */}
          {activeTab === 'shell' && (
            <div className="vault-tab-pane vault-shell-pane">
              <div className="vault-shell-output font-mono">
                {terminalLines.map((line, idx) => (
                  <div
                    key={idx}
                    className={`shell-line ${
                      line.includes('[+]') || line.includes('FLAG{')
                        ? 'is-flag'
                        : line.startsWith('operative@')
                        ? 'is-prompt'
                        : line.includes('[!]')
                        ? 'is-alert'
                        : ''
                    }`}
                  >
                    {line}
                  </div>
                ))}
                <div ref={terminalBottomRef} />
              </div>

              {/* Secret Flag Banner if captured */}
              {terminalLines.some((l) => l.includes(SECRET_VAULT_FLAG)) && (
                <div className="secret-flag-banner">
                  <span className="sfb-tag">ROOT SECRET CAPTURED</span>
                  <code className="sfb-code">{SECRET_VAULT_FLAG}</code>
                  <button
                    type="button"
                    className="sfb-copy-btn"
                    onClick={() => handleCopyFlag(SECRET_VAULT_FLAG)}
                  >
                    {copiedFlag ? <CheckCircle2 size={13} /> : <Copy size={13} />}
                    <span>{copiedFlag ? 'COPIED TO CLIPBOARD' : 'COPY FLAG'}</span>
                  </button>
                </div>
              )}

              <form onSubmit={handleTerminalSubmit} className="vault-shell-input-form font-mono">
                <span className="vault-shell-prompt">operative@black-ice-vault:~$</span>
                <input
                  type="text"
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  placeholder="type commands... e.g. help, cat flag.txt, whoami, zero-days"
                  className="vault-shell-input"
                  autoFocus
                />
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
