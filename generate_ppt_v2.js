const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "Group 13";
pres.title = "Political Corruption: A Moral Pollution - Kwame Gyekye";

const TERRACOTTA = "B85042";
const SAND = "E7E8D1";
const SAGE = "A7BEAE";
const DARK = "3A2A24";
const WHITE = "FFFFFF";
const OFFWHITE = "FCFAF7";
const GREEN = "4E7C6B";

const FONT = "Times New Roman";
const W = 13.33, H = 7.5;

function addPageNum(slide, n) {
  slide.addText(String(n), {
    x: W - 0.9, y: H - 0.55, w: 0.6, h: 0.35,
    fontFace: FONT, fontSize: 13, color: DARK, align: "right",
  });
}

function contentHeader(slide, kicker, title) {
  slide.background = { color: OFFWHITE };
  slide.addText(kicker, {
    x: 0.7, y: 0.4, w: 10.5, h: 0.4,
    fontFace: FONT, fontSize: 17, bold: true, color: TERRACOTTA, charSpacing: 2,
  });
  slide.addText(title, {
    x: 0.7, y: 0.8, w: 11.9, h: 0.95,
    fontFace: FONT, fontSize: 34, bold: true, color: DARK,
  });
  slide.addShape("rect", {
    x: 0.7, y: 1.72, w: 11.93, h: 0.03,
    fill: { color: SAGE }, line: { type: "none" },
  });
}

function noteBand(slide, text, opts = {}) {
  const y = opts.y || 6.55;
  slide.addShape("rect", {
    x: 0.7, y: y - 0.08, w: 0.05, h: opts.h || 0.75,
    fill: { color: SAGE }, line: { type: "none" },
  });
  slide.addText(text, {
    x: 0.95, y: y - 0.08, w: 11.6, h: opts.h || 0.75,
    fontFace: FONT, fontSize: 15, italic: true, color: "6B5A4E", valign: "top", lineSpacingMultiple: 1.15,
  });
}

// ============ SLIDE 1: TITLE ============
{
  const slide = pres.addSlide();
  slide.background = { color: DARK };
  slide.addShape("ellipse", { x: 9.6, y: -2.2, w: 6.5, h: 6.5, fill: { color: TERRACOTTA, transparency: 65 }, line: { type: "none" } });
  slide.addShape("ellipse", { x: -2.5, y: 4.5, w: 5.5, h: 5.5, fill: { color: SAGE, transparency: 75 }, line: { type: "none" } });

  slide.addText("GROUP 13", { x: 0.9, y: 0.7, w: 6, h: 0.5, fontFace: FONT, fontSize: 22, color: SAND, bold: true, charSpacing: 3 });
  slide.addText("Political Corruption: A Moral Pollution", {
    x: 0.9, y: 2.4, w: 11.5, h: 1.9, fontFace: FONT, fontSize: 50, bold: true, color: WHITE, valign: "top",
  });
  slide.addText("Kwame Gyekye", { x: 0.9, y: 4.3, w: 8, h: 0.6, fontFace: FONT, fontSize: 28, italic: true, color: SAND });
  slide.addShape("line", { x: 0.9, y: 5.1, w: 2.2, h: 0, line: { color: TERRACOTTA, width: 3 } });
  slide.addText("From: Tradition and Modernity, Chapter 7", { x: 0.9, y: 5.35, w: 9, h: 0.5, fontFace: FONT, fontSize: 20, color: OFFWHITE });
  slide.addText("PHIL 404: Philosophy and Contemporary African Experience", { x: 0.9, y: 5.85, w: 10, h: 0.5, fontFace: FONT, fontSize: 20, color: OFFWHITE });
}

