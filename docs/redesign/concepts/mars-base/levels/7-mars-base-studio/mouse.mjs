// The studio's two routes in play.mjs are its proof of the hand: the sample route drags and clicks, looks at a second visit and keeps the base, and the careless route drops pieces in the wrong places and clicks twice.
//   node mouse.mjs --careful | --careless [--size WxH]      runs play.mjs with a wait of 3 seconds
if (!process.argv.includes('--careless')) process.argv.push('--short'); await import('./play.mjs');
