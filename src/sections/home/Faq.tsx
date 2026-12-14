import Link from 'next/link';
import { FaqList } from '@/components/ui/Faq';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { faq } from '@/content/faq';

export function Faq() {
  return (
    <section className="section bg-surface">
      <div className="wrap flex flex-wrap gap-[clamp(24px,4vw,64px)]">
        <SectionHeading kicker="FAQ" title="Yang sering ditanyakan." className="min-w-0 flex-[1_1_300px]">
          <p className="mt-4 text-[17px] leading-relaxed text-text">
            Tidak menemukan jawabannya?{' '}
            <Link href="/kontak" className="link-u font-semibold text-sea">
              Tanya tim kami
            </Link>
            .
          </p>
        </SectionHeading>
        <div className="min-w-0 flex-[2_1_520px]">
          <FaqList items={faq} />
        </div>
      </div>
    </section>
  );
}
