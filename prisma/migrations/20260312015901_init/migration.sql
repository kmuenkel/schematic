-- CreateTable
CREATE TABLE "classifier_relationship" (
    "id" BIGINT NOT NULL PRIMARY KEY,
    "uuid" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "from_classifier_id" BIGINT NOT NULL,
    "to_classifier_id" BIGINT NOT NULL,
    "style" JSONB NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "classifier_relationship_from_classifier_id_fkey" FOREIGN KEY ("from_classifier_id") REFERENCES "classifiers" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "classifier_relationship_to_classifier_id_fkey" FOREIGN KEY ("to_classifier_id") REFERENCES "classifiers" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "classifiers" (
    "id" BIGINT NOT NULL PRIMARY KEY,
    "uuid" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "style" JSONB NOT NULL,
    "visibility" TEXT NOT NULL,
    "is_static" BOOLEAN NOT NULL,
    "inheritance" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "groups" (
    "id" BIGINT NOT NULL PRIMARY KEY,
    "uuid" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "parent_id" BIGINT,
    "group_type" TEXT NOT NULL,
    "style" JSONB,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "groups_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "groups" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "type_declarations" (
    "id" BIGINT NOT NULL PRIMARY KEY,
    "uuid" TEXT NOT NULL,
    "combinator" TEXT NOT NULL,
    "parent_relation" TEXT NOT NULL,
    "index_name" TEXT,
    "parent_id" BIGINT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "type_declarations_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "type_declarations" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "members" (
    "id" BIGINT NOT NULL PRIMARY KEY,
    "uuid" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "optional" BOOLEAN NOT NULL,
    "default" TEXT,
    "type" TEXT NOT NULL,
    "classifier_id" BIGINT NOT NULL,
    "declaration_id" BIGINT NOT NULL,
    "is_static" BOOLEAN NOT NULL,
    "is_readonly" BOOLEAN NOT NULL,
    "attribute" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "members_classifier_id_fkey" FOREIGN KEY ("classifier_id") REFERENCES "classifiers" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "members_declaration_id_fkey" FOREIGN KEY ("declaration_id") REFERENCES "type_declarations" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "methods" (
    "id" BIGINT NOT NULL PRIMARY KEY,
    "uuid" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "visibility" TEXT NOT NULL,
    "classifier_id" BIGINT NOT NULL,
    "is_static" BOOLEAN NOT NULL,
    "inheritance" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "methods_classifier_id_fkey" FOREIGN KEY ("classifier_id") REFERENCES "classifiers" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "parameters" (
    "id" BIGINT NOT NULL PRIMARY KEY,
    "uuid" TEXT NOT NULL,
    "name" TEXT,
    "declaration_id" BIGINT NOT NULL,
    "member_id" BIGINT NOT NULL,
    "optional" BOOLEAN NOT NULL,
    "type" TEXT NOT NULL,
    "default" TEXT,
    "order" INTEGER NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "parameters_declaration_id_fkey" FOREIGN KEY ("declaration_id") REFERENCES "type_declarations" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "parameters_member_id_fkey" FOREIGN KEY ("member_id") REFERENCES "methods" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "classifier_relationship_uuid_key" ON "classifier_relationship"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "classifiers_name_key" ON "classifiers"("name");

-- CreateIndex
CREATE UNIQUE INDEX "classifiers_uuid_key" ON "classifiers"("uuid");

-- CreateIndex
CREATE INDEX "groups_name_idx" ON "groups"("name");

-- CreateIndex
CREATE UNIQUE INDEX "groups_uuid_key" ON "groups"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "type_declarations_uuid_key" ON "type_declarations"("uuid");

-- CreateIndex
CREATE INDEX "members_name_idx" ON "members"("name");

-- CreateIndex
CREATE UNIQUE INDEX "members_uuid_key" ON "members"("uuid");

-- CreateIndex
CREATE INDEX "methods_name_idx" ON "methods"("name");

-- CreateIndex
CREATE UNIQUE INDEX "methods_uuid_key" ON "methods"("uuid");

-- CreateIndex
CREATE INDEX "parameters_name_idx" ON "parameters"("name");

-- CreateIndex
CREATE UNIQUE INDEX "parameters_uuid_key" ON "parameters"("uuid");
