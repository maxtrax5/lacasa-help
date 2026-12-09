import { B as __toESM, L as ArrowUpRight, _ as MarketFlag, b as Trophy, m as BrandEmblem, r as ProductRankLadderChart, v as require_jsx_runtime, y as X, z as require_react } from "./index-BUMGxBGj.js";
import { t as ArrowUpLeft } from "./arrow-up-left-DViIm_je.js";
import { t as Search } from "./search-ObIg5ioJ.js";
// src/components/ProductsCatalogView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function ProductsCatalogView({ lang, market, onChangeMarket, brands, productStudies, onOpenProductPanel }) {
	const [brandFilter, setBrandFilter] = (0, import_react.useState)("ALL");
	const [rankFilter, setRankFilter] = (0, import_react.useState)("ALL");
	const [query, setQuery] = (0, import_react.useState)("");
	const brandMap = (0, import_react.useMemo)(() => new Map(brands.map((b) => [b.id, b])), [brands]);
	const enrichedProducts = (0, import_react.useMemo)(() => {
		return productStudies.map((study) => {
			const brand = brandMap.get(study.brandId);
			const product = brand?.products[study.productIndex];
			if (!brand || !product) return null;
			return {
				study,
				brand,
				product,
				marketStudy: study.markets[market]
			};
		}).filter((item) => item !== null);
	}, [
		productStudies,
		brandMap,
		market
	]);
	const filtered = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return enrichedProducts.filter(({ study, brand, product, marketStudy }) => {
			if (brandFilter !== "ALL" && brand.id !== brandFilter) return false;
			if (rankFilter === "TOP3" && marketStudy.ourRankNumber > 3) return false;
			if (rankFilter === "CHALLENGER" && marketStudy.ourRankNumber <= 3) return false;
			if (!q) return true;
			return [
				product.name.ar,
				product.name.en,
				brand.name.ar,
				brand.name.en,
				study.categoryLabel.ar,
				study.categoryLabel.en,
				...marketStudy.topThree.map((l) => `${l.company.ar} ${l.company.en}`)
			].join(" ").toLowerCase().includes(q);
		});
	}, [
		enrichedProducts,
		brandFilter,
		rankFilter,
		query
	]);
	const filteredStudies = (0, import_react.useMemo)(() => filtered.map((item) => item.study), [filtered]);
	const top3Count = (0, import_react.useMemo)(() => enrichedProducts.filter((p) => p.marketStudy.ourRankNumber <= 3).length, [enrichedProducts]);
	const avgRank = (0, import_react.useMemo)(() => {
		if (enrichedProducts.length === 0) return "—";
		return `#${(enrichedProducts.reduce((acc, p) => acc + p.marketStudy.ourRankNumber, 0) / enrichedProducts.length).toFixed(1)}`;
	}, [enrichedProducts]);
	const OpenIcon = lang === "ar" ? ArrowUpLeft : ArrowUpRight;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lacasa-surface border lacasa-border-hairline rounded-2xl p-6 sm:p-8 space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col lg:flex-row lg:items-center justify-between gap-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 max-w-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-bold uppercase tracking-wider lacasa-accent-text",
								children: lang === "ar" ? "بطاقات المنتجات المستقلة · دراسة قوة الاسم والترتيب التنافسي" : "Individual Product Cards · Brand Equity & Top-3 Market Ranking"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-xl sm:text-2xl font-bold text-[#121418] dark:text-[#F5F4F0]",
								children: lang === "ar" ? "كتالوج منتجات مجموعة لاكاسا ودراسة السوق (21 منتجاً)" : "Lacasa Group Product Catalog & Market Study (21 Products)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-[#586070] dark:text-[#9BA5B8] leading-relaxed",
								children: lang === "ar" ? "اضغط على أي منتج لفتح لوحته المستقلة واستعراض أفضل 3 منافسين في السوق، وترتيبنا الحالي في القائمة، ومنتجات الشركات الأخرى المقابلة له." : "Select any product card to open its dedicated panel with Top-3 market leaders, our current rank, brand name strength drivers, and direct rival SKUs."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1 p-1 rounded-xl border lacasa-border-hairline lacasa-surface-subtle self-start lg:self-center shrink-0",
						children: ["UAE", "LY"].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onChangeMarket(m),
							className: `px-3.5 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer min-h-[38px] ${market === m ? "lacasa-accent-bg shadow-xs" : "text-[#586070] dark:text-[#9BA5B8] hover:text-[#121418] dark:hover:text-[#F5F4F0]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketFlag, { market: m }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: m === "UAE" ? lang === "ar" ? "الإمارات" : "UAE" : lang === "ar" ? "ليبيا" : "Libya" })]
						}, m))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-5 border-t lacasa-border-hairline grid grid-cols-3 gap-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-medium text-[#586070] dark:text-[#9BA5B8]",
							children: lang === "ar" ? "إجمالي المنتجات" : "Tracked Products"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 text-xl sm:text-2xl font-bold tabular-num text-[#121418] dark:text-[#F5F4F0]",
							children: enrichedProducts.length
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-medium text-[#586070] dark:text-[#9BA5B8]",
							children: lang === "ar" ? "منتجات ضمن أفضل 3" : "Products in Top 3"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 text-xl sm:text-2xl font-bold tabular-num text-emerald-700 dark:text-emerald-400",
							children: top3Count
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-medium text-[#586070] dark:text-[#9BA5B8]",
							children: lang === "ar" ? "متوسط الترتيب التقديري" : "Avg. Est. Rank"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 text-xl sm:text-2xl font-bold tabular-num lacasa-accent-display",
							children: avgRank
						})] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col md:flex-row gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 flex items-center gap-2.5 min-h-[46px] px-4 rounded-xl lacasa-surface border lacasa-border-hairline focus-within:lacasa-accent-border transition-colors",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
								className: "w-4 h-4 lacasa-accent-text shrink-0",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: query,
								onChange: (e) => setQuery(e.target.value),
								placeholder: lang === "ar" ? "ابحث باسم المنتج أو البراند أو المنافس (مثل: بيستيلا، ريو ماري، نيدو)..." : "Search product, brand, or rival (e.g., Pisttella, Rio Mare, Nido)...",
								className: "flex-1 min-w-0 bg-transparent text-sm text-[#121418] dark:text-[#F5F4F0] placeholder:text-[#586070] dark:placeholder:text-[#9BA5B8] focus:outline-none"
							}),
							query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setQuery(""),
								className: "p-1 text-[#586070] hover:text-[#121418] dark:hover:text-[#F5F4F0] cursor-pointer shrink-0",
								"aria-label": lang === "ar" ? "مسح البحث" : "Clear search",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1 p-1 rounded-xl border lacasa-border-hairline lacasa-surface-subtle self-start",
						children: [
							{
								id: "ALL",
								ar: "الكل",
								en: "All"
							},
							{
								id: "TOP3",
								ar: "ضمن أفضل 3",
								en: "Top 3 Only"
							},
							{
								id: "CHALLENGER",
								ar: "المنافسون (#4+)",
								en: "Challengers (#4+)"
							}
						].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setRankFilter(f.id),
							className: `px-3 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap min-h-[38px] ${rankFilter === f.id ? "lacasa-accent-bg shadow-xs" : "text-[#586070] dark:text-[#9BA5B8] hover:text-[#121418] dark:hover:text-[#F5F4F0]"}`,
							children: lang === "ar" ? f.ar : f.en
						}, f.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 lacasa-scroll-x snap-x",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setBrandFilter("ALL"),
						className: `shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors duration-150 cursor-pointer ${brandFilter === "ALL" ? "lacasa-accent-bg" : "lacasa-surface border lacasa-border-hairline text-[#343A46] dark:text-[#D4DAE4] hover:lacasa-accent-border"}`,
						children: lang === "ar" ? `كل البراندات (${enrichedProducts.length})` : `All Brands (${enrichedProducts.length})`
					}), brands.map((b) => {
						const active = brandFilter === b.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setBrandFilter(b.id),
							className: `shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors duration-150 cursor-pointer ${active ? "lacasa-accent-bg" : "lacasa-surface border lacasa-border-hairline text-[#343A46] dark:text-[#D4DAE4] hover:lacasa-accent-border"}`,
							children: b.name[lang]
						}, b.id);
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductRankLadderChart, {
				lang,
				market,
				brands,
				studies: filteredStudies,
				onOpenProductPanel
			}),
			filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lacasa-surface border lacasa-border-hairline rounded-2xl py-14 px-4 text-center space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-[#586070] dark:text-[#9BA5B8]",
					children: lang === "ar" ? "لا توجد منتجات مطابقة لخيارات البحث الحالية." : "No products match your current filters."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setBrandFilter("ALL");
						setRankFilter("ALL");
						setQuery("");
					},
					className: "text-xs font-bold lacasa-accent-text hover:underline cursor-pointer",
					children: lang === "ar" ? "إعادة ضبط الفلاتر" : "Reset Filters"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5",
				children: filtered.map(({ study, brand, product, marketStudy }) => {
					const isTop3 = marketStudy.ourRankNumber <= 3;
					const leader1 = marketStudy.topThree[0];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpenProductPanel(study.id),
						className: "group text-start lacasa-surface border lacasa-border-hairline hover:lacasa-accent-border rounded-2xl p-6 flex flex-col justify-between gap-5 transition-colors duration-150 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3.5 w-full",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandEmblem, {
										brandId: brand.id,
										size: "sm"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] font-bold lacasa-accent-text truncate",
											children: brand.name[lang]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] text-[#586070] dark:text-[#9BA5B8] truncate",
											children: product.sizes.join(" · ")
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-end shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-medium text-[#586070] dark:text-[#9BA5B8]",
										children: lang === "ar" ? "ترتيبنا" : "Rank"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `text-lg font-extrabold tabular-num leading-none ${isTop3 ? "text-emerald-700 dark:text-emerald-400" : "lacasa-accent-display"}`,
										children: ["#", marketStudy.ourRankNumber]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm sm:text-[15px] font-bold text-[#121418] dark:text-[#F5F4F0] group-hover:lacasa-accent-text transition-colors",
									children: product.name[lang]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#586070] dark:text-[#9BA5B8] line-clamp-2 leading-relaxed",
									children: marketStudy.nameStrengthSummary[lang]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3.5 border-t lacasa-border-hairline w-full flex items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 min-w-0 text-[#343A46] dark:text-[#D4DAE4]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-3.5 h-3.5 lacasa-accent-text shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "truncate",
									children: [
										lang === "ar" ? "الأول:" : "#1:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "font-semibold",
											children: leader1.company[lang]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 font-bold lacasa-accent-text shrink-0 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "فتح البانل" : "Open Panel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OpenIcon, { className: "w-3.5 h-3.5" })]
							})]
						})]
					}, study.id);
				})
			})
		]
	});
}
export { ProductsCatalogView };
