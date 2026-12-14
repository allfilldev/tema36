'use client';

import { useEffect, useState } from 'react';

/**
 * Tanggal perangkat, baru tersedia setelah hidrasi. Server dan render pertama memakai null,
 * jadi tidak ada hydration mismatch (PRD 8.2).
 */
export function useToday(): Date | null {
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => setToday(new Date()), []);
  return today;
}
