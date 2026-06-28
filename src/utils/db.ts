import { execSync } from "node:child_process";

export interface DbResult {
  [column: string]: unknown;
}

export function query<T extends DbResult = DbResult>(sql: string): T[] {
  const raw = execSync(`team-db ${JSON.stringify(sql)}`, {
    encoding: "utf-8",
    maxBuffer: 10 * 1024 * 1024,
  });
  return JSON.parse(raw) as T[];
}

export function execute(sql: string): unknown {
  const raw = execSync(`team-db ${JSON.stringify(sql)}`, {
    encoding: "utf-8",
    maxBuffer: 10 * 1024 * 1024,
  });
  return JSON.parse(raw);
}

export function generateId(): string {
  return crypto.randomUUID();
}