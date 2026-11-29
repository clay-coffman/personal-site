/** "May 2026 - Present" -> "May 2026 – Present" (en dash, the typographic range mark). */
export const formatPeriod = (period: string) => period.replace(/\s+-\s+/g, " – ");

export const externalLink = { target: "_blank", rel: "noopener noreferrer" } as const;
