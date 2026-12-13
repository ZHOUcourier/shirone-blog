import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
	filterByDisabledKeys,
	resolveDevicesData,
	resolveProjectsData,
	resolveSkillsData,
	resolveTimelineData,
} from "../src/utils/feature-data.ts";

describe("Feature Data & Resolver Tests", () => {
	it("filterByDisabledKeys correctly filters items by key/id/name/title", () => {
		const items = [
			{ key: "item-1", name: "One" },
			{ key: "item-2", name: "Two" },
			{ key: "item-3", name: "Three" },
		];

		const filtered = filterByDisabledKeys(items, ["item-2"]);
		assert.equal(filtered.length, 2);
		assert.deepEqual(
			filtered.map((i) => i.key),
			["item-1", "item-3"],
		);
	});

	it("resolveProjectsData applies disabledKeys correctly", () => {
		const items = [
			{ key: "alpha", name: "Alpha" },
			{ key: "beta", name: "Beta" },
			{ key: "gamma", name: "Gamma" },
		];
		const config = {
			enable: true,
			categories: [],
			disabledKeys: ["beta"],
		};
		const resolved = resolveProjectsData(config, items);
		assert.ok(resolved.some((p) => p.key === "alpha"));
		assert.ok(resolved.some((p) => p.key === "gamma"));
		assert.ok(!resolved.some((p) => p.key === "beta"));
	});

	it("resolveSkillsData applies disabledNames correctly", () => {
		const items = [
			{ name: "Rust", level: 90, category: "language" },
			{ name: "COBOL", level: 10, category: "language" },
		];
		const config = {
			enable: true,
			categories: [],
			disabledNames: ["COBOL"],
		};
		const resolved = resolveSkillsData(config, items);
		assert.ok(resolved.some((s) => s.name === "Rust"));
		assert.ok(!resolved.some((s) => s.name === "COBOL"));
	});

	it("resolveTimelineData applies disabledTitles and order correctly", () => {
		const items = [
			{ title: "Second Job", date: "2022.01" },
			{ title: "First Job", date: "2020.01" },
			{ title: "Internship", date: "2019.01" },
		];
		const config = {
			enable: true,
			categories: [],
			order: "asc",
			disabledTitles: ["Second Job"],
		};
		const resolved = resolveTimelineData(config, items);
		assert.ok(!resolved.some((t) => t.title === "Second Job"));
		assert.equal(resolved[0].title, "Internship");
	});

	it("resolveTimelineData sorts correctly by date in desc and asc order", () => {
		const customItems = [
			{ title: "Old", date: "2021.05" },
			{ title: "Recent", date: "2024.10" },
			{ title: "Present", date: "2025.01 - Present" },
			{ title: "Middle", date: "2023.01" },
		];
		const descRes = resolveTimelineData({ order: "desc" }, customItems);
		assert.deepEqual(
			descRes.map((i) => i.title),
			["Present", "Recent", "Middle", "Old"],
		);

		const ascRes = resolveTimelineData({ order: "asc" }, customItems);
		assert.deepEqual(
			ascRes.map((i) => i.title),
			["Old", "Middle", "Recent", "Present"],
		);
	});

	it("resolveDevicesData applies disabledIds correctly", () => {
		const items = [
			{ id: "laptop-a", name: "Laptop A", brand: "Brand", category: "desk", status: "active", description: "" },
			{ id: "phone-b", name: "Phone B", brand: "Brand", category: "mobile", status: "active", description: "" },
		];
		const config = {
			enable: true,
			categories: [],
			disabledIds: ["phone-b"],
		};
		const resolved = resolveDevicesData(config, items);
		assert.ok(resolved.some((d) => d.id === "laptop-a"));
		assert.ok(!resolved.some((d) => d.id === "phone-b"));
	});
});
