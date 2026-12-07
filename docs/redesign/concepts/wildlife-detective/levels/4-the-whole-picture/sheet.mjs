// A building tool: a contact sheet of every picture in one folder of pictures/, for example: node sheet.mjs play  (writes pictures/<folder>/sheet-all.jpg)
import fs from 'fs'; import path from 'path';
import { here, serve, launch, args, sheet } from './drive.mjs';
const folder = args[0] || 'play', dir = path.join(here, 'pictures', folder);
const shots = fs.readdirSync(dir).filter((f) => f.endsWith('.jpg') && !f.startsWith('sheet') && (args.length < 2 || args.slice(1).some((a) => f.startsWith(a)))).sort();
const srv = await serve(), browser = await launch();
try { await sheet(browser, folder, shots, path.join(dir, 'sheet-all.jpg')); console.log('SHEET', `pictures/${folder}/sheet-all.jpg`, shots.length); } finally { await browser.close(); srv.close(); }
