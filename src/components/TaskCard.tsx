import React from "react";

export function TaskCard({ title }: { title: string }) {
  return <div className="task-card">{title}</div>;
}
