import {sqliteTable,text,integer} from "drizzle-orm/sqlite-core";
export const learners=sqliteTable("learners",{owner:text("owner").primaryKey(),name:text("name").notNull(),grade:integer("grade").notNull()});
export const attempts=sqliteTable("attempts",{id:text("id").primaryKey(),owner:text("owner").notNull(),payload:text("payload").notNull(),created:integer("created").notNull()});
export const reviews=sqliteTable("exercise_reviews",{id:text("id").primaryKey(),status:text("status").notNull(),note:text("note").notNull()});
