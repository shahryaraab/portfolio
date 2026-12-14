import Image from "next/image";
import { toolGroups, toolIcons } from "../lib/portfolio";

export function ToolsList() {
  return (
    <div className="tool-groups">
      {toolGroups.map((group) => {
        const headingId = `tools-${group.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
        return (
          <section className="tool-group" key={group.label} aria-labelledby={headingId}>
            <h3 id={headingId}>
              {group.label} <span>{group.items.length}</span>
            </h3>
            <ul className="tool-list">
              {group.items.map((tool) => (
                <li className="tool" key={tool}>
                  <span className="tool-icon" aria-hidden="true">
                    {toolIcons[tool] ? <Image src={toolIcons[tool]} alt="" width={40} height={40} /> : null}
                  </span>
                  {tool}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
