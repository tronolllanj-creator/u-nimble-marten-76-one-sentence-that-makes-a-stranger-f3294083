// JS13k Games 2024
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const filePath = join(dir, 'entry.txt');
const text = "When that bus driver waited just long enough for your frantic little jog to succeed, it was hard not to feel like the universe was occasionally on our side.";

writeFileSync(filePath, text, 'utf8');
