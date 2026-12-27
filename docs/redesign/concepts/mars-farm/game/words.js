// ["W111","W112","W113","W114","W115","W116","W117","W118","W119","W120","W121","W122","W123","W124","W125","W126","W127","W128","N18","N19","N40","N41"]
// Made by ../shared/words.mjs from ../../WORDS-WRITTEN.md. Do not change a sentence here.
export const WD = {
  "W111": "You have planted the first seedlings. Click the “Greenhouse Tuner” sign next.",
  "W112": "Your tomatoes and lettuces are growing in their racks. The next sign is “Biggest Tomato Challenge”.",
  "W113": "The giant tomato is here in the dome, with your card on the Score Frame. The next sign is “Shortcut Spotter”.",
  "W114": "Your tags are hanging where you put them. The next sign is “Reward Remix”.",
  "W115": "Your rule is hanging on the Score Frame. The next sign is “Harvest Trial”.",
  "W116": "The racks and the pantry show your harvest trial. The next sign is “The Storm Season”.",
  "W117": "The storm is over and your mission is complete. The Studio dome is open now.",
  "W118": "Your garden is in the Studio dome. The next sign is “After Supper”.",
  "W119": "You have done every part of Mars Farm. You can play any of them again.",
  "W120": "Welcome back. Click the sign with the moving edge to carry on.",
  "W121": "First finish “Welcome to the Dome”, and then you can open “Greenhouse Tuner”.",
  "W122": "First finish “Greenhouse Tuner”, and then you can open “Biggest Tomato Challenge”.",
  "W123": "First finish “Biggest Tomato Challenge”, and then you can open “Shortcut Spotter”.",
  "W124": "First finish “Shortcut Spotter”, and then you can open “Reward Remix”.",
  "W125": "First finish “Reward Remix”, and then you can open “Harvest Trial”.",
  "W126": "First finish “Harvest Trial”, and then you can open “The Storm Season”.",
  "W127": "First finish “The Storm Season”, and then you can open “Mars Greenhouse Studio”.",
  "W128": "First finish “The Storm Season”, and then you can open “After Supper”.",
  "N18": "Shortcut",
  "N19": "Reward hacking",
  "N40": "The Storm Season",
  "N41": {
    "opening": "Welcome to the Dome",
    "closing": "After Supper"
  }
};
export const NAMES = {"N1":"Water","N2":"Light","N3":"Heat","N4":"Feed","N5":"Plenty of food","N6":"Good to eat","N7":"Water left in the greenhouse tank","N8":"Healthy plants","N9":"Biggest tomato","N10":"Tallest plant","N11":"Fastest harvest","N12":"Least water used","N13":"Water left in the greenhouse tank","N14":"Water left for everyone","N15":"Plates filled for everyone","N16":"Healthy plants"};
export const fill = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : `{${k}}`));
