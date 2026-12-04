import { VaultsStrip } from '@/components/landing/VaultsStrip';
import config from '@/config';
import { poppins } from '@/lib/fonts';
import { cn } from '@/lib/utils/cn';

const RETURNS = [11, 13, 16];

export function VaultsSection() {
  return (
    <section className={cn(poppins.className, 'flex justify-center py-12 text-white md:py-28')}>
      <div className="w-full max-w-7xl px-6 sm:px-8" data-reveal="scale">
        <h2 className="text-4xl font-medium leading-none tracking-[-0.03em] sm:text-[48px]">
          Multiple vaults,
          <br className="md:hidden" /> one wallet
        </h2>
        <p className="mt-4 text-base font-medium leading-snug tracking-[-0.02em] sm:text-lg">
          Run different strategies side by side. Each vault is isolated, with its own risk profile
          and on-chain policies.
        </p>
        <div className="mt-10">
          <VaultsStrip returns={RETURNS} />
        </div>
        <p className="mt-4 text-sm text-white/60">
          *Terms and conditions apply.{' '}
          <a
            href={config.docs}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-white"
          >
            Read the docs
          </a>
        </p>
      </div>
    </section>
  );
}
