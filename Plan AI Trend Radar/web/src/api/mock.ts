import type { Audience, DigestCard, Post, Stage, TopicDetail } from "../types/trends";

type TopicSeed = {
  id: string;
  name: string;
  stage: Stage;
  plainSummary: string;
  momentumLabel: string;
  firstSeen: string;
  firstCompany: string;
  sourcesCount: number;
  buzz: number;
  isNewThisWeek: boolean;
  audiences: Audience[];
  companies: string[];
  analogy: string;
  whyItMatters: string;
  technicalSummary: string;
};

const post = (
  title: string,
  source: string,
  kind: string,
  readingMinutes: number,
  blurb: string,
): Post => ({
  title,
  source,
  kind,
  readingMinutes,
  blurb,
  published: "2025-01-15",
  url: `https://example.com/${title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`,
});

const addDays = (date: string, days: number) => {
  const next = new Date(date);
  next.setUTCDate(next.getUTCDate() + days);
  return next.toISOString().slice(0, 10);
};

const seeds: TopicSeed[] = [
  {
    id: "computer-use-assistants",
    name: "Assistants that use software",
    stage: "Gaining momentum",
    plainSummary:
      "AI assistants can now click, type and complete routine work across familiar business software.",
    momentumLabel: "Appearing in more workplace trials this month",
    firstSeen: "2024-10-22",
    firstCompany: "Anthropic",
    sourcesCount: 18,
    buzz: 92,
    isNewThisWeek: false,
    audiences: ["Product", "Engineering", "Business", "Legal & Risk"],
    companies: ["Anthropic", "Microsoft", "Google"],
    analogy: "Think of it as a new colleague who can follow a checklist on a computer.",
    whyItMatters:
      "Teams may automate repetitive screen-based work without waiting for every tool to offer a special connection.",
    technicalSummary:
      "The assistant interprets screenshots, chooses interface actions and checks the result before continuing.",
  },
  {
    id: "voice-agents",
    name: "Natural voice assistants",
    stage: "Gaining momentum",
    plainSummary:
      "Customer service assistants are beginning to hold smoother conversations and respond with less delay.",
    momentumLabel: "Discussed by more service teams this month",
    firstSeen: "2024-09-18",
    firstCompany: "OpenAI",
    sourcesCount: 16,
    buzz: 84,
    isNewThisWeek: false,
    audiences: ["Product", "Business", "Legal & Risk"],
    companies: ["OpenAI", "Salesforce", "Twilio"],
    analogy:
      "Think of it as an automated phone colleague that pauses, listens and responds naturally.",
    whyItMatters:
      "Better conversations could make simple service calls quicker while leaving unusual or sensitive cases to people.",
    technicalSummary:
      "Speech is processed and generated continuously, reducing the delay created by separate transcription steps.",
  },
  {
    id: "small-language-models",
    name: "Smaller, focused AI models",
    stage: "Everyday standard",
    plainSummary:
      "Companies are choosing compact AI models for narrow jobs that need speed, privacy or lower costs.",
    momentumLabel: "Now common in product announcements",
    firstSeen: "2023-10-03",
    firstCompany: "Microsoft",
    sourcesCount: 31,
    buzz: 76,
    isNewThisWeek: false,
    audiences: ["Product", "Engineering", "Business"],
    companies: ["Microsoft", "Google", "IBM", "NVIDIA"],
    analogy:
      "Think of it as hiring a specialist for one job instead of a large team for every job.",
    whyItMatters:
      "Focused models can make useful AI features affordable and can run where sensitive information stays under company control.",
    technicalSummary:
      "Compact models use fewer parameters and are tuned for a bounded set of tasks or a specific domain.",
  },
  {
    id: "answer-engine-shopping",
    name: "Shopping inside AI answers",
    stage: "Just appearing",
    plainSummary:
      "People can compare and buy products without leaving the conversation they are having with an AI assistant.",
    momentumLabel: "First seen in major trials this week",
    firstSeen: "2025-01-20",
    firstCompany: "Perplexity",
    sourcesCount: 8,
    buzz: 63,
    isNewThisWeek: true,
    audiences: ["Product", "Business", "Legal & Risk"],
    companies: ["Perplexity", "Amazon", "Shopify"],
    analogy: "Think of it as a personal shopper who can also take you to the checkout.",
    whyItMatters:
      "Brands may need to explain products clearly to assistants, not only persuade people through search pages and adverts.",
    technicalSummary:
      "Answer services combine product catalogues, recommendations and payment flows within a conversational interface.",
  },
  {
    id: "ai-search-at-work",
    name: "One search box for company knowledge",
    stage: "Everyday standard",
    plainSummary:
      "Staff can ask questions across documents, messages and internal tools using everyday language.",
    momentumLabel: "Now offered by most workplace software providers",
    firstSeen: "2023-03-14",
    firstCompany: "Microsoft",
    sourcesCount: 42,
    buzz: 88,
    isNewThisWeek: false,
    audiences: ["Product", "Engineering", "Business", "Legal & Risk"],
    companies: ["Microsoft", "Google", "Atlassian", "Notion"],
    analogy:
      "Think of it as asking a well-informed librarian who knows where your company keeps everything.",
    whyItMatters:
      "People spend less time hunting for information, but companies must carefully control which answers each employee can see.",
    technicalSummary:
      "Search retrieves relevant internal passages and gives them to a language model to compose a cited answer.",
  },
  {
    id: "synthetic-customers",
    name: "AI stand-ins for early customer research",
    stage: "Just appearing",
    plainSummary:
      "Product teams are testing early ideas with simulated customers before speaking to real people.",
    momentumLabel: "Raised in several product research discussions this week",
    firstSeen: "2025-01-17",
    firstCompany: "Synthetic Users",
    sourcesCount: 7,
    buzz: 48,
    isNewThisWeek: true,
    audiences: ["Product", "Business", "Legal & Risk"],
    companies: ["Synthetic Users", "UserTesting", "Ipsos"],
    analogy: "Think of it as a rehearsal before the real customer interview.",
    whyItMatters:
      "Teams can challenge rough ideas earlier, provided simulated reactions never replace evidence from actual customers.",
    technicalSummary:
      "Language models are prompted with research-based personas and asked to respond to concepts or interview questions.",
  },
  {
    id: "meeting-follow-through",
    name: "Meetings that create the follow-up",
    stage: "Everyday standard",
    plainSummary:
      "Meeting tools now draft notes, decisions and next steps, then place tasks into everyday work tools.",
    momentumLabel: "Becoming a standard part of meeting software",
    firstSeen: "2023-06-08",
    firstCompany: "Zoom",
    sourcesCount: 37,
    buzz: 71,
    isNewThisWeek: false,
    audiences: ["Product", "Engineering", "Business"],
    companies: ["Zoom", "Microsoft", "Google"],
    analogy: "Think of it as having a note-taker who also sends everyone their agreed next steps.",
    whyItMatters:
      "Less work gets lost after meetings, while teams need clear rules about recording and retaining conversations.",
    technicalSummary:
      "Speech recognition and language models extract decisions, owners and deadlines, then connect them to workflow tools.",
  },
  {
    id: "ai-video-presenters",
    name: "Video presenters made from a script",
    stage: "Gaining momentum",
    plainSummary:
      "Teams are turning written updates and training material into presenter-led videos without a camera crew.",
    momentumLabel: "Used in more company training projects this quarter",
    firstSeen: "2024-02-11",
    firstCompany: "Synthesia",
    sourcesCount: 21,
    buzz: 58,
    isNewThisWeek: false,
    audiences: ["Product", "Business", "Legal & Risk"],
    companies: ["Synthesia", "Adobe", "Canva"],
    analogy:
      "Think of it as a reusable presenter who can read each approved version of your script.",
    whyItMatters:
      "Companies can update training quickly in many languages, but viewers should always know when a presenter is artificial.",
    technicalSummary:
      "Generative video systems coordinate synthetic speech, facial movement and a chosen visual presenter from text.",
  },
  {
    id: "private-ai-on-device",
    name: "AI that works on your device",
    stage: "Gaining momentum",
    plainSummary:
      "More AI tasks now happen directly on phones and computers instead of sending information elsewhere.",
    momentumLabel: "Included in more devices released this year",
    firstSeen: "2024-05-20",
    firstCompany: "Apple",
    sourcesCount: 24,
    buzz: 81,
    isNewThisWeek: false,
    audiences: ["Product", "Engineering", "Legal & Risk"],
    companies: ["Apple", "Microsoft", "Qualcomm"],
    analogy: "Think of it as doing the work in your own office instead of mailing it away.",
    whyItMatters:
      "Products can respond without a connection and keep more personal information on the device where it was created.",
    technicalSummary:
      "Optimised models run on dedicated processors in local devices, sometimes sharing larger tasks with cloud services.",
  },
  {
    id: "ai-safety-tests",
    name: "Safety checks before AI goes live",
    stage: "Everyday standard",
    plainSummary:
      "Teams are testing AI features for harmful, incorrect or unfair answers before customers use them.",
    momentumLabel: "Now expected in responsible product launches",
    firstSeen: "2023-04-19",
    firstCompany: "Anthropic",
    sourcesCount: 29,
    buzz: 66,
    isNewThisWeek: false,
    audiences: ["Product", "Engineering", "Business", "Legal & Risk"],
    companies: ["Anthropic", "Microsoft", "IBM"],
    analogy: "Think of it as a fire drill for all the ways an AI feature could go wrong.",
    whyItMatters:
      "Regular checks help teams spot risky behavior early and show leaders what must improve before release.",
    technicalSummary:
      "Evaluation suites combine fixed test cases, adversarial prompts, human review and automated scoring against policy.",
  },
  {
    id: "connected-ai-assistants",
    name: "AI assistants that work together",
    stage: "Just appearing",
    plainSummary:
      "Different AI assistants are starting to pass tasks and useful context to one another.",
    momentumLabel: "First major company trials appeared this week",
    firstSeen: "2025-01-21",
    firstCompany: "Google",
    sourcesCount: 6,
    buzz: 53,
    isNewThisWeek: true,
    audiences: ["Product", "Engineering", "Business", "Legal & Risk"],
    companies: ["Google", "Salesforce", "SAP"],
    analogy:
      "Think of it as colleagues handing work to the right specialist without asking you to carry every message.",
    whyItMatters:
      "Connected assistants may complete longer business tasks, but ownership and permission checks become more important.",
    technicalSummary:
      "Shared communication rules let autonomous software agents exchange goals, context, status and results across systems.",
  },
  {
    id: "generated-product-designs",
    name: "Many product designs from one brief",
    stage: "Just appearing",
    plainSummary:
      "Design tools can now produce several workable product options from goals, limits and examples.",
    momentumLabel: "New design tools launched this month",
    firstSeen: "2025-01-08",
    firstCompany: "Autodesk",
    sourcesCount: 9,
    buzz: 45,
    isNewThisWeek: true,
    audiences: ["Product", "Engineering", "Business"],
    companies: ["Autodesk", "Siemens", "Adobe"],
    analogy:
      "Think of it as asking a design team to sketch many routes before choosing one to develop.",
    whyItMatters:
      "Teams can explore more options early, while people remain responsible for judging usefulness, safety and production cost.",
    technicalSummary:
      "Generative design software searches possible solutions against constraints and ranks candidates for human review.",
  },
];

