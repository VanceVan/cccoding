"""PDR figures. Plain technical line art: black lines, white fills, square
corners, serif labels."""
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Circle, Polygon, Arc, Ellipse
import numpy as np, os
from pugh import CRIT, ORDER, CONCEPTS, S, W, P1 as PUGH, WT, WT_PRACTICAL
from plan import ACT, ES, TF, T, CRIT as CPATH

OUT = os.path.dirname(os.path.abspath(__file__))
INK = "#000000"; RED = "#c0392b"; GREY = "#8a8a8a"; FILL = "#f2f2f2"
plt.rcParams.update({"font.family": "DejaVu Serif", "font.size": 8})


def L(ax, xs, ys, lw=1.0, c=INK, ls="-", z=3):
    ax.plot(xs, ys, c=c, lw=lw, ls=ls, zorder=z, solid_capstyle="round")


def arw(ax, x0, y0, x1, y1, lw=1.1, c=INK, ls="-", z=6):
    ax.annotate("", xy=(x1, y1), xytext=(x0, y0), zorder=z,
                arrowprops=dict(arrowstyle="-|>,head_width=0.16,head_length=0.38",
                                color=c, lw=lw, linestyle=ls, shrinkA=0, shrinkB=0))


def R(ax, x, y, w, h, fc="white", lw=1.0, ec=INK, ls="-", z=3):
    ax.add_patch(Rectangle((x, y), w, h, fc=fc, ec=ec, lw=lw, linestyle=ls, zorder=z))


def chair(ax, lw=1.0, gy=7.0, gx=(4, 60)):
    """Side view manual wheelchair with occupant, facing right."""
    L(ax, [gx[0], gx[1]], [gy, gy], lw=lw * 1.3)
    ax.add_patch(Circle((18, 17), 9.5, fc="none", ec=INK, lw=lw * 1.2, zorder=4))
    for th in np.linspace(0, np.pi, 6)[:-1]:
        L(ax, [18 - 8.2 * np.cos(th), 18 + 8.2 * np.cos(th)],
             [17 - 8.2 * np.sin(th), 17 + 8.2 * np.sin(th)], lw=lw * 0.45, c=GREY, z=3)
    ax.add_patch(Arc((18, 17), 14, 14, theta1=105, theta2=255, ec=INK, lw=lw * 1.7, zorder=6))
    ax.add_patch(Circle((31, 11), 4, fc="none", ec=INK, lw=lw, zorder=4))
    L(ax, [18, 31], [17, 15], lw=lw); L(ax, [31, 31], [15, 11], lw=lw)
    L(ax, [12, 29], [26, 26], lw=lw * 1.4)
    L(ax, [12, 9.5], [26, 40], lw=lw * 1.4)
    L(ax, [29, 33], [26, 15], lw=lw); L(ax, [33, 37], [15, 14], lw=lw * 1.3)
    L(ax, [14, 18], [27.5, 38], lw=lw * 1.3)
    ax.add_patch(Circle((19.5, 41.5), 3.6, fc="white", ec=INK, lw=lw * 1.1, zorder=5))
    L(ax, [18, 26], [38, 33], lw=lw * 1.15)
    return (26, 33)


# ====================================================== fig: Kano diagram
def fig_kano():
    fig, (ax, bx) = plt.subplots(1, 2, figsize=(9.4, 3.9),
                                 gridspec_kw={"width_ratios": [1.0, 1.25]})

    # ---- left: the three curves, category labels only
    XL, XR, YT = -60.0, 100.0, 92.0
    ax.set_xlim(XL - 14, XR + 104); ax.set_ylim(-YT - 26, YT + 14); ax.axis("off")

    def att(x):  return 88 * ((x - XL) / (XR - XL)) ** 3.0
    def must(x): return -88 * ((XR - x) / (XR - XL)) ** 3.0
    def one(x):  return 0.62 * x

    arw(ax, 0, -YT, 0, YT, lw=1.1); arw(ax, XL - 8, 0, XR + 10, 0, lw=1.1)
    ax.text(3.5, YT - 1, "Satisfied", fontsize=7.8, ha="left", va="top")
    ax.text(3.5, -YT + 1, "Dissatisfied", fontsize=7.8, ha="left", va="bottom")
    ax.text(XL * 0.1, -YT - 12, "Degree of achievement \u2192", fontsize=7.6,
            ha="left", va="center")

    xs = np.linspace(XL, XR, 300)
    for f in (att, one, must):
        ax.plot(xs, [f(x) for x in xs], c=INK, lw=1.4, zorder=4)
    ax.text(XR + 5, att(XR), "Attractive", fontsize=7.6, va="center")
    ax.text(XR + 5, one(XR), "One-dimensional", fontsize=7.6, va="center")
    ax.text(XR + 5, must(XR) - 7, "Must-be", fontsize=7.6, va="center")

    # ---- right: the needs, grouped
    bx.set_xlim(0, 100); bx.set_ylim(-12, 112); bx.axis("off")
    groups = [("MUST-BE  (expecters)",
               ["Does not reduce the chair's tipping angle (ISO 7176-1)",
                "Tool reaches a safe state when the hand leaves it",
                "Survives grit and wet; cleanable after use  ◆"]),
              ("ONE-DIMENSIONAL  (spokens)",
               ["Working envelope covered, ground to hedge height",
                "Transition time, work to propel  ◇",
                "Low purchase cost  ○"]),
              ("ATTRACTIVE  (exciters)",
               ["Fits the chair the user already owns",
                "One interface, several tool heads"])]
    y = 110.0
    for title, items in groups:
        h = 10.0 + 8.2 * len(items)
        R(bx, 0, y - h, 100, h, lw=1.0, fc="white")
        bx.text(3, y - 6.0, title, fontsize=7.5, va="center", zorder=5)
        for i, it in enumerate(items):
            bx.text(6, y - 14.6 - i * 8.2, "\u2013  " + it, fontsize=7.1,
                    va="center", zorder=5)
        y -= h + 3.0
    bx.text(0, -8.0, "Care-provider interview:  ◆ ranked essential   "
            "◇ important   ○ ranked lowest",
            fontsize=7.0, ha="left", va="center")

    fig.subplots_adjust(wspace=0.02)
    fig.savefig(f"{OUT}/fig3_kano.png", dpi=300, bbox_inches="tight", facecolor="white")
    plt.close(fig)


