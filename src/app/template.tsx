import { PageFade } from '@/components/motion/PageFade';
import { RevealObserver } from '@/components/motion/RevealObserver';

/** Dipasang ulang di setiap navigasi: fade masuk halaman dan pindai ulang elemen [data-reveal]. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <PageFade>
      {children}
      <RevealObserver />
    </PageFade>
  );
}
