const PptxGenJS = require("pptxgenjs");

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE";
pptx.author = "Group 13";
pptx.title = "Political Corruption: A Moral Pollution - Kwame Gyekye";

// Color scheme
const COLORS = {
  primary: "1B3A5C",
  secondary: "2C5F8A",
  accent: "D4A843",
  text: "333333",
  light: "F5F5F5",
  white: "FFFFFF",
};

// Helper to add slide number
function addSlideNumber(slide, num) {
  slide.addText(`${num}`, {
    x: 12.3,
    y: 6.8,
    w: 1,
    h: 0.4,
    fontSize: 10,
    color: "999999",
    align: "right",
  });
}

// Helper for section header slides
function addSectionSlide(title, subtitle, slideNum) {
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.primary };
  slide.addText(title, {
    x: 0.8,
    y: 2.0,
    w: 11.5,
    h: 1.5,
    fontSize: 36,
    bold: true,
    color: COLORS.white,
    fontFace: "Calibri",
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.8,
      y: 3.5,
      w: 11.5,
      h: 1.0,
      fontSize: 20,
      color: COLORS.accent,
      fontFace: "Calibri",
    });
  }
  addSlideNumber(slide, slideNum);
  return slide;
}

// Helper for content slides
function addContentSlide(title, bullets, slideNum, extraText) {
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.white };

  // Title bar
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 1.2,
    fill: { color: COLORS.primary },
  });
  slide.addText(title, {
    x: 0.5,
    y: 0.15,
    w: 12.3,
    h: 0.9,
    fontSize: 28,
    bold: true,
    color: COLORS.white,
    fontFace: "Calibri",
  });

  // Bullet content
  const bulletTexts = bullets.map((b) => ({
    text: b,
    options: {
      bullet: { code: "2022" },
      fontSize: 18,
      color: COLORS.text,
      fontFace: "Calibri",
      breakType: "none",
      paraSpaceAfter: 10,
      lineSpacingMultiple: 1.3,
    },
  }));

  slide.addText(bulletTexts, {
    x: 0.6,
    y: 1.5,
    w: 12.0,
    h: extraText ? 3.5 : 5.0,
    valign: "top",
    paraSpaceAfter: 8,
  });

  // Extra text at bottom (for definitions, notes, etc.)
  if (extraText) {
    slide.addShape(pptx.shapes.RECTANGLE, {
      x: 0.6,
      y: 5.2,
      w: 12.0,
      h: 1.5,
      fill: { color: COLORS.light },
      rectRadius: 0.1,
    });
    slide.addText(extraText, {
      x: 0.8,
      y: 5.3,
      w: 11.6,
      h: 1.3,
      fontSize: 16,
      italic: true,
      color: COLORS.secondary,
      fontFace: "Calibri",
      lineSpacingMultiple: 1.2,
    });
  }

  addSlideNumber(slide, slideNum);
  return slide;
}

// ============ SLIDES ============

// Slide 1: Title
const slide1 = pptx.addSlide();
slide1.background = { color: COLORS.primary };
slide1.addText("PHIL 404", {
  x: 0.8,
  y: 1.0,
  w: 11.5,
  h: 0.8,
  fontSize: 24,
  color: COLORS.accent,
  fontFace: "Calibri",
  bold: true,
});
slide1.addText("Philosophy and Contemporary\nAfrican Experience", {
  x: 0.8,
  y: 1.8,
  w: 11.5,
  h: 1.5,
  fontSize: 28,
  color: COLORS.white,
  fontFace: "Calibri",
});
slide1.addShape(pptx.shapes.RECTANGLE, {
  x: 0.8,
  y: 3.5,
  w: 4,
  h: 0.05,
  fill: { color: COLORS.accent },
});
slide1.addText("Political Corruption:\nA Moral Pollution", {
  x: 0.8,
  y: 3.8,
  w: 11.5,
  h: 1.5,
  fontSize: 40,
  bold: true,
  color: COLORS.white,
  fontFace: "Calibri",
});
slide1.addText("Kwame Gyekye — Tradition and Modernity, Chapter 7", {
  x: 0.8,
  y: 5.3,
  w: 11.5,
  h: 0.6,
  fontSize: 20,
  color: COLORS.accent,
  fontFace: "Calibri",
});
slide1.addText("GROUP 13", {
  x: 0.8,
  y: 6.2,
  w: 11.5,
  h: 0.8,
  fontSize: 30,
  bold: true,
  color: COLORS.white,
  fontFace: "Calibri",
});
addSlideNumber(slide1, 1);