# ================================================ fig: concept flow diagram
def fig_flow():
    fig, ax = plt.subplots(figsize=(9.2, 3.5))
    ax.set_xlim(0, 196); ax.set_ylim(-9, 74); ax.axis("off")

    def box(x, y, w, h, t, fs=6.8, lw=1.0, ec=INK, fc="white"):
        R(ax, x, y, w, h, fc=fc, lw=lw, ec=ec)
        ax.text(x + w / 2, y + h / 2, t, ha="center", va="center", fontsize=fs,
                zorder=5, linespacing=1.35)

    cols = [6, 46, 90, 134, 176]
    ax.text(cols[0] + 15, 71, "Need", ha="center", fontsize=7.6)
    ax.text(cols[1] + 17, 71, "Functions", ha="center", fontsize=7.6)
    ax.text(cols[2] + 17, 71, "Directions", ha="center", fontsize=7.6)
    ax.text(cols[3] + 17, 71, "Concepts", ha="center", fontsize=7.6)
    ax.text(cols[4] + 8, 71, "Screened", ha="center", fontsize=7.6)

    box(cols[0], 28, 30, 18, "Work the yard\nindependently\nfrom the chair", fs=7.0)

    fns = ["React the\ntool load", "Position the tool\nin the envelope", "Transition\nwork ↔ propel"]
    for i, t in enumerate(fns):
        box(cols[1], 48 - i * 22, 34, 15, t)
        arw(ax, cols[0] + 30, 37, cols[1], 48 - i * 22 + 7.5, lw=0.8)

    dirs = ["A  Carry it\non the chair", "B  Route the force\nto the ground",
            "C  Reduce the\nforce at source"]
    for i, t in enumerate(dirs):
        box(cols[2], 48 - i * 22, 34, 15, t)
        for j in range(3):
            if (i, j) in ((0, 0), (0, 1), (1, 0), (1, 1), (2, 0), (2, 2)):
                L(ax, [cols[1] + 34, cols[2]], [48 - j * 22 + 7.5, 48 - i * 22 + 7.5],
                  lw=0.5, c=GREY, z=2)

    cs = ["1  Counterbalanced\nboom on the chair", "2  Ground-bearing\nmonopod rest",
          "3  Body-braced\nyoke and harness"]
    for i, t in enumerate(cs):
        box(cols[3], 48 - i * 22, 36, 15, t, lw=1.4 if i == 0 else 1.0)
        arw(ax, cols[2] + 34, 48 - i * 22 + 7.5, cols[3], 48 - i * 22 + 7.5, lw=0.8)

    box(cols[4], 28, 18, 18, "Pugh +\nweighted\nmatrix", fs=6.8, fc=FILL)
    for i in range(3):
        L(ax, [cols[3] + 36, cols[4]], [48 - i * 22 + 7.5, 37], lw=0.6, c=GREY, z=2)
    arw(ax, cols[4] + 4, 28, cols[4] + 4, 20, lw=1.0, c=RED)
    box(cols[4] - 7, 6, 22, 13, "Concept 1", fs=7.6, lw=1.4, ec=RED)

    ax.text(98, -7, "Functional decomposition drove the three directions; "
            "SCAMPER against each direction produced the concepts.",
            ha="center", fontsize=7.0)
    fig.savefig(f"{OUT}/fig4_flow.png", dpi=300, bbox_inches="tight", facecolor="white")
    plt.close(fig)



