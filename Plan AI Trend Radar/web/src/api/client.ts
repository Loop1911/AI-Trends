import { mockDigest, mockTopics } from "./mock";
import type { DigestCard, TopicDetail, TrendSummary } from "../types/trends";

const useMock = import.meta.env.VITE_USE_MOCK !== "false";
const apiUrl = import.meta.env.VITE_API_URL ?? "";

const ERROR_MESSAGE = "We couldn't load ideas right now. Check that the backend is running.";

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${apiUrl}${path}`);
  if (!response.ok) {
    throw new Error(ERROR_MESSAGE);
  }
  return response.json() as Promise<T>;
}

const pause = () => new Promise((resolve) => window.setTimeout(resolve, 250));

export async function getTrends(since?: string): Promise<TrendSummary[]> {
  if (!useMock) {
    const query = since ? `?since=${encodeURIComponent(since)}` : "";
    return request<TrendSummary[]>(`/trends${query}`);
  }

  await pause();
  return mockTopics.map(
    ({
      analogy: _analogy,
      whyItMatters: _whyItMatters,
      technicalSummary: _technicalSummary,
      weekly: _weekly,
      spread: _spread,
      related: _related,
      startHere: _startHere,
      morePosts: _morePosts,
      ...summary
    }) => summary,
  );
}

export async function getTopic(id: string): Promise<TopicDetail> {
  if (!useMock) {
    return request<TopicDetail>(`/topics/${encodeURIComponent(id)}`);
  }

  await pause();
  const topic = mockTopics.find((candidate) => candidate.id === id);
  if (!topic) {
    throw new Error("We couldn't find that idea. It may have moved or been removed.");
  }
  return topic;
}

export async function getDigest(): Promise<DigestCard[]> {
  if (!useMock) {
    return request<DigestCard[]>("/digest");
  }

  await pause();
  return mockDigest;
}

export { ERROR_MESSAGE };