// Slide 2: Introduction
addContentSlide(
  "Introduction",
  [
    "Kwame Gyekye examines political corruption as one of the most persistent and damaging problems in postcolonial African governance",
    "Rather than treating corruption primarily as a legal, economic, or institutional problem, Gyekye argues it is fundamentally a moral problem",
    "Any serious attempt to address corruption must begin from the recognition of its moral dimension",
    "The chapter moves through: definition, presence in traditional society, critique of existing explanations, and a philosophical argument for commitmental moral revolution",
  ],
  2,
  "Core Thesis: Political corruption is a moral problem requiring a moral solution — not merely institutional or legal reform."
);

// Slide 3: What is Political Corruption?
addContentSlide(
  "What is Political Corruption?",
  [
    "Defined as the illegal, unethical, and unauthorized exploitation of one's official position for personal gain",
    "Includes bribery, graft, fraud, nepotism, kickbacks, favoritism, and misappropriation of public funds",
    "Committed by public officials who exploit their positions for private benefit",
    "The victim is always the state and the public interest",
    "Invariably a clandestine act — no one boasts of corruption or advertises it",
  ],
  3,
  "Key Point: The secrecy of corruption distinguishes it fundamentally from genuine cultural practices."
);

// Slide 4: Forms of Political Corruption
addContentSlide(
  "Forms of Political Corruption",
  [
    "Bribery — Offering or receiving payment to influence official action",
    "Graft — Using public office for personal financial gain",
    "Fraud — Deception for unlawful advantage",
    "Nepotism — Favoring relatives or friends in appointments and contracts",
    "Kickbacks — Secret payments made in return for favorable treatment",
    "Favoritism — Partial treatment based on personal relationships rather than merit",
    "Misappropriation — Diverting public funds for personal use",
  ],
  4,
  "All these forms share a common structure: the abuse of public trust for private enrichment."
);

// Slide 5: Why "Culture of Corruption" is Rejected
addContentSlide(
  'Rejecting "Culture of Political Corruption"',
  [
    'Gyekye rejects the concept of a "culture of political corruption" as conceptually incoherent',
    "Culture is a publicly shared and purposively created way of life with positive value for a community",
    "Political corruption fails all criteria for culture: it is not publicly shared, not purposively created, and has no positive communal value",
    "Corruption is better understood as a moral evil akin to theft and fraud",
    "It is prevalent in society but never a cultural product of it",
  ],
  5,
  "Critical Distinction: Corruption may be widespread, but prevalence alone does not make something cultural."
);

// Slide 6: Causes Overview
addSectionSlide("Causes of Political Corruption", "And Their Limitations", 6);

// Slide 7: Structural Causes
addContentSlide(
  "Structural Causes of Corruption",
  [
    "Weaknesses in the political system — poor oversight, lack of accountability mechanisms",
    "Poor economic circumstances — scarcity creates incentives for exploitation",
    "Inadequate legal frameworks — weak enforcement and insufficient penalties",
    "Features of African communitarian social structures — extended family obligations and gift-giving traditions",
    "These are contributing conditions, but Gyekye argues none are ultimately sufficient explanations",
  ],
  7,
  "Gyekye acknowledges these factors but insists they cannot fully explain why corruption persists."
);

// Slide 8: Extended Family & Gift-Giving
addContentSlide(
  "Extended Family System and Gift-Giving",
  [
    "The extended family system places enormous financial obligations on individuals in public office",
    "Officials feel compelled to provide for relatives, leading to nepotism and favoritism",
    "The tradition of gift-giving to elders and public officials creates conditions where gifts insidiously become bribes",
    "However, these traditions exist in many societies that still manage to control corruption effectively",
    "Wealthy nations with strong institutions also experience political corruption despite these factors",
  ],
  8,
  "Key Insight: If structural factors alone caused corruption, we would expect it to be absent in societies without these features — but it is not."
);

// Slide 9: Why Structural Explanations Fail
addContentSlide(
  "Limitations of Structural Explanations",
  [
    "Wealthy nations with strong institutions also experience political corruption",
    "Officials with comfortable salaries still engage in graft — material need is not the sole driver",
    "The extended family and gift-giving traditions exist in many societies that control corruption",
    "Anti-corruption commissions and legislation have repeatedly failed to produce lasting results in Africa",
    "The real and more fundamental cause is the moral character of the public official",
  ],
  9,
  "Conclusion: Structural reforms alone are insufficient. The moral dimension must be addressed."
);

// Slide 10: Corruption as Moral Problem
addSectionSlide(
  "Political Corruption as a Moral Problem",
  "Gyekye's Central Argument",
  10
);

