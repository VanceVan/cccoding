# -*- coding: utf-8 -*-
"""Spring semester schedule for the selected concept, with the critical path
computed rather than drawn by eye. Same solver as the Module 11 CPM work."""

ACT = {
 "A": ("Finalise PDS and requirements",            1, []),
 "B": ("Chair-geometry fit survey",                2, ["A"]),
 "C": ("Boom and counterbalance detail design",    2, ["A"]),
 "D": ("Clamp interface detail design",            2, ["B"]),
 "E": ("Stability model and ISO 7176-1 test plan", 2, ["A"]),
 "F": ("Procure long-lead parts",                  2, ["C", "D"]),
 "G": ("Fabricate boom assembly",                  2, ["F"]),
 "H": ("Fabricate clamp and outrigger",            1, ["F"]),
 "I": ("Assemble, bench check, interlock",         1, ["G", "H"]),
 "J": ("Stability testing per ISO 7176-1",         2, ["I", "E"]),
 "K": ("Transition-time usability trial",          1, ["I"]),
 "L": ("Iterate and rework",                       2, ["J", "K"]),
 "M": ("Final report and demonstration",           1, ["L"]),
}


def solve(act):
    ES, EF = {}, {}
    for k in act:
        def ef(x):
            if x in EF: return EF[x]
            d, pre = act[x][1], act[x][2]
            ES[x] = max([ef(p) for p in pre], default=0)
            EF[x] = ES[x] + d
            return EF[x]
        ef(k)
    T = max(EF.values())
    succ = {k: [j for j in act if k in act[j][2]] for k in act}
    LF, LS = {}, {}
    def ls(x):
        if x in LS: return LS[x]
        LF[x] = min([ls(s) for s in succ[x]], default=T)
        LS[x] = LF[x] - act[x][1]
        return LS[x]
    for k in act: ls(k)
    TF = {k: LS[k] - ES[k] for k in act}
    crit = [k for k in act if TF[k] == 0]
    return ES, EF, LS, LF, TF, T, crit


ES, EF, LS, LF, TF, T, CRIT = solve(ACT)

if __name__ == "__main__":
    for k in ACT:
        print(f"{k}  ES{ES[k]:>3} EF{EF[k]:>3} LS{LS[k]:>3} TF{TF[k]:>3} "
              f"{'CRITICAL' if TF[k] == 0 else ''}  {ACT[k][0]}")
    print("duration", T, "weeks")
    print("critical path", " -> ".join(sorted(CRIT, key=lambda k: ES[k])))
