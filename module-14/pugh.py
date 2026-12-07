# -*- coding: utf-8 -*-
"""Concept screening for the PDR. Ratings, weights, Pugh signs and weighted
totals in one place so the slides cannot drift from the arithmetic.

Datum is current practice: long-reach manual tools used from the chair.
"""

CRIT = {
 "P1":  ("Stability margin on a grade", "Tipping angle measured per ISO 7176-1 with the system deployed, against the unmodified chair."),
 "P2":  ("Upper-limb load in use", "Share of tool weight and reaction torque carried by the arms rather than by structure."),
 "P3":  ("Working envelope coverage", "Fraction of the ground-to-hedge-height envelope reachable without repositioning the chair."),
 "P4":  ("Transition time, work to propel", "One-handed, no-look time to stow the tool and free both hands."),
 "P5":  ("Fits the user's existing chair", "Range of chair geometries accepted without modification to the chair."),
 "P6":  ("Transport and stowed size", "Whether it survives a car transfer and normal chair stowage."),
 "P7":  ("Safe state under fault", "Behaviour when the hand slips, the user is displaced, or power is lost."),
 "P8":  ("Durability on unimproved ground", "Tolerance of grit, moisture and impact over a service season."),
 "P9":  ("Cost to the user", "Purchase price delta against the manual long-reach tool set."),
 "P10": ("Trunk loading and pressure risk", "Sustained load applied over the trunk and bony prominences."),
}
ORDER = ["P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8", "P9", "P10"]

# importance ranking, most important first. Informed by the care-provider
# interview: safe unsupervised use and durability ranked essential, setup speed
# important, cost ranked lowest.
RANK = ["P1", "P7", "P10", "P2", "P8", "P3", "P5", "P4", "P6", "P9"]

CONCEPTS = {
 "D": "Datum: long-reach manual tools",
 "1": "Chair-mounted counterbalanced boom with deployable outrigger",
 "2": "Ground-bearing telescoping monopod tool rest",
 "3": "Body-braced yoke and harness",
}

#          P1 P2 P3 P4 P5 P6 P7 P8 P9 P10
S = {"D": [4, 2, 2, 4, 5, 4, 5, 4, 4, 4],
     "1": [5, 5, 5, 2, 1, 1, 4, 4, 1, 5],
     "2": [4, 4, 3, 4, 5, 5, 4, 3, 4, 5],
     "3": [3, 4, 4, 5, 5, 5, 3, 4, 4, 1]}

WINS = {c: len(RANK) - 1 - RANK.index(c) for c in ORDER}
RAW = {c: WINS[c] + 1 for c in ORDER}
TOT = sum(RAW.values())
W = {c: RAW[c] / TOT for c in ORDER}


def pugh(datum="D", concepts=("1", "2", "3")):
    out = {}
    for k in concepts:
        sg = [(1 if S[k][i] > S[datum][i] else -1 if S[k][i] < S[datum][i] else 0)
              for i in range(len(ORDER))]
        out[k] = (sg, sg.count(1), sg.count(0), sg.count(-1), sum(sg))
    return out


def weighted(keys=("D", "1", "2", "3"), skip=()):
    idx = [i for i, c in enumerate(ORDER) if c not in skip]
    tot = sum(RAW[ORDER[i]] for i in idx)
    return {k: sum(RAW[ORDER[i]] * S[k][i] for i in idx) / tot for k in keys}


P1 = pugh()
WT = weighted()
RANKED = sorted(WT, key=lambda k: -WT[k])
# sensitivity: weight cost and portability the way a consumer product would
WT_PRACTICAL = weighted(skip=("P5", "P6", "P9"))

if __name__ == "__main__":
    print("weights ", {c: round(W[c], 3) for c in ORDER}, "sum", round(sum(W.values()), 6))
    for k, v in P1.items():
        print("pugh", k, v[1], v[2], v[3], "net", v[4])
    print("weighted", {k: round(v, 3) for k, v in WT.items()})
    print("ranked  ", RANKED)
    print("no P5/P6/P9", {k: round(v, 3) for k, v in WT_PRACTICAL.items()})
