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

  it("keeps the conscious-choice wording of slide 2 in Russian", () => {
    const item = twoCoursesDeck.ru.why.items[1];
    expect(item?.title).toBe("Осознанный выбор");
    expect(item?.text).toBe("Студент видит, что ему интересно, и приходит на второй этап через отбор со своим прототипом.");
  });

  it.each(locales)("%s: the conscious-choice card on slide 2 names selection", (locale) => {
    const d = twoCoursesDeck[locale];
    const item = d.why.items[1];
    expect(item?.text.toLowerCase()).toContain(d.selection.kicker.toLowerCase());
    if (locale !== "ru") expect(item?.text).not.toBe(twoCoursesDeck.ru.why.items[1]?.text);
  });
});
