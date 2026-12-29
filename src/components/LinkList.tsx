import type { LinkItem } from "@/data/profile";
import { LinkCard } from "./LinkCard";

export function LinkList({ links }: { links: LinkItem[] }) {
  return (
    <nav aria-label="링크 목록" className="mt-8 w-full">
      <ul className="flex flex-col gap-6">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard {...link} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
