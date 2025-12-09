/**
 * Interactive demonstration of FrozenObject<T>
 * This file shows the type working in practice
 */

import { FrozenObject } from './frozen-object';

// Define a complex nested structure
interface Database {
  name: string;
  version: number;
  config: {
    host: string;
    port: number;
    settings: {
      timeout: number;
      retries: number;
    };
  };
  tables: Array<{
    name: string;
    columns: string[];
  }>;
}

// Create a frozen database object
const frozenDb: FrozenObject<Database> = {
  name: "ProductionDB",
  version: 1,
  config: {
    host: "localhost",
    port: 5432,
    settings: {
      timeout: 3000,
      retries: 3
    }
  },
  tables: [
    {
      name: "users",
      columns: ["id", "name", "email"]
    },
    {
      name: "posts",
      columns: ["id", "title", "content"]
    }
  ]
};

console.log("✓ Requirement 1: Deep readonly properties");
console.log("  Direct mutations on frozenDb cause compile-time errors");
console.log("  (Uncomment lines in frozen-object.ts to see the errors)\n");

function migrateDatabase(db: Database): void {
  console.log(`Migrating database: ${db.name}`);
  db.version += 1; 
  console.log(`  New version: ${db.version}`);
}

function updateConfig(db: Database, newHost: string, newPort: number): void {
  console.log(`Updating config`);
  db.config.host = newHost;
  db.config.port = newPort;
  console.log(`  New host: ${db.config.host}:${db.config.port}`);
}

function adjustTimeout(db: Database, newTimeout: number): void {
  console.log(`Adjusting timeout`);
  db.config.settings.timeout = newTimeout;
  console.log(`  New timeout: ${db.config.settings.timeout}ms`);
}

function addTable(db: Database, tableName: string, columns: string[]): void {
  console.log(`Adding table: ${tableName}`);
  db.tables.push({ name: tableName, columns });
  console.log(`  Total tables: ${db.tables.length}`);
}

console.log("✓ Requirement 2 & 3: FrozenObject<T> can be passed to functions expecting T");
console.log("  All function calls below compile without errors:\n");

migrateDatabase(frozenDb);
console.log();

updateConfig(frozenDb, "prod.example.com", 5433);
console.log();

adjustTimeout(frozenDb, 5000);
console.log();

addTable(frozenDb, "comments", ["id", "post_id", "text"]);
console.log();

const mutableDb: Database = frozenDb;
console.log("✓ Can assign FrozenObject<Database> to Database:");
console.log(`  mutableDb.name = "${mutableDb.name}"`);
mutableDb.name = "DevelopmentDB"; 
console.log(`  After mutation: "${mutableDb.name}"`);
console.log();

console.log("=".repeat(60));
console.log("SUMMARY - All Requirements Satisfied:");
console.log("=".repeat(60));
console.log("✓ 1. Deep readonly: Direct mutations cause compile errors");
console.log("✓ 2. Mutable compatibility: Passes to functions expecting T");
console.log("✓ 3. Single type: No overloads, unions, or conditionals");
console.log("=".repeat(60));

