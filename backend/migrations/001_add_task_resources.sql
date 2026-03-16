-- ============================================================
-- Migration: 001_add_task_resources
-- Description: Add task_resources table for the Learning
--              Resources feature. Supports web links, YouTube
--              videos, articles, and notes attached to tasks.
-- ============================================================

CREATE TABLE IF NOT EXISTS task_resources (
    id            SERIAL PRIMARY KEY,
    task_id       INTEGER NOT NULL
                    REFERENCES tasks(id) ON DELETE CASCADE,
    title         VARCHAR(255) NOT NULL,
    url           TEXT NOT NULL,
    resource_type VARCHAR(20) NOT NULL
                    CHECK (resource_type IN ('link', 'youtube', 'article', 'note')),
    added_at      TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for fast look-ups by task
CREATE INDEX IF NOT EXISTS idx_task_resources_task_id
    ON task_resources (task_id);

-- ============================================================
-- Rollback (run manually to undo):
-- DROP TABLE IF EXISTS task_resources;
-- ============================================================
