/**
 * 技能页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/skillsConfig.ts 控制。
 */
import type { SkillItem } from "@/types/skillsConfig";

export const skillsData: SkillItem[] = [
	{
		name: "Python",
		description:
			"数据分析、量化策略、机器学习，日常写脚本的好伙伴。",
		icon: "simple-icons:python",
		category: "programming",
		level: "advanced",
	},
	{
		name: "MATLAB",
		description: "数值计算、经济建模、跑实验用的。",
		icon: "material-symbols:calculate-rounded",
		category: "programming",
		level: "advanced",
	},
	{
		name: "Jupyter",
		description: "写分析报告、做可视化、边写边跑。",
		icon: "simple-icons:jupyter",
		category: "tooling",
		level: "advanced",
	},
	{
		name: "Git",
		description: "版本管理，代码不怕丢。",
		icon: "simple-icons:git",
		category: "tooling",
		level: "advanced",
	},
	{
		name: "LaTeX",
		description: "写论文、排版公式用的。",
		icon: "material-symbols:description-rounded",
		category: "tooling",
		level: "intermediate",
	},
	{
		name: "SQL",
		description: "查数据、跑报表。",
		icon: "material-symbols:database-rounded",
		category: "database",
		level: "intermediate",
	},
];

/** 获取所有技能数据列表 */
export function getSkillsList(): SkillItem[] {
	return skillsData;
}
