import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { GiftExplorer } from "@/components/GiftExplorer";

const ZALO_URL = "https://zalo.me/0392874104";
const TIKTOK_URL = "https://www.tiktok.com/@chanhibanbong";

const feedbacks = [
  { image: "/images/hoa-dau-lon.jpg", note: "Khách đặt tặng sinh nhật bạn thân" },
  { image: "/images/hoa-dau-do.jpg", note: "Khách đặt kỷ niệm 1 năm yêu nhau" },
  { image: "/images/hoa-dau-nho.jpg", note: "Khách đặt tặng mẹ ngày 20/10" },
  { image: "/images/hoa-dau-do.jpg", note: "Khách đặt tặng crush dịp valentine" },
  { image: "/images/hoa-dau-lon.jpg", note: "Khách đặt mừng tốt nghiệp" },
  { image: "/images/hoa-dau-nho.jpg", note: "Khách đặt tặng đồng nghiệp" },
];

const marqueeItems = [
  "hoa dâu",
  "hoa nho",
  "hoa trái cây",
  "hoa tươi",
  "mix theo yêu cầu",
];

function ZaloButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={ZALO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-lg bg-rose px-7 py-3.5 font-display font-semibold text-white shadow-lg shadow-rose/25 transition hover:bg-rose-deep active:scale-[0.98] ${className}`}
    >
      Đặt hoa qua Zalo
      <span aria-hidden>🌸</span>
    </a>
  );
}

export default function Home() {
  return (
    <main className="overflow-x-clip">
      {/* ===== NAV ===== */}
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav className="glass mx-auto flex h-16 max-w-5xl items-center justify-between rounded-lg px-5 sm:px-7">
          <a href="#" className="flex items-center gap-2.5">
            <Image
              src="/images/logo.jpeg"
              alt="Logo Chanhie bán bông"
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
            <span className="font-display text-lg font-bold tracking-tight">
              ChanHi
            </span>
          </a>
          <div className="hidden items-center gap-7 text-sm font-medium text-ink-soft md:flex">
            <a href="#san-pham" className="transition hover:text-rose">
              Sản phẩm
            </a>
            <a href="#feedback" className="transition hover:text-rose">
              Feedback
            </a>
            <a href="#ve-chanhie" className="transition hover:text-rose">
              Về Chanhie
            </a>
          </div>
          <a
            href={ZALO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-rose px-5 py-2 text-sm font-semibold text-white transition hover:bg-rose-deep active:scale-[0.98]"
          >
            Đặt hoa qua Zalo
          </a>
        </nav>
      </header>

      {/* ===== HERO ===== */}
      <section className="relative min-h-[100dvh] overflow-hidden">
        {/* Floral photo background, softened so glass text stays readable */}
        <div className="absolute inset-0">
          <Image
            src="/images/hoa-dau-do.jpg"
            alt=""
            fill
            priority
            className="scale-110 object-cover blur-[6px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-cream/70 via-cream/50 to-cream" />
        </div>

        <div className="relative mx-auto flex min-h-[100dvh] max-w-6xl items-center justify-center px-4 pt-28 pb-16 md:pt-24">
          <Reveal className="w-full max-w-3xl">
            <div className="glass relative rounded-lg p-8 text-center sm:p-14 md:p-16">
              {/* Trái dâu nổi bật tràn ra ngoài thẻ kính */}
              <Image
                src="/images/strawberry.png"
                alt=""
                width={190}
                height={190}
                priority
                className="float-slow pointer-events-none absolute -right-10 -top-14 w-28 rotate-12 drop-shadow-[0_16px_24px_rgba(184,58,84,0.35)] sm:-right-16 sm:-top-20 sm:w-44"
              />
              <Image
                src="/images/strawberry.png"
                alt=""
                width={120}
                height={120}
                className="float-slower pointer-events-none absolute -bottom-10 -left-8 w-20 -rotate-[24deg] drop-shadow-[0_12px_18px_rgba(184,58,84,0.3)] sm:-left-12 sm:w-28"
              />
              <h1 className="font-display text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
                Hoa dâu, hoa nho,{" "}
                <span className="text-rose">ngọt như Chanhie</span>
              </h1>
              <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
                Hoa trái cây handmade, mix theo yêu cầu riêng của bạn. Tươi mới
                mỗi ngày tại Thủ Đức.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <ZaloButton />
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-soft inline-flex items-center rounded-lg px-6 py-3.5 font-display font-semibold text-ink transition hover:text-rose active:scale-[0.98]"
                >
                  TikTok @chanhibanbong
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== MARQUEE ===== */}
      <section
        aria-hidden
        className="relative -rotate-1 border-y border-petal bg-blush py-4"
      >
        <div className="flex overflow-hidden">
          <div className="marquee-track flex shrink-0 items-center gap-10 pr-10">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map(
              (item, i) => (
                <span
                  key={i}
                  className="whitespace-nowrap font-display text-lg font-semibold text-rose/70"
                >
                  {item} <span className="ml-8 text-petal">✿</span>
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* ===== VISUAL FILTER + PRODUCTS ===== */}
      <GiftExplorer />

      {/* ===== FEEDBACK CAROUSEL ===== */}
      <section id="feedback" className="overflow-hidden py-24">
        <Reveal className="mx-auto max-w-6xl px-4">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Feedback từ khách của Chanhie
          </h2>
          <p className="mt-3 max-w-lg leading-relaxed text-ink-soft">
            Mỗi bó hoa được giao đi là một niềm vui nhỏ gửi lại.
          </p>
        </Reveal>
        <div className="marquee-hover-pause mt-10 flex overflow-hidden">
          <div className="marquee-track-slow flex shrink-0 items-stretch gap-5 pr-5">
            {[...feedbacks, ...feedbacks].map((f, i) => (
              <figure
                key={i}
                className="w-64 shrink-0 overflow-hidden rounded-lg bg-white/70 shadow-sm shadow-rose/10 ring-1 ring-petal sm:w-72"
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={f.image}
                    alt={f.note}
                    fill
                    sizes="288px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-4 text-sm leading-relaxed text-ink-soft">
                  {f.note}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="ve-chanhie" className="relative overflow-hidden py-28 sm:py-36">
        <div className="absolute inset-0">
          <Image
            src="/images/hoa-dau-nho.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover blur-[3px]"
          />
          <div className="absolute inset-0 bg-cream/55" />
        </div>
        <Reveal className="relative mx-auto max-w-3xl px-4">
          <div className="glass rounded-lg p-10 text-center sm:p-14">
            <Image
              src="/images/logo.jpeg"
              alt="Logo Chanhie"
              width={72}
              height={72}
              className="mx-auto rounded-full object-cover"
            />
            <h2 className="mt-6 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Chanhie bán bông
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
              Chanhie chuyên làm hoa dâu, hoa nho, hoa trái cây và hoa tươi
              handmade, mix theo yêu cầu riêng của bạn. Mỗi bó hoa là một món
              quà nhỏ xinh, tươi mới mỗi ngày.
            </p>
            <p className="mt-4 font-display font-semibold text-rose">
              Thủ Đức, TP. Hồ Chí Minh
            </p>
            <div className="mt-8">
              <ZaloButton />
            </div>
          </div>
        </Reveal>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-petal bg-blush/50">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-14 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="font-display text-2xl font-bold">ChanHi</p>
            <p className="mt-1 text-sm text-ink-soft">
              Hoa dâu, hoa nho, hoa trái cây. Ngọt ngào như chính cái tên
              Chanhie.
            </p>
          </div>
          <div className="text-sm leading-relaxed text-ink-soft">
            <p>
              Zalo:{" "}
              <a href={ZALO_URL} className="font-semibold text-rose hover:underline">
                0392 874 104
              </a>
            </p>
            <p>
              TikTok:{" "}
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-rose hover:underline"
              >
                @chanhibanbong
              </a>
            </p>
            <p>Thủ Đức, TP. Hồ Chí Minh</p>
          </div>
        </div>
        <p className="pb-6 text-center text-xs text-ink-soft/70">
          © {new Date().getFullYear()} Chanhie bán bông. Tươi mới mỗi ngày 🍋🌸
        </p>
      </footer>
    </main>
  );
}
