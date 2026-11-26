import { useEffect, useState } from "react";
import { toCanvas } from "qrcode";
import type { QRCodeErrorCorrectionLevel } from "qrcode";
import { Download, QrCode } from "lucide-react";

const LEVELS: { id: QRCodeErrorCorrectionLevel; name: string; detail: string }[] = [
  { id: "L", name: "Thấp", detail: "7%" },
  { id: "M", name: "Vừa", detail: "15%" },
  { id: "Q", name: "Khá", detail: "25%" },
  { id: "H", name: "Cao", detail: "30%" },
];

const INK_SWATCHES = [
  { hex: "#1c1915", name: "Đen mực" },
  { hex: "#1d4e89", name: "Xanh đậm" },
  { hex: "#9a3412", name: "Nâu son" },
  { hex: "#1f6b4a", name: "Xanh lá" },
];

const PAPER_SWATCHES = [
  { hex: "#ffffff", name: "Trắng" },
  { hex: "#f7f1e5", name: "Giấy kem" },
  { hex: "#e7eef6", name: "Xanh nhạt" },
  { hex: "#1c1915", name: "Đen" },
];

const SAMPLE = "https://example.com";
const MIN_SIZE = 192;
const MAX_SIZE = 1024;
const SIZE_STEP = 32;

type Phase = "empty" | "ready" | "error";

