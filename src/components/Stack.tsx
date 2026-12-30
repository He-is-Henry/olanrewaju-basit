import { stack } from "@/data/stack";
import { stackIcons, fallbackIcon } from "@/data/stack-icons";
import { SectionHeading } from "./SectionHeading";
import "./stack-icons.css";

export function Stack() {
  return (
    <section id="stack">
      <SectionHeading index="02" label="Tech" title="My stack" />
      <div className="stack-categories">
        {stack.map(({ title, items }) => (
          <div className="stack-card reveal" key={title}>
            <div className="stack-cat-title">{title}</div>
            <div className="stack-tags">
              {items.map((item) => {
                const Icon = stackIcons[item] ?? fallbackIcon;
                return (
                  <span className="tag tag-icon" key={item}>
                    <Icon aria-hidden />
                    {item}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