// ============ SLIDE 2: ROADMAP / AGENDA ============
{
  const slide = pres.addSlide();
  contentHeader(slide, "OVERVIEW", "How This Chapter Unfolds");

  const stops = [
    { n: "1", t: "Introduction", d: "Why corruption needs a moral, not just institutional, lens" },
    { n: "2", t: "Defining Corruption", d: "What counts, and why it isn\u2019t \u201Cculture\u201D" },
    { n: "3", t: "Causes & Their Limits", d: "Testing the usual explanations" },
    { n: "4", t: "The Moral Argument", d: "Why we instinctively blame character" },
    { n: "5", t: "Moral Revolution", d: "Substantive vs. commitmental change" },
    { n: "6", t: "The Will", d: "Why knowing isn\u2019t the same as doing" },
    { n: "7", t: "Evaluation", d: "Strengths, limits, and our conclusion" },
  ];
  const colW = 5.6;
  stops.forEach((s, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.7 + col * (colW + 0.55);
    const y = 2.05 + row * 1.28;
    slide.addShape("ellipse", { x, y, w: 0.6, h: 0.6, fill: { color: TERRACOTTA }, line: { type: "none" } });
    slide.addText(s.n, { x, y, w: 0.6, h: 0.6, fontFace: FONT, fontSize: 18, bold: true, color: WHITE, align: "center", valign: "middle" });
    slide.addText(s.t, { x: x + 0.75, y: y - 0.08, w: colW - 0.75, h: 0.45, fontFace: FONT, fontSize: 19, bold: true, color: DARK });
    slide.addText(s.d, { x: x + 0.75, y: y + 0.35, w: colW - 0.75, h: 0.5, fontFace: FONT, fontSize: 14, italic: true, color: "6B5A4E" });
  });

  addPageNum(slide, 2);
}

// ============ SLIDE 3: INTRODUCTION ============
{
  const slide = pres.addSlide();
  contentHeader(slide, "INTRODUCTION", "Reframing Corruption as a Moral Problem");

  slide.addShape("ellipse", { x: 10.5, y: 2.15, w: 2.2, h: 2.2, fill: { color: TERRACOTTA, transparency: 15 }, line: { type: "none" } });
  slide.addText("?", { x: 10.5, y: 2.15, w: 2.2, h: 2.2, fontFace: FONT, fontSize: 62, bold: true, color: WHITE, align: "center", valign: "middle" });

  slide.addText(
    [
      { text: "Kwame Gyekye examines one of the most persistent problems in postcolonial African governance: ", options: { fontSize: 21, color: DARK } },
      { text: "political corruption.", options: { fontSize: 21, color: TERRACOTTA, bold: true } },
    ],
    { x: 0.7, y: 2.0, w: 9.3, h: 1.3, fontFace: FONT, valign: "top", lineSpacingMultiple: 1.2 }
  );

  const points = [
    "Most social scientists treat corruption as legal, economic, or institutional",
    "Gyekye argues it is fundamentally a moral problem",
    "Solution proposed: \u201Ccommitmental moral revolution\u201D",
  ];
  slide.addText(
    points.map((p, i) => ({ text: p, options: { bullet: { code: "25CF" }, color: DARK, breakLine: i < points.length - 1, paraSpaceAfter: 14 } })),
    { x: 0.7, y: 3.4, w: 9.3, h: 2.3, fontFace: FONT, fontSize: 20, valign: "top" }
  );

  noteBand(slide, "Quiet note: this reframing matters because it changes where we look for solutions \u2014 from courts and budgets to character and conscience.");
  addPageNum(slide, 3);
}

