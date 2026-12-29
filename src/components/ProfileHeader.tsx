import Image from "next/image";
import type { Profile } from "@/data/profile";

export function ProfileHeader({
  name,
  bio,
  photo,
}: Pick<Profile, "name" | "bio" | "photo">) {
  return (
    <header className="flex flex-col items-center text-center">
      {photo ? (
        <Image
          src={photo}
          alt={`${name} 프로필 사진`}
          width={176}
          height={176}
          loading="eager"
          className="size-44 rounded-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="grid size-44 place-items-center rounded-full bg-sky-700 text-6xl font-bold text-white"
        >
          {Array.from(name)[0]}
        </div>
      )}
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-3 text-lg text-slate-600">{bio}</p>
    </header>
  );
}
