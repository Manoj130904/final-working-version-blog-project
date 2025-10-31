CREATE TABLE "categories" (
  "id" serial PRIMARY KEY,
  "name" varchar(100) NOT NULL,
  "slug" varchar(100),
  "description" text,
  "created_at" timestamp DEFAULT now() NOT NULL,
  CONSTRAINT "categories_slug_unique" UNIQUE("slug")
);

CREATE TABLE "posts" (
  "id" serial PRIMARY KEY,
  "title" varchar(255) NOT NULL,
  "slug" varchar(255),
  "content" text NOT NULL,
  "published" boolean DEFAULT false NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL,
  CONSTRAINT "posts_slug_unique" UNIQUE("slug")
);

CREATE TABLE "post_categories" (
  "post_id" integer NOT NULL,
  "category_id" integer NOT NULL,
  CONSTRAINT "post_categories_post_id_category_id_pk" PRIMARY KEY ("post_id", "category_id"),
  CONSTRAINT "post_categories_post_id_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."posts" ("id") ON DELETE CASCADE,
  CONSTRAINT "post_categories_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories" ("id") ON DELETE CASCADE
);