// ============ SLIDE 4: INTRO - THE CHAPTER'S PATH ============
{
  const slide = pres.addSlide();
  contentHeader(slide, "INTRODUCTION", "The Chapter\u2019s Path");

  const flow = ["Definition", "Traditional Roots", "Causal Critique", "Philosophical Solution"];
  const fw = 2.65;
  flow.forEach((f, i) => {
    const x = 0.7 + i * (fw + 0.25);
    slide.addShape("roundRect", { x, y: 2.6, w: fw, h: 1.3, rectRadius: 0.1, fill: { color: i % 2 === 0 ? SAND : SAGE }, line: { type: "none" } });
    slide.addText(f, { x, y: 2.6, w: fw, h: 1.3, fontFace: FONT, fontSize: 18, bold: true, color: DARK, align: "center", valign: "middle" });
    if (i < flow.length - 1) {
      slide.addText("\u2192", { x: x + fw, y: 2.6, w: 0.25, h: 1.3, fontFace: FONT, fontSize: 22, color: TERRACOTTA, align: "center", valign: "middle" });
    }
  });

  slide.addText(
    "Gyekye does not jump straight to a solution. He first establishes precisely what corruption is, checks whether it has any basis in tradition, tests the standard causal stories, and only then argues for his own remedy.",
    { x: 0.7, y: 4.3, w: 11.9, h: 1.4, fontFace: FONT, fontSize: 20, color: DARK, valign: "top", lineSpacingMultiple: 1.3 }
  );

  noteBand(slide, "Quiet note: this sequencing is itself an argument \u2014 by ruling out weaker explanations first, the moral diagnosis feels earned rather than assumed.");
  addPageNum(slide, 4);
}

// ============ SLIDE 5: DEFINITION ============
{
  const slide = pres.addSlide();
  contentHeader(slide, "DEFINING THE PROBLEM", "What Is Political Corruption?");

  slide.addText(
    "The illegal, unethical, and unauthorized exploitation of one\u2019s official position for personal gain.",
    { x: 0.7, y: 1.95, w: 11.9, h: 1.05, fontFace: FONT, fontSize: 26, italic: true, color: TERRACOTTA }
  );

  const forms = ["Bribery", "Graft", "Fraud", "Nepotism", "Kickbacks", "Favoritism", "Misappropriation"];
  forms.forEach((f, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    slide.addShape("roundRect", { x: 0.7 + col * 2.95, y: 3.2 + row * 0.9, w: 2.7, h: 0.7, rectRadius: 0.12, fill: { color: SAGE, transparency: 20 }, line: { color: SAGE, width: 1 } });
    slide.addText(f, { x: 0.7 + col * 2.95, y: 3.2 + row * 0.9, w: 2.7, h: 0.7, fontFace: FONT, fontSize: 17, bold: true, color: DARK, align: "center", valign: "middle" });
  });

  slide.addText(
    "In every case, the victim is the state and the public interest \u2014 resources meant for the common good are diverted for private benefit.",
    { x: 0.7, y: 5.35, w: 11.9, h: 1.0, fontFace: FONT, fontSize: 18, color: DARK, valign: "top", lineSpacingMultiple: 1.25 }
  );

  addPageNum(slide, 5);
}

// ============ SLIDE 6: WHY NOT "CULTURE" ============
{
  const slide = pres.addSlide();
  contentHeader(slide, "DEFINING THE PROBLEM", "Why Corruption Is Not \u201CCulture\u201D");

  slide.addText(
    [
      { text: "Key insight: ", options: { bold: true, color: TERRACOTTA } },
      { text: "corruption is invariably clandestine \u2014 no one boasts of it, no one advertises it.", options: { color: DARK } },
    ],
    { x: 0.7, y: 2.0, w: 11.9, h: 1.0, fontFace: FONT, fontSize: 22, valign: "top", lineSpacingMultiple: 1.25 }
  );

  slide.addShape("roundRect", { x: 0.7, y: 3.2, w: 5.6, h: 2.9, rectRadius: 0.1, fill: { color: SAND }, line: { type: "none" } });
  slide.addText("Culture Is\u2026", { x: 1.0, y: 3.45, w: 5.0, h: 0.5, fontFace: FONT, fontSize: 19, bold: true, color: TERRACOTTA });
  slide.addText(
    "Publicly shared, purposively created, and valued positively by a community.",
    { x: 1.0, y: 4.0, w: 5.0, h: 1.9, fontFace: FONT, fontSize: 17, color: DARK, valign: "top", lineSpacingMultiple: 1.25 }
  );

  slide.addShape("roundRect", { x: 6.9, y: 3.2, w: 5.7, h: 2.9, rectRadius: 0.1, fill: { color: TERRACOTTA }, line: { type: "none" } });
  slide.addText("Corruption Is\u2026", { x: 7.2, y: 3.45, w: 5.1, h: 0.5, fontFace: FONT, fontSize: 19, bold: true, color: SAND });
  slide.addText(
    "Hidden, individually self-serving, and condemned by the very people who practice it.",
    { x: 7.2, y: 4.0, w: 5.1, h: 1.9, fontFace: FONT, fontSize: 17, color: WHITE, valign: "top", lineSpacingMultiple: 1.25 }
  );

  noteBand(slide, "Quiet note: Gyekye\u2019s point is conceptual, not just moral \u2014 calling corruption \u201Ccultural\u201D misuses the word, since culture by definition carries shared, positive value.");
  addPageNum(slide, 6);
}

