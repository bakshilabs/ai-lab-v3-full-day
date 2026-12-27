// The whole of Power City played by a child who only clicks through (PART-2-PLAN.md section 11): it must end with a whole reveal that has no stamp, and earn at most
// 35 of the ledger. It is play.mjs with --careless-whole; the pictures go to pictures/part2-stage1/careless/ unless PICS_SUB says otherwise.
//   NODE_PATH=$(npm root -g) SLOW=20 node careless.mjs [--from 0] [--to 6] [--size 1280x720]
process.env.PICS_SUB = process.env.PICS_SUB || 'part2-stage1/careless'; process.argv.push('--careless-whole'); if (!process.argv.includes('--to')) process.argv.push('--to', '6');
await import('./play.mjs');