export function QrStudio() {
  const [text, setText] = useState("");
  const [fg, setFg] = useState("#1c1915");
  const [bg, setBg] = useState("#ffffff");
  const [size, setSize] = useState(384);
  const [level, setLevel] = useState<QRCodeErrorCorrectionLevel>("M");
  const [phase, setPhase] = useState<Phase>("empty");
  const [error, setError] = useState("");
  const [drawn, setDrawn] = useState<number | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    const value = text.trim();
    if (!value) {
      setPhase("empty");
      setError("");
      setDrawn(null);
      setImageUrl(null);
      return;
    }

    let cancelled = false;
    const canvas = document.createElement("canvas");

    toCanvas(canvas, value, {
      errorCorrectionLevel: level,
      margin: 4,
      width: size,
      color: { dark: fg, light: bg },
    })
      .then(() => {
        if (cancelled) return;
        setImageUrl(canvas.toDataURL("image/png"));
        setDrawn(canvas.width);
        setPhase("ready");
        setError("");
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setPhase("error");
        setDrawn(null);
        setImageUrl(null);
        setError(mapError(err));
      });

    return () => {
      cancelled = true;
    };
  }, [text, fg, bg, size, level]);

  const ratio = contrastRatio(fg, bg);
  const lowContrast = ratio < 3;
  const levelName = LEVELS.find((item) => item.id === level)?.name ?? "Vừa";
  const sizeNote =
    drawn != null && drawn !== size
      ? `Đã vẽ ${drawn} px vì nội dung cần nhiều ô hơn mức ${size} px.`
      : "Tệp PNG tải về đúng kích thước này.";

  function download() {
    if (!imageUrl || phase !== "ready") return;
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = "ma-qr.png";
    link.click();
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="mb-8 flex items-start gap-4">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-control bg-ink text-surface">
          <QrCode className="size-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h1 className="font-serif text-4xl leading-tight text-ink">Mã QR</h1>
          <p className="mt-2 max-w-xl text-base leading-relaxed text-muted">
            Gõ liên kết hoặc văn bản — bản xem trước đổi ngay. Chỉnh màu, cỡ, mức sửa lỗi, rồi tải PNG.
          </p>
        </div>
      </header>

      <form
        className="grid items-start gap-6 lg:grid-cols-5"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <section className="min-w-0 lg:col-span-3" aria-labelledby="content-heading">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="content-heading" className="text-sm font-medium text-ink">
              <label htmlFor="content">Nội dung</label>
            </h2>
            {text.trim() === "" ? (
              <button
                type="button"
                className="text-sm font-medium text-accent underline-offset-2 hover:underline"
                onClick={() => setText(SAMPLE)}
              >
                Thử liên kết mẫu
              </button>
            ) : null}
          </div>
          <textarea
            id="content"
            name="content"
            rows={5}
            value={text}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            placeholder="https:// hoặc đoạn văn bản"
            aria-describedby="content-hint"
            onChange={(event) => setText(event.target.value)}
            className="mt-2 w-full resize-y rounded-control border border-line bg-surface px-3 py-3 text-base leading-relaxed text-ink placeholder:text-muted"
          />
          <p id="content-hint" className="mt-2 text-sm leading-relaxed text-muted">
            Liên kết, số điện thoại, hoặc bất kỳ đoạn chữ nào. Mã cập nhật theo từng phím.
          </p>
        </section>

        <aside className="min-w-0 rounded-card bg-desk p-4 shadow-card sm:p-5 lg:sticky lg:top-6 lg:col-span-2 lg:row-span-2">
          <h2 className="text-sm font-medium text-ink">Xem trước</h2>
          <div
            className={
              phase === "ready"
                ? "mt-3 border border-line bg-surface"
                : "mt-3 overflow-hidden rounded-control border border-dashed border-line bg-surface"
            }
          >
            {phase === "ready" && imageUrl ? (
              <img
                src={imageUrl}
                alt={drawn ? `Mã QR đã tạo, ${drawn} pixel mỗi cạnh` : "Mã QR đã tạo"}
                width={drawn ?? size}
                height={drawn ?? size}
                decoding="sync"
                className="qr-canvas"
              />
            ) : (
              <div className="flex aspect-square items-center justify-center px-6 text-center">
                <p
                  className={
                    phase === "error"
                      ? "text-sm leading-relaxed text-ink"
                      : "text-sm leading-relaxed text-muted"
                  }
                  role={phase === "error" ? "alert" : undefined}
                >
                  {phase === "error" ? error : "Nhập nội dung để thấy mã tại đây."}
                </p>
              </div>
            )}
          </div>
          <p className="mt-3 text-center text-sm tabular-nums text-muted">
            {phase === "ready" && drawn ? `${drawn} × ${drawn} px` : "Chưa có mã"}
            {" · "}
            sửa lỗi {levelName}
          </p>
          <p id="preview-status" className="sr-only">
            {phase === "ready"
              ? "Mã QR đã sẵn sàng để tải."
              : phase === "error"
                ? error
                : "Chưa có mã QR để tải."}
          </p>
          <button
            type="button"
            onClick={download}
            disabled={phase !== "ready"}
            aria-describedby="preview-status"
            className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-control bg-accent px-4 py-3 text-base font-medium text-on-accent transition-colors duration-150 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download className="size-5" aria-hidden="true" />
            Tải PNG
          </button>
        </aside>

        <section className="min-w-0 grid gap-6 lg:col-span-3" aria-labelledby="tune-heading">
          <h2 id="tune-heading" className="text-sm font-medium text-ink">
            Tùy chỉnh
          </h2>

          <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="sr-only">Màu sắc</legend>
            <ColorField
              id="fg"
              label="Màu tiền cảnh"
              value={fg}
              onChange={setFg}
              swatches={INK_SWATCHES}
            />
            <ColorField
              id="bg"
              label="Màu nền"
              value={bg}
              onChange={setBg}
              swatches={PAPER_SWATCHES}
            />
          </fieldset>

          {lowContrast ? (
            <p role="status" className="rounded-control bg-accent-soft px-3 py-3 text-sm leading-relaxed text-ink">
              Hai màu này quá gần nhau (tương phản {ratio.toFixed(1)}:1). Máy quét có thể không đọc được mã.
            </p>
          ) : null}

          <div>
            <div className="flex items-baseline justify-between gap-3">
              <label htmlFor="size" className="text-sm font-medium text-ink">
                Kích thước
              </label>
              <output htmlFor="size" className="text-sm tabular-nums text-muted">
                {size} px
              </output>
            </div>
            <input
              id="size"
              name="size"
              className="qr-range"
              type="range"
              min={MIN_SIZE}
              max={MAX_SIZE}
              step={SIZE_STEP}
              value={size}
              aria-valuemin={MIN_SIZE}
              aria-valuemax={MAX_SIZE}
              aria-valuenow={size}
              aria-valuetext={`${size} pixel`}
              aria-describedby="size-hint"
              onChange={(event) => setSize(Number(event.target.value))}
            />
            <p id="size-hint" className="text-sm leading-relaxed text-muted">
              {sizeNote} Viền màu nền được giữ lại để mã dễ quét.
            </p>
          </div>

          <fieldset>
            <legend className="text-sm font-medium text-ink">Mức sửa lỗi</legend>
            <p id="level-hint" className="mt-1 text-sm leading-relaxed text-muted">
              Mức cao chịu được vết bẩn hoặc góc bị che, nhưng các ô sẽ nhỏ hơn.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4" role="presentation">
              {LEVELS.map((item) => {
                const checked = level === item.id;
                return (
                  <label
                    key={item.id}
                    className={
                      "choice flex min-h-11 cursor-pointer flex-col justify-center rounded-control border px-3 py-2 " +
                      (checked ? "border-accent bg-accent-soft" : "border-line bg-surface")
                    }
                  >
                    <input
                      type="radio"
                      name="error-correction"
                      value={item.id}
                      checked={checked}
                      className="sr-only"
                      aria-describedby="level-hint"
                      onChange={() => setLevel(item.id)}
                    />
                    <span className="text-sm font-medium text-ink">{item.name}</span>
                    <span className="text-sm tabular-nums text-muted">{item.detail}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <p className="text-sm leading-relaxed text-muted">
            Mã được tạo ngay trên máy bạn — nội dung không gửi đi đâu.
          </p>
        </section>
      </form>
    </main>
  );
}

function ColorField({
  id,
  label,
  value,
  onChange,
  swatches,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (hex: string) => void;
  swatches: { hex: string; name: string }[];
}) {
  const [draft, setDraft] = useState(value);
  const hexId = `${id}-hex`;

  useEffect(() => {
    setDraft(value);
  }, [value]);

  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <div className="mt-2 flex items-center gap-2">
        <input
          id={id}
          name={id}
          type="color"
          value={value}
          aria-describedby={hexId}
          className="qr-color"
          onChange={(event) => onChange(event.target.value.toLowerCase())}
        />
        <input
          id={hexId}
          name={`${id}-hex`}
          value={draft}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          maxLength={7}
          aria-label={`Mã hex ${label.toLowerCase()}`}
          onChange={(event) => {
            const next = event.target.value;
            setDraft(next);
            const normalized = normalizeHex(next);
            if (normalized) onChange(normalized);
          }}
          onBlur={() => setDraft(value)}
          className="min-h-11 min-w-0 flex-1 rounded-control border border-line bg-surface px-3 font-sans text-base tabular-nums text-ink"
        />
      </div>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`${label} gợi ý`}>
        {swatches.map((swatch) => {
          const selected = value.toLowerCase() === swatch.hex;
          return (
            <button
              key={swatch.hex}
              type="button"
              aria-pressed={selected}
              aria-label={`${label}: ${swatch.name}`}
              onClick={() => onChange(swatch.hex)}
              className={
                "flex size-11 items-center justify-center rounded-control border bg-surface p-1 " +
                (selected ? "border-accent" : "border-line")
              }
            >
              <span
                aria-hidden="true"
                className="block size-full rounded-md"
                style={{ backgroundColor: swatch.hex }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function normalizeHex(raw: string): string | null {
  const trimmed = raw.trim();
  const withHash = trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
  if (!/^#[0-9a-fA-F]{6}$/.test(withHash)) return null;
  return withHash.toLowerCase();
}

function mapError(err: unknown): string {
  const raw = err instanceof Error ? err.message : "";
  if (/too big|too large|maximum/i.test(raw)) {
    return "Nội dung quá dài cho mức sửa lỗi này. Hãy rút gọn hoặc chọn mức Thấp.";
  }
  return "Không tạo được mã QR. Hãy kiểm tra lại nội dung.";
}

function channel(hex: string, shift: number): number {
  const value = parseInt(hex.slice(1), 16);
  return (value >> shift) & 255;
}

function luminance(hex: string): number {
  const channels = [channel(hex, 16), channel(hex, 8), channel(hex, 0)].map((part) => {
    const s = part / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(a: string, b: string): number {
  const left = luminance(a);
  const right = luminance(b);
  const [hi, lo] = left > right ? [left, right] : [right, left];
  return (hi + 0.05) / (lo + 0.05);
}
