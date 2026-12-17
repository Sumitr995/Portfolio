import React from "react";
import data from "@/Data/Data.json";
import TechMarquee from "@/components/ui/tech-marquee";

const uniqueBy = (items, keyFn) => {
  const seen = new Set();
  const result = [];

  for (const item of items ?? []) {
    const key = keyFn(item);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(item);
  }

  return result;
};

const HomeStack = ({
  showEyebrow = true,
  showTitle = true,
  eyebrowText = "Featured",
  title = "Stack",
  className = "",
} = {}) => {
  const skills = data?.skills ?? {};

  const items = uniqueBy(
    [
      ...(skills?.languages ?? []),
      ...(skills?.frontend ?? []),
      ...(skills?.backend ?? []),
      ...(skills?.databases ?? []),
      ...(skills?.cloudDevOps ?? []),
      ...(skills?.tools ?? []),
    ],
    (t) => t?.icon || t?.name
  );

  const mid = Math.ceil(items.length / 2);
  const row1 = items.slice(0, mid);
  const row2 = items.slice(mid);

  return (
    <div className={`w-full ${className}`.trim()}>
      {showEyebrow ? (
        <div className="text-sm font-semibold dark:text-zinc-700 text-zinc-300 mt-5">
          {eyebrowText}
        </div>
      ) : null}
      {showTitle ? (
        <h2 className="text-2xl md:font-bold md:text-3xl font-semibold mb-5 text-zinc-500 dark:text-zinc-300">
          {title}
        </h2>
      ) : null}

      <div className="mb-10">
        <TechMarquee tech={{ row1, row2: row2.length ? row2 : row1 }} />
      </div>
    </div>
  );
};

export default HomeStack;
