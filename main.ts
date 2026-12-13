// Your Game Character's One-Line Yelp Review of How You Play
// Gate (verified from the bounty rules): write one English line of
// 1-199 characters to /output/entry.txt. Judge compares pairwise on
// wit, character voice, specificity, and how well the joke lands.
//
// Candidate habits weighed:
// 1. Potion hoarding ("99 elixirs, died thirsty") — instantly readable,
//    but it is the most obvious gaming joke and likely crowded.
// 2. Respawning into the same trap — specific, yet the brief itself
//    suggests it, so many entries will share that exact scene.
// 3. Left AFK in a bush / tavern — good Yelp voice, weaker punchline.
// 4. Roll-spamming everywhere (walls, cliffs, conversations) because
//    walking is "too slow" — physical, character-voiced, fresh.
// 5. Pausing mid-boss-fight to change outfit for a screenshot, then
//    unpausing into a fireball — a concrete modern player ritual
//    (photo mode / fashion over survival) with a built-in reversal.
// Candidates 4 and 5 lead: both give the character a body that suffers
// the habit, which is where the voice lives. Draft 1 used the roll-spam
// line (159 chars, verified locally). On reflection candidate 5 wins
// pairwise: it has a full narrative arc in one line (pause to restyle,
// unpause into death, blame the lag) plus an explicit split star rating
// as the punchline, which is the most Yelp-shaped closer available.
// Roll-spam is a well-worn Souls joke; mid-boss photo-mode vanity is
// the fresher scene, so the final line goes with candidate 5.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★★☆☆☆ He paused mid-boss-fight to change my outfit for the screenshot, unpaused me straight into a fireball, then blamed the lag. Five stars for fashion, none for survival.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
