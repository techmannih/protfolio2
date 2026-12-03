import Image from "next/image";

const screenshots: Record<string, { src: string; alt: string }> = {
  supportdesk: {
    src: "/projects/supportdesk-homepage.png",
    alt: "SupportDesk homepage: Every ticket, handled.",
  },
  hookrelay: {
    src: "/projects/hookrelay-homepage.png",
    alt: "HookRelay delivery overview with event metrics, delivery history and receiver routes.",
  },
};

export function ProjectVisual({ kind }: { kind: string }) {
  const screenshot = screenshots[kind];
  if (!screenshot) return null;

  return (
    <div className={`project-visual project-screenshot visual-${kind}`}>
      <Image
        src={screenshot.src}
        alt={screenshot.alt}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 800px"
        className="project-homepage-image"
      />
    </div>
  );
}
