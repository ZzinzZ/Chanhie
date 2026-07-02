"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { ProductGallery, type CategoryId } from "@/components/ProductGallery";

/* Bộ lọc visual: giao diện bento gốc của "Hôm nay bạn muốn tặng gì?" */
const showcases: {
  name: string;
  desc: string;
  category: Exclude<CategoryId, "all">;
  image?: string;
  tint?: string;
  big?: boolean;
}[] = [
  {
    name: "Hoa dâu tây",
    desc: "Dâu tây tươi bọc từng trái, điểm cúc họa mi trắng xinh.",
    category: "hoa-dau",
    image: "/images/hoa-dau-lon.jpg",
    big: true,
  },
  {
    name: "Hoa dâu mix nho xanh",
    desc: "Dâu đỏ mọng kết cùng nho xanh giòn ngọt, gói giấy xanh lá.",
    category: "hoa-nho",
    image: "/images/hoa-dau-nho.jpg",
  },
  {
    name: "Hoa trái cây",
    desc: "Trái cây theo mùa, tươi rói và ăn được cả bó.",
    category: "hoa-trai-cay",
    image: "/images/hoa-dau-do.jpg",
  },
  {
    name: "Hoa tươi",
    desc: "Bó hoa tươi handmade, cắm mới mỗi sáng.",
    category: "hoa-tuoi",
    tint: "from-petal to-blush",
  },
  {
    name: "Mix theo yêu cầu",
    desc: "Kể Chanhie nghe ý tưởng của bạn, còn lại để tụi mình lo.",
    category: "mix",
    tint: "from-blush to-cream",
  },
];

export function GiftExplorer() {
  const [active, setActive] = useState<CategoryId>("all");

  const pick = (c: CategoryId) => {
    setActive(c);
    document.getElementById("san-pham")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ===== VISUAL FILTER ===== */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <Reveal>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Hôm nay bạn muốn tặng gì?
          </h2>
          <p className="mt-3 max-w-lg leading-relaxed text-ink-soft">
            Chạm vào một kiểu quà, Chanhie lọc sẵn mẫu phù hợp cho bạn bên dưới.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {showcases.map((s, i) => {
            const isActive = active === s.category;
            return (
              <Reveal
                key={s.name}
                delay={i * 0.06}
                className={s.big ? "sm:col-span-2 lg:row-span-2" : ""}
              >
                <button
                  type="button"
                  onClick={() => pick(s.category)}
                  aria-pressed={isActive}
                  className={`group relative block h-full w-full overflow-hidden rounded-lg text-left transition ${
                    s.image ? "" : `bg-gradient-to-br ${s.tint}`
                  } ${s.big ? "min-h-[420px] lg:min-h-full" : "min-h-[260px]"} ${
                    isActive
                      ? "ring-4 ring-rose"
                      : "ring-1 ring-petal hover:ring-2 hover:ring-rose/50"
                  }`}
                >
                  {s.image && (
                    <>
                      <Image
                        src={s.image}
                        alt={`${s.name} của Chanhie`}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                    </>
                  )}
                  <div
                    className={`absolute inset-x-3 bottom-3 rounded-lg p-5 ${
                      s.image ? "glass" : ""
                    }`}
                  >
                    <h3
                      className={`font-display text-xl font-bold ${
                        s.image ? "text-ink" : "text-rose-deep"
                      }`}
                    >
                      {s.name}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {s.desc}
                    </p>
                  </div>
                  {!s.image && (
                    <span
                      aria-hidden
                      className="absolute right-6 top-6 text-4xl opacity-60 transition group-hover:rotate-12"
                    >
                      🌷
                    </span>
                  )}
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ===== PRODUCTS + FILTER ===== */}
      <section id="san-pham" className="mx-auto max-w-6xl px-4 pb-24 scroll-mt-24">
        <Reveal>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Bộ sưu tập của Chanhie
          </h2>
        </Reveal>
        <ProductGallery active={active} onChange={setActive} />
      </section>
    </>
  );
}
