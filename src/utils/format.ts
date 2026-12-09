import { v4 as uuid } from "uuid";

export function formatTask(title: string): string {
  return `[${uuid().slice(0, 8)}] ${title}`;
}
