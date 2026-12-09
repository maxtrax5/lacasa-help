import { B as __toESM, _ as MarketFlag, h as CompetitorBadge, o as brandsData, p as translations, s as companiesData, t as VerificationLine, u as formatVerificationStatus, v as require_jsx_runtime, z as require_react } from "./index-BUMGxBGj.js";
import { t as Search } from "./search-ObIg5ioJ.js";
// src/components/DirectoryView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function DirectoryView({ lang }) {
	const t = translations[lang];
	const [countryFilter, setCountryFilter] = (0, import_react.useState)("ALL");
	const [brandFilter, setBrandFilter] = (0, import_react.useState)("ALL");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("ALL");
	const [query, setQuery] = (0, import_react.useState)("");
	const libyaTotal = (0, import_react.useMemo)(() => companiesData.filter((c) => c.country === "LY").length, []);
	const uaeTotal = (0, import_react.useMemo)(() => companiesData.filter((c) => c.country === "UAE").length, []);
	const filtered = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return companiesData.filter((co) => {
			if (countryFilter !== "ALL" && co.country !== countryFilter) return false;
			if (brandFilter !== "ALL" && !co.myBrands.includes(brandFilter)) return false;
			if (statusFilter !== "ALL" && co.status !== statusFilter) return false;
			if (!q) return true;
			return co.name.ar.toLowerCase().includes(q) || co.name.en.toLowerCase().includes(q) || co.city.ar.toLowerCase().includes(q) || co.city.en.toLowerCase().includes(q) || co.focus.ar.toLowerCase().includes(q) || co.focus.en.toLowerCase().includes(q) || co.myBrands.join(" ").toLowerCase().includes(q);
		});
	}, [
		countryFilter,
		brandFilter,
		statusFilter,
		query
	]);
	const resetAll = () => {
		setCountryFilter("ALL");
		setBrandFilter("ALL");
		setStatusFilter("ALL");
		setQuery("");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "lacasa-surface border lacasa-border-hairline rounded-2xl p-6 sm:p-8 space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 pb-5 border-b lacasa-border-hairline",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs font-bold uppercase tracking-wider lacasa-accent-text",
							children: [
								"B2B & FMCG · ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-num",
									children: companiesData.length
								}),
								" ",
								lang === "ar" ? "شركة ومجموعة" : "Companies & Groups"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-xl sm:text-2xl font-bold text-[#14181F] dark:text-[#F4F3EF]",
							children: t.directoryView.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
							children: t.directoryView.subtitle
						})
					]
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
							placeholder: t.directoryView.searchPlaceholder,
							className: "w-full py-2 text-[13px] bg-transparent text-[#14181F] dark:text-[#F4F3EF] placeholder:text-[#555D6E] dark:placeholder:text-[#A0AABF] focus:outline-none"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 p-1 rounded-xl border lacasa-border-hairline lacasa-surface-subtle overflow-x-auto no-scrollbar max-w-full",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setCountryFilter("ALL"),
									className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap min-h-[36px] ${countryFilter === "ALL" ? "lacasa-accent-bg shadow-xs" : "text-[#555D6E] dark:text-[#A0AABF]"}`,
									children: [
										lang === "ar" ? "الكل" : "All",
										" (",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tabular-num",
											children: companiesData.length
										}),
										")"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setCountryFilter("LY"),
									className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap min-h-[36px] ${countryFilter === "LY" ? "lacasa-accent-bg shadow-xs" : "text-[#555D6E] dark:text-[#A0AABF]"}`,
									children: [
										t.markets.libya,
										" (",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tabular-num",
											children: libyaTotal
										}),
										")"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setCountryFilter("UAE"),
									className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap min-h-[36px] ${countryFilter === "UAE" ? "lacasa-accent-bg shadow-xs" : "text-[#555D6E] dark:text-[#A0AABF]"}`,
									children: [
										t.markets.uae,
										" (",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tabular-num",
											children: uaeTotal
										}),
										")"
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: brandFilter,
								onChange: (e) => setBrandFilter(e.target.value),
								"aria-label": t.directoryView.allBrandsFilter,
								className: "w-full sm:w-auto px-3 py-2 rounded-xl text-xs font-semibold lacasa-surface-subtle border lacasa-border-hairline text-[#14181F] dark:text-[#F4F3EF] focus:outline-none focus:lacasa-accent-border min-h-[44px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "ALL",
									children: t.directoryView.allBrandsFilter
								}), brandsData.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: b.id,
									children: b.name[lang]
								}, b.id))]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: statusFilter,
								onChange: (e) => setStatusFilter(e.target.value),
								"aria-label": lang === "ar" ? "حالة التوثيق" : "Verification status",
								className: "w-full sm:w-auto px-3 py-2 rounded-xl text-xs font-semibold lacasa-surface-subtle border lacasa-border-hairline text-[#14181F] dark:text-[#F4F3EF] focus:outline-none focus:lacasa-accent-border min-h-[44px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "ALL",
										children: lang === "ar" ? "كل الحالات" : "All Statuses"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "confirmed",
										children: formatVerificationStatus("confirmed", lang)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "unverified",
										children: formatVerificationStatus("unverified", lang)
									})
								]
							})]
						})]
					})]
				}),
				filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-12 text-center space-y-2.5 border-t lacasa-border-hairline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-[#555D6E] dark:text-[#A0AABF]",
						children: t.directoryView.emptyState
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: resetAll,
						className: "text-xs font-bold lacasa-accent-text hover:underline cursor-pointer",
						children: t.actions.resetFilters
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-7 gap-y-6 pt-3 border-t lacasa-border-hairline",
					children: filtered.map((co) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "py-4 border-b lacasa-border-hairline flex flex-col justify-between gap-3.5 print-avoid-break",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompetitorBadge, {
										code: co.code,
										bg: co.bg
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1 space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-[14px] font-bold text-[#14181F] dark:text-[#F4F3EF] leading-snug",
											children: co.name[lang]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 text-xs text-[#555D6E] dark:text-[#A0AABF]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketFlag, {
												market: co.country,
												className: "w-4 h-3 shrink-0"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "leading-snug",
												children: [
													co.country === "LY" ? t.markets.libya : t.markets.uae,
													" · ",
													co.city[lang]
												]
											})]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[13px] text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
									children: co.focus[lang]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-[#555D6E] dark:text-[#A0AABF]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [t.directoryView.competesLabel, ":"] }),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold lacasa-accent-text",
											children: co.myBrands.join(" · ")
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationLine, {
								meta: co,
								lang,
								compact: true
							})
						})]
					}, co.id))
				})
			]
		})
	});
}
export { DirectoryView };
