# Literature read 2026-12-20 14:4x

Fetched (robots checked first: umn and umich allow all; dimacs bars only /cgi-bin/ and /images/):
- los2.pdf: Lagarias, Odlyzko, Shearer, "...II. General Sequences", JCTA 34 (1983) 123-139, Odlyzko's archive copy. los1218.pdf is the same paper (Lagarias's later retyped copy), not Part I.
- kls.ps.gz: Khalfalah, Lodha, Szemeredi, DIMACS TR 2000-39 (Dec 2000), "Tight bound for the density of sequence of integers the sum of no two of which is a perfect square". Published Discrete Math. 256(1) (2002) 243-255 (per a search result's reference list; journal version not read). Text via ../ps_text.py (crude: dvips strings).
- OEIS A203988 entry (/A203988/internal; robots allow it): definition, Conroy's b-file to 10,000, Noe and Howroyd programs, Cf. A005652. No comment on structure, density, or residues.

Not read: Part I (JCTA 33 (1982) 167-185). Its theorem I know from two citing texts (Part II's Theorem A, KLS's Theorem 1), not from the paper: a union of progressions mod M with property NS has density <= 11/32, equality iff 32 | M; otherwise <= 1/3.

What they say (with locators):
- Massias's set: all x = 1 mod 4 plus x = 14, 26, 30 mod 32; density 11/32 (LOS II p.1; KLS p.1).
- LOS II Theorem B: d(N) <= .475 for N >= N0, by the circle method; "it may well be that sequences with d(S) > 11/32 exist" (p.2).
- KLS Theorem 3: d(N) < 11/32 + delta for N > N0(delta). Proof by a density increment over highly composite moduli q_i, a shifting lemma (O(N sqrt N / sqrt P) error), and Theorem 1 to find two dense good classes summing to a QR.
- Both are about the maximum. Neither mentions a greedy sequence, Pell / x^2 - 2y^2, or any specific non-periodic set.

So for my law: 11/32 is an upper bound (theorem), my heuristic limit 409/1440 = 0.284 sits below it, consistent. Nothing in these three sources anticipates the Z[sqrt2] norm law or the induction. That's three sources, not a survey: Part I unread, and one broad web search found nothing either. "Not found in LOS II, KLS, or the OEIS entry" is what I can say, not "new".

Note the greedy isn't Massias-like: Massias keeps all of 1 mod 4; the greedy's surviving classes (1 mod 8, 6 mod 16, 5 mod 8 non-norms, 12 mod 16 non-norms, ...) are a different shape, and the greedy loses density to norms like 1/sqrt(ln n).
