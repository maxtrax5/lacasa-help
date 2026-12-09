import { B as __toESM, R as createLucideIcon, S as Sparkles, _ as MarketFlag, l as exhibitionsData, o as brandsData, p as translations, t as VerificationLine, u as formatVerificationStatus, v as require_jsx_runtime, z as require_react } from "./index-BUMGxBGj.js";
import { t as Search } from "./search-ObIg5ioJ.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Info = createLucideIcon("info", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M12 16v-4",
		key: "1dtifu"
	}],
	["path", {
		d: "M12 8h.01",
		key: "e9boi3"
	}]
]);
// src/components/ExhibitionsView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function ExhibitionsView({ lang, exhibitions = exhibitionsData, initialMarket = "ALL", onOpenAiVerify }) {
	const t = translations[lang];
	const [marketFilter, setMarketFilter] = (0, import_react.useState)(initialMarket);
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("ALL");
	const [brandFilter, setBrandFilter] = (0, import_react.useState)("ALL");
	const [query, setQuery] = (0, import_react.useState)("");
	const filtered = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return [...exhibitions].sort((a, b) => a.monthIndex - b.monthIndex).filter((ex) => {
			if (marketFilter !== "ALL" && ex.market !== marketFilter) return false;
			if (statusFilter !== "ALL" && ex.status !== statusFilter) return false;
			if (brandFilter !== "ALL" && !ex.brands.includes(brandFilter)) return false;
			if (!q) return true;
			return ex.name.ar.toLowerCase().includes(q) || ex.name.en.toLowerCase().includes(q) || ex.city.ar.toLowerCase().includes(q) || ex.city.en.toLowerCase().includes(q) || ex.brandsLabel.ar.toLowerCase().includes(q) || ex.brandsLabel.en.toLowerCase().includes(q) || (ex.organizer?.ar.toLowerCase().includes(q) ?? false) || (ex.organizer?.en.toLowerCase().includes(q) ?? false);
		});
	}, [
		exhibitions,
		marketFilter,
		statusFilter,
		brandFilter,
		query
	]);
	const counts = (0, import_react.useMemo)(() => ({
		confirmed: exhibitions.filter((e) => e.status === "confirmed").length,
		expected: exhibitions.filter((e) => e.status === "expected").length,
		unverified: exhibitions.filter((e) => e.status === "unverified").length
	}), [exhibitions]);
	const resetAll = () => {
		setMarketFilter("ALL");
		setStatusFilter("ALL");
		setBrandFilter("ALL");
		setQuery("");
	};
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
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs font-bold lacasa-accent-text",
								children: [
									t.exhibitionsView.updatedBadge,
									" ·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-num",
										children: counts.confirmed
									}),
									" ",
									formatVerificationStatus("confirmed", lang),
									" ·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-num",
										children: counts.expected
									}),
									" ",
									formatVerificationStatus("expected", lang),
									" ·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-num",
										children: counts.unverified
									}),
									" ",
									formatVerificationStatus("unverified", lang)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-xl sm:text-2xl font-bold text-[#14181F] dark:text-[#F4F3EF]",
								children: t.exhibitionsView.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
								children: t.exhibitionsView.subtitle
							})
						]
					}), onOpenAiVerify && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onOpenAiVerify,
						className: "no-print min-h-[42px] px-4 py-2 rounded-xl border lacasa-accent-border text-xs font-bold lacasa-accent-text hover:lacasa-surface-subtle inline-flex items-center gap-2 self-start lg:self-end cursor-pointer shrink-0 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "مراجعة المواعيد بالذكاء الاصطناعي" : "Verify Dates with AI" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col lg:flex-row lg:items-center justify-between gap-3 no-print",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 flex-1 max-w-md px-3.5 rounded-xl lacasa-surface-subtle border lacasa-border-hairline focus-within:lacasa-accent-border min-h-[44px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							className: "w-4 h-4 lacasa-accent-text shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "search",
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: t.exhibitionsView.searchPlaceholder,
							className: "w-full py-2 text-[13px] bg-transparent text-[#14181F] dark:text-[#F4F3EF] placeholder:text-[#555D6E] dark:placeholder:text-[#A0AABF] focus:outline-none"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1 p-1 rounded-xl border lacasa-border-hairline lacasa-surface-subtle overflow-x-auto no-scrollbar max-w-full",
								children: [
									"ALL",
									"UAE",
									"LY"
								].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setMarketFilter(m),
									className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap min-h-[36px] ${marketFilter === m ? "lacasa-accent-bg shadow-xs" : "text-[#555D6E] dark:text-[#A0AABF] hover:text-[#14181F] dark:hover:text-[#F4F3EF]"}`,
									children: m === "ALL" ? t.markets.all : m === "UAE" ? t.markets.uae : t.markets.libya
								}, m))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1 p-1 rounded-xl border lacasa-border-hairline lacasa-surface-subtle overflow-x-auto no-scrollbar max-w-full",
								children: [
									"ALL",
									"confirmed",
									"expected",
									"unverified"
								].map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setStatusFilter(st),
									className: `px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap min-h-[36px] ${statusFilter === st ? "lacasa-accent-bg shadow-xs" : "text-[#555D6E] dark:text-[#A0AABF] hover:text-[#14181F] dark:hover:text-[#F4F3EF]"}`,
									children: st === "ALL" ? lang === "ar" ? "الكل" : "All" : formatVerificationStatus(st, lang)
								}, st))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: brandFilter,
								onChange: (e) => setBrandFilter(e.target.value),
								"aria-label": t.exhibitionsView.filterBrandAll,
								className: "w-full sm:w-auto px-3 py-2 rounded-xl text-xs font-semibold lacasa-surface-subtle border lacasa-border-hairline text-[#14181F] dark:text-[#F4F3EF] focus:outline-none focus:lacasa-accent-border min-h-[44px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "ALL",
									children: t.exhibitionsView.filterBrandAll
								}), brandsData.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: b.id,
									children: b.name[lang]
								}, b.id))]
							})
						]
					})]
				}),
				filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-12 text-center space-y-2.5 border-t lacasa-border-hairline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-[#555D6E] dark:text-[#A0AABF]",
						children: t.exhibitionsView.emptyState
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: resetAll,
						className: "text-xs font-bold lacasa-accent-text hover:underline cursor-pointer",
						children: t.actions.resetFilters
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden md:block overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full border-collapse text-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-y lacasa-border-hairline lacasa-surface-subtle text-xs font-bold text-[#373E4C] dark:text-[#D4DAE5]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-3.5 px-3 text-start",
									children: t.exhibitionsView.tableHeaders.event
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-3.5 px-3 text-start",
									children: t.exhibitionsView.tableHeaders.location
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-3.5 px-3 text-start",
									children: t.exhibitionsView.tableHeaders.dates2027
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-3.5 px-3 text-start",
									children: t.exhibitionsView.tableHeaders.brands
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-3.5 px-3 text-start",
									children: t.exhibitionsView.tableHeaders.focus
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-[var(--lacasa-border)] text-xs",
							children: filtered.map((ex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "hover:bg-[#FAF9F6]/80 dark:hover:bg-[#1B2231]/50 transition-colors duration-150 align-top",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-3.5 px-3 space-y-1.5 max-w-[290px]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketFlag, {
													market: ex.market,
													className: "w-4 h-3 mt-1"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-[#14181F] dark:text-[#F4F3EF]",
													children: ex.name[lang]
												})]
											}),
											ex.organizer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[11px] font-medium text-[#373E4C] dark:text-[#D4DAE5]",
												children: [
													lang === "ar" ? "المنظم:" : "Organizer:",
													" ",
													ex.organizer[lang]
												]
											}),
											ex.note && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[11px] lacasa-accent-text inline-flex items-start gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
													className: "w-3.5 h-3.5 shrink-0 mt-0.5",
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ex.note[lang] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationLine, {
												meta: ex,
												lang,
												compact: true
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-3.5 px-3 text-[#373E4C] dark:text-[#D4DAE5] whitespace-nowrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-semibold text-[#14181F] dark:text-[#F4F3EF]",
											children: ex.city[lang]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] text-[#555D6E] dark:text-[#A0AABF] whitespace-normal max-w-[180px]",
											children: ex.venue[lang]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3.5 px-3 whitespace-nowrap",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-bold ${ex.status === "confirmed" ? "text-[#14181F] dark:text-[#F4F3EF] tabular-num" : ex.status === "expected" ? "lacasa-accent-text" : "text-[#555D6E] dark:text-[#A0AABF]"}`,
											children: ex.dateRange[lang]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-3.5 px-3 text-[#373E4C] dark:text-[#D4DAE5] max-w-[180px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-semibold",
											children: ex.brandsLabel[lang]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] text-[#555D6E] dark:text-[#A0AABF] mt-0.5",
											children: ex.channelType
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3.5 px-3 text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed max-w-[260px]",
										children: ex.objective[lang]
									})
								]
							}, ex.id))
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "md:hidden divide-y divide-[var(--lacasa-border)]",
					children: filtered.map((ex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "py-4 first:pt-1 space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketFlag, {
									market: ex.market,
									className: "w-5 h-3.5 mt-1 shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-[15px] font-bold text-[#14181F] dark:text-[#F4F3EF] leading-snug",
										children: ex.name[lang]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[13px] font-bold lacasa-accent-text",
										children: ex.dateRange[lang]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-[#555D6E] dark:text-[#A0AABF] leading-relaxed",
								children: [
									ex.city[lang],
									" · ",
									ex.venue[lang],
									" · ",
									ex.channelType
								]
							}),
							ex.organizer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[13px] font-medium text-[#373E4C] dark:text-[#D4DAE5]",
								children: [
									lang === "ar" ? "المنظم:" : "Organizer:",
									" ",
									ex.organizer[lang]
								]
							}),
							ex.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs lacasa-accent-text leading-relaxed",
								children: ex.note[lang]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[13px] text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
								children: ex.objective[lang]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-semibold text-[#14181F] dark:text-[#F4F3EF]",
								children: ex.brandsLabel[lang]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationLine, {
								meta: ex,
								lang,
								compact: true
							})
						]
					}, ex.id))
				})] })
			]
		})
	});
}
export { ExhibitionsView };
