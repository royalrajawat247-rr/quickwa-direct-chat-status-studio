export interface CleanedPhoneResult {
  localDigits: string;
  countryDigits: string;
  fullPhone: string;
  isValid: boolean;
}

/**
 * Strips spaces, dashes, parentheses, plus signs, and leading zeros.
 * Avoids double-prepending the selected country code when pasted with it.
 */
export function cleanPhoneNumber(rawInput: string, countryCode: string): CleanedPhoneResult {
  const countryDigits = countryCode.replace(/\D/g, '') || '91';
  let digits = rawInput.replace(/\D/g, '');
  digits = digits.replace(/^0+/, '');

  if (
    digits.length > 10 &&
    digits.startsWith(countryDigits) &&
    digits.length - countryDigits.length >= 9
  ) {
    digits = digits.slice(countryDigits.length).replace(/^0+/, '');
  }

  const fullPhone = digits.length > 0 ? `${countryDigits}${digits}` : '';
  const isValid = digits.length >= 6 && digits.length <= 15;

  return {
    localDigits: digits,
    countryDigits,
    fullPhone,
    isValid,
  };
}

/**
 * Builds the official api.whatsapp.com/send link using string concatenation.
 */
export function buildWhatsAppUrl(cleanPhone: string, message: string): string {
  return "https://" + "api.whatsapp.com/send?phone=" + cleanPhone + "&text=" + encodeURIComponent(message);
}

/**
 * Builds an instant wa.me short link.
 */
export function buildWaMeUrl(cleanPhone: string, message: string): string {
  const base = "https://" + "wa.me/" + cleanPhone;
  return message.trim() ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export interface MultiQueueItem {
  id: string;
  raw: string;
  fullPhone: string;
  sent: boolean;
}

/**
 * Parses comma/newline/semicolon-separated numbers into a deduplicated quick-launch queue.
 */
export function parseMultiNumberQueue(rawInput: string, countryCode: string): MultiQueueItem[] {
  const parts = rawInput
    .split(/[\n,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const seen = new Set<string>();
  const items: MultiQueueItem[] = [];

  parts.forEach((raw, idx) => {
    const cleaned = cleanPhoneNumber(raw, countryCode);
    if (cleaned.isValid && !seen.has(cleaned.fullPhone)) {
      seen.add(cleaned.fullPhone);
      items.push({
        id: `q-${idx}-${cleaned.fullPhone}`,
        raw,
        fullPhone: cleaned.fullPhone,
        sent: false,
      });
    }
  });

  return items;
}

/**
 * Cleans up messy line breaks and trailing spaces for bulk WhatsApp messages.
 */
export function cleanBulkMessageSpacing(raw: string): string {
  return raw
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export interface WhatsAppTextSegment {
  type: 'text' | 'bold' | 'italic' | 'strike' | 'mono' | 'br';
  content: string;
}

/**
 * Parses WhatsApp markdown (*bold*, _italic_, ~strike~, `mono`) into safe React render segments.
 */
export function parseWhatsAppPreview(input: string): WhatsAppTextSegment[] {
  const lines = input.split('\n');
  const segments: WhatsAppTextSegment[] = [];
  const tokenRegex = /(\*[^*\n]+\*|_[^_\n]+_|~[^~\n]+~|`[^`\n]+`)/g;

  lines.forEach((line, lineIndex) => {
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    tokenRegex.lastIndex = 0;

    while ((match = tokenRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        segments.push({ type: 'text', content: line.slice(lastIndex, match.index) });
      }
      const token = match[0];
      const inner = token.slice(1, -1);
      if (token.startsWith('*')) {
        segments.push({ type: 'bold', content: inner });
      } else if (token.startsWith('_')) {
        segments.push({ type: 'italic', content: inner });
      } else if (token.startsWith('~')) {
        segments.push({ type: 'strike', content: inner });
      } else if (token.startsWith('`')) {
        segments.push({ type: 'mono', content: inner });
      }
      lastIndex = match.index + token.length;
    }

    if (lastIndex < line.length) {
      segments.push({ type: 'text', content: line.slice(lastIndex) });
    }

    if (lineIndex < lines.length - 1) {
      segments.push({ type: 'br', content: '' });
    }
  });

  return segments;
}
