#!/usr/bin/env node
/**
 * Deterministic Daily Data Story Generator CLI
 * Reads docs/data/snapshot.json and writes docs/data/daily-story.md + docs/data/daily-story.json.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateStories } from '../docs/lib/story-engine.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = resolve(__dirname, '..', 'docs', 'data');

const snapshotPath = resolve(DATA_DIR, 'snapshot.json');
const snapshot = JSON.parse(readFileSync(snapshotPath, 'utf8'));
const stories = generateStories(snapshot);

writeFileSync(resolve(DATA_DIR, 'daily-story.md'), stories.markdownBrief, 'utf8');
writeFileSync(resolve(DATA_DIR, 'daily-story.json'), `${JSON.stringify(stories, null, 2)}\n`, 'utf8');

console.log(
  `[story-engine] Generated docs/data/daily-story.md (${stories.markdownBrief.length} chars) & ${stories.xThread.length}-part X thread for snapshot ${stories.generatedAt}`
);
