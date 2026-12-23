import {
  pgTable,
  uuid,
  text,
  integer,
  jsonb,
  index,
  timestamp,
  vector,
} from "drizzle-orm/pg-core";

export const documentChunks = pgTable(
  "document_chunks",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    content: text("content").notNull(),

    chunkIndex: integer("chunk_index").notNull(),

    embedding: vector("embedding", {
      dimensions: 768,
    }).notNull(),

    metadata: jsonb("metadata")
      .$type<Record<string, unknown>>()
      .notNull()
      .default({}),

    createdAt: timestamp("created_at", {
      withTimezone: true,
      mode: "date",
    })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("document_chunks_chunk_index_idx").on(table.chunkIndex),
  ]
);