import { B as __toESM, E as MapPin, L as ArrowUpRight, O as Instagram, P as Check, _ as MarketFlag, c as competitorsData, d as formatVerifiedDate, f as productStudiesData, h as CompetitorBadge, m as BrandEmblem, o as brandsData, p as translations, s as companiesData, t as VerificationLine, v as require_jsx_runtime, z as require_react } from "./index-BUMGxBGj.js";
import { t as ArrowUpLeft } from "./arrow-up-left-DViIm_je.js";
// src/components/BrandsView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function BrandsView({ lang, activeMarket, activeBrandId, onSelectBrand, onNavigate, onOpenProductPanel, brands = brandsData, productStudies = productStudiesData, competitors = competitorsData }) {
	const t = translations[lang];
	const [marketFilter, setMarketFilter] = (0, import_react.useState)("ALL");
	const activeBrand = (0, import_react.useMemo)(() => brands.find((b) => b.id === activeBrandId) ?? brands[0], [brands, activeBrandId]);
	const brandCompetitors = (0, import_react.useMemo)(() => {
		return competitors.filter((c) => {
			if (!c.brand_ids.includes(activeBrand.id)) return false;
			if (marketFilter === "ALL") return true;
			return c.marketCode === marketFilter || c.marketCode === "BOTH";
		});
	}, [
		competitors,
		activeBrand.id,
		marketFilter
	]);
	const relatedCompanies = (0, import_react.useMemo)(() => companiesData.filter((co) => co.myBrands.includes(activeBrand.id)), [activeBrand.id]);
	const scrollToSection = (sectionId) => {
		document.getElementById(sectionId)?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	};
	const OpenIcon = lang === "ar" ? ArrowUpLeft : ArrowUpRight;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold text-[#586070] dark:text-[#9BA5B8]",
						children: t.brandsView.selectPrompt
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex xl:grid xl:grid-cols-7 gap-3 lacasa-scroll-x snap-x",
						children: brands.map((b) => {
							const isActive = b.id === activeBrand.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									onSelectBrand(b.id);
									setMarketFilter("ALL");
								},
								className: `snap-start min-w-[160px] xl:min-w-0 p-3.5 rounded-2xl text-start transition-colors duration-150 cursor-pointer border flex flex-col justify-between gap-2.5 ${isActive ? "lacasa-surface lacasa-accent-border ring-1 ring-[var(--lacasa-accent-ring)] shadow-xs" : "lacasa-surface lacasa-border-hairline hover:lacasa-accent-border"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandEmblem, {
										brandId: b.id,
										size: "sm"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-xs font-bold tabular-num ${isActive ? "lacasa-accent-text" : "text-[#586070] dark:text-[#9BA5B8]"}`,
										children: b.products.length
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[13px] font-bold text-[#121418] dark:text-[#F5F4F0] truncate",
										children: b.name[lang]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-[#586070] dark:text-[#9BA5B8] truncate",
										children: b.subtitle[lang]
									})]
								})]
							}, b.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2 overflow-x-auto no-scrollbar pt-1 no-print",
						children: [
							{
								id: "brand-products",
								ar: "المنتجات ودراسة السوق",
								en: "Products & Ranking"
							},
							{
								id: "brand-swot",
								ar: "التحليل التنافسي",
								en: "SWOT Analysis"
							},
							{
								id: "brand-competitors",
								ar: "المنافسون",
								en: "Competitors"
							},
							{
								id: "brand-b2b",
								ar: "شركات التوزيع B2B",
								en: "B2B Partners"
							}
						].map((sec) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => scrollToSection(sec.id),
							className: "shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-xl border lacasa-border-hairline lacasa-surface text-xs font-semibold text-[#343A46] dark:text-[#D4DAE4] hover:lacasa-accent-border hover:lacasa-accent-text transition-colors cursor-pointer",
							children: lang === "ar" ? sec.ar : sec.en
						}, sec.id))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "brand-products",
				className: "scroll-mt-24 lacasa-surface border lacasa-border-hairline rounded-2xl p-6 sm:p-8 space-y-6 print-avoid-break",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b lacasa-border-hairline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandEmblem, {
								brandId: activeBrand.id,
								size: "lg"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5 min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-medium text-[#586070] dark:text-[#9BA5B8]",
										children: activeBrand.category[lang]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "text-xl sm:text-2xl font-bold text-[#121418] dark:text-[#F5F4F0]",
										children: activeBrand.name[lang]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-[#343A46] dark:text-[#D4DAE4] max-w-2xl leading-relaxed",
										children: activeBrand.summary[lang]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#586070] dark:text-[#9BA5B8]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
												className: "w-3.5 h-3.5 lacasa-accent-text",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												t.brandsView.originLabel,
												":",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-[#121418] dark:text-[#F5F4F0]",
													children: activeBrand.origin[lang]
												})
											] })]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationLine, {
										meta: activeBrand,
										lang
									})
								]
							})]
						}), activeBrand.source_url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: activeBrand.source_url,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "px-4 py-2.5 rounded-xl text-xs font-bold lacasa-accent-bg hover:opacity-90 transition-opacity duration-150 inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 min-h-[42px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.actions.officialBrandPage }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
								className: "w-3.5 h-3.5",
								"aria-hidden": "true"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-5 pb-6 border-b lacasa-border-hairline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs font-bold lacasa-accent-text",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketFlag, { market: "UAE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.brandsView.uaeAngleLabel })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-[#121418] dark:text-[#F5F4F0] leading-relaxed",
								children: activeBrand.uaeAngle[lang]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs font-bold lacasa-accent-text",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketFlag, { market: "LY" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.brandsView.libyaAngleLabel })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-[#121418] dark:text-[#F5F4F0] leading-relaxed",
								children: activeBrand.libyaAngle[lang]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-sm font-bold text-[#121418] dark:text-[#F5F4F0]",
								children: [
									t.brandsView.productsTitle,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-normal text-[#586070] dark:text-[#9BA5B8]",
										children: [
											"· ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "tabular-num",
												children: activeBrand.products.length
											}),
											" ",
											t.brandsView.linesCount
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs lacasa-accent-text font-bold",
								children: lang === "ar" ? "اضغط على أي منتج لفتح بانل دراسة السوق وأفضل 3 منافسين" : "Click any product to open its Market Study & Top-3 Ranking panel"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
							children: activeBrand.products.map((prod, idx) => {
								const study = productStudies.find((s) => s.brandId === activeBrand.id && s.productIndex === idx);
								const marketRank = study?.markets[activeMarket];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => study && onOpenProductPanel(study.id),
									className: "group text-start p-5 rounded-2xl border lacasa-border-hairline hover:lacasa-accent-border lacasa-surface-subtle flex flex-col justify-between gap-4 transition-colors duration-150 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2 w-full",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm font-bold text-[#121418] dark:text-[#F5F4F0] group-hover:lacasa-accent-text transition-colors",
												children: prod.name[lang]
											}), marketRank && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: `text-sm font-extrabold tabular-num shrink-0 ${marketRank.ourRankNumber <= 3 ? "text-emerald-700 dark:text-emerald-400" : "lacasa-accent-display"}`,
												children: ["#", marketRank.ourRankNumber]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[#343A46] dark:text-[#D4DAE4] leading-relaxed line-clamp-2",
											children: prod.desc[lang]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-3 border-t lacasa-border-hairline w-full flex items-center justify-between gap-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tabular-num font-semibold text-[#586070] dark:text-[#9BA5B8] truncate",
											children: prod.sizes.join(" · ")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 font-bold lacasa-accent-text shrink-0 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "دراسة السوق" : "Market Study" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OpenIcon, { className: "w-3.5 h-3.5" })]
										})]
									})]
								}, idx);
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "brand-swot",
				className: "scroll-mt-24 grid grid-cols-1 lg:grid-cols-3 gap-5 print-avoid-break",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lacasa-surface border lacasa-border-hairline rounded-2xl p-6 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-bold text-emerald-700 dark:text-emerald-400",
							children: t.brandsView.strengthsTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2.5 text-[13px] text-[#343A46] dark:text-[#D4DAE4]",
							children: activeBrand.analysis.strengths.map((st, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									className: "w-4 h-4 mt-0.5 shrink-0 text-emerald-700 dark:text-emerald-400",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: st[lang] })]
							}, idx))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lacasa-surface border lacasa-border-hairline rounded-2xl p-6 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-bold lacasa-accent-text",
							children: t.brandsView.comparisonSummaryTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[13px] text-[#343A46] dark:text-[#D4DAE4] leading-relaxed",
							children: activeBrand.analysis.comparisonInsight[lang]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lacasa-surface border lacasa-border-hairline rounded-2xl p-6 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-bold text-sky-700 dark:text-sky-400",
							children: t.brandsView.recommendationTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[13px] text-[#343A46] dark:text-[#D4DAE4] leading-relaxed",
							children: activeBrand.analysis.recommendation[lang]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "brand-competitors",
				className: "scroll-mt-24 lacasa-surface border lacasa-border-hairline rounded-2xl p-6 sm:p-8 space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b lacasa-border-hairline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-base sm:text-lg font-bold text-[#121418] dark:text-[#F5F4F0]",
						children: [
							t.brandsView.headToHeadTitle,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "tabular-num lacasa-accent-text",
								children: [
									"(",
									brandCompetitors.length,
									")"
								]
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1 p-1 rounded-xl border lacasa-border-hairline lacasa-surface-subtle self-start sm:self-auto",
						children: [
							"ALL",
							"UAE",
							"LY"
						].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setMarketFilter(m),
							className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap min-h-[36px] ${marketFilter === m ? "lacasa-accent-bg shadow-xs" : "text-[#586070] dark:text-[#9BA5B8] hover:text-[#121418] dark:hover:text-[#F5F4F0]"}`,
							children: m === "ALL" ? t.markets.all : m === "UAE" ? t.markets.uae : t.markets.libya
						}, m))
					})]
				}), brandCompetitors.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-10 text-center space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-[#586070] dark:text-[#9BA5B8]",
						children: t.brandsView.noCompetitors
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setMarketFilter("ALL"),
						className: "text-xs font-bold lacasa-accent-text hover:underline cursor-pointer",
						children: t.actions.resetFilters
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-[var(--lacasa-border)]",
					children: brandCompetitors.map((comp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "py-5 first:pt-1 last:pb-1 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lg:col-span-3 flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompetitorBadge, {
									code: comp.code,
									bg: comp.bg
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-bold text-[#121418] dark:text-[#F5F4F0]",
										children: comp.name[lang]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-[#586070] dark:text-[#9BA5B8]",
										children: comp.marketLabel[lang]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lg:col-span-6 space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-[#343A46] dark:text-[#D4DAE4]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-semibold text-[#121418] dark:text-[#F5F4F0]",
												children: [t.brandsView.competitorProduct, ":"]
											}),
											" ",
											comp.theirProduct[lang]
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-[#343A46] dark:text-[#D4DAE4] leading-relaxed",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-bold lacasa-accent-text",
												children: [t.brandsView.evaluationLabel, ":"]
											}),
											" ",
											comp.vsComparison[lang]
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationLine, {
										meta: comp,
										lang,
										compact: true
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lg:col-span-3 flex flex-col lg:items-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[#586070] dark:text-[#9BA5B8]",
											children: [t.brandsView.igFollowers, ":"]
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "tabular-num text-[#121418] dark:text-[#F5F4F0]",
											children: comp.followers
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] text-[#586070] dark:text-[#9BA5B8] mt-0.5",
											children: [
												lang === "ar" ? "تاريخ الرصد:" : "Observed:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: comp.followers_observed_at ? "tabular-num font-medium" : "",
													children: formatVerifiedDate(comp.followers_observed_at, lang)
												})
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: comp.igUrl,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex items-center gap-1 font-semibold text-[#343A46] dark:text-[#D4DAE4] hover:lacasa-accent-text transition-colors duration-150",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, {
											className: "w-3.5 h-3.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ltr-isolate",
											children: comp.igHandle
										})]
									}), comp.source_url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: comp.source_url,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex items-center gap-1 font-bold lacasa-accent-text hover:underline",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.actions.visitWebsite }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
											className: "w-3.5 h-3.5",
											"aria-hidden": "true"
										})]
									})]
								})]
							})
						]
					}, comp.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "brand-b2b",
				className: "scroll-mt-24 lacasa-surface border lacasa-border-hairline rounded-2xl p-6 sm:p-8 space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 pb-4 border-b lacasa-border-hairline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-base font-bold text-[#121418] dark:text-[#F5F4F0]",
						children: [
							t.brandsView.relatedB2BTitle,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "tabular-num lacasa-accent-text",
								children: [
									"(",
									relatedCompanies.length,
									")"
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onNavigate("directory"),
						className: "text-xs font-bold lacasa-accent-text hover:underline cursor-pointer whitespace-nowrap",
						children: t.actions.viewAllCompanies
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-5",
					children: relatedCompanies.map((co) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-3 border-b lacasa-border-hairline flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompetitorBadge, {
								code: co.code,
								bg: co.bg
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketFlag, {
										market: co.country,
										className: "w-4 h-3"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold text-[#121418] dark:text-[#F5F4F0] truncate",
										children: co.name[lang]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[#586070] dark:text-[#9BA5B8] line-clamp-2 mt-0.5",
									children: co.focus[lang]
								})]
							})]
						}), co.source_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: co.source_url,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "text-xs font-bold lacasa-accent-text hover:underline shrink-0 inline-flex items-center gap-0.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
								className: "w-3.5 h-3.5",
								"aria-hidden": "true"
							})
						})]
					}, co.id))
				})]
			})
		]
	});
}
export { BrandsView };