// Slide 11: The Moral Argument
addContentSlide(
  "The Moral Argument",
  [
    "Political corruption is essentially a moral failure — a failure of personal integrity, character, and commitment to accepted moral rules",
    "When corruption is discovered, the public condemns the moral character of the official, not the political system or the economy",
    "This instinctive moral response is philosophically correct",
    "The official who accepts a bribe knows it is wrong — he commits the act clandestinely precisely because he knows it violates moral and legal rules",
    "Corruption is therefore not ignorance of right and wrong but a failure to act on what one already knows",
  ],
  11,
  "Central Insight: The corrupt official is not morally ignorant — he is morally weak. The problem is will, not knowledge."
);

// Slide 12: Two Types of Moral Revolution
addSectionSlide(
  "Two Types of Moral Revolution",
  "Substantive vs. Commitmental",
  12
);

// Slide 13: Substantive Moral Revolution
addContentSlide(
  "Substantive Moral Revolution",
  [
    "Involves fundamental changes in the moral beliefs and values of a society",
    "The replacement of one moral paradigm with another — a complete transformation of values",
    "Gyekye illustrates this with Jesus and Muhammad, both of whom introduced radically new moral frameworks",
    "Jesus introduced Christian love and forgiveness; Muhammad introduced Islamic principles of justice and submission to God",
    "While sometimes necessary, substantive revolution is not what Africa's corruption problem primarily requires",
  ],
  13,
  "Gyekye's Point: Africa does not need new moral beliefs — it needs stronger commitment to existing ones."
);

// Slide 14: Commitmental Moral Revolution
addContentSlide(
  "Commitmental Moral Revolution",
  [
    "A fundamental change not in moral beliefs but in one's practical commitment to already accepted moral rules",
    "Most public officials already know bribery, nepotism, and misappropriation are wrong",
    "The problem is that they fail to act on this knowledge",
    "Requires a radical strengthening of the will — the inner capacity to translate moral conviction into moral action",
    "This is Gyekye's central solution to Africa's corruption problem",
  ],
  14,
  "Definition: Commitmental moral revolution = strengthening the will to act on already accepted moral principles."
);

// Slide 15: The Role of the Will
addContentSlide(
  "The Role of the Will",
  [
    "Drawing on the philosophical tradition of akrasia — knowing the right thing but doing the wrong thing",
    "Socrates believed knowledge guarantees virtue — Gyekye argues this is wrong",
    "Human experience consistently shows people know the good and still choose the evil",
    "Will is not a metaphysical entity but a practical capacity for self-mastery and overcoming temptation",
    "Commitmental moral revolution requires strengthening this will through deliberate practice and moral discipline",
  ],
  15,
  "Akrasia Problem: The gap between moral knowledge and moral action is the core issue. Will bridges this gap."
);

// Slide 16: Strengthening Moral Will
addContentSlide(
  "Strengthening Moral Will in Practice",
  [
    "Public officials and citizens alike must steel themselves against the temptations of corruption",
    "Genuine personal integrity must be developed, not merely knowing the rules",
    "Moral will is cultivated through repeated exercise — choosing right action even when wrong is easier",
    "Institutions should create environments that support and reward moral behavior",
    "Education and moral formation must go hand-in-hand with institutional reform",
  ],
  16,
  "Practical Implication: Moral will is like a muscle — it strengthens through use and atrophies through neglect."
);

// Slide 17: Critical Reflection - Strengths
addContentSlide(
  "Critical Reflection — Strengths",
  [
    "Gyekye's argument is philosophically compelling and refreshingly honest about the limits of institutional solutions",
    "His insistence that legal reforms, salary increases, and structural changes alone will not eradicate corruption is borne out by African political experience",
    "Anti-corruption commissions and legislation have repeatedly failed to produce lasting results",
    "His concept of commitmental moral revolution is genuinely original",
    "It addresses the gap between moral knowledge and moral action that so many anti-corruption frameworks ignore",
  ],
  17,
  "Evaluation: Gyekye makes an important and necessary contribution by taking moral character seriously as the foundation of anti-corruption efforts."
);

// Slide 18: Critical Reflection - Limitations & Conclusion
addContentSlide(
  "Limitations and Conclusion",
  [
    "Limitation 1: Gyekye underestimates how deeply entrenched structural conditions constrain individual moral agency — poverty, systemic inequality, and institutional weakness do not simply evaporate through willpower",
    "Limitation 2: His account says relatively little about how commitmental moral revolution is to be cultivated practically — how societies produce public officials of strong moral will when surrounding incentives point in the opposite direction",
    "Conclusion: Anti-corruption efforts must take moral character seriously — not as a supplement to institutional reform, but as its very foundation",
    "Without honest, strong-willed, and morally committed public officials, no legal or political framework can succeed",
  ],
  18,
  "Final Thought: Gyekye insists that moral character is the foundation — not the supplement — of effective governance."
);

// Save
pptx.writeFile({ fileName: "Gyekye_Political_Corruption_Group13.pptx" }).then(() => {
  console.log("Presentation saved successfully!");
});
