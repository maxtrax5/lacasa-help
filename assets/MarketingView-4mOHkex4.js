import { B as __toESM, S as Sparkles, _ as MarketFlag, i as marketStrategies, n as useSwipeGesture, p as translations, v as require_jsx_runtime, z as require_react } from "./index-BUMGxBGj.js";
// src/components/MarketingView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var TAB_ORDER = [
	"analytics",
	"influencers",
	"conversational",
	"field",
	"roadmap"
];
function MarketingView({ lang, market, onChangeMarket, strategies = marketStrategies, onOpenAiEdit }) {
	const t = translations[lang];
	const isRtl = lang === "ar";
	const [activeTab, setActiveTab] = (0, import_react.useState)("analytics");
	const tabBtnRefs = (0, import_react.useRef)({});
	const data = strategies[market];
	const selectTab = (next) => {
		setActiveTab(next);
		tabBtnRefs.current[next]?.scrollIntoView({
			behavior: "smooth",
			inline: "center",
			block: "nearest"
		});
	};
	const stepTab = (delta) => {
		const idx = TAB_ORDER.indexOf(activeTab);
		const nextIdx = Math.max(0, Math.min(TAB_ORDER.length - 1, idx + delta));
		if (nextIdx !== idx) selectTab(TAB_ORDER[nextIdx]);
	};
	const swipeHandlers = useSwipeGesture({
		onSwipeLeft: () => stepTab(isRtl ? -1 : 1),
		onSwipeRight: () => stepTab(isRtl ? 1 : -1)
	});
	const tabs = [
		{
			id: "analytics",
			label: t.marketingView.tabs.analytics
		},
		{
			id: "influencers",
			label: t.marketingView.tabs.influencers
		},
		{
			id: "conversational",
			label: t.marketingView.tabs.conversational
		},
		{
			id: "field",
			label: t.marketingView.tabs.field
		},
		{
			id: "roadmap",
			label: t.marketingView.tabs.roadmap
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		...swipeHandlers,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lacasa-surface border lacasa-border-hairline rounded-2xl p-6 sm:p-8 space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col md:flex-row md:items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs font-bold lacasa-accent-text",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketFlag, { market }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: data.name[lang] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-xl sm:text-2xl font-bold text-[#14181F] dark:text-[#F4F3EF]",
								children: t.marketingView.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[13px] sm:text-sm text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
								children: data.subtitle[lang]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 shrink-0 no-print",
						children: [onOpenAiEdit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenAiEdit,
							className: "min-h-[42px] px-3.5 py-2 rounded-xl border lacasa-accent-border text-xs font-bold lacasa-accent-text hover:lacasa-surface-subtle inline-flex items-center gap-1.5 cursor-pointer transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "تعديل الخطة بالذكاء الاصطناعي" : "Edit Plan with AI" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1 p-1 rounded-xl border lacasa-border-hairline lacasa-surface-subtle",
							children: ["UAE", "LY"].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onChangeMarket(m),
								className: `px-4 py-2 rounded-lg text-xs font-semibold transition-colors duration-200 cursor-pointer inline-flex items-center gap-2 whitespace-nowrap min-h-[38px] ${market === m ? "lacasa-accent-bg shadow-xs" : "text-[#555D6E] dark:text-[#A0AABF] hover:text-[#14181F] dark:hover:text-[#F4F3EF]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketFlag, {
									market: m,
									className: "w-4 h-3 shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: m === "UAE" ? t.markets.uae : t.markets.libya })]
							}, m))
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 border-t lacasa-border-hairline pt-4 no-print",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2 lacasa-scroll-x snap-x",
						children: tabs.map((tab) => {
							const isActive = activeTab === tab.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								ref: (el) => {
									tabBtnRefs.current[tab.id] = el;
								},
								type: "button",
								onClick: () => selectTab(tab.id),
								className: `snap-center px-3.5 py-2 rounded-xl text-xs font-bold transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${isActive ? "lacasa-accent-bg" : "text-[#373E4C] dark:text-[#D4DAE5] hover:lacasa-surface-subtle"}`,
								children: tab.label
							}, tab.id);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "md:hidden text-[11px] text-[#555D6E] dark:text-[#A0AABF]",
						children: lang === "ar" ? "اسحب بإصبعك يميناً أو يساراً للتنقل السريع بين أقسام الخطة" : "Swipe left or right to switch smoothly between strategy sections"
					})]
				})]
			}),
			activeTab === "analytics" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
					children: data.kpis.map((kpi, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lacasa-surface border lacasa-border-hairline rounded-2xl p-5 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-medium text-[#555D6E] dark:text-[#A0AABF]",
								children: kpi.label[lang]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-2xl font-bold text-[#14181F] dark:text-[#F4F3EF]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-num lacasa-accent-display",
										children: kpi.value
									}),
									" ",
									kpi.unit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-[#555D6E] dark:text-[#A0AABF]",
										children: kpi.unit[lang]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-emerald-700 dark:text-emerald-400 font-medium",
								children: kpi.note[lang]
							})
						]
					}, idx))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "lacasa-surface border lacasa-border-hairline rounded-2xl p-6 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm sm:text-base font-bold text-[#14181F] dark:text-[#F4F3EF]",
								children: data.platformTitle[lang]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3.5",
								children: data.platforms.map((bar, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 text-xs font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#373E4C] dark:text-[#D4DAE5]",
											children: bar.label[lang]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "tabular-num text-[#14181F] dark:text-[#F4F3EF]",
											children: [bar.percent, "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-2.5 w-full rounded-full lacasa-surface-subtle overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full rounded-full",
											style: {
												width: `${bar.percent}%`,
												backgroundColor: bar.color
											}
										})
									})]
								}, i))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "pt-3.5 border-t lacasa-border-hairline text-xs text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
								children: data.platformInsight[lang]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "lacasa-surface border lacasa-border-hairline rounded-2xl p-6 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm sm:text-base font-bold text-[#14181F] dark:text-[#F4F3EF]",
							children: data.acquisitionTitle[lang]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3.5",
							children: data.acquisitionSources.map((bar, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-xs font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#373E4C] dark:text-[#D4DAE5]",
										children: bar.label[lang]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-num text-[#14181F] dark:text-[#F4F3EF]",
										children: [bar.percent, "%"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2.5 w-full rounded-full lacasa-surface-subtle overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full",
										style: {
											width: `${bar.percent}%`,
											backgroundColor: bar.color
										}
									})
								})]
							}, i))
						})]
					})]
				})]
			}),
			activeTab === "influencers" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lacasa-surface border lacasa-border-hairline rounded-2xl p-6 sm:p-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden md:block overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full border-collapse text-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-y lacasa-border-hairline lacasa-surface-subtle text-xs font-bold text-[#373E4C] dark:text-[#D4DAE5]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-3.5 px-3 text-start",
									children: t.marketingView.tableHeaders.brand
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-3.5 px-3 text-start",
									children: t.marketingView.tableHeaders.creators
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-3.5 px-3 text-start",
									children: t.marketingView.tableHeaders.platforms
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-3.5 px-3 text-start",
									children: t.marketingView.tableHeaders.contentAngle
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-[var(--lacasa-border)] text-xs",
							children: data.influencers.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "align-top",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-4 px-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-bold text-[#14181F] dark:text-[#F4F3EF]",
											children: row.brandLabel[lang]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] text-[#555D6E] dark:text-[#A0AABF] mt-0.5",
											children: row.brandSub[lang]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-4 px-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-1 text-[#14181F] dark:text-[#F4F3EF] font-medium",
											children: row.creators.map((cr, cIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["· ", cr[lang]] }, cIdx))
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-4 px-3 lacasa-accent-text font-bold whitespace-nowrap",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ltr-isolate",
											children: row.platforms
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-4 px-3 text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed max-w-md",
										children: row.contentIdea[lang]
									})
								]
							}, idx))
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "md:hidden divide-y divide-[var(--lacasa-border)]",
					children: data.influencers.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "py-4 first:pt-0 space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-[15px] font-bold text-[#14181F] dark:text-[#F4F3EF]",
									children: row.brandLabel[lang]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-bold lacasa-accent-text ltr-isolate",
									children: row.platforms
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#555D6E] dark:text-[#A0AABF]",
								children: row.brandSub[lang]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1.5 text-[13px] font-medium text-[#14181F] dark:text-[#F4F3EF]",
								children: row.creators.map((cr, cIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["· ", cr[lang]] }, cIdx))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[13px] text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
								children: row.contentIdea[lang]
							})
						]
					}, idx))
				})]
			}),
			activeTab === "conversational" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base sm:text-lg font-bold text-[#14181F] dark:text-[#F4F3EF]",
						children: data.conversationalTitle[lang]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-[#555D6E] dark:text-[#A0AABF]",
						children: data.conversationalSubtitle[lang]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-5",
					children: data.conversationalIdeas.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "lacasa-surface border lacasa-border-hairline rounded-2xl p-6 flex flex-col justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-xs text-[#555D6E] dark:text-[#A0AABF]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-num font-bold lacasa-accent-text",
										children: [card.index, "."]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ltr-isolate font-medium",
										children: card.brandRef
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm sm:text-base font-bold text-[#14181F] dark:text-[#F4F3EF]",
									children: card.title[lang]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs sm:text-[13px] text-[#373E4C] dark:text-[#D4DAE5]",
									children: card.intro[lang]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-1.5 text-xs text-[#373E4C] dark:text-[#D4DAE5]",
									children: card.bullets.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "leading-relaxed",
										children: ["· ", b[lang]]
									}, i))
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3.5 border-t lacasa-border-hairline text-xs font-semibold text-emerald-700 dark:text-emerald-400",
							children: [
								t.marketingView.outcomeLabel,
								": ",
								card.result[lang]
							]
						})]
					}, card.index))
				})]
			}),
			activeTab === "field" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base sm:text-lg font-bold text-[#14181F] dark:text-[#F4F3EF]",
						children: data.fieldTitle[lang]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-[#555D6E] dark:text-[#A0AABF]",
						children: data.fieldSubtitle[lang]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",
					children: data.fieldIdeas.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "lacasa-surface border lacasa-border-hairline rounded-2xl p-6 flex flex-col justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-xs text-[#555D6E] dark:text-[#A0AABF]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-num font-bold lacasa-accent-text",
										children: [card.index, "."]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ltr-isolate font-medium",
										children: card.brandRef
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-bold text-[#14181F] dark:text-[#F4F3EF]",
									children: card.title[lang]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
									children: card.intro[lang]
								}),
								card.bullets.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
									children: b[lang]
								}, i))
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3.5 border-t lacasa-border-hairline text-xs font-semibold text-emerald-700 dark:text-emerald-400",
							children: [
								t.marketingView.outcomeLabel,
								": ",
								card.result[lang]
							]
						})]
					}, card.index))
				})]
			}),
			activeTab === "roadmap" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lacasa-surface border lacasa-border-hairline rounded-2xl p-6 sm:p-8 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base sm:text-lg font-bold text-[#14181F] dark:text-[#F4F3EF]",
							children: data.roadmapTitle[lang]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-[#555D6E] dark:text-[#A0AABF]",
							children: data.roadmapSubtitle[lang]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hidden md:block overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full border-collapse text-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-y lacasa-border-hairline lacasa-surface-subtle text-xs font-bold text-[#373E4C] dark:text-[#D4DAE5]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3.5 px-3 text-start whitespace-nowrap",
										children: t.marketingView.tableHeaders.week
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3.5 px-3 text-start",
										children: t.marketingView.tableHeaders.heroCampaign
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3.5 px-3 text-start",
										children: t.marketingView.tableHeaders.supportingContent
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3.5 px-3 text-start",
										children: t.marketingView.tableHeaders.kpi
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-[var(--lacasa-border)] text-xs",
								children: data.roadmap.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "align-top",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-4 px-3 font-bold lacasa-accent-text whitespace-nowrap",
											children: row.week[lang]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-4 px-3 font-semibold text-[#14181F] dark:text-[#F4F3EF] leading-relaxed",
											children: row.heroCampaign[lang]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-4 px-3 text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
											children: row.supportingContent[lang]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-4 px-3 font-semibold text-emerald-700 dark:text-emerald-400 leading-relaxed",
											children: row.kpi[lang]
										})
									]
								}, idx))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "md:hidden divide-y divide-[var(--lacasa-border)]",
						children: data.roadmap.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "py-4 first:pt-0 space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-bold lacasa-accent-text",
									children: row.week[lang]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-bold text-[#14181F] dark:text-[#F4F3EF]",
									children: row.heroCampaign[lang]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#373E4C] dark:text-[#D4DAE5]",
									children: row.supportingContent[lang]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-emerald-700 dark:text-emerald-400",
									children: row.kpi[lang]
								})
							]
						}, idx))
					})
				]
			})
		]
	});
}
export { MarketingView };
