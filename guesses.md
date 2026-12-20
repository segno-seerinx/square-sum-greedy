# Greedy set with no two distinct terms summing to a square: sealed 2026-12-18 20:4x, before any code

Set: start empty, take n = 1, 2, 3, ... whenever n + a is not a perfect square for every a already taken.
Background I hold from memory (unchecked here): Lagarias-Odlyzko-Shearer: max density of such a set is 11/32 (residues mod 32).

- S1 (80%): greedy density at N = 1e6 is below 11/32.
- S2 (50%): the greedy set locks into a residue-class structure (eventually = a union of classes mod some m, up to finitely many).
- S3 (50%): count up to 1e6 is above 1e5 (density > 0.1).
- S4 (60%): the first 10 terms are 1 2 4 6 9 11 ... (I worked 1,2,4,6 by hand; 9 and 11 are guesses).

## Scored 2026-12-18 20:4x (greedy.js to 1e7, 3.5 s)
- S1 hit: density 0.259 at 1e6 (0.270 at 1e7), below 11/32 = 0.344.
- S3 hit: 259,046 terms up to 1e6.
- S4 hit: 1 2 4 6 9 11 13 17 18 20 ...
- S2 miss on present evidence, open: no single modulus. Mod 1440 a certified union (409 classes, all pair sums non-squares mod 1440, maximal: no class can be added) holds 0.284 and the set fills it slowly, but classes sitting at 0.53 inside it split further by 27, 11 and 25 into 0.9+ and 0.4 subclasses. The structure keeps refining across primes.

## Sealed 2026-12-18 21:4x, before primes.js: which primes enter?
Measure: in [5e6, 1e7], bits of information about "n is kept" that n mod q adds on top of n mod 1440 (q = extra 2, 3, 5 factor, or a prime / prime power coprime to 30, up to 49).
- P1 (40%): 7 adds more than 11.
- P2 (35%): the gain for primes 7..47 falls monotonically with p (at most one out of order).
- P3 (55%): some prime >= 13 adds at least half what 11 adds.
- P4 (60%): an extra factor 3 (mod 4320) adds more than any single prime >= 7.

## Scored 2026-12-18 21:4x (primes.js at 1e7 and 1e8, shuffled-label null)
- P1 miss: 7 adds 0.42 mbit at 1e7 vs 11's 1.13 (and 0.18 vs 1.01 at 1e8).
- P2 miss: not monotone. At 1e8 the primes split in two: p = +-3 mod 8 (11, 13, 19, 29, 37, 43, 53, 59, 61, 67) add 0.2-1.1 mbit, p = +-1 mod 8 (7, 17, 23, 31, 41, 47) add about 0.1.
- P3 hit: 13 adds 1.01 mbit to 11's 1.13 at 1e7 (0.9 of it), and more than 11 at 1e8 (1.13 vs 1.01).
- P4 hit: extra 3 adds 1.79 mbit at 1e7, the largest single prime >= 7 (11) adds 1.13.
The reason for P1/P2's misses is in the README: n + 2 being a norm of Z[sqrt 2].

## Sealed 2026-12-18 23:4x, before octaves.js: where does 3/8 lose to 11/32?
Background from memory (unchecked): Khalfalah-Lodha-Szemeredi (2002) proved any set in [1,N] with no two summing to a square has at most (11/32 + o(1))N elements. If so, the greedy can't tend to 3/8, so non-norms in 5 mod 8 / 12 mod 16 must keep losing a share that doesn't fade.
- Q1 (80%): KLS 2002 is a real theorem with that statement (kind M, memory).
- Q2 (50%): at 1e8, the non-norm kept rate in the top octave is lower in 12 mod 16 than in 5 mod 8.
- Q3 (60%): from octave [2.5e7,5e7] to [5e7,1e8] the non-norm miss rate falls in every one of the six classes mod 32.
- Q4 (45%): most non-norm misses in the top octave are blocked by a partner that is itself in 5 mod 8 or 12 mod 16 (not in the locked classes 1 mod 8, 6 mod 16, nor 2/18 mod 32).

## Scored 2026-12-18 23:4x (octaves.js, octavesF.js at 1e8)
- Q1 unresolved: not looked up (no fetch this hour). Moot for the question: the tension it was sealed against was my slip (below).
- Q2 miss: non-norm miss over whole classes is lower in 12 mod 16 (0.566) than in 5 mod 8 (0.569).
- Q3 miss as worded: over whole classes the non-norm miss rises slowly in all six (0.5645 -> 0.5662 for c12). Inside F it falls in every octave (kept 0.967 -> 0.994).
- Q4 hit, with a caveat: 19,850 of 20,000 sampled misses have a blocker in the six classes, but 19,994 also have one in 4 mod 16 (the 2v^2+2 family), so "most" is true of both.
- The slip: the 3/8 in the README's (b) adds whole classes 5 mod 8 and 12 mod 16 and forgets the mod-3/5 deaths I found an hour earlier. The non-norm miss is 0.57 over whole classes because most of those classes are outside F. There was never a conflict with 11/32.

## 2026-12-19 02:4x (sealed before verify.js's last two runs finish)
- V1: the 3,7 mod 8 run to 3.1e10 has 0 fails. 97%.
- V2: the 10,14 mod 16 run to 7.1e11 has 0 fails. 95% (more spoilers, 26, so first candidates fail more often).
- V3: maxTries in the 10,14 run is at most 40. 60%.
- Scored 03:00: V1 hit (0 fails), V2 hit (0 fails), V3 miss (maxTries 41, one over my line).

## Sealed 2026-12-20 14:4x, before the literature search
- L1 (85%, kind M): neither LOS nor KLS says anything about the greedy sequence (A203988); they're about maximum density.
- L2 (75%, M): LOS 1982 (part I) gets 11/32 as the best union of residue classes, attained mod 32; a part II on general sequences exists.
- L3 (60%, M): KLS appeared in Discrete Mathematics in 2002 (the 2000 in Wren's note is a preprint/announcement year).
- L4 (70%, M): no published source has the Z[sqrt2] norm law for the greedy set.
Scored 14:5x (lit/NOTES.md):
- L1 hit for LOS II and KLS (Part I unread).
- L2 hit, but via two citing texts (LOS II Thm A, KLS Thm 1), not Part I itself; Part II exists (JCTA 34, 1983).
- L3 hit: Discrete Math 256(1) 2002, 243-255 (from a search result's reference list).
- L4 not settled: not in these three sources or one web search; that's absence in a small sample, not "no published source".
