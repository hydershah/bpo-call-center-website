import type { Offering } from "@/lib/types";

export const technologies: Offering[] = [
  {
    slug: "conversational-ai",
    name: "Conversational AI & Voice Agents",
    category: "ai",
    icon: "bot",
    shortDescription:
      "AI voice agents that answer, qualify and schedule around the clock, then warm-transfer callers to our live agents when a person is needed.",
    metaTitle: "Conversational AI for Call Centers & Voice Bots",
    metaDescription:
      "Conversational AI for call centers that answers, qualifies and books 24/7, then hands callers to our live agents with full context. See how it works.",
    primaryKeyword: "conversational ai for call centers",
    secondaryKeywords: [
      "ai voice agent",
      "ai voice agents for call centers",
      "conversational ai contact center",
      "ai phone answering",
      "human in the loop ai",
    ],
    h1: "Conversational AI for Call Centers, Backed by Live Agents",
    heroSubtitle:
      "AI voice agents handle routine questions, qualification and after-hours calls. Our trained agents take over the moment a conversation needs judgment, empathy or a closer.",
    intro: [
      "Conversational AI for call centers is software that understands natural speech or text, responds in real time, and completes defined tasks such as answering FAQs, qualifying leads or booking appointments. In our contact center, AI voice agents handle routine, repeatable conversations and hand callers to a live human agent whenever a conversation needs judgment.",
      "We deploy an AI voice agent as a first layer, not a replacement for people. A typical setup answers inbound calls instantly, collects intent and qualifying details, applies the eligibility rules you define, and warm-transfers qualified or complex callers to an agent with a summary on screen. After hours, it captures details and schedules callbacks so no lead waits until morning. For a phone line run this way, with prices compared, see our [AI receptionist service](/services/ai-receptionist).",
      "Outbound use is handled carefully. In 2024 the FCC confirmed that AI-generated voices count as an \"artificial or prerecorded voice\" under the TCPA, so AI-voiced calls to consumers generally require prior express consent, and telemarketing calls require prior express written consent. We scope every program around consent records, disclosures, opt-out handling and state rules before launch.",
    ],
    benefits: [
      {
        title: "Instant answer at any volume",
        text: "AI voice agents pick up on the first ring, so callers are not stuck in queues during campaign surges, lunch hours or seasonal spikes.",
      },
      {
        title: "People where they matter",
        text: "Routine questions and data collection are automated, freeing our agents for objections, sensitive situations and the conversations that close.",
      },
      {
        title: "Consistent qualification",
        text: "Every caller gets the same questions and eligibility logic, which makes lead quality more predictable and easier to audit than ad hoc screening.",
      },
      {
        title: "Warm handoffs with context",
        text: "When the AI transfers a call, the agent sees the transcript, captured fields and reason for escalation, so callers never repeat themselves.",
      },
      {
        title: "Compliance built into the flow",
        text: "Disclosures, consent capture, opt-out handling and recording are designed into each conversation, and every call is logged for review.",
      },
    ],
    included: [
      "Use-case discovery to decide which call types to automate and which stay with live agents",
      "Conversation design: scripts, qualification logic, disclosures and fallback paths",
      "AI voice agent configured for inbound, after-hours or consented outbound calls",
      "Warm transfer to our live agents with a call summary and captured data",
      "CRM, calendar and dialer integration for lead records and booking",
      "Consent, opt-out and do-not-call handling aligned with TCPA and state rules",
      "Recordings, transcripts and QA review of both AI and human conversations",
      "Weekly tuning based on containment, transfer and drop-off analysis",
    ],
    process: [
      {
        title: "Map the call types",
        text: "We review your recordings, volumes and goals to choose conversations AI can handle well and to define clear escalation triggers.",
      },
      {
        title: "Design and test",
        text: "We build flows, connect your systems and test interruptions, accents, edge cases and handoffs before any live traffic.",
      },
      {
        title: "Launch with a human safety net",
        text: "We start on a controlled share of calls with agents monitoring, then expand as transfer quality and caller feedback hold up.",
      },
      {
        title: "Tune continuously",
        text: "We review transcripts, missed intents and outcomes every week, update logic and adjust the AI-to-human split as results come in.",
      },
    ],
    metrics: [
      "Containment rate (calls resolved without a transfer)",
      "Warm transfer rate and transfer acceptance",
      "Speed to answer and abandonment rate",
      "Qualified leads or appointments per 100 calls",
      "Escalation reasons and intent recognition accuracy",
      "Cost per resolved conversation",
    ],
    relatedIndustries: ["auto-insurance", "home-services", "solar", "hvac", "healthcare", "mortgage"],
    relatedServices: ["ai-chatbots", "lead-qualification", "after-hours-overflow"],
    faqs: [
      {
        q: "What is conversational AI in a call center?",
        a: "Conversational AI in a call center is software that uses speech recognition, language understanding and generated speech to hold two-way conversations with callers. It can answer common questions, collect information, qualify leads and book appointments. The strongest programs pair it with live agents, so callers who need judgment, empathy or a complex answer reach a person quickly.",
      },
      {
        q: "Will AI voice agents replace human call center agents?",
        a: "Not in the programs we run. AI voice agents are best at high-volume, predictable conversations such as intake, FAQs and scheduling. Live agents remain better at handling objections, emotional or sensitive calls and complex sales. We use AI to absorb routine work and volume spikes so our agents spend more of their time on conversations that actually need a person.",
      },
      {
        q: "Are AI voice calls legal under the TCPA?",
        a: "They can be, but they are regulated. In 2024 the FCC confirmed that AI-generated voices count as an artificial or prerecorded voice under the TCPA, so calls to consumers generally require prior express consent, and telemarketing calls require prior express written consent. State laws may add requirements. We design programs around documented consent, but confirm your use case with your own counsel.",
      },
      {
        q: "How does an AI voice agent hand off to a live agent?",
        a: "When the AI detects a trigger you define, such as a qualified lead, a request for a person, frustration or a question it cannot answer, it warm-transfers the call to an available agent. The agent sees the transcript, captured details and the reason for the transfer, so the caller does not repeat information and the conversation continues smoothly.",
      },
      {
        q: "Should callers be told they are talking to AI?",
        a: "We recommend it. Clear disclosure that the caller is speaking with an automated assistant, plus an easy way to reach a person, builds trust and reduces complaints. It also supports existing rules, such as the TCPA requirement that artificial or prerecorded voice messages identify the business responsible for the call at the start. Some states have added their own AI disclosure laws as well.",
      },
      {
        q: "How long does it take to launch conversational AI?",
        a: "It depends on integrations, approvals and testing. A narrow use case, such as after-hours intake or appointment booking, can often launch in a few weeks, while multi-intent programs connected to several systems take longer. We start with a pilot on a limited share of calls, review results with you and expand once quality is proven.",
      },
    ],
  },
  {
    slug: "accent-harmonizer",
    name: "Accent Harmonization",
    category: "ai",
    icon: "audio-lines",
    shortDescription:
      "Real-time voice processing that softens accents for clearer calls while keeping each agent's natural voice, tone and personality.",
    metaTitle: "Accent Neutralization Software for Call Centers",
    metaDescription:
      "Accent neutralization software that softens accents in real time for clearer calls while each agent keeps their own voice. See how our team puts it to work.",
    primaryKeyword: "accent neutralization software",
    secondaryKeywords: [
      "accent harmonization",
      "real-time accent conversion",
      "accent softening technology",
      "call center voice clarity",
      "accent translation ai",
    ],
    h1: "Accent Neutralization Software for Clearer Conversations",
    heroSubtitle:
      "Real-time accent harmonization helps callers understand our agents the first time, while every agent still sounds like themselves.",
    intro: [
      "Accent neutralization software, also called accent harmonization, is real-time voice processing that adjusts how an agent's speech sounds to the listener, softening pronunciation differences that can cause misunderstandings. It works during the live call with minimal delay, and modern tools are designed to keep the agent's own voice, tone and personality intact.",
      "We use accent harmonization as one layer of clarity, alongside hiring for communication skills, pronunciation coaching and clear scripting. It is most useful on nearshore and offshore programs, where it can reduce repeat questions and clarification requests that stretch calls, without asking agents to change who they are.",
      "The technology is not a substitute for skill. The agent still listens, thinks and responds in real time; the software only processes outgoing audio. Results vary by language pair, headset quality and network conditions, so we test it on your real call types before rollout and leave it off where it does not help.",
    ],
    benefits: [
      {
        title: "Fewer repeats and misunderstandings",
        text: "Clearer pronunciation of names, numbers, addresses and product terms cuts the back-and-forth that frustrates callers and lengthens calls.",
      },
      {
        title: "Agents keep their own voice",
        text: "Harmonization softens specific sounds rather than replacing the speaker, so conversations stay natural and human instead of robotic.",
      },
      {
        title: "More delivery-model flexibility",
        text: "Clearer audio makes nearshore and offshore teams practical for more call types, which can open up significant labor savings.",
      },
      {
        title: "Less listening effort for callers",
        text: "Older callers and people on poor connections or in noisy places benefit when speech is easier to follow on the first pass.",
      },
      {
        title: "More confident agents",
        text: "Agents spend less energy on being understood and more on listening, solving problems and building rapport with the caller.",
      },
    ],
    included: [
      "Evaluation of accent harmonization on your actual call types and scripts",
      "Real-time processing of agent outgoing audio with low added latency",
      "Background noise suppression plus headset and audio standards",
      "Per-agent enablement, so the tool runs only where it improves clarity",
      "Ongoing pronunciation and communication coaching alongside the software",
      "QA review of recordings to confirm clarity and a natural tone",
      "Side-by-side comparison of call outcomes with the tool on and off",
    ],
    process: [
      {
        title: "Set a baseline",
        text: "We review recordings and caller feedback to find where accent, noise or pace is causing repeats, escalations or longer calls.",
      },
      {
        title: "Pilot",
        text: "We enable harmonization for a pilot group and compare clarity, handle time and feedback against agents working without it.",
      },
      {
        title: "Calibrate",
        text: "We tune settings by agent and language pair, fix headset and network issues, and confirm voices still sound natural.",
      },
      {
        title: "Scale and monitor",
        text: "We extend the tool where it helps, keep coaching in place and track clarity-related measures in regular QA reviews.",
      },
    ],
    metrics: [
      "Repeat and clarification requests per call",
      "Average handle time",
      "First call resolution",
      "Customer satisfaction (CSAT) on clarity questions",
      "Escalations attributed to communication issues",
      "QA scores for clarity and tone",
    ],
    relatedIndustries: [
      "retail-ecommerce",
      "healthcare",
      "b2b-technology",
      "home-warranty",
      "financial-services",
      "auto-insurance",
    ],
    relatedServices: ["customer-service", "inbound-call-center", "qa-automation"],
    faqs: [
      {
        q: "What is accent neutralization software?",
        a: "Accent neutralization software is real-time voice technology that changes how a speaker's accent sounds to the listener, bringing certain sounds closer to what the listener expects. In contact centers it runs on the agent's outgoing audio during live calls. Newer tools, often called accent harmonization or accent conversion, aim to improve clarity while preserving the agent's natural voice.",
      },
      {
        q: "Does accent harmonization change the agent's voice?",
        a: "It changes pronunciation, not identity. Well-tuned tools adjust specific sounds while preserving the agent's own voice, pitch and emotion, so the caller hears the same person, just easier to understand. Quality varies by vendor, language pair and audio setup, which is why we test the tool on recorded and live calls before enabling it for a whole team.",
      },
      {
        q: "Does accent neutralization software add delay to calls?",
        a: "Real-time accent tools process audio continuously, so they add some latency. Current products are designed to keep that delay small enough that most callers do not notice it in normal conversation. Network quality, computer hardware and headset choice also affect the experience, so audio standards and testing are part of every rollout we run.",
      },
      {
        q: "Is using accent neutralization respectful to agents?",
        a: "It can be when handled well. We treat it as an optional clarity aid, not a judgment about anyone's accent or a requirement to sound a certain way. Agents keep their own voice, we explain how the tool works, and we enable it only where it helps callers. Fair hiring, coaching and QA standards still matter more than any software.",
      },
      {
        q: "Can accent harmonization replace accent training?",
        a: "No. Software helps listeners understand speech, but it does not teach vocabulary, pacing, active listening or how to explain a policy clearly. We pair the technology with communication coaching, so agents keep improving and calls stay clear even when the tool is switched off or unavailable.",
      },
    ],
  },
  {
    slug: "agent-soundboard",
    name: "Agent Soundboard Technology",
    category: "ai",
    icon: "mic",
    shortDescription:
      "Live agents play pre-recorded audio clips for consistent, compliant messaging while staying on the line, listening and ready to speak.",
    metaTitle: "Soundboard Technology Call Center Services",
    metaDescription:
      "Soundboard technology call center programs where agents play pre-recorded clips but stay live on every call, ready to speak. Learn how we keep it compliant.",
    primaryKeyword: "soundboard technology call center",
    secondaryKeywords: [
      "call center soundboard",
      "agent-assisted voice technology",
      "avatar technology call center",
      "soundboard dialing",
      "soundboard telemarketing compliance",
    ],
    h1: "Soundboard Technology for Call Centers, With a Live Agent on Every Call",
    heroSubtitle:
      "Our agents use short pre-recorded clips to deliver a consistent, polished message, while listening to every word and switching to their own voice whenever the conversation calls for it.",
    intro: [
      "Soundboard technology in a call center lets a live agent play pre-recorded audio clips, such as a greeting, a question or a disclosure, during a real-time conversation. The agent listens throughout, chooses each response, and can switch to speaking in their own voice at any moment. It is also called agent-assisted voice or avatar technology.",
      "Soundboards work best on high-volume, script-driven calls such as insurance quoting, home services outreach and short qualification flows. Every caller hears a clear, professionally recorded voice and the same approved wording, while the agent focuses on listening, picking the right clip, entering data and deciding when a caller is ready for a live transfer.",
      "Compliance is the part that matters most. The FTC has stated that outbound telemarketing calls using soundboards are subject to the Telemarketing Sales Rule's prerecorded message provisions, even with a live agent present, and TCPA consent rules can apply as well. We run soundboard programs only on properly consented records, keep one agent on one call, and make sure the agent can always intervene in their own voice.",
    ],
    benefits: [
      {
        title: "Consistent, on-message delivery",
        text: "Every caller hears the same clear, professionally recorded wording for questions and disclosures, which reduces script drift across a large team.",
      },
      {
        title: "A live agent on every call",
        text: "Unlike a robocall, a trained agent is listening in real time, choosing each response and ready to speak naturally when a caller goes off script.",
      },
      {
        title: "Faster ramp for new agents",
        text: "Agents can be productive sooner because they focus on listening and choosing responses while they build product knowledge and phone confidence.",
      },
      {
        title: "Uniform audio across locations",
        text: "Recorded clips sound the same whether agents work onshore, nearshore or offshore, widening staffing options for scripted outreach.",
      },
      {
        title: "Exact required language",
        text: "Disclosures and consent language can be recorded once, approved by your compliance team and played word for word on every call.",
      },
    ],
    included: [
      "Script design and a clip library built around your offer, objections and disclosures",
      "Professional voice recording, with re-records as your script changes",
      "Soundboard platform connected to our dialer and your CRM",
      "One dedicated agent per call, trained to intervene in their own voice",
      "Consent verification and DNC scrubbing before records are dialed",
      "Call recording and QA review of clip selection and live intervention",
      "Warm transfers to licensed agents or your sales team when callers qualify",
    ],
    process: [
      {
        title: "Validate fit and consent",
        text: "We confirm the use case suits soundboard delivery and that your data carries the consent the TSR and TCPA require for this type of call.",
      },
      {
        title: "Build the clip library",
        text: "We write and record greetings, questions, rebuttals and disclosures, then map each clip to the moments agents are likely to need it.",
      },
      {
        title: "Train for intervention",
        text: "Agents practice listening, clip selection and switching to live speech, with clear rules for when a caller must hear a real voice.",
      },
      {
        title: "Monitor and refine",
        text: "We review recordings for clip choice, intervention and compliance, retire weak clips and record new ones as patterns emerge.",
      },
    ],
    metrics: [
      "Contact rate and qualified transfer rate",
      "Agent intervention rate (live speech used)",
      "Clip-level drop-off and objection patterns",
      "Transfer acceptance by your closers or licensed agents",
      "Compliance QA pass rate on disclosures",
      "Cost per qualified transfer",
    ],
    relatedIndustries: [
      "auto-insurance",
      "final-expense",
      "home-insurance",
      "solar",
      "home-security",
      "home-services",
    ],
    relatedServices: ["live-transfers", "outbound-call-center", "conversational-ai"],
    faqs: [
      {
        q: "What is soundboard technology in a call center?",
        a: "Soundboard technology lets a live agent play pre-recorded audio clips during a phone conversation instead of speaking every line. The agent hears the caller in real time, chooses the best clip for each moment and can speak in their own voice whenever needed. Call centers use it for scripted outreach where consistency, clarity and accurate disclosures matter.",
      },
      {
        q: "Is soundboard technology legal?",
        a: "It can be used legally, but it is regulated. The FTC has stated that outbound telemarketing calls using soundboards are subject to the Telemarketing Sales Rule's prerecorded message provisions, which generally require the consumer's prior written agreement to receive such calls. TCPA consent rules and state laws may also apply. Requirements depend on your call type, so confirm your program with your own counsel.",
      },
      {
        q: "What is the difference between a soundboard call and a robocall?",
        a: "A robocall plays a recorded or AI-generated message with no person listening. A soundboard call has a live agent on the line the entire time, choosing each clip and able to speak naturally. Even so, regulators can treat soundboard audio like a prerecorded message, so the consent requirements for prerecorded calls still matter.",
      },
      {
        q: "Can soundboard agents talk in their own voice?",
        a: "Yes, and they must be ready to at any moment. Our agents switch to live speech when a caller asks an unexpected question, becomes confused, needs a sensitive answer or asks how the call works, and they answer honestly. Being able to intervene immediately is good customer experience and a core part of using soundboard technology responsibly.",
      },
      {
        q: "Which campaigns work best with soundboard technology?",
        a: "Soundboards fit short, repeatable, consent-based flows such as insurance quote qualification, home improvement appointment screening and pre-qualification before a live transfer. They are less suited to complex consultations, sales that must be conducted by a licensed agent, or emotionally sensitive conversations, where a fully live agent is the better choice.",
      },
    ],
  },
  {
    slug: "qa-automation",
    name: "AI Quality Assurance",
    category: "ai",
    icon: "clipboard-check",
    shortDescription:
      "AI scores 100% of calls for compliance, script adherence and quality, and our QA analysts verify findings and coach agents.",
    metaTitle: "Call Center Quality Assurance Automation With AI",
    metaDescription:
      "Call center quality assurance automation that scores 100% of calls for compliance, script adherence and sentiment, with human analysts who verify and coach.",
    primaryKeyword: "call center quality assurance automation",
    secondaryKeywords: [
      "automated call scoring",
      "ai call center qa",
      "speech analytics",
      "100% call monitoring",
      "call center compliance monitoring",
    ],
    h1: "Call Center Quality Assurance Automation That Reviews Every Call",
    heroSubtitle:
      "AI scores every conversation for compliance, quality and outcomes. Our QA analysts verify the flags, calibrate the scorecard and turn findings into coaching.",
    intro: [
      "Call center quality assurance automation uses speech-to-text and AI to transcribe and score every recorded call against a defined scorecard, flagging compliance gaps, script misses, sentiment shifts and coaching opportunities. Instead of reviewing a small manual sample, QA teams can see patterns across 100% of conversations and focus human review where it matters.",
      "Manual QA programs commonly review only a few calls per agent each month, so most compliance risks and coaching moments are never heard. With automated call scoring, we check every call for required disclosures, consent language, prohibited statements and key behaviors, then route the riskiest or most instructive calls to experienced QA analysts.",
      "AI scoring is a tool, not a verdict. Models can misread crosstalk, accents or sarcasm, so our analysts calibrate the scorecard against human scores, review disputed results and keep people in charge of coaching and performance decisions.",
    ],
    benefits: [
      {
        title: "Coverage of every conversation",
        text: "Scoring 100% of calls replaces small random samples, so problems with an agent, script section or lead source surface in days, not months.",
      },
      {
        title: "Earlier compliance alerts",
        text: "Missed disclosures, consent gaps, prohibited phrases and do-not-call requests are flagged for review shortly after the call, not at month end.",
      },
      {
        title: "Coaching based on patterns",
        text: "Supervisors coach from trends across many calls rather than a handful of examples, which makes feedback fairer and more specific.",
      },
      {
        title: "More consistent scoring",
        text: "One calibrated scorecard applied to every call reduces reviewer-to-reviewer variation, and agents can see exactly why a call scored as it did.",
      },
      {
        title: "Insight beyond QA",
        text: "Call trends reveal common objections, contact reasons and lead-quality problems that marketing and operations teams can act on.",
      },
    ],
    included: [
      "Custom scorecard built from your scripts, compliance rules and quality standards",
      "Transcription and automated scoring of 100% of recorded calls",
      "Compliance flags for disclosures, consent language, prohibited statements and opt-out requests",
      "Human QA analyst review of flagged calls plus a random sample",
      "Regular calibration sessions comparing AI scores with human scores",
      "Agent-level score trends and coaching plans",
      "Dashboards and reports on quality, compliance and conversation trends",
      "Redaction of sensitive data, such as payment card numbers, in transcripts",
    ],
    process: [
      {
        title: "Build the scorecard",
        text: "We turn your scripts, compliance requirements and quality expectations into measurable criteria, weighting the items that are critical.",
      },
      {
        title: "Calibrate the AI",
        text: "We score a set of calls both manually and automatically, compare the results and refine criteria until AI and analysts agree consistently.",
      },
      {
        title: "Score and review",
        text: "Every call is transcribed and scored. High-risk flags and a rotating sample go to analysts, who confirm findings before they reach agents.",
      },
      {
        title: "Coach and improve",
        text: "Supervisors use trends to coach agents, refine scripts and close process gaps, and we share findings with you in regular reviews.",
      },
    ],
    metrics: [
      "Percentage of calls scored",
      "Compliance flag rate by agent and campaign",
      "Script and disclosure adherence",
      "AI-to-human score agreement",
      "Average QA score and trend by agent",
      "Time from call to coaching",
    ],
    relatedIndustries: [
      "medicare",
      "final-expense",
      "debt-settlement",
      "mortgage",
      "healthcare",
      "financial-services",
    ],
    relatedServices: ["conversational-ai", "customer-service", "outbound-call-center"],
    faqs: [
      {
        q: "What is call center quality assurance automation?",
        a: "Call center quality assurance automation uses speech recognition and AI to transcribe calls and score them against a QA scorecard automatically. It flags compliance issues, missed script steps, sentiment and coaching opportunities across every call rather than a small manual sample. Human QA analysts then review flagged calls, confirm findings and turn them into coaching.",
      },
      {
        q: "Can AI replace human QA analysts?",
        a: "AI handles the volume, but people still matter. Automated scoring is very good at checking whether specific phrases, disclosures and steps occurred, but it can misjudge tone, context or unusual situations. Our analysts calibrate the models, review flagged calls, resolve disputes and coach agents, combining broader coverage than manual QA with more judgment than automation alone.",
      },
      {
        q: "How many calls should a call center QA team review?",
        a: "Traditional manual programs often review only a handful of calls per agent each month because listening takes time. With automation, every call can be scored, and human reviewers focus on calls flagged as high risk plus a random sample for calibration. That approach catches issues sooner and makes agent scores more representative of real performance.",
      },
      {
        q: "How accurate is automated call scoring?",
        a: "Accuracy depends on audio quality, transcription and how clearly the scorecard is written. Objective items, such as whether a disclosure was read, tend to score reliably, while subjective items such as empathy need more calibration. We regularly compare AI scores with human scores, adjust criteria until agreement is consistent, and keep people in the loop on disputed results.",
      },
      {
        q: "Does automated QA help with TCPA and TSR compliance?",
        a: "It helps you monitor compliance, but it does not make a program compliant on its own. Automated QA can flag missing disclosures, consent language, prohibited statements and do-not-call requests across every call, so issues are found and fixed quickly. Consent records, DNC scrubbing, calling-time rules and legal review remain separate controls that must still be in place.",
      },
    ],
  },
  {
    slug: "ai-chatbots",
    name: "Generative AI Chatbots",
    category: "ai",
    icon: "message-text",
    shortDescription:
      "Generative AI chat for your website and SMS that answers questions, captures leads and escalates to our live agents with full context.",
    metaTitle: "AI Chatbot for Customer Service With Live Agents",
    metaDescription:
      "An AI chatbot for customer service that answers website and SMS questions 24/7, captures leads and escalates to our live agents with the full chat history.",
    primaryKeyword: "ai chatbot for customer service",
    secondaryKeywords: [
      "generative ai chatbot",
      "chatbot with live agent handoff",
      "sms chatbot",
      "ai chat support",
      "website chatbot for lead capture",
    ],
    h1: "AI Chatbot for Customer Service, With Humans One Click Away",
    heroSubtitle:
      "Generative AI chat answers common questions on your website and by text, captures leads around the clock, and passes conversations to our live agents when a person is needed.",
    intro: [
      "An AI chatbot for customer service is a chat assistant, usually on a website or SMS, that uses generative AI to understand questions in plain language and answer from approved information. It can resolve routine requests, capture lead details and book appointments, then escalate to a live agent when a customer needs more help.",
      "We build chatbots grounded in your own content, such as FAQs, policies, product details and service areas, rather than open-ended answers from the internet. That keeps responses accurate and on-brand, and it lets us define what the bot should never answer on its own, such as pricing exceptions, medical or legal questions, billing disputes or cancellations.",
      "Because our live agents staff the escalation queue, the handoff is seamless: the agent sees the full transcript and captured details and picks up where the bot left off. For SMS, we build in consent capture and opt-out handling, including STOP requests, and keep messages within the scope customers agreed to.",
    ],
    benefits: [
      {
        title: "24/7 answers without a night shift",
        text: "Customers get immediate responses at any hour, and leads captured overnight are ready for follow-up first thing in the morning.",
      },
      {
        title: "Faster resolution of routine requests",
        text: "Order status, hours, service areas, appointment changes and policy questions are handled in chat, shortening queues for everyone else.",
      },
      {
        title: "Smooth escalation to people",
        text: "When a question is complex, sensitive or high value, the conversation moves to a live agent with full context instead of a dead end.",
      },
      {
        title: "Approved, grounded answers",
        text: "Responses draw on your knowledge base and guardrails, which reduces the risk of off-brand or invented answers.",
      },
      {
        title: "More leads from existing traffic",
        text: "Some visitors who would skip a form will answer a few questions in chat, giving your sales team qualified leads to call.",
      },
      {
        title: "Insight into what customers ask",
        text: "Transcripts reveal recurring questions, objections and content gaps, helping you improve pages, FAQs and offers.",
      },
    ],
    included: [
      "Chatbot design for website, SMS or both, matched to your brand voice",
      "Knowledge base setup from your FAQs, policies and product information",
      "Guardrails defining topics the bot must hand off rather than answer",
      "Lead capture, qualification questions and appointment booking",
      "Live agent escalation staffed by our team, with the full chat history",
      "CRM, help desk and calendar integrations",
      "SMS consent capture and opt-out handling",
      "Transcript review with regular content and flow updates",
    ],
    process: [
      {
        title: "Define scope and guardrails",
        text: "We identify top questions and goals, decide what the bot answers and what it hands off, and agree on escalation hours and rules.",
      },
      {
        title: "Build the knowledge base",
        text: "We organize your content into approved answers, connect your systems and design lead capture and booking flows.",
      },
      {
        title: "Test and launch",
        text: "We test with real customer questions, edge cases and attempts to push the bot off topic, then launch with agents ready for escalations.",
      },
      {
        title: "Review and improve",
        text: "We review transcripts, unanswered questions and escalation reasons, then update content and tune flows on a regular schedule.",
      },
    ],
    metrics: [
      "Chat resolution rate without escalation",
      "Escalation rate and time to agent pickup",
      "Leads captured and appointments booked from chat",
      "Customer satisfaction (CSAT) after chat",
      "Fallback rate for unanswered questions",
      "Average chat duration",
    ],
    relatedIndustries: [
      "retail-ecommerce",
      "home-services",
      "education",
      "healthcare",
      "home-warranty",
      "legal",
    ],
    relatedServices: ["conversational-ai", "customer-service", "answering-services"],
    faqs: [
      {
        q: "What is an AI chatbot for customer service?",
        a: "An AI chatbot for customer service is an automated chat assistant that understands customer questions in natural language and responds with helpful answers, usually on a website, in an app or by text message. Generative AI chatbots handle varied wording and follow-up questions, and the best ones escalate to a human agent when they reach the limits of what they should answer.",
      },
      {
        q: "Can an AI chatbot hand off to a live agent?",
        a: "Yes. We configure escalation triggers such as a request for a person, signs of frustration, a high-value lead or a topic the bot is not allowed to handle. The conversation moves to one of our live agents with the full transcript and captured details, so the customer does not repeat themselves. Outside staffed hours, the bot collects details for a callback.",
      },
      {
        q: "How do you stop a generative AI chatbot from making things up?",
        a: "No chatbot is perfect, but the risk can be managed. We ground answers in your approved knowledge base, restrict the bot from answering outside defined topics, and set hand-off rules for sensitive subjects such as pricing exceptions and medical, legal or billing questions. We also review transcripts regularly and close gaps so the bot improves over time.",
      },
      {
        q: "Are SMS chatbots subject to the TCPA?",
        a: "Generally, yes. The FCC treats text messages as calls under the TCPA, so marketing texts sent with automated systems generally require prior express written consent, and recipients must be able to opt out. Wireless carriers add their own requirements, such as 10DLC registration for business texting. We build consent capture and STOP handling into SMS flows, but confirm your program with counsel.",
      },
      {
        q: "Is an AI chatbot better than live chat agents?",
        a: "They work best together. Chatbots are fast, consistent and available around the clock for routine questions and lead capture. Live chat agents are better with complex problems, complaints and nuanced sales conversations. A blended model lets the bot absorb volume while people handle the conversations that build trust and revenue. See [live chat outsourcing](/services/live-chat-support) for how the human side is staffed.",
      },
      {
        q: "What does an AI chatbot need to work well?",
        a: "It needs accurate, current content, a clear scope and a reliable escalation path. Most problems come from outdated FAQs, vague policies or bots asked to handle topics they should hand off. We start with your most common questions, add integrations such as your CRM or calendar, and expand coverage as transcripts show what customers actually ask.",
      },
    ],
  },
];
