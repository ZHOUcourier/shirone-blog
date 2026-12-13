import type { TrackDescriptor } from "@/types/musicConfig";

/**
 * 侧栏音乐本地曲目数据源。
 * 遵循「零额外负担」原则：配置与数据解耦，此处专用于管理本地曲目列表。
 *
 * 添加曲目：在 musicTracks 中追加一项即可：
 * - id: 唯一标识
 * - title: 曲目标题
 * - artist: 艺术家（可选）
 * - cover: 封面图地址（可选；推荐相对 /src，亦支持 /public 或绝对 URL）
 * - source: 音频文件地址（相对 /public 或绝对 URL）
 * - duration: 曲目时长（秒，可选）
 *
 * 音频文件位于 public/assets/music/url/，文件名与下方 source 一一对应。
 */
export const musicTracks: readonly TrackDescriptor[] = [
	{
		id: "i-really-want-to-stay-at-your-house",
		title: "I Really Want to Stay at Your House",
		artist: "Rosa Walton & Hallie Coggins",
		source: "/assets/music/url/i-really-want-to-stay-at-your-house.mp3",
		duration: 247,
	},
	{
		id: "kirameku-namida-wa-hoshi-ni",
		title: "きらめく涙は星に",
		artist: "タイナカ彩智（田井中彩智）",
		source: "/assets/music/url/kirameku-namida-wa-hoshi-ni.mp3",
		duration: 239,
	},
	{
		id: "in-love-with-myself",
		title: "In Love With Myself",
		artist: "Kalman Chodakiewitz, Eli Shiffman, Petite Meller",
		source: "/assets/music/url/in-love-with-myself.mp3",
		duration: 173,
	},
];
