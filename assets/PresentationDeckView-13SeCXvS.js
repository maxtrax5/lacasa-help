import { B as __toESM, M as ChevronRight, N as ChevronLeft, R as createLucideIcon, S as Sparkles, T as Printer, _ as MarketFlag, c as competitorsData, d as formatVerifiedDate, g as LacasaGroupLogo, h as CompetitorBadge, i as marketStrategies, k as FileText, l as exhibitionsData, m as BrandEmblem, n as useSwipeGesture, o as brandsData, p as translations, s as companiesData, u as formatVerificationStatus, v as require_jsx_runtime, z as require_react } from "./index-BUMGxBGj.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Maximize2 = createLucideIcon("maximize-2", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "m21 3-7 7",
		key: "1l2asr"
	}],
	["path", {
		d: "m3 21 7-7",
		key: "tjx5ai"
	}],
	["path", {
		d: "M9 21H3v-6",
		key: "wtvkvv"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Minimize2 = createLucideIcon("minimize-2", [
	["path", {
		d: "m14 10 7-7",
		key: "oa77jy"
	}],
	["path", {
		d: "M20 10h-6V4",
		key: "mjg0md"
	}],
	["path", {
		d: "m3 21 7-7",
		key: "tjx5ai"
	}],
	["path", {
		d: "M4 14h6v6",
		key: "rmj7iw"
	}]
]);
// src/components/PresentationDeckView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var TOTAL_SLIDES = 8;
function PresentationDeckView({ lang, market, onChangeMarket, onOpenPdfModal, onOpenAiEdit, competitors = competitorsData, exhibitions = exhibitionsData, strategies = marketStrategies }) {
	const t = translations[lang];
	const isRtl = lang === "ar";
	const [slideIndex, setSlideIndex] = (0, import_react.useState)(0);
	const [theaterMode, setTheaterMode] = (0, import_react.useState)(false);
	const [showNotes, setShowNotes] = (0, import_react.useState)(false);
	const chapterRefs = (0, import_react.useRef)([]);
	const strategy = strategies[market];
	const marketExpos = (0, import_react.useMemo)(() => exhibitions.filter((e) => e.market === market).sort((a, b) => a.monthIndex - b.monthIndex), [exhibitions, market]);
	const marketCompetitors = (0, import_react.useMemo)(() => competitors.filter((c) => c.marketCode === market || c.marketCode === "BOTH").sort((a, b) => (b.followersNum ?? 0) - (a.followersNum ?? 0)).slice(0, 6), [competitors, market]);
	const marketCompaniesCount = (0, import_react.useMemo)(() => companiesData.filter((c) => c.country === market).length, [market]);
	const maxFollowers = (0, import_react.useMemo)(() => Math.max(...marketCompetitors.map((c) => c.followersNum ?? 0), 1), [marketCompetitors]);
	const goToSlide = (idx) => {
		const safe = (idx % TOTAL_SLIDES + TOTAL_SLIDES) % TOTAL_SLIDES;
		setSlideIndex(safe);
		chapterRefs.current[safe]?.scrollIntoView({
			behavior: "smooth",
			inline: "center",
			block: "nearest"
		});
	};
	const goNext = () => goToSlide(slideIndex + 1);
	const goPrev = () => goToSlide(slideIndex - 1);
	const swipeHandlers = useSwipeGesture({
		onSwipeLeft: () => isRtl ? goPrev() : goNext(),
		onSwipeRight: () => isRtl ? goNext() : goPrev()
	});
	(0, import_react.useEffect)(() => {
		const onKeyDown = (e) => {
			if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
			if (e.key === "ArrowRight") {
				e.preventDefault();
				if (isRtl) goPrev();
				else goNext();
			} else if (e.key === "ArrowLeft") {
				e.preventDefault();
				if (isRtl) goNext();
				else goPrev();
			} else if (e.key === "Escape" && theaterMode) setTheaterMode(false);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	});
	const slideMeta = (0, import_react.useMemo)(() => [
		{
			title: lang === "ar" ? "الملخص التنفيذي والرؤية السوقية 2027" : "Executive Cover & 2027 Market Thesis",
			kicker: lang === "ar" ? "الافتتاحية ومؤشرات القيادة" : "Executive Overview",
			note: lang === "ar" ? "ابدأ العرض بتوضيح نطاق خطة 2027 في هذا السوق، وأبرز الأهداف الأربعة القابلة للقياس خلال الربع الأول." : "Open with the 2027 strategic focus for this market and walk leadership through the four measurable headline KPIs."
		},
		{
			title: lang === "ar" ? "محفظة البراندات السبعة والرسالة السوقية" : "Seven-Brand Portfolio & Positioning",
			kicker: lang === "ar" ? "المنتجات والميزة التنافسية" : "Portfolio Architecture",
			note: lang === "ar" ? "ركّز على تنوع المنشأ الأوروبي والبرتغالي والإيطالي، وكيفية صياغة رسالة مخصصة تناسب ذوق المستهلك المحلي." : "Highlight European sourcing strength (Portugal, Italy, EU dairy) paired with locally tailored consumer positioning."
		},
		{
			title: lang === "ar" ? "المشهد التنافسي ومؤشر قوة إنستغرام" : "Competitive Landscape & Instagram Power",
			kicker: lang === "ar" ? "تحليل المنافسين المباشرين" : "Competitive Benchmark",
			note: lang === "ar" ? "اعرض أكبر المنافسين مع توثيق تاريخ الرصد لكل رقم؛ وأوضح كيف تتفوق لاكاسا بالتسويق التواصلي السريع." : "Review leading rivals with transparent observation dates and emphasize Lacasa’s agility in conversational video."
		},
		{
			title: lang === "ar" ? "توزيع المنصات الرقمية ومحرك اكتساب المتابعين" : "Channel Mix & Follower Acquisition Engine",
			kicker: lang === "ar" ? "هندسة النمو الرقمي" : "Growth Architecture",
			note: lang === "ar" ? "اشرح سبب تركيز الميزانية والجهد الإبداعي على المنصتين الأقوى في هذا السوق وربطهما بالرد التلقائي." : "Explain why creative effort concentrates on the top two platforms and converts views into direct DM/Messenger funnels."
		},
		{
			title: lang === "ar" ? "خريطة الشيفات وصناع المحتوى المعتمدين" : "Chefs, Creators & Culinary Ambassadors",
			kicker: lang === "ar" ? "التسويق عبر المؤثرين" : "Creator Ecosystem",
			note: lang === "ar" ? "تظهر قفازات ومنتجات ميدفلو بشكل مدمج مع كل الشيفات لرفع الوعي بدون تكلفة إضافية." : "Note how Medflo integrates across every chef shoot to multiply cross-brand visibility at zero extra production cost."
		},
		{
			title: lang === "ar" ? "مسارات التسويق التواصلي (Auto-DM والمجتمعات)" : "Conversational Marketing & Community Funnels",
			kicker: lang === "ar" ? "تحويل التفاعل إلى مبيعات" : "Conversational Engine",
			note: lang === "ar" ? "كل حملة مرتبطة بكلمة مفتاحية محددة تدفع الخوارزمية وتبني قاعدة متابعين حقيقية عالية الولاء." : "Every campaign pairs a comment trigger with an instant recipe asset to drive algorithmic reach and verified follows."
		},
		{
			title: lang === "ar" ? "التفعيل الميداني وأجندة معارض 2027 الموثّقة" : "Field Activations & Verified 2027 Exhibitions",
			kicker: lang === "ar" ? "الربط بين التجزئة والرقمية" : "Offline-to-Online & Expos",
			note: lang === "ar" ? "المعارض المؤكدة فقط تحمل مواعيد محددة مع المصدر والمنظم (بما فيها IEC لمعرض ليبيا للغذاء)، وباقي المعارض موسومة بشفافية." : "Only officially verified 2027 expos show confirmed dates and organizers (including IEC for Libya Food Expo)."
		},
		{
			title: lang === "ar" ? "خارطة التنفيذ لمدة 30 يوماً ومؤشرات النجاح" : "30-Day Execution Roadmap & Weekly KPIs",
			kicker: lang === "ar" ? "خطة الإطلاق الفوري" : "Operational Rollout",
			note: lang === "ar" ? "اختم العرض بخارطة الأسابيع الأربعة وحدد مالك كل مهمة وتاريخ إطلاق الأسبوع الأول." : "Close with the 4-week execution sprint, confirming campaign owners and Week 1 launch readiness."
		}
	], [lang]);
	const renderSlideBody = (idx) => {
		switch (idx) {
			case 0: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-[#14181F] text-[#F4F3EF] p-5 sm:p-8 border border-[#B88A1E]/40 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LacasaGroupLogo, {
									variant: "cream",
									lang,
									className: "h-9 w-auto"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-s border-white/20 ps-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold text-[#E6C364]",
										children: t.brandGroup
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-[#D4DAE5] flex items-center gap-2 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketFlag, { market }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: strategy.name[lang] })]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-[#E6C364] tabular-num",
								children: "2027 EDITION"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-2xl sm:text-3xl font-bold text-[#E0B64B] leading-snug max-w-3xl",
							children: strategy.subtitle[lang]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm sm:text-base text-[#D4DAE5] leading-relaxed max-w-3xl",
							children: strategy.platformInsight[lang]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-3 pt-3 border-t border-[#273044] text-center sm:text-start",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xl sm:text-2xl font-bold text-white tabular-num",
									children: brandsData.length
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-[#A0AABF]",
									children: lang === "ar" ? "براندات رئيسية" : "Core Brands"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xl sm:text-2xl font-bold text-white tabular-num",
									children: marketCompaniesCount
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-[#A0AABF]",
									children: lang === "ar" ? "شركة B2B مرصودة" : "Tracked B2B Groups"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xl sm:text-2xl font-bold text-[#E0B64B] tabular-num",
									children: marketExpos.filter((e) => e.status === "confirmed").length
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-[#A0AABF]",
									children: lang === "ar" ? "معارض مؤكدة 2027" : "Confirmed 2027 Expos"
								})] })
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5",
					children: strategy.kpis.map((kpi, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-[#E2DDD2] dark:border-[#273044] bg-[#FAF9F6] dark:bg-[#1B2231] p-4 space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-semibold text-[#555D6E] dark:text-[#A0AABF]",
								children: kpi.label[lang]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-2xl sm:text-3xl font-bold text-[#B88A1E] dark:text-[#E0B64B] tabular-num",
									children: kpi.value
								}), kpi.unit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-[#555D6E] dark:text-[#A0AABF]",
									children: kpi.unit[lang]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-medium text-emerald-700 dark:text-emerald-400",
								children: kpi.note[lang]
							})
						]
					}, i))
				})]
			});
			case 1: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
				children: brandsData.map((brand) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-[#E2DDD2] dark:border-[#273044] bg-[#FAF9F6] dark:bg-[#1B2231] p-4 flex flex-col justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandEmblem, {
								brandId: brand.id,
								size: "md"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-[15px] font-bold text-[#14181F] dark:text-[#F4F3EF] truncate",
									children: brand.name[lang]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#555D6E] dark:text-[#A0AABF] truncate",
									children: brand.origin[lang]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[13px] text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
							children: market === "UAE" ? brand.uaeAngle[lang] : brand.libyaAngle[lang]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-2.5 border-t border-[#E2DDD2] dark:border-[#273044] flex items-center justify-between text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[#555D6E] dark:text-[#A0AABF] truncate",
							children: brand.category[lang]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-num font-bold text-[#8A6614] dark:text-[#E6C364] shrink-0",
							children: [
								brand.products.length,
								" ",
								lang === "ar" ? "خطوط" : "lines"
							]
						})]
					})]
				}, brand.id))
			});
			case 2: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-[#373E4C] dark:text-[#D4DAE5]",
					children: lang === "ar" ? "أبرز المنافسين المباشرين في السوق النشط مرتّبين حسب الحضور الرقمي على إنستغرام مع توثيق تاريخ الرصد:" : "Top direct competitors in the selected market ranked by Instagram reach with transparent observation dates:"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-4",
					children: marketCompetitors.map((comp) => {
						const pct = Math.max(8, Math.round(Math.sqrt(comp.followersNum ?? 0) / Math.sqrt(maxFollowers) * 100));
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-[#E2DDD2] dark:border-[#273044] bg-[#FAF9F6] dark:bg-[#1B2231] p-4 space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompetitorBadge, {
											code: comp.code,
											bg: comp.bg
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm font-bold text-[#14181F] dark:text-[#F4F3EF] truncate",
												children: comp.name[lang]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-[#8A6614] dark:text-[#E6C364] font-semibold",
												children: comp.brand_ids.join(" · ")
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-end shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm font-bold text-[#14181F] dark:text-[#F4F3EF] tabular-num",
											children: comp.followers
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] text-[#555D6E] dark:text-[#A0AABF]",
											children: formatVerifiedDate(comp.followers_observed_at, lang)
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2 w-full rounded-full bg-[#E2DDD2] dark:bg-[#0D1017] overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full",
										style: {
											width: `${pct}%`,
											background: "linear-gradient(90deg, #B88A1E, #9E1B1E)"
										}
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
									children: comp.vsComparison[lang]
								})
							]
						}, comp.id);
					})
				})]
			});
			case 3: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-[#E2DDD2] dark:border-[#273044] bg-[#FAF9F6] dark:bg-[#1B2231] p-5 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-base font-bold text-[#14181F] dark:text-[#F4F3EF]",
							children: strategy.platformTitle[lang]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-4",
							children: strategy.platforms.map((bar, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[13px] gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-[#14181F] dark:text-[#F4F3EF]",
										children: bar.label[lang]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-[#8A6614] dark:text-[#E6C364] tabular-num",
										children: [bar.percent, "%"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-3 w-full rounded-full bg-[#E2DDD2] dark:bg-[#0D1017] overflow-hidden",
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
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-[#E2DDD2] dark:border-[#273044] bg-[#FAF9F6] dark:bg-[#1B2231] p-5 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-base font-bold text-[#14181F] dark:text-[#F4F3EF]",
							children: strategy.acquisitionTitle[lang]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-4",
							children: strategy.acquisitionSources.map((bar, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[13px] gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-[#14181F] dark:text-[#F4F3EF]",
										children: bar.label[lang]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-[#8A6614] dark:text-[#E6C364] tabular-num",
										children: [bar.percent, "%"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-3 w-full rounded-full bg-[#E2DDD2] dark:bg-[#0D1017] overflow-hidden",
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
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-[#B88A1E]/40 bg-white dark:bg-[#141923] p-4 sm:p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-bold text-[#8A6614] dark:text-[#E6C364] mb-1",
						children: lang === "ar" ? "الخلاصة التنفيذية لقنوات النمو" : "Strategic Channel Takeaway"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm sm:text-base font-medium text-[#14181F] dark:text-[#F4F3EF] leading-relaxed",
						children: strategy.platformInsight[lang]
					})]
				})]
			});
			case 4: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: strategy.influencers.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-[#E2DDD2] dark:border-[#273044] bg-[#FAF9F6] dark:bg-[#1B2231] p-4 space-y-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-[15px] font-bold text-[#14181F] dark:text-[#F4F3EF]",
								children: row.brandLabel[lang]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-[#8A6614] dark:text-[#E6C364] ltr-isolate",
								children: row.platforms
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#555D6E] dark:text-[#A0AABF]",
							children: row.brandSub[lang]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-1 text-[13px] font-semibold text-[#14181F] dark:text-[#F4F3EF]",
							children: row.creators.map((c, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", c[lang]] }, j))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[13px] text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed pt-1 border-t border-[#E2DDD2] dark:border-[#273044]",
							children: row.contentIdea[lang]
						})
					]
				}, i))
			});
			case 5: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-[#373E4C] dark:text-[#D4DAE5]",
					children: strategy.conversationalSubtitle[lang]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-4",
					children: strategy.conversationalIdeas.map((idea) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-[#E2DDD2] dark:border-[#273044] bg-[#FAF9F6] dark:bg-[#1B2231] p-5 flex flex-col justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-[#8A6614] dark:text-[#E6C364] tabular-num",
										children: ["#", idea.index]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-[#555D6E] dark:text-[#A0AABF] ltr-isolate",
										children: idea.brandRef
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-base font-bold text-[#14181F] dark:text-[#F4F3EF]",
									children: idea.title[lang]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[13px] text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
									children: idea.intro[lang]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-1 text-[13px] text-[#14181F] dark:text-[#F4F3EF]",
									children: idea.bullets.map((b, bi) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "leading-relaxed",
										children: ["· ", b[lang]]
									}, bi))
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2.5 border-t border-[#E2DDD2] dark:border-[#273044] text-xs font-bold text-emerald-700 dark:text-emerald-400",
							children: [
								t.marketingView.outcomeLabel,
								": ",
								idea.result[lang]
							]
						})]
					}, idea.index))
				})]
			});
			case 6: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-bold text-[#8A6614] dark:text-[#E6C364]",
						children: strategy.fieldTitle[lang]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2.5",
						children: strategy.fieldIdeas.slice(0, 4).map((idea) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-[#E2DDD2] dark:border-[#273044] bg-[#FAF9F6] dark:bg-[#1B2231] p-3.5 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[13px] font-bold text-[#14181F] dark:text-[#F4F3EF]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "tabular-num text-[#8A6614] dark:text-[#E6C364] me-1.5",
									children: [idea.index, "."]
								}), idea.title[lang]]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
								children: idea.result[lang]
							})]
						}, idea.index))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-bold text-[#8A6614] dark:text-[#E6C364]",
						children: lang === "ar" ? `معارض 2027 الموثّقة (${strategy.name.ar})` : `Verified 2027 Exhibitions (${strategy.name.en})`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl border border-[#E2DDD2] dark:border-[#273044] overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-xs border-collapse",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "bg-[#FAF9F6] dark:bg-[#1B2231] border-b border-[#E2DDD2] dark:border-[#273044] text-[#555D6E] dark:text-[#A0AABF]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-start",
											children: t.exhibitionsView.tableHeaders.event
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-start",
											children: t.exhibitionsView.tableHeaders.dates2027
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-start",
											children: lang === "ar" ? "الحالة" : "Status"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-[#E2DDD2] dark:divide-[#273044]",
									children: marketExpos.map((ex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "align-top",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 px-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-bold text-[#14181F] dark:text-[#F4F3EF]",
													children: ex.name[lang]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[11px] text-[#555D6E] dark:text-[#A0AABF]",
													children: [ex.city[lang], ex.organizer ? ` · ${ex.organizer[lang]}` : ""]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 font-semibold text-[#14181F] dark:text-[#F4F3EF] whitespace-nowrap",
												children: ex.dateRange[lang]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: `py-2.5 px-3 font-bold whitespace-nowrap ${ex.status === "confirmed" ? "text-emerald-700 dark:text-emerald-400" : ex.status === "expected" ? "text-[#8A6614] dark:text-[#E6C364]" : "text-[#555D6E] dark:text-[#A0AABF]"}`,
												children: formatVerificationStatus(ex.status, lang)
											})
										]
									}, ex.id))
								})]
							})
						})
					})]
				})]
			});
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: strategy.roadmap.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-[#E2DDD2] dark:border-[#273044] bg-[#FAF9F6] dark:bg-[#1B2231] p-5 flex flex-col justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-bold text-[#8A6614] dark:text-[#E6C364]",
								children: row.week[lang]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-[15px] font-bold text-[#14181F] dark:text-[#F4F3EF] leading-snug",
								children: row.heroCampaign[lang]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[13px] text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
								children: row.supportingContent[lang]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-2.5 border-t border-[#E2DDD2] dark:border-[#273044] text-xs font-bold text-emerald-700 dark:text-emerald-400",
						children: ["KPI: ", row.kpi[lang]]
					})]
				}, i))
			});
		}
	};
	const progressPct = Math.round((slideIndex + 1) / TOTAL_SLIDES * 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: theaterMode ? "fixed inset-0 z-50 lacasa-canvas overflow-y-auto p-4 sm:p-8 space-y-5" : "space-y-7",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "no-print lacasa-surface border lacasa-border-hairline rounded-2xl p-5 sm:p-6 space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl sm:text-2xl font-bold lacasa-accent-display",
						children: t.deckView.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[13px] sm:text-sm text-[#555D6E] dark:text-[#A0AABF]",
						children: t.deckView.subtitle
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inline-flex rounded-xl border lacasa-border-hairline p-1 lacasa-surface-subtle",
							children: ["UAE", "LY"].map((m) => {
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										onChangeMarket(m);
										goToSlide(0);
									},
									className: `min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-colors duration-200 cursor-pointer ${market === m ? "lacasa-accent-bg shadow-xs" : "text-[#373E4C] dark:text-[#D4DAE5] hover:lacasa-surface"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketFlag, { market: m }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: m === "UAE" ? t.markets.uae : t.markets.libya })]
								}, m);
							})
						}),
						onOpenAiEdit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenAiEdit,
							className: "min-h-[42px] px-3.5 py-2 rounded-xl border lacasa-accent-border text-xs font-bold lacasa-accent-text hover:lacasa-surface-subtle inline-flex items-center gap-1.5 cursor-pointer transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "تعديل بالذكاء الاصطناعي" : "AI Edit" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowNotes((prev) => !prev),
							className: `min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-200 ${showNotes ? "lacasa-accent-border lacasa-surface-subtle lacasa-accent-text" : "lacasa-border-hairline text-[#373E4C] dark:text-[#D4DAE5]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "ملاحظات المتحدث" : "Speaker Notes" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setTheaterMode((prev) => !prev),
							className: "min-h-[42px] px-3.5 py-2 rounded-xl border lacasa-border-hairline text-xs font-bold text-[#14181F] dark:text-[#F4F3EF] hover:lacasa-accent-border inline-flex items-center gap-1.5 cursor-pointer transition-colors",
							children: [theaterMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { className: "w-4 h-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: theaterMode ? lang === "ar" ? "إنهاء ملء الشاشة" : "Exit Fullscreen" : lang === "ar" ? "ملء الشاشة" : "Theater Mode" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenPdfModal,
							className: "min-h-[42px] px-4 py-2 rounded-xl lacasa-accent-bg hover:opacity-90 text-xs font-bold inline-flex items-center gap-2 transition-opacity duration-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "حفظ PDF" : "Save PDF" })]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-2 lacasa-scroll-x snap-x",
				children: slideMeta.map((item, idx) => {
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						ref: (el) => {
							chapterRefs.current[idx] = el;
						},
						type: "button",
						onClick: () => goToSlide(idx),
						className: `snap-center shrink-0 min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors duration-200 cursor-pointer ${slideIndex === idx ? "border-transparent lacasa-accent-bg" : "lacasa-border-hairline text-[#555D6E] dark:text-[#A0AABF] hover:text-[#14181F] dark:hover:text-[#F4F3EF]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-num me-1.5",
							children: ["0", idx + 1]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.kicker })]
					}, idx);
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			...swipeHandlers,
			className: "no-print lacasa-surface border lacasa-border-hairline rounded-2xl overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-1.5 w-full lacasa-surface-subtle",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full transition-all duration-200",
						style: {
							width: `${progressPct}%`,
							backgroundColor: "var(--lacasa-accent-bg)"
						}
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-b lacasa-border-hairline lacasa-surface-subtle px-5 sm:px-7 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start sm:items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LacasaGroupLogo, {
							variant: "auto",
							lang,
							className: "h-7 w-auto"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 border-s lacasa-border-hairline ps-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 text-xs font-bold lacasa-accent-text",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketFlag, { market }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: strategy.name[lang] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-num",
										children: [
											t.deckView.slideLabel,
											" 0",
											slideIndex + 1,
											" / 0",
											TOTAL_SLIDES
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg sm:text-xl font-bold text-[#14181F] dark:text-[#F4F3EF] leading-snug mt-0.5",
								children: slideMeta[slideIndex].title
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 self-end sm:self-auto shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: goPrev,
							className: "min-h-[42px] px-3.5 py-2 rounded-xl border lacasa-border-hairline lacasa-surface text-xs font-bold text-[#14181F] dark:text-[#F4F3EF] hover:lacasa-accent-border inline-flex items-center gap-1.5 cursor-pointer transition-colors",
							children: [isRtl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.actions.prevSlide })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: goNext,
							className: "min-h-[42px] px-3.5 py-2 rounded-xl lacasa-accent-bg text-xs font-bold hover:opacity-90 inline-flex items-center gap-1.5 cursor-pointer transition-opacity",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.actions.nextSlide }), isRtl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 shrink-0" })]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-5 sm:p-8 min-h-[420px]",
					children: renderSlideBody(slideIndex)
				}),
				showNotes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-5 sm:mx-8 mb-6 rounded-xl border lacasa-accent-border lacasa-surface-subtle p-4 space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-bold lacasa-accent-text",
						children: lang === "ar" ? "نقاط الحديث التنفيذية لهذه الشريحة:" : "Executive Speaker Talking Points:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[13px] text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed",
						children: slideMeta[slideIndex].note
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t lacasa-border-hairline px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#555D6E] dark:text-[#A0AABF]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "اسحب يميناً أو يساراً على الهاتف، أو استخدم الأسهم في لوحة المفاتيح" : "Swipe left/right on touch screens or use arrow keys on desktop" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold lacasa-accent-text",
						children: t.brandGroup
					})]
				})
			]
		})]
	});
}
export { PresentationDeckView };