// ============ SLIDE 7: CAUSES - CONTRIBUTING CONDITIONS ============
{
  const slide = pres.addSlide();
  contentHeader(slide, "CAUSAL FACTORS", "Conditions That Contribute");

  const causes = [
    { t: "Weak political systems", d: "Poor checks and accountability structures" },
    { t: "Poor economic circumstances", d: "Scarcity increases pressure and temptation" },
    { t: "Inadequate legal frameworks", d: "Laws exist but enforcement is weak" },
    { t: "Extended family obligations", d: "Financial pressure to provide for relatives" },
    { t: "Gift-giving traditions", d: "Gifts to elders can shade into bribes" },
  ];
  causes.forEach((c, i) => {
    const y = 2.05 + i * 0.95;
    slide.addShape("ellipse", { x: 0.7, y: y + 0.05, w: 0.35, h: 0.35, fill: { color: SAGE }, line: { type: "none" } });
    slide.addText(c.t, { x: 1.25, y, w: 4.4, h: 0.9, fontFace: FONT, fontSize: 18, bold: true, color: DARK, valign: "middle" });
    slide.addText(c.d, { x: 5.85, y, w: 6.7, h: 0.9, fontFace: FONT, fontSize: 17, italic: true, color: "6B5A4E", valign: "middle" });
  });

  addPageNum(slide, 7);
}

// ============ SLIDE 8: CAUSES - WHY THEY FALL SHORT ============
{
  const slide = pres.addSlide();
  contentHeader(slide, "CAUSAL FACTORS", "Why These Explanations Fall Short");

  const limits = [
    "Wealthy nations with strong institutions still experience political corruption",
    "Officials with comfortable salaries still engage in graft",
    "Extended family and gift-giving traditions exist in many societies that still control corruption effectively",
  ];
  slide.addText(
    limits.map((c, i) => ({ text: c, options: { bullet: { code: "25CF" }, color: DARK, breakLine: i < limits.length - 1, paraSpaceAfter: 18 } })),
    { x: 0.7, y: 2.0, w: 11.9, h: 3.0, fontFace: FONT, fontSize: 21, valign: "top" }
  );

  slide.addShape("roundRect", { x: 0.7, y: 5.15, w: 11.9, h: 1.35, rectRadius: 0.1, fill: { color: TERRACOTTA }, line: { type: "none" } });
  slide.addText(
    "The real cause: the moral character of the public official \u2014 the willingness to subordinate personal greed to public duty.",
    { x: 1.0, y: 5.15, w: 11.3, h: 1.35, fontFace: FONT, fontSize: 19, bold: true, color: WHITE, valign: "middle" }
  );

  addPageNum(slide, 8);
}

