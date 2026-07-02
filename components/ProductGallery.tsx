"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const ZALO_URL = "https://zalo.me/0392874104";

export const categories = [
  { id: "all", name: "Tất cả", emoji: "✨" },
  { id: "hoa-dau", name: "Hoa dâu", emoji: "🍓" },
  { id: "hoa-nho", name: "Hoa nho", emoji: "🍇" },
  { id: "hoa-trai-cay", name: "Hoa trái cây", emoji: "🍊" },
  { id: "hoa-tuoi", name: "Hoa tươi", emoji: "🌷" },
  { id: "mix", name: "Mix theo yêu cầu", emoji: "🎀" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

/* Mockup 20 sản phẩm, ảnh dùng tạm từ bộ ảnh có sẵn */
const products: {
  name: string;
  price: string;
  category: Exclude<CategoryId, "all">;
  image: string;
}[] = [
  { name: "Bó dâu tây cúc họa mi", price: "350.000đ", category: "hoa-dau", image: "/images/hoa-dau-lon.jpg" },
  { name: "Bó dâu đỏ size lớn", price: "550.000đ", category: "hoa-dau", image: "/images/hoa-dau-do.jpg" },
  { name: "Dâu mix nho xanh", price: "420.000đ", category: "hoa-nho", image: "/images/hoa-dau-nho.jpg" },
  { name: "Bó dâu mini xinh xắn", price: "250.000đ", category: "hoa-dau", image: "/images/hoa-dau-lon.jpg" },
  { name: "Dâu tây giấy gói đỏ", price: "380.000đ", category: "hoa-dau", image: "/images/hoa-dau-do.jpg" },
  { name: "Nho xanh giấy lá", price: "400.000đ", category: "hoa-nho", image: "/images/hoa-dau-nho.jpg" },
  { name: "Bó trái cây theo mùa", price: "450.000đ", category: "hoa-trai-cay", image: "/images/hoa-dau-lon.jpg" },
  { name: "Dâu tây tặng sinh nhật", price: "390.000đ", category: "hoa-dau", image: "/images/hoa-dau-do.jpg" },
  { name: "Bó cúc họa mi tươi", price: "280.000đ", category: "hoa-tuoi", image: "/images/hoa-dau-nho.jpg" },
  { name: "Bó dâu tốt nghiệp", price: "330.000đ", category: "hoa-dau", image: "/images/hoa-dau-lon.jpg" },
  { name: "Dâu tây size đại", price: "650.000đ", category: "hoa-dau", image: "/images/hoa-dau-do.jpg" },
  { name: "Nho đỏ mix hoa tươi", price: "480.000đ", category: "hoa-nho", image: "/images/hoa-dau-nho.jpg" },
  { name: "Mix dâu nho theo yêu cầu", price: "410.000đ", category: "mix", image: "/images/hoa-dau-lon.jpg" },
  { name: "Dâu tây valentine", price: "500.000đ", category: "hoa-dau", image: "/images/hoa-dau-do.jpg" },
  { name: "Trái cây mix cúc trắng", price: "440.000đ", category: "hoa-trai-cay", image: "/images/hoa-dau-nho.jpg" },
  { name: "Bó hoa tươi pastel", price: "320.000đ", category: "hoa-tuoi", image: "/images/hoa-dau-lon.jpg" },
  { name: "Bó hoa tươi tặng mẹ", price: "370.000đ", category: "hoa-tuoi", image: "/images/hoa-dau-do.jpg" },
  { name: "Trái cây đầy tháng", price: "460.000đ", category: "hoa-trai-cay", image: "/images/hoa-dau-nho.jpg" },
  { name: "Mix hộp quà dâu tây", price: "395.000đ", category: "mix", image: "/images/hoa-dau-lon.jpg" },
  { name: "Mix theo ý tưởng của bạn", price: "Liên hệ", category: "mix", image: "/images/hoa-dau-do.jpg" },
];

export function ProductGallery({
  active,
  onChange,
}: {
  active: CategoryId;
  onChange: (c: CategoryId) => void;
}) {
  const reduce = useReducedMotion();

  const filtered =
    active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <div>
      {/* Filter chips - glassmorphism */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {categories.map((c) => {
          const isActive = active === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onChange(c.id)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 font-display font-semibold transition active:scale-[0.98] ${
                isActive
                  ? "bg-rose text-white shadow-lg shadow-rose/25"
                  : "glass-soft text-ink hover:text-rose"
              }`}
            >
              <span aria-hidden>{c.emoji}</span>
              {c.name}
            </button>
          );
        })}
      </div>

      <p className="mt-8 text-center text-sm leading-relaxed text-ink-soft">
        Giá tham khảo, thay đổi theo mùa trái cây. Nhắn Zalo để xem mẫu mới nhất
        trong ngày nhé.
      </p>

      {/* Product grid: fade nhẹ khi đổi bộ lọc */}
      <motion.div
        key={active}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"
      >
        {filtered.map((p) => (
          <div
            key={p.name}
            className="group overflow-hidden rounded-lg bg-white/70 shadow-sm shadow-rose/10 ring-1 ring-petal transition hover:shadow-lg hover:shadow-rose/15"
          >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={p.image}
                  alt={`${p.name} của Chanhie`}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-display font-semibold leading-snug">
                  {p.name}
                </h3>
                <p className="mt-1 font-display font-bold text-rose">
                  {p.price}
                </p>
                <a
                  href={ZALO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block rounded-lg bg-blush py-2 text-center text-sm font-semibold text-rose-deep transition group-hover:bg-rose group-hover:text-white active:scale-[0.98]"
                >
                  Liên hệ đặt hoa
                </a>
              </div>
            </div>
          ))}
      </motion.div>
    </div>
  );
}