# =============================================== figs: the three concepts
def _frame(figsize=(5.0, 3.6)):
    fig, ax = plt.subplots(figsize=figsize)
    ax.set_xlim(-6, 76); ax.set_ylim(-14, 56); ax.set_aspect("equal"); ax.axis("off")
    return fig, ax


def _call(ax, tx, ty, px, py, t, ha="left"):
    ex = tx - 1.5 if ha == "left" else tx + 1.5
    L(ax, [ex, px], [ty, py], lw=0.55, c=GREY, z=2)
    ax.plot([px], [py], "o", ms=2.0, mfc=INK, mec=INK, zorder=7)
    ax.text(tx, ty, t, ha=ha, va="center", fontsize=6.0, zorder=8, linespacing=1.4)


def fig_c1():
    fig, ax = _frame()
    hand = chair(ax, lw=1.0, gy=7.0, gx=(-4, 60))
    # axle-plate clamp and boom pivot
    R(ax, 12.5, 21.5, 5.0, 5.0, fc=FILL, lw=1.1, z=6)
    ax.add_patch(Circle((15, 29), 1.6, fc="white", ec=INK, lw=1.0, zorder=7))
    L(ax, [15, 15], [26.5, 29], lw=1.6, z=6)
    # parallelogram boom
    L(ax, [15, 43], [29, 22], lw=2.0, z=6)
    L(ax, [15, 43], [32.5, 25.5], lw=1.1, z=6)
    L(ax, [15, 15], [29, 32.5], lw=1.0, z=6); L(ax, [43, 43], [22, 25.5], lw=1.0, z=6)
    # gas spring
    L(ax, [16.5, 29], [33.5, 26.5], lw=1.4, c=GREY, z=5)
    ax.add_patch(Circle((29, 26.5), 1.1, fc="white", ec=INK, lw=0.8, zorder=6))
    # tool
    L(ax, [43, 50], [23.5, 17], lw=1.7, z=6)
    ax.add_patch(Circle((51, 15.8), 3.2, fc=FILL, ec=INK, lw=1.1, zorder=7))
    L(ax, [hand[0], 34], [hand[1], 28.2], lw=1.1, z=5)
    # outrigger
    L(ax, [12, 1], [23, 9.5], lw=1.8, z=5)
    L(ax, [-2.5, 4.5], [8.6, 8.6], lw=2.0, z=5)
    arw(ax, 51, 15.8, 58, 22, lw=1.1, c=RED)
    _call(ax, 66, 46, 30, 28.5, "Parallelogram boom with a gas-spring\ncounterbalance: the arms only guide")
    _call(ax, 66, 32, 51, 15.8, "Tool at the boom end; reaction reacts\ninto the frame, not the arms")
    _call(ax, -5, 24, 12.3, 24, "Axle-plate\nclamp", ha="left")
    _call(ax, 4, -5, 1.0, 8.2, "Outrigger deploys with the boom\nand widens the rearward base",
          ha="left")
    fig.savefig(f"{OUT}/fig5_concept1.png", dpi=300, bbox_inches="tight", facecolor="white")
    plt.close(fig)


def fig_c2():
    fig, ax = _frame()
    hand = chair(ax, lw=1.0, gy=7.0, gx=(-4, 60))
    # telescoping pole
    L(ax, [44, 44], [7.4, 18], lw=2.2, z=5)
    L(ax, [44.6, 44.6], [18, 27], lw=1.5, z=5)
    for yy in (14, 20.5):
        L(ax, [42.4, 46.2], [yy, yy], lw=0.6, c=GREY, z=6)
    ax.add_patch(Polygon([(38, 7.4), (50, 7.4), (48, 9.6), (40, 9.6)], closed=True,
                         fc=FILL, ec=INK, lw=1.1, zorder=6))
    ax.add_patch(Circle((44.6, 27.8), 1.8, fc="white", ec=INK, lw=1.0, zorder=7))
    # tool on the ball joint
    L(ax, [44.6, 52], [27.8, 22], lw=1.7, z=6)
    ax.add_patch(Circle((53, 21), 3.2, fc=FILL, ec=INK, lw=1.1, zorder=7))
    L(ax, [hand[0], 42], [hand[1], 28], lw=1.1, z=5)
    # lanyard
    L(ax, [30, 44], [26, 20], lw=0.7, c=GREY, ls=(0, (3, 2)), z=4)
    arw(ax, 53, 21, 59, 27, lw=1.1, c=RED)
    arw(ax, 44.3, 16, 44.3, 10.6, lw=1.2)
    _call(ax, 66, 46, 44.6, 27.8, "Ball joint at the top; the tool\nswings, the pole takes the load")
    _call(ax, 66, 16, 44.3, 11.5, "Telescoping pole carries weight\nand reaction to the ground")
    _call(ax, 66, 2, 44, 8.5, "Wide foot: the weak point on\nsoft or sloping ground")
    # concept-level note: no leader, because any route to the lanyard would
    # cross either the chair (from the left) or the pole (from the right)
    ax.text(-5, 46, "Lanyard only:\nnothing attaches\nto the chair", fontsize=6.0,
            ha="left", va="center", zorder=8, linespacing=1.5)
    fig.savefig(f"{OUT}/fig6_concept2.png", dpi=300, bbox_inches="tight", facecolor="white")
    plt.close(fig)