// ============ SLIDE 9: MORAL PROBLEM - PUBLIC INSTINCT ============
{
  const slide = pres.addSlide();
  contentHeader(slide, "CENTRAL ARGUMENT", "Political Corruption as a Moral Problem");

  slide.addText(
    [
      { text: "When corruption is discovered, the public does not blame the system or the economy \u2014 ", options: { color: DARK } },
      { text: "they condemn the moral character of the official.", options: { color: TERRACOTTA, bold: true, italic: true } },
    ],
    { x: 0.7, y: 2.1, w: 11.9, h: 1.5, fontFace: FONT, fontSize: 24, valign: "top", lineSpacingMultiple: 1.25 }
  );

  slide.addText(
    "Gyekye treats this instinctive public reaction as philosophically significant \u2014 not a mistake to be corrected, but a signal pointing to the real nature of the problem.",
    { x: 0.7, y: 4.0, w: 11.9, h: 1.3, fontFace: FONT, fontSize: 19, italic: true, color: "6B5A4E", valign: "top", lineSpacingMultiple: 1.3 }
  );

  addPageNum(slide, 9);
}

// ============ SLIDE 10: MORAL PROBLEM - THE THREE STEPS ============
{
  const slide = pres.addSlide();
  contentHeader(slide, "CENTRAL ARGUMENT", "From Knowledge to Blame");

  const steps = [
    { n: "1", t: "The official who accepts a bribe knows it is wrong" },
    { n: "2", t: "The act is done clandestinely precisely because it violates known moral and legal rules" },
    { n: "3", t: "Therefore corruption is not ignorance of right and wrong \u2014 it is a failure to act on what one already knows" },
  ];
  steps.forEach((s, i) => {
    const y = 2.1 + i * 1.5;
    slide.addShape("ellipse", { x: 0.7, y, w: 0.85, h: 0.85, fill: { color: TERRACOTTA }, line: { type: "none" } });
    slide.addText(s.n, { x: 0.7, y, w: 0.85, h: 0.85, fontFace: FONT, fontSize: 24, bold: true, color: WHITE, align: "center", valign: "middle" });
    slide.addText(s.t, { x: 1.75, y: y - 0.05, w: 10.8, h: 0.95, fontFace: FONT, fontSize: 20, color: DARK, valign: "middle" });
  });

  addPageNum(slide, 10);
}

// ============ SLIDE 11: TWO KINDS OF MORAL REVOLUTION - OVERVIEW ============
{
  const slide = pres.addSlide();
  contentHeader(slide, "GYEKYE\u2019S SOLUTION", "Two Kinds of Moral Revolution");

  slide.addShape("roundRect", { x: 0.7, y: 2.05, w: 5.75, h: 4.55, rectRadius: 0.12, fill: { color: SAND }, line: { color: SAGE, width: 1 } });
  slide.addText("SUBSTANTIVE", { x: 1.05, y: 2.35, w: 5, h: 0.4, fontFace: FONT, fontSize: 17, bold: true, color: TERRACOTTA, charSpacing: 2 });
  slide.addText("Moral Revolution", { x: 1.05, y: 2.78, w: 5.1, h: 0.6, fontFace: FONT, fontSize: 24, bold: true, color: DARK });
  slide.addText(
    "Fundamental change in the moral beliefs and values of a society \u2014 replacing one moral paradigm with another.",
    { x: 1.05, y: 3.5, w: 5.1, h: 1.4, fontFace: FONT, fontSize: 17, color: DARK, valign: "top", lineSpacingMultiple: 1.25 }
  );
  slide.addText(
    [
      { text: "Example: ", options: { bold: true, color: TERRACOTTA } },
      { text: "Jesus and Muhammad, who introduced radically new moral frameworks overturning existing ones.", options: { color: DARK, italic: true } },
    ],
    { x: 1.05, y: 5.05, w: 5.1, h: 1.3, fontFace: FONT, fontSize: 16, valign: "top", lineSpacingMultiple: 1.2 }
  );

  slide.addShape("roundRect", { x: 6.85, y: 2.05, w: 5.75, h: 4.55, rectRadius: 0.12, fill: { color: TERRACOTTA }, line: { type: "none" } });
  slide.addText("COMMITMENTAL", { x: 7.2, y: 2.35, w: 5, h: 0.4, fontFace: FONT, fontSize: 17, bold: true, color: SAND, charSpacing: 2 });
  slide.addText("Moral Revolution", { x: 7.2, y: 2.78, w: 5.1, h: 0.6, fontFace: FONT, fontSize: 24, bold: true, color: WHITE });
  slide.addText(
    "Not a change in moral beliefs, but a change in practical commitment to rules already accepted.",
    { x: 7.2, y: 3.5, w: 5.1, h: 1.4, fontFace: FONT, fontSize: 17, color: WHITE, valign: "top", lineSpacingMultiple: 1.25 }
  );
  slide.addText(
    [
      { text: "This is what Africa needs: ", options: { bold: true, color: SAND } },
      { text: "most officials already know bribery and nepotism are wrong \u2014 the will to act on it is missing.", options: { color: WHITE } },
    ],
    { x: 7.2, y: 5.05, w: 5.1, h: 1.4, fontFace: FONT, fontSize: 16, valign: "top", lineSpacingMultiple: 1.2 }
  );

  addPageNum(slide, 11);
}

