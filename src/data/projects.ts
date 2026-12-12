/**
 * 项目页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/projectsConfig.ts 控制。
 */
import type { ProjectItem } from "@/types/projectsConfig";

export const projectsData: ProjectItem[] = [
	{
		key: "localquant",
		title: "LocalQuant",
		summary:
			"本地量化投研平台，支持因子研究与策略验证，基于 QMT 数据源。",
		category: "quant",
		phase: "building",
		technologies: ["Python", "QMT"],
		icon: "material-symbols:deployed-code-outline-rounded",
		repository: "https://github.com/ZHOUcourier/localquant",
		year: "2025",
	},
	{
		key: "bayesian-time-series",
		title: "Bayesian Time Series Analysis",
		summary:
			"贝叶斯时间序列分析在经济计量中的应用。",
		category: "econometrics",
		phase: "shipped",
		technologies: ["MATLAB"],
		icon: "material-symbols:timeline-rounded",
		repository: "https://github.com/ZHOUcourier/Bayesian-Time-Series-Analysis-Econometrics",
		year: "2024",
	},
	{
		key: "matlab-rbc-islmfe",
		title: "Matlab RBC IS-LM-FE",
		summary:
			"用 MATLAB 实现的基础金融与宏观经济模型（RBC、IS-LM-FE 模型）。",
		category: "macroeconomics",
		phase: "shipped",
		technologies: ["MATLAB"],
		icon: "material-symbols:account_balance-rounded",
		repository: "https://github.com/ZHOUcourier/Matlab-RBC-ISLMFE",
		year: "2024",
	},
	{
		key: "python-notes",
		title: "Python 学习笔记",
		summary:
			"Python 学习笔记，包含数据分析、机器学习等内容。",
		category: "notes",
		phase: "building",
		technologies: ["Python", "Jupyter"],
		icon: "material-symbols:menu_book-rounded",
		repository: "https://github.com/ZHOUcourier/python-notes",
		year: "2024",
	},
];

/** 获取所有项目数据列表 */
export function getProjectsList(): ProjectItem[] {
	return projectsData;
}