def fig_c3():
    fig, ax = _frame()
    hand = chair(ax, lw=1.0, gy=7.0, gx=(-4, 60))
    # molded chest plate on the torso
    ax.add_patch(Polygon([(16, 29.5), (20, 31), (22, 37), (18, 35.8)],
                 closed=True, fc=FILL, ec=INK, lw=1.2, zorder=7))
    # straps back to the backrest posts
    for y0, y1 in ((30.0, 28.6), (36.2, 38.4)):
        L(ax, [16.2, 11.5], [y0, y1], lw=0.9, ls=(0, (3, 2)), z=6)
    # gimbal and arm to the tool
    ax.add_patch(Circle((21.4, 34.0), 1.5, fc="white", ec=INK, lw=1.0, zorder=8))
    L(ax, [21.4, 33], [34.0, 27.5], lw=1.8, z=6)
    ax.add_patch(Circle((34.6, 26.6), 3.0, fc=FILL, ec=INK, lw=1.1, zorder=7))
    L(ax, [hand[0], 30], [hand[1], 29], lw=1.1, z=5)
    arw(ax, 34.6, 26.6, 41, 32.5, lw=1.1, c=RED)
    arw(ax, 29, 29.5, 23, 33.2, lw=1.2, c=RED)
    _call(ax, 62, 48, 19.5, 33.5, "Molded chest plate, strapped\nto the backrest posts")
    _call(ax, 62, 36, 21.4, 34.0, "Gimbal routes the tool reaction\ninto the trunk")
    _call(ax, 62, 22, 34.6, 26.6, "Full freedom of reach: nothing\nstands between user and work")
    ax.text(-5, -5, "Sustained load over bony prominences:\n"
            "pressure-injury risk in exactly the population\nthis device is for",
            fontsize=6.4, color=RED, ha="left", va="center", linespacing=1.5)
    fig.savefig(f"{OUT}/fig7_concept3.png", dpi=300, bbox_inches="tight", facecolor="white")
    plt.close(fig)


# ================================================= fig: screening results
def fig_screen():
    fig, axes = plt.subplots(1, 3, figsize=(9.4, 3.1))
    keys = ["D", "1", "2", "3"]
    labs = ["Datum", "C1", "C2", "C3"]
    panels = [("Pugh net score\n(criteria counted, not weighed)",
               [0] + [PUGH[k][4] for k in "123"], None),
              ("Weighted total\n(interview priorities)",
               [WT[k] for k in keys], (0, 5)),
              ("Weighted, retireable\ncriteria removed",
               [WT_PRACTICAL[k] for k in keys], (0, 5))]
    for ax, (title, vals, ylim) in zip(axes, panels):
        top_ = max(vals)
        for i, v in enumerate(vals):
            ax.bar(i, v, width=0.6, fc=FILL if v < top_ - 1e-6 else "#f6d9d5",
                   ec=INK if v < top_ - 1e-6 else RED,
                   lw=1.0 if v < top_ - 1e-6 else 1.6, zorder=3)
            ax.text(i, v + (0.14 if (ylim or (0, 1))[1] > 3 else 0.12) * (1 if v >= 0 else -1),
                    (f"{v:.2f}" if ylim else f"{v:+d}".replace("-", "\u2212")), ha="center",
                    va="bottom" if v >= 0 else "top", fontsize=7.6, zorder=5)
        ax.set_xticks(range(len(labs))); ax.set_xticklabels(labs, fontsize=7.6)
        ax.set_title(title, fontsize=7.8, pad=7)
        if ylim: ax.set_ylim(*ylim)
        else:
            ax.set_ylim(-2.6, 3.2); ax.axhline(0, c=INK, lw=0.9)
        for sp in ("top", "right"): ax.spines[sp].set_visible(False)
        ax.spines["left"].set_linewidth(0.8); ax.spines["bottom"].set_linewidth(0.8)
        ax.tick_params(axis="y", labelsize=7.0, width=0.8)
        ax.grid(axis="y", lw=0.4, c="#dddddd", zorder=0)
    fig.subplots_adjust(wspace=0.3)
    fig.savefig(f"{OUT}/fig8_screening.png", dpi=300, bbox_inches="tight", facecolor="white")
    plt.close(fig)