// ============ SLIDE 12: WHY COMMITMENTAL, NOT SUBSTANTIVE ============
{
  const slide = pres.addSlide();
  contentHeader(slide, "GYEKYE\u2019S SOLUTION", "Why Commitmental, Not Substantive?");

  slide.addText(
    "Substantive revolution may sometimes be necessary elsewhere \u2014 but it is not what Africa\u2019s corruption problem primarily requires.",
    { x: 0.7, y: 2.0, w: 11.9, h: 1.1, fontFace: FONT, fontSize: 22, color: DARK, valign: "top", lineSpacingMultiple: 1.25 }
  );

  slide.addText(
    "The problem, Gyekye insists, is not that officials hold the wrong values. Most already accept that bribery, nepotism, and misappropriation are wrong. What is missing is the practical follow-through \u2014 the steady, lived commitment to act on values already held.",
    { x: 0.7, y: 3.3, w: 11.9, h: 1.8, fontFace: FONT, fontSize: 19, color: DARK, valign: "top", lineSpacingMultiple: 1.3 }
  );

  noteBand(slide, "Quiet note: this is why Gyekye is optimistic \u2014 the moral resources already exist in society; the task is strengthening commitment, not inventing new values.", { y: 5.6, h: 1.0 });
  addPageNum(slide, 12);
}

// ============ SLIDE 13: AKRASIA ============
{
  const slide = pres.addSlide();
  contentHeader(slide, "PHILOSOPHICAL FOUNDATION", "Akrasia \u2014 Knowing Without Doing");

  slide.addShape("ellipse", { x: -1.5, y: 4.8, w: 4, h: 4, fill: { color: SAGE, transparency: 70 }, line: { type: "none" } });

  slide.addText("Akrasia", { x: 0.7, y: 2.0, w: 6, h: 0.75, fontFace: FONT, fontSize: 34, bold: true, italic: true, color: TERRACOTTA });
  slide.addText(
    "The ancient Greek problem of knowing the right thing to do \u2014 and yet doing the wrong thing anyway.",
    { x: 0.7, y: 2.85, w: 11.5, h: 1.1, fontFace: FONT, fontSize: 22, color: DARK, valign: "top", lineSpacingMultiple: 1.3 }
  );

  slide.addShape("roundRect", { x: 0.7, y: 4.2, w: 11.9, h: 2.1, rectRadius: 0.1, fill: { color: SAND }, line: { type: "none" } });
  slide.addText(
    [
      { text: "Gyekye\u2019s use: ", options: { bold: true, color: TERRACOTTA } },
      { text: "the corrupt official is a modern case of akrasia \u2014 someone who knows the rule, affirms the rule, and breaks it anyway when temptation and opportunity meet.", options: { color: DARK } },
    ],
    { x: 1.0, y: 4.45, w: 11.3, h: 1.6, fontFace: FONT, fontSize: 19, valign: "top", lineSpacingMultiple: 1.3 }
  );

  addPageNum(slide, 13);
}

