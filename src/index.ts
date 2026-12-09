import { z } from "zod";
import { format } from "date-fns";
import { readFile } from "fs/promises";
import { formatTask } from "@/utils/format";

const TaskSchema = z.object({
  title: z.string(),
  due: z.string(),
});

async function main() {
  const chalk = (await import("chalk")).default;
  const raw = await readFile("tasks.json", "utf8");
  const tasks = z.array(TaskSchema).parse(JSON.parse(raw));
  for (const t of tasks) {
    console.log(chalk.green(formatTask(t.title)), format(new Date(t.due), "yyyy-MM-dd"));
  }
}

main();