# ============================================================ fig: Gantt
def fig_gantt():
    ks = sorted(ACT, key=lambda k: (ES[k], k))
    n = len(ks)
    fig, ax = plt.subplots(figsize=(9.2, 3.9))
    for i, k in enumerate(ks):
        y = n - i
        d = ACT[k][1]; crit = k in CPATH
        ax.barh(y, d, left=ES[k], height=0.56, zorder=3,
                fc="#f6d9d5" if crit else FILL, ec=RED if crit else INK,
                lw=1.5 if crit else 0.9)
        if TF[k]:
            ax.barh(y, TF[k], left=ES[k] + d, height=0.2, zorder=2,
                    fc="#e8e8e8", ec="#bbbbbb", lw=0.5)
        ax.text(-0.5, y, f"{k}  {ACT[k][0]}", ha="right", va="center", fontsize=7.0)
    ax.set_xlim(-0.4, T + 0.6); ax.set_ylim(0.3, n + 0.9)
    ax.set_yticks([]); ax.set_xticks(range(0, T + 1))
    ax.set_xticklabels([str(w) for w in range(0, T + 1)], fontsize=7.0)
    ax.set_xlabel("Spring semester week", fontsize=7.8)
    for sp in ("top", "right", "left"): ax.spines[sp].set_visible(False)
    ax.spines["bottom"].set_linewidth(0.8)
    ax.grid(axis="x", lw=0.4, c="#dddddd", zorder=0)
    ax.text(T + 0.4, n + 0.6, f"{T} weeks   |   red = critical path   |   "
            "gray tail = float", ha="right", fontsize=7.0)
    fig.savefig(f"{OUT}/fig9_gantt.png", dpi=300, bbox_inches="tight", facecolor="white")
    plt.close(fig)


# ======================================= fig: propel / work interlock states
def fig_interlock():
    fig, ax = plt.subplots(figsize=(9.2, 2.7))
    ax.set_xlim(0, 176); ax.set_ylim(-16, 48); ax.axis("off")
    BW = 40.0
    st = [(4, "PROPEL", "wheel locks off|tool de-energized|both hands free"),
          (68, "SET", "wheel locks on|tool armed|tool docked"),
          (132, "WORK", "wheel locks on|tool live|chair stationary")]
    st = [(x, n, sub.replace("|", chr(10))) for x, n, sub in st]
    for x, name, sub in st:
        R(ax, x, 6, BW, 26, lw=1.3)
        ax.text(x + BW / 2, 26, name, ha="center", fontsize=8.6, zorder=5)
        ax.text(x + BW / 2, 14.5, sub, ha="center", va="center", fontsize=6.4,
                zorder=5, linespacing=1.45)
    # arrows sit in the 24-unit gaps; labels are centred in the gap, clear of both boxes
    for x0, x1, t, y, up in ((44, 68, "set locks", 26, True),
                             (108, 132, "deploy", 26, True),
                             (132, 108, "dock", 13, False),
                             (68, 44, "release locks", 13, False)):
        arw(ax, x0, y, x1, y, lw=1.1)
        ax.text((x0 + x1) / 2, y + (4.0 if up else -5.4), t, ha="center", fontsize=6.4)
    ax.text(88, -11, "The tool cannot be energized unless the wheel locks are set. "
            "Design target: the whole PROPEL to WORK transition in under 2 s, "
            "one-handed, without looking down.", ha="center", fontsize=7.2)
    ax.text(172, 42, "no state allows|propelling with a live tool".replace("|", chr(10)),
            ha="right", fontsize=6.8, color=RED, linespacing=1.4)
    fig.savefig(f"{OUT}/fig10_interlock.png", dpi=300, bbox_inches="tight", facecolor="white")
    plt.close(fig)