// ============ SLIDE 14: SOCRATES WAS WRONG ============
{
  const slide = pres.addSlide();
  contentHeader(slide, "PHILOSOPHICAL FOUNDATION", "Socrates Was Wrong");

  slide.addText(
    "Socrates believed that knowledge guarantees virtue \u2014 that no one knowingly does wrong.",
    { x: 0.7, y: 2.0, w: 11.9, h: 1.0, fontFace: FONT, fontSize: 22, italic: true, color: "6B5A4E", valign: "top", lineSpacingMultiple: 1.25 }
  );

  slide.addShape("roundRect", { x: 0.7, y: 3.15, w: 11.9, h: 2.0, rectRadius: 0.1, fill: { color: TERRACOTTA }, line: { type: "none" } });
  slide.addText(
    "Human experience consistently shows otherwise: people know the good and still choose evil. Moral knowledge alone is insufficient to guarantee moral action.",
    { x: 1.0, y: 3.15, w: 11.3, h: 2.0, fontFace: FONT, fontSize: 21, bold: true, color: WHITE, valign: "middle", lineSpacingMultiple: 1.3 }
  );

  slide.addText(
    "The missing factor, for Gyekye, is the will \u2014 not a mysterious metaphysical faculty, but a practical, trainable capacity.",
    { x: 0.7, y: 5.5, w: 11.9, h: 1.0, fontFace: FONT, fontSize: 19, color: DARK, valign: "top", lineSpacingMultiple: 1.25 }
  );

  addPageNum(slide, 14);
}

// ============ SLIDE 15: THE ROLE OF THE WILL ============
{
  const slide = pres.addSlide();
  contentHeader(slide, "PHILOSOPHICAL FOUNDATION", "The Role of the Will");

  slide.addText("What\u2019s Missing: The Will", { x: 0.7, y: 2.0, w: 8, h: 0.6, fontFace: FONT, fontSize: 24, bold: true, color: DARK });
  const willPoints = [
    "Not a metaphysical entity, but a practical capacity",
    "Self-mastery and overcoming temptation",
    "Officials and citizens must strengthen this will",
    "Genuine personal integrity \u2014 not merely knowing the rules",
  ];
  slide.addText(
    willPoints.map((p, i) => ({ text: p, options: { bullet: { code: "25CF" }, color: DARK, breakLine: i < willPoints.length - 1, paraSpaceAfter: 18 } })),
    { x: 0.7, y: 2.75, w: 11.5, h: 3.4, fontFace: FONT, fontSize: 21, valign: "top" }
  );

  noteBand(slide, "Quiet note: framing the will as trainable \u2014 like a muscle \u2014 is what makes commitmental revolution a practical project rather than wishful thinking.", { y: 6.4, h: 0.9 });
  addPageNum(slide, 15);
}

// ============ SLIDE 16: STRENGTHS ============
{
  const slide = pres.addSlide();
  contentHeader(slide, "EVALUATION", "Strengths of Gyekye\u2019s Argument");

  const strengths = [
    { t: "Honest about limits", d: "Institutional fixes alone will not eradicate corruption" },
    { t: "Empirically supported", d: "Anti-corruption commissions have repeatedly failed to produce lasting results" },
    { t: "Genuinely original", d: "Bridges the gap between moral knowledge and moral action" },
  ];
  strengths.forEach((s, i) => {
    const y = 2.1 + i * 1.55;
    slide.addShape("ellipse", { x: 0.7, y, w: 0.55, h: 0.55, fill: { color: GREEN }, line: { type: "none" } });
    slide.addText("\u2713", { x: 0.7, y, w: 0.55, h: 0.55, fontFace: FONT, fontSize: 20, bold: true, color: WHITE, align: "center", valign: "middle" });
    slide.addText(s.t, { x: 1.5, y: y - 0.08, w: 4.8, h: 0.6, fontFace: FONT, fontSize: 20, bold: true, color: DARK });
    slide.addText(s.d, { x: 1.5, y: y + 0.42, w: 10.5, h: 0.8, fontFace: FONT, fontSize: 18, italic: true, color: "6B5A4E" });
  });

  addPageNum(slide, 16);
}

