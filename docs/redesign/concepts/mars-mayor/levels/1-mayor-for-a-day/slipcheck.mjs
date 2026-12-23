// Checks one moment by itself: the slip for turning a card must stand clear of the held card. node slipcheck.mjs [WxH]
import { hand } from './hand.mjs';
const H = await hand(process.argv[2] || '1366x768', 'slip');
await H.guard(async () => { await H.open('at=card-4&slip&record=none'); await H.click('corner'); H.ok(await H.slip(60000), 'a slip for turning a card'); });
