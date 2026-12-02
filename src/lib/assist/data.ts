export type Speaker = "customer" | "agent";
export interface ScriptLine { speaker: Speaker; text: string; trigger?: RecId }
export type RecId = "bb001" | "lights" | "escalate";

export const CUSTOMER = {
  name: "Rahul Sharma",
  id: "CUST-48213 (fictional)",
  plan: "FiberHome 200 Mbps",
  location: "Pune, MH",
  since: "Customer since 2021",
};

export const SCRIPT: ScriptLine[] = [
  { speaker: "agent", text: "Thank you for calling Nimbus Telecom, this is Alex. How can I help you today?" },
  { speaker: "customer", text: "Hi, my broadband connection has stopped working since this morning.", trigger: "bb001" },
  { speaker: "agent", text: "I'm sorry to hear that. Could you confirm whether your router is powered on?" },
  { speaker: "customer", text: "Yes, it's on, but the internet light is blinking red.", trigger: "lights" },
  { speaker: "agent", text: "Thanks. Let's restart it — please switch it off, wait 30 seconds, then switch it back on." },
  { speaker: "customer", text: "Okay… it's back on, but the restart didn't help. Still no internet.", trigger: "escalate" },
];

export interface Recommendation {
  id: RecId;
  title: string;
  issue: string;
  steps: string[];
  sop: { code: string; title: string; summary: string };
  kind: "steps" | "escalation";
}

export const RECOMMENDATIONS: Record<RecId, Recommendation> = {
  bb001: {
    id: "bb001", kind: "steps", issue: "Broadband connectivity",
    title: "Customer reports no broadband since this morning",
    steps: [
      "Confirm whether the router is powered on.",
      "Check the router's status lights.",
      "Guide the customer through restarting the router.",
      "Check whether the issue remains unresolved.",
    ],
    sop: { code: "SOP BB-001", title: "Connectivity troubleshooting", summary: "Standard first-line checks for total loss of broadband service. Complete steps in order before escalating. Do not ask for passwords or OTPs." },
  },
  lights: {
    id: "lights", kind: "steps", issue: "Router status: red internet light",
    title: "Blinking red internet light detected",
    steps: [
      "Red blinking = no signal from the line. Check the fibre/WAN cable is firmly connected.",
      "Ask the customer to restart the router (power off 30 seconds).",
      "If still red after 3 minutes, check outage status for the area.",
    ],
    sop: { code: "SOP BB-004", title: "Router status light reference", summary: "Green solid: online. Green blinking: syncing. Red blinking: no line signal. Red solid: hardware fault — escalate." },
  },
  escalate: {
    id: "escalate", kind: "escalation", issue: "Unresolved after restart",
    title: "Restart did not resolve — consider escalation",
    steps: [
      "Check the connection status and simulated service outage information.",
      "No outage in Pune, MH (simulated) — fault is likely on the customer's line.",
      "Create a technical escalation request (Tier 2, 24h SLA).",
      "Tell the customer the reference number and expected callback time.",
    ],
    sop: { code: "SOP ESC-002", title: "Technical escalation", summary: "Escalate when SOP BB-001 is complete and no area outage exists. Agent confirms before submitting." },
  },
};

export interface Answer { keywords: string[]; question: string; answer: string; sop: string; followUps: string[] }

export const ANSWERS: Answer[] = [
  { question: "What should I do if restarting the router doesn't work?", keywords: ["restart", "reboot", "doesn't work", "didn't work", "not work"], answer: "Check the connection status and simulated service outage information. If the issue persists, create a technical escalation request.", sop: "SOP BB-001 · Step 4", followUps: ["How do I check for an outage?", "How do I escalate?"] },
  { question: "How do I check for an outage?", keywords: ["outage", "area", "down"], answer: "Open Network Status and search the customer's area. Simulated status for Pune, MH: no active outage. If an outage is listed, share the estimated restore time and do not escalate.", sop: "SOP NW-010", followUps: ["How do I escalate?", "Can I offer compensation?"] },
  { question: "What do the router lights mean?", keywords: ["light", "led", "red", "green", "blink"], answer: "Green solid: online. Green blinking: syncing. Red blinking: no line signal — check cables and restart. Red solid: hardware fault — escalate for replacement.", sop: "SOP BB-004", followUps: ["What should I do if restarting the router doesn't work?"] },
  { question: "How do I escalate?", keywords: ["escalat", "tier 2", "ticket"], answer: "Confirm SOP BB-001 is complete and no outage exists. Create a Tier 2 technical escalation with the router light status and steps tried. Share the reference number with the customer.", sop: "SOP ESC-002", followUps: ["What is the escalation SLA?", "Can I schedule a technician?"] },
  { question: "What is the escalation SLA?", keywords: ["sla", "how long", "callback", "time"], answer: "Tier 2 contacts the customer within 24 hours. If a technician visit is needed, it is scheduled within 48 hours.", sop: "SOP ESC-002 · SLA", followUps: ["Can I offer compensation?"] },
  { question: "How do I verify the customer?", keywords: ["verify", "identity", "authenticate", "otp", "password"], answer: "Confirm the registered name and the last 4 digits of the account number. Never ask for passwords or OTPs.", sop: "SOP ID-001", followUps: ["What should I do if restarting the router doesn't work?"] },
  { question: "Can I offer compensation?", keywords: ["compensat", "refund", "credit", "discount"], answer: "Service credit applies only for outages longer than 24 hours. Note the request in the escalation; the agent cannot apply credit directly.", sop: "SOP BL-005", followUps: ["How do I escalate?"] },
  { question: "Can I schedule a technician?", keywords: ["technician", "visit", "engineer"], answer: "Technician visits are booked by Tier 2 after escalation. Collect a preferred time window and add it to the escalation notes.", sop: "SOP ESC-003", followUps: ["What is the escalation SLA?"] },
];

export const FALLBACK = "I don't have an approved answer for that yet. Please check the SOP library or ask your supervisor.";
export const STARTER_QUESTIONS = ["What should I do if restarting the router doesn't work?", "What do the router lights mean?", "How do I verify the customer?"];
