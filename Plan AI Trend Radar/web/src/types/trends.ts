export type Stage = "Just appearing" | "Gaining momentum" | "Everyday standard";

export type Audience = "Product" | "Engineering" | "Business" | "Legal & Risk";

export interface Post {
  title: string;
  url: string;
  source: string;
  kind: string;
  published: string;
  readingMinutes: number;
  blurb: string;
}

export interface TrendSummary {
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
}

export interface TopicDetail extends TrendSummary {
  analogy: string;
  whyItMatters: string;
  technicalSummary: string;
  weekly: number[];
  spread: {
    date: string;
    source: string;
    kind: string;
    title: string;
  }[];
  related: { id: string; name: string }[];
  startHere: Post[];
  morePosts: Post[];
}

export interface DigestCard {
  topicId: string;
  name: string;
  plainSummary: string;
  reason: string;
}
