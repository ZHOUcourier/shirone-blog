/**
 * 时间线页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/timelineConfig.ts 控制。
 *
 * 目前只保留一个时间点：博客创立。其余经历不再公开展示。
 */
import type { TimelineItem } from "@/types/timelineConfig";

export const timelineData: TimelineItem[] = [
	{
		title: "博客创立",
		date: "2024-04-28",
		category: "milestone",
		subtitle: "Victor's blog",
		description:
			"用 Hexo 搭起第一个属于自己的博客，写下第一篇技术笔记。这个站点后来换过主题、换过框架，但一直是记录与整理的地方。",
		highlights: ["第一篇文章：笔记整理", "从 Hexo 起步，如今运行在 Astro + Shirone 上"],
		tags: ["博客", "起点"],
		icon: "material-symbols:flag-rounded",
		featured: true,
	},
];
