import { useState } from 'react';

export default function CookieNotice() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed inset-x-0 bottom-0 z-[60] mx-auto w-full bg-[#2147c9] px-3 py-2 text-center text-[9px] font-semibold leading-relaxed text-white md:max-w-3xl lg:max-w-4xl xl:max-w-5xl"
    >
      <p className="mx-auto max-w-[34rem]">
        This website uses cookies to ensure you get the best experience on our website.{' '}
        <a href="/faq/" className="underline underline-offset-2">Learn more</a>
      </p>
      <button
        type="button"
        onClick={() => setVisible(false)}
        className="mt-2 rounded bg-[#f21d24] px-3 py-1 text-[9px] font-bold text-white transition-colors hover:bg-[#d71920]"
      >
        Got it!
      </button>
    </div>
  );
}
