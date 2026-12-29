export type LinkItem = {
  /** 클릭 수를 저장하는 키. 바꾸면 집계가 0부터 다시 시작된다. */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로 (예: "/profile.jpg"). 없으면 이름 첫 글자를 표시한다. */
  photo?: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "김인수",
  bio: "코드와 커피, 책과 산책, 형지를 좋아합니다.",
  links: [
    {
      id: "github",
      title: "GitHub",
      url: "https://github.com/claudecode-gilbut",
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      url: "https://linkedin.com/in/claudecode-gilbut",
    },
  ],
};