const makeDetail = (seed: TopicSeed): TopicDetail => ({
  ...seed,
  weekly: [2, 3, 3, 5, 4, 7, 8, 8, 11, 14, 16, 19],
  spread: [
    {
      date: seed.firstSeen,
      source: `${seed.firstCompany} blog`,
      kind: "Company announcement",
      title: `${seed.name}: the first practical release`,
    },
    {
      date: addDays(seed.firstSeen, 4),
      source: "MIT Technology Review",
      kind: "Analysis",
      title: `What ${seed.name.toLowerCase()} could change`,
    },
    {
      date: addDays(seed.firstSeen, 12),
      source: "Harvard Business Review",
      kind: "Management guide",
      title: `Questions leaders should ask before adopting ${seed.name.toLowerCase()}`,
    },
  ],
  related: seeds
    .filter((candidate) => candidate.id !== seed.id)
    .slice(0, 3)
    .map(({ id, name }) => ({ id, name })),
  startHere: [
    post(
      `A plain guide to ${seed.name.toLowerCase()}`,
      seed.firstCompany,
      "Company guide",
      6,
      "A practical introduction with examples of where this idea fits and where it does not.",
    ),
    post(
      `What leaders should ask about ${seed.name.toLowerCase()}`,
      "Harvard Business Review",
      "Management guide",
      8,
      "A short set of questions for assessing value, risk and readiness with your team.",
    ),
    post(
      `${seed.name}: what we know so far`,
      "MIT Technology Review",
      "Independent analysis",
      7,
      "An outside view of the current evidence, open questions and likely next steps.",
    ),
  ],
  morePosts: [
    post(
      `Early lessons from using ${seed.name.toLowerCase()}`,
      "Wired",
      "Report",
      5,
      "Examples from early adopters and the practical problems they encountered.",
    ),
    post(
      `A responsible approach to ${seed.name.toLowerCase()}`,
      "Partnership on AI",
      "Guidance",
      9,
      "A closer look at safeguards, accountability and questions to settle before a wider rollout.",
    ),
  ],
});

