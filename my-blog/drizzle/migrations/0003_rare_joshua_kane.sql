ALTER TABLE "post_categories" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "post_categories" CASCADE;--> statement-breakpoint
ALTER TABLE "posts" ALTER COLUMN "published" SET DEFAULT true;--> statement-breakpoint
ALTER TABLE "posts" ADD COLUMN "category_id" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "posts" ADD CONSTRAINT "posts_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE no action ON UPDATE no action;