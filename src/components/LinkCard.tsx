"use client";

import type { LinkItem } from "@/data/profile";

export function LinkCard({ id, title, url }: LinkItem) {
  // sendBeacon은 페이지를 떠나도 전송되므로 링크 이동을 늦추지 않는다.
  const trackClick = () => {
    navigator.sendBeacon(`/api/clicks/${id}`);
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackClick}
      // 휠 클릭(새 탭으로 열기)은 onClick이 아니라 onAuxClick으로 들어온다.
      onAuxClick={(event) => {
        if (event.button === 1) trackClick();
      }}
      className="flex min-h-19 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-4 text-center text-lg font-semibold transition-colors hover:border-sky-600 hover:text-sky-700 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
    >
      {title}
    </a>
  );
}
