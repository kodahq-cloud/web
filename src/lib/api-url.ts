function isInternalDockerUrl(url: string): boolean {
  return /^https?:\/\/(api|localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(url);
}

export function getApiBaseUrl(): string {
  const candidates = [
    process.env.API_UPSTREAM_URL?.trim(),
    process.env.KODA_API_INTERNAL_URL?.trim(),
    process.env.KODA_API_URL?.trim(),
  ];
  const onVercel = Boolean(process.env.VERCEL);

  for (const candidate of candidates) {
    if (!candidate) continue;
    if (onVercel && isInternalDockerUrl(candidate)) continue;
    return candidate.replace(/\/+$/, "");
  }

  return "https://api.kodahq.cloud";
}
