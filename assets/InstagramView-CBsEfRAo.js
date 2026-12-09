import { B as __toESM, L as ArrowUpRight, O as Instagram, S as Sparkles, a as sanitizeExternalUrl, c as competitorsData, d as formatVerifiedDate, h as CompetitorBadge, o as brandsData, p as translations, t as VerificationLine, v as require_jsx_runtime, z as require_react } from "./index-BUMGxBGj.js";
// src/components/InstagramView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function InstagramView({ lang, competitors = competitorsData, onOpenAiRefresh }) {
	const t = translations[lang];
	const [brandFilter, setBrandFilter] = (0, import_react.useState)("ALL");
	const [marketFilter, setMarketFilter] = (0, import_react.useState)("ALL");
	const sortedCompetitors = (0, import_react.useMemo)(() => {
		return competitors.filter((c) => {
			if (brandFilter !== "ALL" && !c.brand_ids.includes(brandFilter)) return false;
			if (marketFilter !== "ALL" && c.marketCode !== marketFilter && c.marketCode !== "BOTH") return false;
			return true;
		}).sort((a, b) => (b.followersNum ?? 0) - (a.followersNum ?? 0));
	}, [
		competitors,
		brandFilter,
		marketFilter
	]);
	const maxFollowers = (0, import_react.useMemo)(() => Math.max(...sortedCompetitors.map((c) => c.followersNum ?? 0), 1), [sortedCompetitors]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "lacasa-surface border lacasa-border-hairline rounded-2xl p-6 sm:p-8 space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b lacasa-border-hairline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 max-w-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-bold uppercase tracking-wider lacasa-accent-text",
								children: lang === "ar" ? "التحليل الرقمي · مع توثيق تاريخ رصد كل رقم" : "Digital Footprint · Every figure displays its observation date"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-xl sm:text-2xl font-bold text-[#14181F] dark:text-[#F4F3EF]",
								children: t.instagramView.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[13px] sm:text-sm text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
								children: t.instagramView.subtitle
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 no-print",
						children: [onOpenAiRefresh && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenAiRefresh,
							className: "min-h-[40px] px-3.5 py-1.5 rounded-xl border lacasa-accent-border text-xs font-bold lacasa-accent-text hover:lacasa-surface-subtle inline-flex items-center gap-1.5 cursor-pointer transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "تجديد الأرقام بالذكاء الاصطناعي" : "AI Refresh Metrics" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1 p-1 rounded-xl border lacasa-border-hairline lacasa-surface-subtle",
							children: [
								"ALL",
								"UAE",
								"LY"
							].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setMarketFilter(m),
								className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap min-h-[36px] ${marketFilter === m ? "lacasa-accent-bg shadow-xs" : "text-[#555D6E] dark:text-[#A0AABF]"}`,
								children: m === "ALL" ? t.markets.all : m === "UAE" ? t.markets.uae : t.markets.libya
							}, m))
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 lacasa-scroll-x no-print snap-x",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setBrandFilter("ALL"),
						className: `snap-start px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${brandFilter === "ALL" ? "lacasa-accent-bg border-transparent" : "lacasa-surface-subtle lacasa-border-hairline text-[#373E4C] dark:text-[#D4DAE5] hover:lacasa-accent-border"}`,
						children: t.instagramView.allBrands
					}), brandsData.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setBrandFilter(b.id),
						className: `snap-start px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${brandFilter === b.id ? "lacasa-accent-bg border-transparent" : "lacasa-surface-subtle lacasa-border-hairline text-[#373E4C] dark:text-[#D4DAE5] hover:lacasa-accent-border"}`,
						children: b.shortTitle
					}, b.id))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-[var(--lacasa-border)]",
					children: sortedCompetitors.map((item, idx) => {
						const pct = Math.max(6, Math.round(Math.sqrt(item.followersNum ?? 0) / Math.sqrt(maxFollowers) * 100));
						const observedText = formatVerifiedDate(item.followers_observed_at, lang);
						const safeSource = sanitizeExternalUrl(item.source_url);
						const safeIg = sanitizeExternalUrl(item.igUrl);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-4 space-y-3 print-avoid-break",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-3 min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-6 pt-1 text-xs font-bold text-[#555D6E] dark:text-[#A0AABF] tabular-num shrink-0",
												children: String(idx + 1).padStart(2, "0")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompetitorBadge, {
												code: item.code,
												bg: item.bg
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1 space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[15px] font-bold text-[#14181F] dark:text-[#F4F3EF] leading-snug",
													children: item.name[lang]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xs text-[#555D6E] dark:text-[#A0AABF] flex flex-wrap items-center gap-x-2 gap-y-0.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															t.instagramView.competesWith,
															":",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "lacasa-accent-text",
																children: item.brand_ids.join(" · ")
															})
														] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															"aria-hidden": "true",
															children: "·"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.marketLabel[lang] })
													]
												})]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:items-end gap-2 ps-9 sm:ps-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-base font-bold text-[#14181F] dark:text-[#F4F3EF] tabular-num",
													children: item.followers
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs text-[#555D6E] dark:text-[#A0AABF]",
													children: t.instagramView.followersUnit
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs text-[#555D6E] dark:text-[#A0AABF]",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs text-[#555D6E] dark:text-[#A0AABF]",
													children: [
														lang === "ar" ? "الرصد:" : "Observed:",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: item.followers_observed_at ? "tabular-num font-semibold text-[#373E4C] dark:text-[#D4DAE5]" : "",
															children: observedText
														})
													]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-x-4 gap-y-1 text-xs",
											children: [safeIg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: safeIg,
												target: "_blank",
												rel: "noopener noreferrer",
												className: "inline-flex items-center gap-1.5 font-semibold text-[#373E4C] dark:text-[#D4DAE5] hover:lacasa-accent-text transition-colors duration-200",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, {
													className: "w-3.5 h-3.5 shrink-0",
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "ltr-isolate",
													children: item.igHandle
												})]
											}), safeSource && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: safeSource,
												target: "_blank",
												rel: "noopener noreferrer",
												className: "inline-flex items-center gap-1 font-semibold lacasa-accent-text hover:underline",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.actions.visitWebsite }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
													className: "w-3.5 h-3.5 shrink-0",
													"aria-hidden": "true"
												})]
											})]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2 w-full rounded-full lacasa-surface-subtle overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full transition-all duration-300",
										style: {
											width: `${pct}%`,
											backgroundColor: "var(--lacasa-accent-bg)"
										}
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationLine, {
									meta: item,
									lang,
									showSourceLink: false,
									compact: true
								})
							]
						}, item.id);
					})
				})
			]
		})
	});
}
export { InstagramView };
