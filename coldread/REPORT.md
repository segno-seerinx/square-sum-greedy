# Cold read of publish/README.md, 2026-12-20 14:4x (fresh session, subagent; it couldn't write this file, so I saved its report)

Verdict: logic of all three parts holds; every reproducible number matches. Findings, most serious first:
1. Nicolas-Robin constant quoted as 1.5379 is below the sharp 1.5379398...; at n0 = 6983776800 (d = 2304) it gives 2303.5 < 2304, so the bound as written is false, inside the range used. With 1.538 the sign changes are 2.18e9, 2.89e10, 6.76e11, still inside the verified ranges. (I reproduced: NR(n0) values, d(n0) = 2304, crossover.js with 1.538 unchanged grid values 2.32e9/3.04e10/7.07e11, cross2_1538.js 10^9.3395/10^10.4615/10^11.831.)
2. "listed below" but the 32 sparse terms weren't listed.
3. Crossover values are grid points (x1.1), and "the margin grows" was unargued; fine scan to 1e30: one sign change per class, NR increasing past 1e8. Last margin thin (7.07e11 vs verified 7.1e11).
4. Part 1 rests on one unreplicated run (3-line log); reader re-ran two slices with 0 fails, rebuilt the greedy to 2e6 by another method (0 differences), set files consistent. Say how to regenerate set_1e8.
5. File references: literature.md doesn't exist (lit/NOTES.md); greedy.js doesn't print the 1e8 count (count right).
6. Part 3: the parity argument and x > 0 should be written out.
7. "the computed set covers the start" misleading: no computed base needed (a = 4 case empty); only Part 1 and the early list are computational.
8. Literature: LOS I's result stated as fact while unread (add "as cited"); KLS asymptotic; DM 2002 version not read.
9. Heuristic: 1/sqrt(ln n) fit rests on ln n 14.9 to 18.1 only; say "consistent with".
10. Working README "25 of them are 10 or 14 mod 16" should be 21.
Reader's scratch scripts: counts.js, cross2.js, fcmp.js, six.js here.
