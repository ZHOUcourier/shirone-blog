/**
 * 番剧收藏数据（本地数据源）。
 * 用于番剧页：src/pages/anime.astro → organisms/AnimeSection → molecules/AnimeCard。
 *
 * 添加条目：在 animeData 中追加一项即可，状态筛选 chips 与计数自动生成。
 * - cover 省略时卡片显示主题色渐变占位（补图前不破版）；
 * - link 省略时封面不可点；rating 为 0-10 个人评分；
 * - progress 是结构化追番进度，watching 状态在卡片上渲染进度条。
 * JSON 数据源（外部收藏服务拉取）见 utils/anime-data.ts 的 AnimeSource 分发。
 *
 * 本清单来自作者的追番列表截图（2026-12 导出）：
 * - 封面从截图裁出后存于 public/assets/anime/，不是官方原图，分辨率有限；
 * - rating 未知的记 0；少数条目沿用 B 站评分，仅供参考，可改成个人评分；
 * - 年份 / 工作室未知的留空（学生会有洞!、FX战士久留美、在超市后门吸烟的二人、二十世纪电气目录）。
 */

import type { AnimeIdentity } from "../types/animeConfig.ts";

/** 收藏状态（Bangumi 领域通行五态） */
export type AnimeStatus =
	| "watching"
	| "completed"
	| "planned"
	| "onHold"
	| "dropped";

export interface AnimeItem {
	title: string;
	/** 封面图地址（相对 /public 或绝对 URL）；省略 = 渐变占位 */
	cover?: string;
	/** 条目外链（Bangumi/官方站等）；省略则封面不可点 */
	link?: string;
	status: AnimeStatus;
	/** 个人评分 0-10 */
	rating: number;
	/** 追番进度：已看 / 总集数（未知时可选省略） */
	progress?: { watched: number; total: number };
	/** 一句话感想 */
	description?: string;
	/** 放送年份（展示用） */
	year: string;
	/** 制作公司 */
	studio?: string;
	/** 题材标签 */
	genres: string[];
	/** 观看时间段（年-月） */
	period?: { start: string; end: string };
	/** 条目来源身份标识（可选，用于跨源去重与归档） */
	identity?: AnimeIdentity;
}

export const animeData: AnimeItem[] = [
	{
		title: "剧场总集篇 孤独摇滚! Re:",
		cover: "/assets/anime/bocchi-movie-re.webp",
		status: "planned",
		rating: 0,
		studio: "CloverWorks",
		year: "2024",
		genres: ["Music", "Comedy"],
	},
	{
		title: "Fate/Zero",
		cover: "/assets/anime/fate-zero.webp",
		status: "planned",
		rating: 0,
		studio: "ufotable",
		year: "2011",
		genres: ["Action", "Fantasy"],
	},
	{
		title: "剧场版 BanG Dream! It's MyGO!!!!! 前篇",
		cover: "/assets/anime/mygo-movie-1.webp",
		status: "planned",
		rating: 0,
		studio: "SANZIGEN",
		year: "2024",
		genres: ["Music", "Drama"],
	},
	{
		title: "剧场版 BanG Dream! It's MyGO!!!!! 后篇",
		cover: "/assets/anime/mygo-movie-2.webp",
		status: "planned",
		rating: 0,
		studio: "SANZIGEN",
		year: "2024",
		genres: ["Music", "Drama"],
	},
	{
		title: "86 -不存在的战区-",
		cover: "/assets/anime/86-s1.webp",
		status: "planned",
		rating: 0,
		studio: "A-1 Pictures",
		year: "2021",
		genres: ["Sci-Fi", "War"],
	},
	{
		title: "86 -不存在的战区- 第2部分",
		cover: "/assets/anime/86-s2.webp",
		status: "planned",
		rating: 0,
		studio: "A-1 Pictures",
		year: "2022",
		genres: ["Sci-Fi", "War"],
	},
	{
		title: "BanG Dream! Ave Mujica",
		cover: "/assets/anime/ave-mujica.webp",
		status: "planned",
		rating: 7.2,
		studio: "SANZIGEN",
		year: "2025",
		genres: ["Music", "Drama"],
	},
	{
		title: "少女乐队的呐喊",
		cover: "/assets/anime/girls-band-cry.webp",
		status: "planned",
		rating: 9.7,
		studio: "Toei Animation",
		year: "2024",
		genres: ["Music", "Drama"],
	},
	{
		title: "超辉夜姬!",
		cover: "/assets/anime/chou-kaguya.webp",
		status: "planned",
		rating: 9.8,
		year: "2026",
		genres: ["Music", "Fantasy"],
	},
	{
		title: "Fate/stay night [Unlimited Blade Works]",
		cover: "/assets/anime/fsn-ubw-1.webp",
		status: "planned",
		rating: 0,
		studio: "ufotable",
		year: "2014",
		genres: ["Action", "Fantasy"],
	},
	{
		title: "Fate/stay night [Unlimited Blade Works] 第二季",
		cover: "/assets/anime/fsn-ubw-2.webp",
		status: "planned",
		rating: 0,
		studio: "ufotable",
		year: "2015",
		genres: ["Action", "Fantasy"],
	},
	{
		title: "剧场总集篇 孤独摇滚! Re:Re:",
		cover: "/assets/anime/bocchi-movie-re-re.webp",
		status: "planned",
		rating: 0,
		studio: "CloverWorks",
		year: "2024",
		genres: ["Music", "Comedy"],
	},
	{
		title: "BanG Dream! It's MyGO!!!!!",
		cover: "/assets/anime/mygo-tv.webp",
		status: "planned",
		rating: 9.7,
		studio: "SANZIGEN",
		year: "2023",
		genres: ["Music", "Drama"],
	},
	{
		title: "你的名字。",
		cover: "/assets/anime/your-name.webp",
		status: "planned",
		rating: 0,
		studio: "CoMix Wave Films",
		year: "2016",
		genres: ["Romance", "Drama"],
	},
	{
		title: "孤独摇滚!",
		cover: "/assets/anime/bocchi-tv.webp",
		status: "planned",
		rating: 9.9,
		studio: "CloverWorks",
		year: "2022",
		genres: ["Music", "Comedy"],
	},
	{
		title: "学生会有洞!",
		cover: "/assets/anime/seitokai-ana.webp",
		status: "watching",
		rating: 0,
		progress: { watched: 2, total: 12 },
		year: "",
		genres: [],
	},
	{
		title: "FX战士久留美",
		cover: "/assets/anime/fx-kurumi.webp",
		status: "planned",
		rating: 0,
		progress: { watched: 0, total: 12 },
		year: "",
		genres: [],
	},
	{
		title: "在超市后门吸烟的二人",
		cover: "/assets/anime/supermarket.webp",
		status: "watching",
		rating: 0,
		progress: { watched: 2, total: 12 },
		year: "",
		genres: [],
	},
	{
		title: "二十世纪电气目录",
		cover: "/assets/anime/20seiki-denki.webp",
		status: "planned",
		rating: 0,
		progress: { watched: 0, total: 13 },
		year: "",
		genres: [],
	},
];
