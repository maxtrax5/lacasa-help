import { A as FileSpreadsheet, B as __toESM, C as SlidersHorizontal, D as LoaderCircle, F as Calendar, I as Bot, L as ArrowUpRight, O as Instagram, P as Check, R as createLucideIcon, S as Sparkles, T as Printer, _ as MarketFlag, a as sanitizeExternalUrl, j as Download, u as formatVerificationStatus, v as require_jsx_runtime, w as RotateCcw, x as TrendingUp, z as require_react } from "./index-BUMGxBGj.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Undo2 = createLucideIcon("undo-2", [["path", {
	d: "M9 14 4 9l5-5",
	key: "102s5s"
}], ["path", {
	d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",
	key: "f3b9sd"
}]]);
// src/components/AiAssistantView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function AiAssistantView({ lang, market, onChangeMarket, strategies, competitors, exhibitions, history, canUndo, hasEdits, onApplyStrategy, onApplyInstagram, onApplyExhibitions, onUndo, onResetDefaults, onDownloadJson, onExportXlsx, onOpenPdfModal, onOpenAgent, onOpenSettings, onRecordTokens }) {
	const [tab, setTab] = (0, import_react.useState)("strategy");
	const [strategyPrompt, setStrategyPrompt] = (0, import_react.useState)("");
	const [igPrompt, setIgPrompt] = (0, import_react.useState)("");
	const [expoPrompt, setExpoPrompt] = (0, import_react.useState)("");
	const [selectedCompIds, setSelectedCompIds] = (0, import_react.useState)(() => competitors.slice(0, 6).map((c) => c.id));
	const [selectedExpoIds, setSelectedExpoIds] = (0, import_react.useState)(() => exhibitions.filter((e) => e.status !== "confirmed").map((e) => e.id));
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [successNotice, setSuccessNotice] = (0, import_react.useState)(null);
	const [pendingStrategy, setPendingStrategy] = (0, import_react.useState)(null);
	const [pendingIg, setPendingIg] = (0, import_react.useState)(null);
	const [pendingExpos, setPendingExpos] = (0, import_react.useState)(null);
	const competitorMap = (0, import_react.useMemo)(() => new Map(competitors.map((c) => [c.id, c])), [competitors]);
	const exhibitionMap = (0, import_react.useMemo)(() => new Map(exhibitions.map((e) => [e.id, e])), [exhibitions]);
	const strategyPresets = (0, import_react.useMemo)(() => lang === "ar" ? [
		"ارفع مستهدف نمو المتابعين إلى +50% شهرياً وأضف حملة تيك توك خاصة ببيستيلا وعسل لاكاسا",
		"أضف أسبوعاً تحضيرياً لرمضان 2027 داخل خطة الـ 30 يوماً مع وصفات عائلية لأرز لاكاسا والدار",
		"ركّز على حملات السوبرماركت الميدانية وعروض التذوق المباشر لمنتجات حليبي وريفا"
	] : [
		"Raise target follower growth to +50%/month and add a dedicated TikTok push for Pisttella & Lacasa Honey",
		"Align the 30-day roadmap with Ramadan 2027 family cooking campaigns for Lacasa Rice & El Dar",
		"Expand supermarket in-store sampling & retail activations for Halibi Dairy and Riva Tuna"
	], [lang]);
	const toggleCompSelection = (id) => {
		setSelectedCompIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
	};
	const toggleExpoSelection = (id) => {
		setSelectedExpoIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
	};
	const handleRunStrategyAi = async () => {
		const trimmed = strategyPrompt.trim();
		if (trimmed.length < 3) {
			setErrorMsg(lang === "ar" ? "اكتب التعديل المطلوب على الخطة أو اختر أحد الأوامر السريعة." : "Enter the requested strategy update or pick a quick preset.");
			return;
		}
		setLoading(true);
		setErrorMsg(null);
		setSuccessNotice(null);
		setPendingStrategy(null);
		try {
			const res = await fetch("/api/ai/update-strategy", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					market,
					instruction: trimmed,
					currentStrategy: strategies[market]
				})
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.error || "AI request failed");
			if (data?.usage) onRecordTokens?.(data.usage);
			setPendingStrategy({
				market,
				summary: data.changeSummary,
				patch: data.patch
			});
		} catch (err) {
			setErrorMsg(err instanceof Error ? err.message : String(err));
		} finally {
			setLoading(false);
		}
	};
	const handleRunInstagramAi = async () => {
		const targets = competitors.filter((c) => selectedCompIds.includes(c.id));
		if (targets.length === 0) {
			setErrorMsg(lang === "ar" ? "اختر منافساً واحداً على الأقل لتحديث أرقامه." : "Select at least one competitor account to refresh.");
			return;
		}
		setLoading(true);
		setErrorMsg(null);
		setSuccessNotice(null);
		setPendingIg(null);
		try {
			const res = await fetch("/api/ai/refresh-instagram", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					competitors: targets,
					instruction: igPrompt.trim()
				})
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.error || "AI Instagram refresh failed");
			if (data?.usage) onRecordTokens?.(data.usage);
			setPendingIg({
				summary: data.summary,
				updates: Array.isArray(data.updates) ? data.updates : [],
				sources: Array.isArray(data.groundingSources) ? data.groundingSources : []
			});
		} catch (err) {
			setErrorMsg(err instanceof Error ? err.message : String(err));
		} finally {
			setLoading(false);
		}
	};
	const handleRunExhibitionsAi = async () => {
		const targets = exhibitions.filter((e) => selectedExpoIds.includes(e.id));
		if (targets.length === 0) {
			setErrorMsg(lang === "ar" ? "اختر معرضاً واحداً على الأقل لمراجعته وتحديث مواعيده." : "Select at least one exhibition to verify.");
			return;
		}
		setLoading(true);
		setErrorMsg(null);
		setSuccessNotice(null);
		setPendingExpos(null);
		try {
			const res = await fetch("/api/ai/refresh-metrics", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					exhibitions: targets,
					instruction: expoPrompt.trim()
				})
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.error || "AI exhibition verification failed");
			if (data?.usage) onRecordTokens?.(data.usage);
			setPendingExpos({
				summary: data.summary,
				updates: Array.isArray(data.updates) ? data.updates : [],
				sources: Array.isArray(data.groundingSources) ? data.groundingSources : []
			});
		} catch (err) {
			setErrorMsg(err instanceof Error ? err.message : String(err));
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lacasa-surface border lacasa-border-hairline rounded-2xl p-6 sm:p-8 space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs font-bold uppercase tracking-wider lacasa-accent-text",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "الذكاء الاصطناعي · تحديث حيّ للخطط والأرقام مع البحث المباشر" : "AI Intelligence · Live Strategy Editor & Web-Grounded Refresh" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-xl sm:text-2xl font-bold text-[#14181F] dark:text-[#F4F3EF]",
								children: lang === "ar" ? "المحرر الذكي لخطط التسويق ومؤشر إنستغرام" : "AI Strategy, Instagram & 2027 Data Studio"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[13px] sm:text-sm text-[#373E4C] dark:text-[#D4DAE5] leading-relaxed max-w-2xl",
								children: lang === "ar" ? "عدّل خطط الإمارات وليبيا بأوامر طبيعية، وحدّث أرقام متابعي إنستغرام ومعارض 2027 عبر البحث الحيّ، مع معاينة كاملة قبل الاعتماد وتصدير فوري إلى Excel وPDF وJSON." : "Modify UAE & Libya strategies with natural commands, refresh competitor Instagram metrics and 2027 exhibition dates via live web search, preview every change before applying, and export immediately to XLSX, PDF, or JSON."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenAgent,
								className: "min-h-[42px] px-3.5 py-2 rounded-xl lacasa-accent-bg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "فتح الايجنت المحادثي" : "Open AI Agent Chat" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenPdfModal,
								className: "min-h-[42px] px-3.5 py-2 rounded-xl border lacasa-border-hairline lacasa-surface-subtle text-xs font-bold text-[#14181F] dark:text-[#F4F3EF] hover:lacasa-accent-border inline-flex items-center gap-1.5 cursor-pointer transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3.5 h-3.5 lacasa-accent-text shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "حفظ PDF" : "Save PDF" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onExportXlsx,
								className: "min-h-[42px] px-3.5 py-2 rounded-xl border lacasa-border-hairline lacasa-surface-subtle text-xs font-bold text-[#14181F] dark:text-[#F4F3EF] hover:lacasa-accent-border inline-flex items-center gap-1.5 cursor-pointer transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "w-3.5 h-3.5 lacasa-accent-text shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "حفظ Excel" : "Save Excel" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onDownloadJson,
								className: "min-h-[42px] px-3.5 py-2 rounded-xl border lacasa-border-hairline lacasa-surface-subtle text-xs font-bold text-[#14181F] dark:text-[#F4F3EF] hover:lacasa-accent-border inline-flex items-center gap-1.5 cursor-pointer transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 lacasa-accent-text shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "حفظ JSON" : "Export JSON" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenSettings,
								className: "min-h-[42px] px-3 py-2 rounded-xl border lacasa-border-hairline lacasa-surface-subtle text-xs font-bold text-[#14181F] dark:text-[#F4F3EF] hover:lacasa-accent-border inline-flex items-center gap-1.5 cursor-pointer transition-colors",
								title: lang === "ar" ? "فحص حالة الايجنت والإعدادات" : "Verify Agent Status & Settings",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-3.5 h-3.5 lacasa-accent-text shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "إعدادات AI" : "AI Settings" })]
							}),
							canUndo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									onUndo();
									setSuccessNotice(lang === "ar" ? "تم التراجع عن آخر تعديل." : "Reverted the last update.");
								},
								className: "min-h-[42px] px-3.5 py-2 rounded-xl border lacasa-border-hairline lacasa-surface-subtle text-xs font-bold text-[#14181F] dark:text-[#F4F3EF] hover:lacasa-accent-border inline-flex items-center gap-1.5 cursor-pointer transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "تراجع" : "Undo" })]
							}),
							hasEdits && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									onResetDefaults();
									setPendingStrategy(null);
									setPendingIg(null);
									setPendingExpos(null);
									setSuccessNotice(lang === "ar" ? "تمت استعادة البيانات الأصلية الموثّقة." : "Restored verified default datasets.");
								},
								className: "min-h-[42px] px-3.5 py-2 rounded-xl border lacasa-border-hairline lacasa-surface-subtle text-xs font-semibold text-[#555D6E] dark:text-[#A0AABF] hover:text-red-600 dark:hover:text-red-400 inline-flex items-center gap-1.5 cursor-pointer transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "استعادة الأصل" : "Reset Defaults" })]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-2 lacasa-scroll-x border-t lacasa-border-hairline pt-4",
					children: [
						{
							id: "strategy",
							label: lang === "ar" ? "1. تعديل خطة التسويق" : "1. Edit Marketing Plan",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "w-4 h-4 shrink-0" })
						},
						{
							id: "instagram",
							label: lang === "ar" ? "2. تجديد مؤشر إنستغرام" : "2. Refresh Instagram",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "w-4 h-4 shrink-0" })
						},
						{
							id: "exhibitions",
							label: lang === "ar" ? "3. مراجعة معارض 2027" : "3. Verify 2027 Expos",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-4 h-4 shrink-0" })
						}
					].map((item) => {
						const active = tab === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setTab(item.id);
								setErrorMsg(null);
								setSuccessNotice(null);
							},
							className: `min-h-[44px] px-4 py-2 rounded-lg text-[13px] font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${active ? "bg-[#14181F] text-white dark:bg-[#E0B64B] dark:text-[#0D1017]" : "bg-[#FAF9F6] dark:bg-[#0D1017] border border-[#E2DDD2] dark:border-[#273044] text-[#373E4C] dark:text-[#D4DAE5] hover:border-[#B88A1E]"}`,
							children: [item.icon, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })]
						}, item.id);
					})
				})]
			}),
			errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "alert",
				className: "rounded-xl border border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-4 text-[13px] font-semibold text-red-700 dark:text-red-300",
				children: errorMsg
			}),
			successNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "status",
				className: "rounded-xl border border-emerald-300 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40 p-4 text-[13px] font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: successNotice })]
			}),
			tab === "strategy" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white dark:bg-[#141923] border border-[#E2DDD2] dark:border-[#273044] rounded-xl p-4 sm:p-6 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base sm:text-lg font-bold text-[#14181F] dark:text-[#F4F3EF]",
							children: lang === "ar" ? "تعديل خطة التسويق ومؤشرات الأداء (KPIs)" : "Modify Marketing Strategy & KPIs"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inline-flex items-center gap-1 p-1 rounded-lg bg-[#F3F1EB] dark:bg-[#1B2231] self-start",
							children: ["UAE", "LY"].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onChangeMarket(m),
								className: `min-h-[38px] px-3.5 py-1.5 rounded-md text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-colors duration-200 ${market === m ? "bg-white dark:bg-[#141923] text-[#14181F] dark:text-[#F4F3EF] shadow-xs" : "text-[#555D6E] dark:text-[#A0AABF]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketFlag, { market: m }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: m === "UAE" ? lang === "ar" ? "الإمارات" : "UAE" : lang === "ar" ? "ليبيا" : "Libya" })]
							}, m))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "ai-strategy-input",
							className: "block text-xs font-bold text-[#373E4C] dark:text-[#D4DAE5]",
							children: lang === "ar" ? "اكتب التعديل المطلوب (بالعربية أو الإنجليزية):" : "Describe the strategy modification (Arabic or English):"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "ai-strategy-input",
							rows: 3,
							value: strategyPrompt,
							onChange: (e) => setStrategyPrompt(e.target.value),
							placeholder: lang === "ar" ? "مثال: ارفع مستهدف النمو الشهري إلى +45% وأضف حملة جديدة لبيستيلا في الأسبوع الثاني..." : "Example: Raise monthly growth KPI to +45% and add a new Pisttella campaign in Week 2...",
							className: "w-full rounded-xl border border-[#E2DDD2] dark:border-[#273044] bg-[#FAF9F6] dark:bg-[#0D1017] p-3.5 text-sm text-[#14181F] dark:text-[#F4F3EF] focus:outline-none focus:border-[#B88A1E]"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-semibold text-[#555D6E] dark:text-[#A0AABF]",
							children: lang === "ar" ? "أوامر جاهزة سريعة:" : "Quick prompt ideas:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: strategyPresets.map((preset, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setStrategyPrompt(preset),
								className: "text-start text-xs px-3 py-2 rounded-lg border border-[#E2DDD2] dark:border-[#273044] bg-[#FAF9F6] dark:bg-[#0D1017] text-[#373E4C] dark:text-[#D4DAE5] hover:border-[#B88A1E] hover:text-[#8A6614] dark:hover:text-[#E6C364] transition-colors duration-200 cursor-pointer",
								children: preset
							}, idx))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: loading,
						onClick: handleRunStrategyAi,
						className: "min-h-[46px] px-5 py-2.5 rounded-lg bg-[#8A6614] hover:bg-[#73540F] dark:bg-[#E0B64B] dark:hover:bg-[#F0D27D] text-white dark:text-[#0D1017] text-sm font-bold inline-flex items-center gap-2 transition-colors duration-200 disabled:opacity-60 cursor-pointer",
						children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: loading ? lang === "ar" ? "جارٍ إعداد التعديلات بالذكاء الاصطناعي..." : "Generating AI strategy update..." : lang === "ar" ? "توليد التعديل ومعاينته" : "Generate & Preview Update" })]
					}),
					pendingStrategy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-[#B88A1E] bg-[#FAF9F6] dark:bg-[#1B2231] p-4 sm:p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-bold text-[#8A6614] dark:text-[#E6C364]",
									children: lang === "ar" ? "معاينة التعديل المقترح" : "Proposed AI Update Preview"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-bold text-[#14181F] dark:text-[#F4F3EF]",
									children: pendingStrategy.summary[lang]
								})]
							}),
							pendingStrategy.patch.kpis && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",
								children: pendingStrategy.patch.kpis.map((k, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#E2DDD2] dark:border-[#273044] bg-white dark:bg-[#141923] p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-[#555D6E] dark:text-[#A0AABF]",
											children: k.label[lang]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-lg font-bold text-[#B88A1E] dark:text-[#E0B64B] tabular-num mt-0.5",
											children: k.value
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-[#373E4C] dark:text-[#D4DAE5] mt-0.5",
											children: k.note[lang]
										})
									]
								}, idx))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2.5 pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										onApplyStrategy(pendingStrategy.market, pendingStrategy.patch, pendingStrategy.summary);
										setPendingStrategy(null);
										setStrategyPrompt("");
										setSuccessNotice(lang === "ar" ? "تم اعتماد التعديل على الخطة وتحديث العرض التقديمي والتصدير تلقائياً!" : "Strategy updated and synced across Marketing, Presentation Deck, and exports!");
									},
									className: "min-h-[44px] px-5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "اعتماد التعديل الآن" : "Apply Changes Now" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setPendingStrategy(null),
									className: "min-h-[44px] px-4 py-2 rounded-lg border border-[#E2DDD2] dark:border-[#273044] text-xs font-bold text-[#555D6E] dark:text-[#A0AABF] cursor-pointer",
									children: lang === "ar" ? "إلغاء" : "Discard"
								})]
							})
						]
					})
				]
			}),
			tab === "instagram" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white dark:bg-[#141923] border border-[#E2DDD2] dark:border-[#273044] rounded-xl p-4 sm:p-6 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base sm:text-lg font-bold text-[#14181F] dark:text-[#F4F3EF]",
							children: lang === "ar" ? "تحديث أرقام متابعي إنستغرام للمنافسين" : "Refresh Competitor Instagram Follower Metrics"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-[13px] text-[#555D6E] dark:text-[#A0AABF] mt-0.5",
							children: lang === "ar" ? "يستخدم الذكاء الاصطناعي بحث جوجل المباشر لرصد الأرقام الحقيقية وتوثيق تاريخ الرصد والمصدر تلقائياً." : "Uses live web search to verify public follower counts and automatically stamps today’s observation date and source URL."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSelectedCompIds(competitors.slice(0, 10).map((c) => c.id)),
									className: "text-xs font-bold text-[#8A6614] dark:text-[#E6C364] hover:underline cursor-pointer",
									children: lang === "ar" ? "تحديد أول 10" : "Select Top 10"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#E2DDD2] dark:text-[#273044]",
									children: "|"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSelectedCompIds([]),
									className: "text-xs font-semibold text-[#555D6E] dark:text-[#A0AABF] hover:underline cursor-pointer",
									children: lang === "ar" ? "مسح التحديد" : "Clear"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[280px] overflow-y-auto p-1",
						children: competitors.map((comp) => {
							const checked = selectedCompIds.includes(comp.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: `flex items-start gap-2.5 p-3 rounded-lg border cursor-pointer transition-colors duration-150 ${checked ? "border-[#B88A1E] bg-[#FAF9F6] dark:bg-[#1B2231]" : "border-[#E2DDD2] dark:border-[#273044] bg-white dark:bg-[#141923]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked,
									onChange: () => toggleCompSelection(comp.id),
									className: "mt-0.5 w-4 h-4 accent-[#8A6614] shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[13px] font-bold text-[#14181F] dark:text-[#F4F3EF] truncate",
										children: comp.name[lang]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-[#555D6E] dark:text-[#A0AABF] flex items-center justify-between gap-2 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ltr-isolate truncate",
											children: comp.igHandle
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tabular-num font-bold text-[#8A6614] dark:text-[#E6C364] shrink-0",
											children: comp.followers
										})]
									})]
								})]
							}, comp.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "ai-ig-input",
							className: "block text-xs font-bold text-[#373E4C] dark:text-[#D4DAE5]",
							children: lang === "ar" ? "تعليمات إضافية (اختياري — مثلاً إدخال رقم رصدته يدوياً أو طلب بحث مباشر):" : "Optional note (e.g., manual verified figure to apply or specific focus):"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "ai-ig-input",
							type: "text",
							value: igPrompt,
							onChange: (e) => setIgPrompt(e.target.value),
							placeholder: lang === "ar" ? "اتركه فارغاً للبحث التلقائي، أو اكتب مثلاً: حدّث المراعي إلى 1.2M" : "Leave blank for live web search, or type e.g.: Update Almarai to 1.2M",
							className: "w-full min-h-[44px] rounded-lg border border-[#E2DDD2] dark:border-[#273044] bg-[#FAF9F6] dark:bg-[#0D1017] px-3.5 text-sm text-[#14181F] dark:text-[#F4F3EF] focus:outline-none focus:border-[#B88A1E]"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: loading,
						onClick: handleRunInstagramAi,
						className: "min-h-[46px] px-5 py-2.5 rounded-lg bg-[#8A6614] hover:bg-[#73540F] dark:bg-[#E0B64B] dark:hover:bg-[#F0D27D] text-white dark:text-[#0D1017] text-sm font-bold inline-flex items-center gap-2 transition-colors duration-200 disabled:opacity-60 cursor-pointer",
						children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: loading ? lang === "ar" ? "جارٍ البحث وتجديد الأرقام..." : "Searching & refreshing metrics..." : lang === "ar" ? `تجديد أرقام المحدد (${selectedCompIds.length})` : `Refresh Selected (${selectedCompIds.length})` })]
					}),
					pendingIg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-[#B88A1E] bg-[#FAF9F6] dark:bg-[#1B2231] p-4 sm:p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-[#14181F] dark:text-[#F4F3EF]",
								children: pendingIg.summary[lang]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-[#E2DDD2] dark:divide-[#273044]",
								children: pendingIg.updates.map((u) => {
									const orig = competitorMap.get(u.id);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-[#14181F] dark:text-[#F4F3EF]",
											children: orig?.name[lang] ?? u.id
										}), u.note?.[lang] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[#555D6E] dark:text-[#A0AABF] mt-0.5",
											children: u.note[lang]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2 shrink-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "tabular-num text-[#555D6E] dark:text-[#A0AABF]",
													children: orig?.followers
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "→" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "tabular-num font-bold text-[#8A6614] dark:text-[#E6C364]",
													children: u.followers ?? orig?.followers
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-emerald-700 dark:text-emerald-400",
													children: formatVerificationStatus(u.status ?? "unverified", lang)
												})
											]
										})]
									}, u.id);
								})
							}),
							pendingIg.sources.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-2 border-t border-[#E2DDD2] dark:border-[#273044] space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-bold text-[#555D6E] dark:text-[#A0AABF]",
									children: lang === "ar" ? "مصادر البحث المباشر:" : "Live Search Grounding Sources:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-3",
									children: pendingIg.sources.slice(0, 6).map((src, i) => {
										const safe = sanitizeExternalUrl(src.url);
										if (!safe) return null;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: safe,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "text-xs font-semibold text-[#8A6614] dark:text-[#E6C364] hover:underline inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate max-w-[200px]",
												children: src.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-3 h-3 shrink-0" })]
										}, i);
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										onApplyInstagram(pendingIg.updates, pendingIg.summary);
										setPendingIg(null);
										setIgPrompt("");
										setSuccessNotice(lang === "ar" ? "تم تحديث مؤشر إنستغرام وتواريخ الرصد بنجاح!" : "Instagram benchmark and observation dates updated!");
									},
									className: "min-h-[44px] px-5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "تحديث مؤشر إنستغرام" : "Apply to Benchmark" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setPendingIg(null),
									className: "min-h-[44px] px-4 py-2 rounded-lg border border-[#E2DDD2] dark:border-[#273044] text-xs font-bold text-[#555D6E] dark:text-[#A0AABF] cursor-pointer",
									children: lang === "ar" ? "إلغاء" : "Discard"
								})]
							})
						]
					})
				]
			}),
			tab === "exhibitions" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white dark:bg-[#141923] border border-[#E2DDD2] dark:border-[#273044] rounded-xl p-4 sm:p-6 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base sm:text-lg font-bold text-[#14181F] dark:text-[#F4F3EF]",
						children: lang === "ar" ? "مراجعة وتحديث مواعيد معارض 2027 بالبحث الحيّ" : "Verify & Refresh 2027 Exhibitions via Live Web Search"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-[13px] text-[#555D6E] dark:text-[#A0AABF] mt-0.5",
						children: lang === "ar" ? "افحص المعارض غير المراجعة (مثل ISM Middle East أو المعارض الليبية الأخرى) للتحقق من أي مواعيد رسمية جديدة لعام 2027 دون تخمين." : "Audit unverified or expected 2027 exhibitions (such as ISM Middle East or regional fairs) against live official announcements."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[280px] overflow-y-auto p-1",
						children: exhibitions.map((ex) => {
							const checked = selectedExpoIds.includes(ex.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: `flex items-start gap-2.5 p-3 rounded-lg border cursor-pointer transition-colors duration-150 ${checked ? "border-[#B88A1E] bg-[#FAF9F6] dark:bg-[#1B2231]" : "border-[#E2DDD2] dark:border-[#273044] bg-white dark:bg-[#141923]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked,
									onChange: () => toggleExpoSelection(ex.id),
									className: "mt-0.5 w-4 h-4 accent-[#8A6614] shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[13px] font-bold text-[#14181F] dark:text-[#F4F3EF]",
										children: ex.name[lang]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-[#555D6E] dark:text-[#A0AABF] mt-0.5",
										children: [
											ex.dateRange[lang],
											" ·",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-[#8A6614] dark:text-[#E6C364]",
												children: formatVerificationStatus(ex.status, lang)
											})
										]
									})]
								})]
							}, ex.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: expoPrompt,
						onChange: (e) => setExpoPrompt(e.target.value),
						placeholder: lang === "ar" ? "ملاحظة اختيارية للبحث (مثلاً: تحقق من موعد ISM Middle East 2027 الرسمي)" : "Optional search focus (e.g., check official ISM Middle East 2027 dates)",
						className: "w-full min-h-[44px] rounded-lg border border-[#E2DDD2] dark:border-[#273044] bg-[#FAF9F6] dark:bg-[#0D1017] px-3.5 text-sm text-[#14181F] dark:text-[#F4F3EF] focus:outline-none focus:border-[#B88A1E]"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: loading,
						onClick: handleRunExhibitionsAi,
						className: "min-h-[46px] px-5 py-2.5 rounded-lg bg-[#8A6614] hover:bg-[#73540F] dark:bg-[#E0B64B] dark:hover:bg-[#F0D27D] text-white dark:text-[#0D1017] text-sm font-bold inline-flex items-center gap-2 transition-colors duration-200 disabled:opacity-60 cursor-pointer",
						children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: loading ? lang === "ar" ? "جارٍ التحقق من المصادر الرسمية..." : "Checking official sources..." : lang === "ar" ? `فحص المحدد (${selectedExpoIds.length})` : `Verify Selected (${selectedExpoIds.length})` })]
					}),
					pendingExpos && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-[#B88A1E] bg-[#FAF9F6] dark:bg-[#1B2231] p-4 sm:p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-[#14181F] dark:text-[#F4F3EF]",
								children: pendingExpos.summary[lang]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-[#E2DDD2] dark:divide-[#273044]",
								children: pendingExpos.updates.map((u) => {
									const orig = exhibitionMap.get(u.id);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-bold text-[#14181F] dark:text-[#F4F3EF]",
											children: orig?.name[lang] ?? u.id
										}), u.note?.[lang] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[#555D6E] dark:text-[#A0AABF] mt-0.5",
											children: u.note[lang]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-[#8A6614] dark:text-[#E6C364]",
												children: u.dateRange?.[lang] ?? orig?.dateRange[lang]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-emerald-700 dark:text-emerald-400",
												children: formatVerificationStatus(u.status ?? "unverified", lang)
											})]
										})]
									}, u.id);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										onApplyExhibitions(pendingExpos.updates, pendingExpos.summary);
										setPendingExpos(null);
										setExpoPrompt("");
										setSuccessNotice(lang === "ar" ? "تم تحديث أجندة معارض 2027 بنجاح!" : "2027 exhibitions calendar updated!");
									},
									className: "min-h-[44px] px-5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "اعتماد التحديثات" : "Apply Updates" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setPendingExpos(null),
									className: "min-h-[44px] px-4 py-2 rounded-lg border border-[#E2DDD2] dark:border-[#273044] text-xs font-bold text-[#555D6E] dark:text-[#A0AABF] cursor-pointer",
									children: lang === "ar" ? "إلغاء" : "Discard"
								})]
							})
						]
					})
				]
			}),
			history.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white dark:bg-[#141923] border border-[#E2DDD2] dark:border-[#273044] rounded-xl p-4 sm:p-5 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-bold text-[#14181F] dark:text-[#F4F3EF]",
					children: lang === "ar" ? "سجل التعديلات الذكية المطبّقة" : "Applied AI Updates Log"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-[#E2DDD2] dark:divide-[#273044]",
					children: history.slice(0, 6).map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-[#14181F] dark:text-[#F4F3EF]",
							children: entry.summary[lang]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-num text-[#555D6E] dark:text-[#A0AABF] shrink-0",
							children: entry.timestamp
						})]
					}, entry.id))
				})]
			})
		]
	});
}
export { AiAssistantView };