def fig_sota():
    fig, (ax, bx) = plt.subplots(1, 2, figsize=(9.4, 3.2))
    for a in (ax, bx):
        a.set_xlim(-6, 70); a.set_ylim(-16, 54); a.set_aspect("equal"); a.axis("off")

    chair(ax, lw=1.0, gy=7.0, gx=(-4, 64))
    R(ax, 40, 7, 24, 17, fc=FILL, lw=1.2, z=5)
    for xx in np.arange(43, 64, 4.5):
        L(ax, [xx, xx], [24, 27.5], lw=0.8, c=GREY, z=6)
    L(ax, [26, 42], [33, 26], lw=1.3, z=6)
    ax.text(52, 2.0, "raised bed", ha="center", fontsize=7.0)
    ax.text(32, 48, "What exists", ha="center", fontsize=9.0)
    ax.text(32, -8, "Raise the bed, shorten the reach,\nlengthen the handle. All passive, all manual.",
            ha="center", va="center", fontsize=7.0, linespacing=1.5)

    hand = chair(bx, lw=1.0, gy=7.0, gx=(-4, 64))
    L(bx, [hand[0], 44], [hand[1], 22], lw=1.6, z=6)
    bx.add_patch(Circle((45.5, 20.8), 3.4, fc=FILL, ec=INK, lw=1.2, zorder=7))
    arw(bx, 45.5, 20.8, 54, 29, lw=1.5, c=RED)
    bx.add_patch(Arc((31, 7), 44, 44, theta1=22, theta2=56, ec=RED, lw=0.9,
                     ls=(0, (3, 2)), zorder=5))
    bx.text(32, 48, "What does not", ha="center", fontsize=9.0)
    bx.text(32, -8, "No prior art addresses a powered tool's reaction,\n"
            "or what it does to the chair's stability.",
            ha="center", va="center", fontsize=7.0, color=RED, linespacing=1.5)
    fig.subplots_adjust(wspace=0.04)
    fig.savefig(f"{OUT}/fig11_sota.png", dpi=300, bbox_inches="tight", facecolor="white")
    plt.close(fig)


# ============================================ fig: the stability requirement
def fig_stability():
    fig, ax = plt.subplots(figsize=(8.4, 3.1))
    ax.set_xlim(-14, 124); ax.set_ylim(-46, 52); ax.set_aspect("equal"); ax.axis("off")

    GY = 0.0
    L(ax, [-11, 54], [GY, GY], lw=1.4)
    for xx in np.arange(-8, 54, 6):
        L(ax, [xx, xx - 3.0], [GY, GY - 2.8], lw=0.5, c=GREY)

    REAR, CAST, OUTX = 18.0, 31.0, 2.0
    COM = (22.5, 30.0)
    chair(ax, lw=0.9, gy=GY, gx=(-11, 54))

    L(ax, [COM[0], COM[0]], [COM[1], GY], lw=0.8, ls=(0, (3, 2)), c=GREY, z=5)
    ax.add_patch(Circle(COM, 2.4, fc="white", ec=INK, lw=1.2, zorder=9))
    ax.add_patch(Circle(COM, 1.0, fc=INK, ec="none", zorder=10))
    ax.text(COM[0] + 4.0, COM[1] + 1.0, "center of mass", fontsize=6.8)

    # outrigger strut and its contact
    L(ax, [11.5, OUTX], [25.0, GY + 0.6], lw=1.8, c=RED, z=6)
    for x, c in ((REAR, INK), (CAST, INK), (OUTX, RED)):
        ax.add_patch(Circle((x, GY), 1.5, fc=c, ec="none", zorder=8))

    # base-of-support dimensions
    def dim(y, x0, x1, t, c=INK):
        L(ax, [x0, x0], [GY, y + 2.0], lw=0.5, c=GREY, ls=(0, (2, 2)), z=2)
        L(ax, [x1, x1], [GY, y + 2.0], lw=0.5, c=GREY, ls=(0, (2, 2)), z=2)
        arw(ax, x0 + 0.4, y, x1 - 0.4, y, lw=0.9, c=c)
        arw(ax, x1 - 0.4, y, x0 + 0.4, y, lw=0.9, c=c)
        ax.text((x0 + x1) / 2, y - 4.4, t, ha="center", fontsize=6.8, color=c)

    dim(-12, REAR, CAST, "base of support, bare chair")
    dim(-24, OUTX, CAST, "base of support, outrigger deployed", c=RED)

    ax.text(62, 44, "Rearward tipping angle", fontsize=8.8, ha="left")
    ax.text(62, 30, "\u03b8 = arctan( d \u2215 h )", fontsize=8.0, ha="left")
    ax.text(62, 15, "d  horizontal distance from the rearward\n"
            "    contact to the line of the center of mass\n"
            "h  height of the center of mass",
            fontsize=7.0, ha="left", va="center", linespacing=1.6)
    ax.text(62, -11, "The outrigger moves the rearward contact\n"
            "back, so d grows and \u03b8 grows with it: the\n"
            "device that adds the load also widens the\nbase that resists it.",
            fontsize=7.0, ha="left", va="center", linespacing=1.6)
    ax.text(-13, -41, "PDS requirement: \u03b8 deployed \u2265 \u03b8 bare, measured per "
            "ISO 7176-1. The standard supplies the method, not a threshold, so the "
            "user's own chair is the threshold.",
            fontsize=7.2, ha="left")
    fig.savefig(f"{OUT}/fig12_stability.png", dpi=300, bbox_inches="tight", facecolor="white")
    plt.close(fig)


