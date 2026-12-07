export interface Founder {
  name: string;
  role: string;
  image: string;
  imagePosition: string;
  imageScale: string;
  imageAspect: string;
}

export const FOUNDERS: readonly Founder[] = [
  {
    name: "Saurabh Singh",
    role: "Co-founder",
    image: "/team/saurabh-singh.jpg",
    imagePosition: "object-top",
    imageScale: "origin-top",
    imageAspect: "aspect-[4/5]",
  },
  {
    name: "Shashank Kumar",
    role: "Co-founder",
    image: "/team/shashank-kumar.jpeg",
    imagePosition: "object-top",
    imageScale: "origin-top",
    imageAspect: "aspect-[4/5]",
  },
] as const;
