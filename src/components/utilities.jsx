// src/components/GenerateSpacingUtilities.jsx
import React, { useMemo } from "react";

export default function GenerateSpacingUtilities({
  start = 5,
  end = 150,
  include = ["p", "pt", "pb", "pl", "pr", "px", "py", "m", "mt", "mb", "ml", "mr", "mx", "my"],
}) {
  const css = useMemo(() => {
    let out = "";

    for (let i = start; i <= end; i++) {
      const val = (i / 10).toFixed(1) + "rem";
      for (const dir of include) {
        switch (dir) {
          case "p":
            out += `.p_${i}{padding:${val};}\n`;
            break;
          case "pt":
            out += `.pt_${i}{padding-top:${val};}\n`;
            break;
          case "pb":
            out += `.pb_${i}{padding-bottom:${val};}\n`;
            break;
          case "pl":
            out += `.pl_${i}{padding-left:${val};}\n`;
            break;
          case "pr":
            out += `.pr_${i}{padding-right:${val};}\n`;
            break;
          case "px":
            out += `.px_${i}{padding-left:${val};padding-right:${val};}\n`;
            break;
          case "py":
            out += `.py_${i}{padding-top:${val};padding-bottom:${val};}\n`;
            break;
          default:
            break;
        }
      }
    }

    return out;
  }, [start, end, include]);

  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
