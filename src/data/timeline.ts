/**
 * 时间线页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/timelineConfig.ts 控制。
 */
import type { TimelineItem } from "@/types/timelineConfig";

export const timelineData: TimelineItem[] = [
	{
		title: "LocalQuant 量化投研平台",
		date: "2025",
		category: "project",
		subtitle: "个人项目",
		description:
			"开发本地量化投研平台，支持因子研究与策略验证，基于 QMT 数据源。",
		highlights: [
			"设计并实现了本地化数据基础设施",
			"构建了因子研究与策略验证框架",
		],
		tags: ["Python", "QMT", "量化投资"],
		links: [
			{
				label: "GitHub",
				url: "https://github.com/ZHOUcourier/localquant",
				icon: "fa6-brands:github",
			},
		],
		icon: "material-symbols:deployed-code-outline-rounded",
		featured: true,
	},
	{
		title: "浙江工商大学 金融学",
		date: "2023 – 至今",
		category: "education",
		subtitle: "本科在读",
		location: "杭州, 中国",
		description:
			"主修金融学，研究方向为量化投资、宏观经济与计量经济学。",
		highlights: [
			"学习金融理论与量化分析方法",
			"参与学术研究与项目实践",
		],
		tags: ["金融学", "量化投资", "计量经济学"],
		icon: "material-symbols:school-rounded",
		featured: true,
	},
	{
		title: "贝叶斯时间序列分析",
		date: "2024",
		category: "project",
		subtitle: "学术研究",
		description:
			"研究贝叶斯时间序列分析在经济计量中的应用。",
		highlights: [
			"实现贝叶斯统计方法",
			"应用于经济时间序列数据",
		],
		tags: ["MATLAB", "贝叶斯统计", "时间序列"],
		links: [
			{
				label: "GitHub",
				url: "https://github.com/ZHOUcourier/Bayesian-Time-Series-Analysis-Econometrics",
				icon: "fa6-brands:github",
			},
		],
		icon: "material-symbols:analytics-rounded",
	},
	{
		title: "开始个人博客",
		date: "2024-09",
		category: "life",
		subtitle: "技术写作的第一步",
		description:
			"建立个人博客，分享技术笔记与学习心得。",
		tags: ["博客", "写作", "分享"],
		icon: "material-symbols:edit-note-rounded",
	},
];

/** 获取所有时间线数据列表 */
export function getTimelineList(): TimelineItem[] {
	return timelineData;
}
