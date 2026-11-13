import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import type { Laptop } from "./saw";

let db: DatabaseSync | undefined;

function open(): DatabaseSync {
  if (db) return db;
  const dir = path.join(process.cwd(), "data");
  const conn = new DatabaseSync(path.join(dir, "app.db"));
  conn.exec(`
    CREATE TABLE IF NOT EXISTS laptops (
      id INTEGER PRIMARY KEY,
      manufacturer TEXT NOT NULL,
      model TEXT NOT NULL,
      full_name TEXT NOT NULL,
      price_range TEXT NOT NULL,
      price_est INTEGER NOT NULL,
      screen_size_desc TEXT NOT NULL,
      screen_size REAL NOT NULL,
      processor_desc TEXT NOT NULL,
      ram_desc TEXT NOT NULL,
      ram_gb INTEGER NOT NULL,
      ram_type_desc TEXT NOT NULL,
      storage_desc TEXT NOT NULL,
      storage_gb INTEGER NOT NULL,
      bluetooth_desc TEXT NOT NULL,
      webcam_desc TEXT NOT NULL,
      c1_price INTEGER NOT NULL,
      c2_screen INTEGER NOT NULL,
      c3_processor INTEGER NOT NULL,
      c4_ram INTEGER NOT NULL,
      c5_ram_type INTEGER NOT NULL,
      c6_storage INTEGER NOT NULL,
      c7_bluetooth INTEGER NOT NULL,
      c8_webcam INTEGER NOT NULL
    );
  `);

  const { n } = conn.prepare("SELECT COUNT(*) AS n FROM laptops").get() as { n: number };
  if (n === 0) {
    const seed = JSON.parse(fs.readFileSync(path.join(dir, "laptops.json"), "utf8")) as Laptop[];
    const ins = conn.prepare(`
      INSERT INTO laptops (
        id, manufacturer, model, full_name, price_range, price_est,
        screen_size_desc, screen_size, processor_desc, ram_desc, ram_gb,
        ram_type_desc, storage_desc, storage_gb, bluetooth_desc, webcam_desc,
        c1_price, c2_screen, c3_processor, c4_ram, c5_ram_type, c6_storage, c7_bluetooth, c8_webcam
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    conn.exec("BEGIN");
    try {
      for (const l of seed) {
        ins.run(
          l.id,
          l.manufacturer,
          l.model,
          l.fullName,
          l.priceRange,
          l.priceEst,
          l.screenSizeDesc,
          l.screenSize,
          l.processorDesc,
          l.ramDesc,
          l.ramGb,
          l.ramTypeDesc,
          l.storageDesc,
          l.storageGb,
          l.bluetoothDesc,
          l.webcamDesc,
          l.c1_price,
          l.c2_screen,
          l.c3_processor,
          l.c4_ram,
          l.c5_ramType,
          l.c6_storage,
          l.c7_bluetooth,
          l.c8_webcam,
        );
      }
      conn.exec("COMMIT");
    } catch (e) {
      conn.exec("ROLLBACK");
      throw e;
    }
  }
  db = conn;
  return conn;
}

// node:sqlite mengembalikan objek tanpa prototype; ubah ke objek biasa agar bisa dikirim ke Client Component.
const plain = (rows: unknown[]) => rows.map((r) => ({ ...(r as object) }));

const SELECT = `
  SELECT 
    id, 
    manufacturer, 
    model, 
    full_name AS fullName, 
    price_range AS priceRange, 
    price_est AS priceEst, 
    screen_size_desc AS screenSizeDesc, 
    screen_size AS screenSize, 
    processor_desc AS processorDesc, 
    ram_desc AS ramDesc, 
    ram_gb AS ramGb, 
    ram_type_desc AS ramTypeDesc, 
    storage_desc AS storageDesc, 
    storage_gb AS storageGb, 
    bluetooth_desc AS bluetoothDesc, 
    webcam_desc AS webcamDesc, 
    c1_price AS c1_price, 
    c2_screen AS c2_screen, 
    c3_processor AS c3_processor, 
    c4_ram AS c4_ram, 
    c5_ram_type AS c5_ramType, 
    c6_storage AS c6_storage, 
    c7_bluetooth AS c7_bluetooth, 
    c8_webcam AS c8_webcam 
  FROM laptops
`;

export function getLaptops(): Laptop[] {
  return plain(open().prepare(`${SELECT} ORDER BY id`).all()) as unknown as Laptop[];
}

export function getManufacturers(): { name: string; count: number }[] {
  return plain(
    open()
      .prepare(
        "SELECT manufacturer AS name, COUNT(*) AS count FROM laptops GROUP BY manufacturer ORDER BY count DESC, name",
      )
      .all(),
  ) as unknown as { name: string; count: number }[];
}

export function getPriceRange(): { min: number; max: number } {
  const row = open()
    .prepare("SELECT MIN(price_est) AS min, MAX(price_est) AS max FROM laptops")
    .get() as unknown as {
      min: number;
      max: number;
    };
  return { min: row.min, max: row.max };
}

export function getProcessors(): string[] {
  const rows = plain(
    open().prepare("SELECT DISTINCT processor_desc AS name FROM laptops ORDER BY name").all(),
  ) as { name: string }[];
  return rows.map((r) => r.name);
}
