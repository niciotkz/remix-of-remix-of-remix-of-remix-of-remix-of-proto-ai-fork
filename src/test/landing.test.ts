import { describe, expect, it } from "vitest";

import { works } from "@/components/lms/landing-notebook";
import { twoCoursesDeck } from "@/content/two-courses-deck";
import { locales } from "@/lib/locale";
import { ui } from "@/lib/ui-strings";
import { lmsStrings } from "@/lms/strings";

const digits = (text: string) => text.match(/\d+/g) ?? [];

describe("Landing page copy", () => {
  it.each(locales)("%s: the highlighted headline is the course title, word for word", (locale) => {
    expect(lmsStrings[locale].landing.heroTitle.join("")).toBe(ui[locale].home.title);
  });

  it.each(locales)("%s: every student's work has its analysis", (locale) => {
    expect(lmsStrings[locale].landing.notebook.cases).toHaveLength(works.length);
  });

  it("marks one existing line as the mistake in every work", () => {
    for (const work of works) {
      expect(work.slip).toBeGreaterThanOrEqual(0);
      expect(work.slip).toBeLessThan(work.lines.length);
    }
  });

  it("gives the same mathematics in both languages", () => {
    const { ru, kk } = lmsStrings;
    ru.landing.notebook.cases.forEach((item, i) => {
      const other = kk.landing.notebook.cases[i];
      expect(digits(other?.error ?? "").sort()).toEqual(digits(item.error).sort());
      expect(digits(other?.cause ?? "").sort()).toEqual(digits(item.cause).sort());
      expect(digits(other?.next ?? "").sort()).toEqual(digits(item.next).sort());
    });
  });

  it.each(locales)("%s: the presentation gives stage II three one-year steps", (locale) => {
    const years = twoCoursesDeck[locale].stage2.years;
    expect(years).toHaveLength(3);
    years.forEach((year, i) => expect(digits(year.year)).toContain(String(i + 1)));
  });

  it("records the completed 36-hour training in semester 1 on slide 2", () => {
    expect(twoCoursesDeck.ru.why.items[0]).toEqual({ title: "1-й семестр", text: "Прошли обучение — 36 часов." });
  });

  it("schedules the course from semester 2 on slide 2", () => {
    expect(twoCoursesDeck.ru.why.items[1]).toEqual({ title: "Со 2-го семестра", text: "Внедряем курс в расписание." });
  });

  it("covers first-year students and a faculty workshop on slide 2", () => {
    expect(twoCoursesDeck.ru.why.items[2]).toEqual({ title: "Охват", text: "Студенты 1-го курса и воркшоп для ППС." });
  });

  it.each(locales)("%s: slide 2 keeps the rollout numbers in translation", (locale) => {
    const items = twoCoursesDeck[locale].why.items;
    expect(items).toHaveLength(3);
    expect(digits(items[0]?.text ?? "")).toContain("36");
    expect(digits(items[1]?.title ?? "")).toContain("2");
    expect(digits(items[2]?.text ?? "")).toContain("1");
    if (locale !== "ru") expect(items.map(item => item.text)).not.toEqual(twoCoursesDeck.ru.why.items.map(item => item.text));
  });
});