export const mockTopics: TopicDetail[] = seeds.map(makeDetail);

export const mockDigest: DigestCard[] = [
  {
    topicId: "connected-ai-assistants",
    name: "AI assistants that work together",
    plainSummary:
      "Different AI assistants are starting to pass tasks and useful context to one another.",
    reason:
      "Several large software companies announced ways for their assistants to cooperate this week.",
  },
  {
    topicId: "answer-engine-shopping",
    name: "Shopping inside AI answers",
    plainSummary:
      "People can compare and buy products without leaving their conversation with an AI assistant.",
    reason: "New trials suggest product discovery may move away from familiar search pages.",
  },
  {
    topicId: "synthetic-customers",
    name: "AI stand-ins for early customer research",
    plainSummary:
      "Product teams are testing early ideas with simulated customers before speaking to real people.",
    reason:
      "Research teams are debating where this saves time and where it could mislead decisions.",
  },
  {
    topicId: "private-ai-on-device",
    name: "AI that works on your device",
    plainSummary:
      "More AI tasks now happen directly on phones and computers instead of sending information elsewhere.",
    reason: "New devices are making private, offline AI features practical for everyday work.",
  },
  {
    topicId: "computer-use-assistants",
    name: "Assistants that use software",
    plainSummary:
      "AI assistants can now click, type and complete routine work across familiar business software.",
    reason: "Workplace trials are moving from demonstrations toward narrow, supervised tasks.",
  },
];
