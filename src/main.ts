// Study Planner - a small TypeScript console app for the CSE 310 TypeScript module.
// It demonstrates: terminal output, classes, lists, recursion, async functions,
// and throwing/handling exceptions.

// A single study task. Tasks can have subtasks, which is what makes the
// recursive printing useful.
class Task {
  title: string;
  hours: number;
  subtasks: Task[];
  done: boolean;

  constructor(title: string, hours: number) {
    this.title = title;
    this.hours = hours;
    this.subtasks = [];
    this.done = false;
  }

  // Add a subtask to this task.
  addSubtask(task: Task): void {
    this.subtasks.push(task);
  }
}

// Planner holds the full list of top-level tasks and prints them.
class Planner {
  tasks: Task[];

  constructor() {
    this.tasks = [];
  }

  // Add a top-level task. Throws if hours is negative.
  addTask(task: Task): void {
    if (task.hours < 0) {
      throw new Error(`Task "${task.title}" cannot have negative hours.`);
    }
    this.tasks.push(task);
  }

  // Recursively walk the task tree and print each task with indentation.
  // depth controls how many spaces to indent so subtasks look nested.
  printTasks(tasks: Task[] = this.tasks, depth: number = 0): void {
    for (const task of tasks) {
      const indent = "  ".repeat(depth);
      const mark = task.done ? "[x]" : "[ ]";
      console.log(`${indent}${mark} ${task.title} (${task.hours}h)`);
      if (task.subtasks.length > 0) {
        this.printTasks(task.subtasks, depth + 1);
      }
    }
  }

  // Recursively add up the hours across every task and subtask.
  totalHours(tasks: Task[] = this.tasks): number {
    let sum = 0;
    for (const task of tasks) {
      sum += task.hours;
      if (task.subtasks.length > 0) {
        sum += this.totalHours(task.subtasks);
      }
    }
    return sum;
  }
}

// Pretend to fetch the week's study plan from an API. Uses setTimeout so the
// caller has to await it - this is what makes it asynchronous.
function fetchWeeklyPlan(): Promise<Task[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const ts = new Task("Learn TypeScript", 6);
      ts.addSubtask(new Task("Read TS handbook", 2));
      ts.addSubtask(new Task("Build small console app", 3));
      ts.addSubtask(new Task("Record demo video", 1));

      const math = new Task("Math homework", 4);
      math.addSubtask(new Task("Chapter 5 problems", 2));
      math.addSubtask(new Task("Practice quiz", 2));

      const religion = new Task("Religion reading", 2);

      resolve([ts, math, religion]);
    }, 500);
  });
}

// Main entry point. Marked async so we can await the fake fetch above.
async function main(): Promise<void> {
  console.log("=== Study Planner ===\n");
  const planner = new Planner();

  try {
    const weekly = await fetchWeeklyPlan();
    for (const task of weekly) {
      planner.addTask(task);
    }

    // Trigger the exception path on purpose so the user can see it handled.
    planner.addTask(new Task("Broken task", -1));
  } catch (err) {
    if (err instanceof Error) {
      console.log(`Caught error while loading tasks: ${err.message}\n`);
    }
  }

  console.log("This week's plan:");
  planner.printTasks();
  console.log(`\nTotal planned hours: ${planner.totalHours()}`);
}

main();
