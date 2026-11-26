import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as QrCode, r as Download } from "../_libs/lucide-react.mjs";
import { t as require_lib } from "../_libs/qrcode.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-34apKpm7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_lib = require_lib();
var LEVELS = [
	{
		id: "L",
		name: "Thấp",
		detail: "7%"
	},
	{
		id: "M",
		name: "Vừa",
		detail: "15%"
	},
	{
		id: "Q",
		name: "Khá",
		detail: "25%"
	},
	{
		id: "H",
		name: "Cao",
		detail: "30%"
	}
];
var INK_SWATCHES = [
	{
		hex: "#1c1915",
		name: "Đen mực"
	},
	{
		hex: "#1d4e89",
		name: "Xanh đậm"
	},
	{
		hex: "#9a3412",
		name: "Nâu son"
	},
	{
		hex: "#1f6b4a",
		name: "Xanh lá"
	}
];
var PAPER_SWATCHES = [
	{
		hex: "#ffffff",
		name: "Trắng"
	},
	{
		hex: "#f7f1e5",
		name: "Giấy kem"
	},
	{
		hex: "#e7eef6",
		name: "Xanh nhạt"
	},
	{
		hex: "#1c1915",
		name: "Đen"
	}
];
var SAMPLE = "https://example.com";
var MIN_SIZE = 192;
var MAX_SIZE = 1024;
var SIZE_STEP = 32;
function QrStudio() {
	const [text, setText] = (0, import_react.useState)("");
	const [fg, setFg] = (0, import_react.useState)("#1c1915");
	const [bg, setBg] = (0, import_react.useState)("#ffffff");
	const [size, setSize] = (0, import_react.useState)(384);
	const [level, setLevel] = (0, import_react.useState)("M");
	const [phase, setPhase] = (0, import_react.useState)("empty");
	const [error, setError] = (0, import_react.useState)("");
	const [drawn, setDrawn] = (0, import_react.useState)(null);
	const [imageUrl, setImageUrl] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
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
		(0, import_lib.toCanvas)(canvas, value, {
			errorCorrectionLevel: level,
			margin: 4,
			width: size,
			color: {
				dark: fg,
				light: bg
			}
		}).then(() => {
			if (cancelled) return;
			setImageUrl(canvas.toDataURL("image/png"));
			setDrawn(canvas.width);
			setPhase("ready");
			setError("");
		}).catch((err) => {
			if (cancelled) return;
			setPhase("error");
			setDrawn(null);
			setImageUrl(null);
			setError(mapError(err));
		});
		return () => {
			cancelled = true;
		};
	}, [
		text,
		fg,
		bg,
		size,
		level
	]);
	const ratio = contrastRatio(fg, bg);
	const lowContrast = ratio < 3;
	const levelName = LEVELS.find((item) => item.id === level)?.name ?? "Vừa";
	const sizeNote = drawn != null && drawn !== size ? `Đã vẽ ${drawn} px vì nội dung cần nhiều ô hơn mức ${size} px.` : "Tệp PNG tải về đúng kích thước này.";
	function download() {
		if (!imageUrl || phase !== "ready") return;
		const link = document.createElement("a");
		link.href = imageUrl;
		link.download = "ma-qr.png";
		link.click();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "mb-8 flex items-start gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex size-11 shrink-0 items-center justify-center rounded-control bg-ink text-surface",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, {
					className: "size-5",
					"aria-hidden": "true"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-serif text-4xl leading-tight text-ink",
					children: "Mã QR"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-xl text-base leading-relaxed text-muted",
					children: "Gõ liên kết hoặc văn bản — bản xem trước đổi ngay. Chỉnh màu, cỡ, mức sửa lỗi, rồi tải PNG."
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid items-start gap-6 lg:grid-cols-5",
			onSubmit: (event) => {
				event.preventDefault();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "min-w-0 lg:col-span-3",
					"aria-labelledby": "content-heading",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "content-heading",
								className: "text-sm font-medium text-ink",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "content",
									children: "Nội dung"
								})
							}), text.trim() === "" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-sm font-medium text-accent underline-offset-2 hover:underline",
								onClick: () => setText(SAMPLE),
								children: "Thử liên kết mẫu"
							}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "content",
							name: "content",
							rows: 5,
							value: text,
							spellCheck: false,
							autoCapitalize: "off",
							autoCorrect: "off",
							placeholder: "https:// hoặc đoạn văn bản",
							"aria-describedby": "content-hint",
							onChange: (event) => setText(event.target.value),
							className: "mt-2 w-full resize-y rounded-control border border-line bg-surface px-3 py-3 text-base leading-relaxed text-ink placeholder:text-muted"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							id: "content-hint",
							className: "mt-2 text-sm leading-relaxed text-muted",
							children: "Liên kết, số điện thoại, hoặc bất kỳ đoạn chữ nào. Mã cập nhật theo từng phím."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "min-w-0 rounded-card bg-desk p-4 shadow-card sm:p-5 lg:sticky lg:top-6 lg:col-span-2 lg:row-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-medium text-ink",
							children: "Xem trước"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: phase === "ready" ? "mt-3 border border-line bg-surface" : "mt-3 overflow-hidden rounded-control border border-dashed border-line bg-surface",
							children: phase === "ready" && imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: imageUrl,
								alt: drawn ? `Mã QR đã tạo, ${drawn} pixel mỗi cạnh` : "Mã QR đã tạo",
								width: drawn ?? size,
								height: drawn ?? size,
								decoding: "sync",
								className: "qr-canvas"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex aspect-square items-center justify-center px-6 text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: phase === "error" ? "text-sm leading-relaxed text-ink" : "text-sm leading-relaxed text-muted",
									role: phase === "error" ? "alert" : void 0,
									children: phase === "error" ? error : "Nhập nội dung để thấy mã tại đây."
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-center text-sm tabular-nums text-muted",
							children: [
								phase === "ready" && drawn ? `${drawn} × ${drawn} px` : "Chưa có mã",
								" · ",
								"sửa lỗi ",
								levelName
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							id: "preview-status",
							className: "sr-only",
							children: phase === "ready" ? "Mã QR đã sẵn sàng để tải." : phase === "error" ? error : "Chưa có mã QR để tải."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: download,
							disabled: phase !== "ready",
							"aria-describedby": "preview-status",
							className: "mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-control bg-accent px-4 py-3 text-base font-medium text-on-accent transition-colors duration-150 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "size-5",
								"aria-hidden": "true"
							}), "Tải PNG"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "min-w-0 grid gap-6 lg:col-span-3",
					"aria-labelledby": "tune-heading",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "tune-heading",
							className: "text-sm font-medium text-ink",
							children: "Tùy chỉnh"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
									className: "sr-only",
									children: "Màu sắc"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
									id: "fg",
									label: "Màu tiền cảnh",
									value: fg,
									onChange: setFg,
									swatches: INK_SWATCHES
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
									id: "bg",
									label: "Màu nền",
									value: bg,
									onChange: setBg,
									swatches: PAPER_SWATCHES
								})
							]
						}),
						lowContrast ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							role: "status",
							className: "rounded-control bg-accent-soft px-3 py-3 text-sm leading-relaxed text-ink",
							children: [
								"Hai màu này quá gần nhau (tương phản ",
								ratio.toFixed(1),
								":1). Máy quét có thể không đọc được mã."
							]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "size",
									className: "text-sm font-medium text-ink",
									children: "Kích thước"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("output", {
									htmlFor: "size",
									className: "text-sm tabular-nums text-muted",
									children: [size, " px"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "size",
								name: "size",
								className: "qr-range",
								type: "range",
								min: MIN_SIZE,
								max: MAX_SIZE,
								step: SIZE_STEP,
								value: size,
								"aria-valuemin": MIN_SIZE,
								"aria-valuemax": MAX_SIZE,
								"aria-valuenow": size,
								"aria-valuetext": `${size} pixel`,
								"aria-describedby": "size-hint",
								onChange: (event) => setSize(Number(event.target.value))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								id: "size-hint",
								className: "text-sm leading-relaxed text-muted",
								children: [sizeNote, " Viền màu nền được giữ lại để mã dễ quét."]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "text-sm font-medium text-ink",
								children: "Mức sửa lỗi"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								id: "level-hint",
								className: "mt-1 text-sm leading-relaxed text-muted",
								children: "Mức cao chịu được vết bẩn hoặc góc bị che, nhưng các ô sẽ nhỏ hơn."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4",
								role: "presentation",
								children: LEVELS.map((item) => {
									const checked = level === item.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "choice flex min-h-11 cursor-pointer flex-col justify-center rounded-control border px-3 py-2 " + (checked ? "border-accent bg-accent-soft" : "border-line bg-surface"),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "radio",
												name: "error-correction",
												value: item.id,
												checked,
												className: "sr-only",
												"aria-describedby": "level-hint",
												onChange: () => setLevel(item.id)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-medium text-ink",
												children: item.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm tabular-nums text-muted",
												children: item.detail
											})
										]
									}, item.id);
								})
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-relaxed text-muted",
							children: "Mã được tạo ngay trên máy bạn — nội dung không gửi đi đâu."
						})
					]
				})
			]
		})]
	});
}
function ColorField({ id, label, value, onChange, swatches }) {
	const [draft, setDraft] = (0, import_react.useState)(value);
	const hexId = `${id}-hex`;
	(0, import_react.useEffect)(() => {
		setDraft(value);
	}, [value]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			htmlFor: id,
			className: "text-sm font-medium text-ink",
			children: label
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-2 flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id,
				name: id,
				type: "color",
				value,
				"aria-describedby": hexId,
				className: "qr-color",
				onChange: (event) => onChange(event.target.value.toLowerCase())
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id: hexId,
				name: `${id}-hex`,
				value: draft,
				spellCheck: false,
				autoCapitalize: "off",
				autoCorrect: "off",
				maxLength: 7,
				"aria-label": `Mã hex ${label.toLowerCase()}`,
				onChange: (event) => {
					const next = event.target.value;
					setDraft(next);
					const normalized = normalizeHex(next);
					if (normalized) onChange(normalized);
				},
				onBlur: () => setDraft(value),
				className: "min-h-11 min-w-0 flex-1 rounded-control border border-line bg-surface px-3 font-sans text-base tabular-nums text-ink"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 flex flex-wrap gap-2",
			role: "group",
			"aria-label": `${label} gợi ý`,
			children: swatches.map((swatch) => {
				const selected = value.toLowerCase() === swatch.hex;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": selected,
					"aria-label": `${label}: ${swatch.name}`,
					onClick: () => onChange(swatch.hex),
					className: "flex size-11 items-center justify-center rounded-control border bg-surface p-1 " + (selected ? "border-accent" : "border-line"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "block size-full rounded-md",
						style: { backgroundColor: swatch.hex }
					})
				}, swatch.hex);
			})
		})
	] });
}
function normalizeHex(raw) {
	const trimmed = raw.trim();
	const withHash = trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
	if (!/^#[0-9a-fA-F]{6}$/.test(withHash)) return null;
	return withHash.toLowerCase();
}
function mapError(err) {
	const raw = err instanceof Error ? err.message : "";
	if (/too big|too large|maximum/i.test(raw)) return "Nội dung quá dài cho mức sửa lỗi này. Hãy rút gọn hoặc chọn mức Thấp.";
	return "Không tạo được mã QR. Hãy kiểm tra lại nội dung.";
}
function channel(hex, shift) {
	return parseInt(hex.slice(1), 16) >> shift & 255;
}
function luminance(hex) {
	const channels = [
		channel(hex, 16),
		channel(hex, 8),
		channel(hex, 0)
	].map((part) => {
		const s = part / 255;
		return s <= .03928 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4;
	});
	return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
}
function contrastRatio(a, b) {
	const left = luminance(a);
	const right = luminance(b);
	const [hi, lo] = left > right ? [left, right] : [right, left];
	return (hi + .05) / (lo + .05);
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrStudio, {});
}
//#endregion
export { Home as component };
