import { Fragment } from 'react';

/**
 * Angka tabular dengan pemisah (titik, koma) selebar aslinya. Di Schibsted Grotesk, tabular-nums membuat
 * tanda baca selebar digit sehingga "1.200" terbaca "1 . 200".
 */
export function Num({ value }: { value: string }) {
  const parts = value.split(/([.,])/);
  return (
    <>
      {parts.map((p, i) =>
        p === '.' || p === ',' ? (
          <span key={i} style={{ fontVariantNumeric: 'normal' }}>
            {p}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}