// ============ SLIDE 17: LIMITATIONS ============
{
  const slide = pres.addSlide();
  contentHeader(slide, "EVALUATION", "Limitations Worth Noting");

  const limits = [
    { t: "Underestimates structural constraints", d: "Poverty, systemic inequality, and institutional weakness do not simply evaporate through willpower" },
    { t: "Thin on practical cultivation", d: "Says relatively little about how societies actually produce officials of strong moral will, when incentives point the other way" },
  ];
  limits.forEach((s, i) => {
    const y = 2.1 + i * 2.0;
    slide.addShape("ellipse", { x: 0.7, y, w: 0.55, h: 0.55, fill: { color: TERRACOTTA }, line: { type: "none" } });
    slide.addText("!", { x: 0.7, y, w: 0.55, h: 0.55, fontFace: FONT, fontSize: 20, bold: true, color: WHITE, align: "center", valign: "middle" });
    slide.addText(s.t, { x: 1.5, y: y - 0.08, w: 10.5, h: 0.6, fontFace: FONT, fontSize: 20, bold: true, color: DARK });
    slide.addText(s.d, { x: 1.5, y: y + 0.45, w: 10.5, h: 1.2, fontFace: FONT, fontSize: 18, italic: true, color: "6B5A4E", valign: "top", lineSpacingMultiple: 1.25 });
  });

  addPageNum(slide, 17);
}

// ============ SLIDE 18: CONCLUSION ============
{
  const slide = pres.addSlide();
  slide.background = { color: DARK };
  slide.addShape("ellipse", { x: -2, y: -2.5, w: 6, h: 6, fill: { color: TERRACOTTA, transparency: 65 }, line: { type: "none" } });
  slide.addShape("ellipse", { x: 9.8, y: 4, w: 5, h: 5, fill: { color: SAGE, transparency: 75 }, line: { type: "none" } });

  slide.addText("CONCLUSION", { x: 0.9, y: 0.75, w: 6, h: 0.5, fontFace: FONT, fontSize: 19, bold: true, color: SAND, charSpacing: 3 });
  slide.addText(
    "Anti-corruption efforts must take moral character seriously \u2014 not as a supplement to institutional reform, but as its very foundation.",
    { x: 0.9, y: 1.55, w: 11.5, h: 2.1, fontFace: FONT, fontSize: 32, bold: true, color: WHITE, valign: "top", lineSpacingMultiple: 1.25 }
  );
  slide.addShape("line", { x: 0.9, y: 3.9, w: 2.2, h: 0, line: { color: TERRACOTTA, width: 3 } });
  slide.addText(
    "Without honest, strong-willed, and morally committed public officials, no legal or political framework can succeed.",
    { x: 0.9, y: 4.2, w: 10.8, h: 1.5, fontFace: FONT, fontSize: 22, italic: true, color: OFFWHITE, valign: "top", lineSpacingMultiple: 1.3 }
  );
  slide.addText("Group 13 \u2014 PHIL 404", { x: 0.9, y: 6.8, w: 6, h: 0.4, fontFace: FONT, fontSize: 15, color: SAND });
}

pres.writeFile({ fileName: "Gyekye_Moral_Pollution_Group13.pptx" }).then(() => {
  console.log("done");
});