# ======================================== fig: retireable vs fundamental
def fig_retire():
    fig, ax = plt.subplots(figsize=(9.0, 2.9))
    ax.set_xlim(0, 180); ax.set_ylim(-6, 60); ax.axis("off")

    def bx(x, y, w, h, t, fs=7.0, ec=INK, lw=1.0, fc="white"):
        R(ax, x, y, w, h, fc=fc, lw=lw, ec=ec)
        ax.text(x + w / 2, y + h / 2, t, ha="center", va="center", fontsize=fs,
                zorder=5, linespacing=1.4)

    ax.text(2, 54, "Concept 1 loses on:", fontsize=7.8)
    for i, t in enumerate(["Fits the user's\nown chair", "Stowed size", "Purchase cost"]):
        bx(2 + i * 27, 32, 24, 14, t)
    arw(ax, 80, 39, 92, 39, lw=1.1)
    bx(94, 30, 48, 18, "Mature patent art\nUS 4913393 · 6390426 · 11865054", fs=6.8, fc=FILL)
    arw(ax, 144, 39, 154, 39, lw=1.1)
    ax.text(157, 39, "RETIREABLE", fontsize=8.6, va="center", zorder=6)

    ax.text(2, 22, "Concept 2 loses on:", fontsize=7.8)
    bx(2, 0, 51, 14, "Foot on soft, sloping,\nunimproved ground", ec=RED, lw=1.3)
    arw(ax, 80, 7, 92, 7, lw=1.1)
    bx(94, -2, 48, 18, "That is the load path.\nNothing downstream of it survives.",
       fs=6.8, fc="#f6d9d5", ec=RED, lw=1.3)
    arw(ax, 144, 7, 154, 7, lw=1.1, c=RED)
    ax.text(157, 7, "FUNDAMENTAL", fontsize=8.6, va="center", color=RED, zorder=6)
    fig.savefig(f"{OUT}/fig13_retire.png", dpi=300, bbox_inches="tight", facecolor="white")
    plt.close(fig)


# =========================== ported from Module 10, restyled for this deck
def fig_problem():
    fig, ax = plt.subplots(figsize=(8.0, 4.0))
    ax.set_xlim(0, 214); ax.set_ylim(0, 98); ax.set_aspect("equal"); ax.axis("off")
    gx0, gx1, gy = 20, 134, 12
    L(ax, [gx0, gx1], [gy, gy], lw=1.4)
    for x in np.arange(gx0 + 3, gx1, 7):
        L(ax, [x, x - 3.5], [gy, gy - 3.4], lw=0.6, c=GREY)
    ax.add_patch(Circle((62, 28), 16, fc="none", ec=INK, lw=1.3, zorder=4))
    for th in np.linspace(0, np.pi, 7)[:-1]:
        L(ax, [62 - 14 * np.cos(th), 62 + 14 * np.cos(th)],
             [28 - 14 * np.sin(th), 28 + 14 * np.sin(th)], lw=0.5, c=GREY, z=3)
    ax.add_patch(Arc((62, 28), 25, 25, theta1=105, theta2=255, ec=INK, lw=2.0, zorder=6))
    ax.add_patch(Circle((97, 18), 6, fc="none", ec=INK, lw=1.1, zorder=4))
    L(ax, [62, 97], [28, 24], lw=1.1); L(ax, [97, 97], [24, 18], lw=1.1)
    L(ax, [52, 94], [44, 44], lw=1.6); L(ax, [52, 48], [44, 72], lw=1.6)
    L(ax, [94, 101], [44, 26], lw=1.1); L(ax, [101, 108], [26, 24], lw=1.4)
    L(ax, [55, 62], [46, 68], lw=1.5)
    ax.add_patch(Circle((64, 74), 6.2, fc="white", ec=INK, lw=1.2, zorder=5))
    L(ax, [62, 86], [68, 58], lw=1.3)
    L(ax, [86, 118], [58, 22], lw=1.8)
    ax.add_patch(Circle((119, 20.5), 4.6, fc=FILL, ec=INK, lw=1.2, zorder=5))
    arw(ax, 119, 20.5, 131, 33, lw=1.5, c=RED)
    ax.add_patch(Arc((97, 12), 54, 54, theta1=26, theta2=58, ec=RED, lw=1.0,
                     ls=(0, (3, 2)), zorder=5))
    arw(ax, 112.5, 32.5, 108, 36.5, lw=1.0, c=RED)
    ax.add_patch(Circle((97, 12), 1.8, fc=RED, ec="none", zorder=6))
    ax.add_patch(Arc((62, 68), 104, 104, theta1=-62, theta2=20, ec=INK, lw=0.9,
                     ls=(0, (4, 3)), zorder=2))

    def tag(ty, n, t, px, py, elbow):
        ax.text(146, ty, t, ha="left", va="center", fontsize=8.6, color=INK, zorder=8)
        ax.add_patch(Circle((140, ty), 3.4, fc=INK, ec="none", zorder=8))
        ax.text(140, ty, n, ha="center", va="center", fontsize=7.4, color="white", zorder=9)
        L(ax, [136.6, elbow, elbow, px], [ty, ty, py, py], lw=0.6, c=GREY, z=1)

    tag(80, "1", "Reaction force routes into the chair,|and tips it about the casters".replace("|", chr(10)), 122, 36, 133)
    tag(52, "2", "Working envelope: ground level|to hedge height, from a fixed seat".replace("|", chr(10)), 112, 86, 127)
    tag(24, "3", "Hands occupied: the user cannot|propel and work at the same time".replace("|", chr(10)), 52, 24, 130)
    ax.text(77, 3.0, "Manual wheelchair user operating a handheld powered yard tool "
            "on unimproved ground", ha="center", va="center", fontsize=8.0)
    fig.savefig(f"{OUT}/fig1_problem.png", dpi=300, bbox_inches="tight", facecolor="white")
    plt.close(fig)


def fig_task():
    fig, ax = plt.subplots(figsize=(7.8, 3.0))
    ax.set_xlim(0, 118); ax.set_ylim(0, 44); ax.set_aspect("equal"); ax.axis("off")
    TW, TH = 17.0, 6.2

    def task(x, y, t, hard=False, w=TW):
        R(ax, x - w / 2, y - TH / 2, w, TH, lw=1.5 if hard else 1.0, ec=RED if hard else INK)
        ax.text(x, y, t, ha="center", va="center", fontsize=6.3, zorder=4, linespacing=1.3)

    def dec(x, y, t):
        ax.add_patch(Polygon([(x - 10, y), (x, y + 5.0), (x + 10, y), (x, y - 5.0)],
                     closed=True, fc="white", ec=INK, lw=1.0, zorder=3))
        ax.text(x, y, t, ha="center", va="center", fontsize=6.1, zorder=4, linespacing=1.3)

    def oval(x, y, t):
        ax.add_patch(Ellipse((x, y), 12, 6, fc="white", ec=INK, lw=1.0, zorder=3))
        ax.text(x, y, t, ha="center", va="center", fontsize=6.3, zorder=4)

    NL = chr(10)
    R1, R2 = 34.0, 13.0
    oval(8, R1, "Start"); task(29, R1, "Propel over" + NL + "turf to the area", hard=True)
    dec(53, R1, "Ground" + NL + "firm?"); task(78, R1, "Set brakes and" + NL + "stabilize")
    task(102, R1, "Deploy tool" + NL + "from stow", hard=True)
    task(14, R2, "Position tool" + NL + "at work height")
    task(38, R2, "Operate against" + NL + "reaction force", hard=True)
    dec(62, R2, "Area" + NL + "done?"); task(86, R2, "Stow tool," + NL + "free the hands")
    oval(107, R2, "End")
    for a_, b_ in ((14.2, 20.2), (37.6, 42.8), (63.2, 69.4), (86.6, 93.4)):
        arw(ax, a_, R1, b_, R1, lw=0.9)
    ax.text(66.5, R1 + 2.6, "Yes", fontsize=6.1, ha="center")
    L(ax, [53, 53], [R1 - 5.0, 25.0], lw=0.8); L(ax, [53, 29], [25.0, 25.0], lw=0.8)
    arw(ax, 29, 25.0, 29, R1 - TH / 2, lw=0.9)
    ax.text(49.5, 27.0, "No", fontsize=6.1, ha="center")
    L(ax, [102, 102], [R1 - TH / 2, 24.0], lw=0.8); L(ax, [102, 14], [24.0, 24.0], lw=0.8)
    arw(ax, 14, 24.0, 14, R2 + TH / 2, lw=0.9)
    for a_, b_ in ((22.6, 29.2), (46.6, 51.8), (72.2, 77.2), (94.6, 100.8)):
        arw(ax, a_, R2, b_, R2, lw=0.9)
    ax.text(75.0, R2 + 2.6, "Yes", fontsize=6.1, ha="center")
    L(ax, [62, 62], [R2 - 5.0, 4.0], lw=0.8); L(ax, [62, 38], [4.0, 4.0], lw=0.8)
    arw(ax, 38, 4.0, 38, R2 - TH / 2, lw=0.9)
    ax.text(58.5, 6.2, "No", fontsize=6.1, ha="center")
    ax.text(117, 41, "red = difficult step", ha="right", fontsize=6.6, color=RED)
    fig.savefig(f"{OUT}/fig2_task.png", dpi=300, bbox_inches="tight", facecolor="white")
    plt.close(fig)


if __name__ == "__main__":
    fig_kano(); fig_flow(); fig_c1(); fig_c2(); fig_c3()
    fig_screen(); fig_gantt(); fig_interlock()
    fig_sota(); fig_stability(); fig_retire()
    fig_problem(); fig_task()
    print("all figures built")
