export const articleData = {
  hero: {
    title: "The Invisible Mold Shaping Every AI-Built App",
    subtitle:
      "When every tool converges on the same aesthetic default, the question isn't whether the output is good. It's whether it's yours.",
    featureImage: {
      src: "/image.png",
      alt: "A website hero section with a centered headline, CTA buttons, and a dashboard mockup below -the archetypal AI-generated product page",
      caption:
        "The gravitational pull of the average - every generation starts from the same center of mass.",
    },
    summary:
      "You don't need to read the tagline or click a single button to know there's something about the layout that gives it away - the way it sits perfectly centered, each element balanced as if by an algorithm. You've seen this exact face emerge from ChatGPT, Claude Design, Grok etc. Separate tools, separate teams. The same look.",
  },
  sections: [
    {
      id: "opening",
      body: [
        {
          type: "paragraph",
          text: "There's something about the layout - the hero section perfectly centered, the headline punching with calibrated confidence, a pair of call-to-action buttons balanced beneath it like a scale. Soft gradient in the background. Cards with gently rounded corners. A safe sans-serif that manages to offend absolutely no one. Breathing room so consistent it feels like it was measured.",
          isDropCap: true,
        },
        {
          type: "paragraph",
          text: "Run a few real projects through these tools and the pattern gets hard to unsee. A fresh generation lands and it's fine - clean, functional, professional enough to ship. Then you start pushing. You ask it to make the brand feel more distinct, to give the thing some edge. Each round, the tool takes its own previous output as the reference point and refines from there. But that starting point was already sliding toward the average. Every refinement tightens the spiral. A few cycles in, you're spending more energy trying to escape the gravity of 'good enough' than you ever spent on the original problem.",
        },
        {
          type: "paragraph",
          text: "Most designers quietly drift back to conventional tools for work that actually needs to be distinctive. But the question that follows them isn't about the software. If any prompt, from any person, reliably produces roughly the same output - what exactly does a designer contribute before the generation starts?",
        },
      ],
    },
    {
      id: "precedent",
      heading: "We've Been Here Before",
      subheading:
        "This isn't a new problem. It's a recurring one, and the previous chapters are worth understanding.",
      body: [
        {
          type: "paragraph",
          text: "When Bootstrap leaked out of Twitter, it spread through the developer community almost overnight. Within a year you could spot a startup's MVP from across a conference room - gray background, blue primary button, 12-column grid, and Glyphicons in the nav. 'It looks like Bootstrap' became a quiet insult. The framework was genuinely well-built, which is precisely why it became inescapable. Nobody was being lazy; the defaults were just that sensible.",
        },
        {
          type: "paragraph",
          text: "Material Design arrived from Google with more intellectual rigor. The documentation read like design philosophy, not a style guide. Each rule made a real argument for itself. What spread across Android wasn't Material Design executed with that understanding - it was the surface. The shadow. The card. The floating action button. Components lifted without the reasoning that gave them purpose.",
        },
        {
          type: "pullquote",
          text: "You can decline to use Bootstrap. You can't decline the model's aesthetic gravity just by not mentioning it.",
          attribution: "On the nature of AI design defaults",
        },
        {
          type: "paragraph",
          text: "What's happening with AI tools now is that same dynamic at a scale that dwarfs both combined. Bootstrap was a framework you chose. Material Design was a system you adopted. AI defaults live upstream of the prompt itself - baked into training data, component libraries, and the models' weights. You can decline to use Bootstrap. You can't decline the model's aesthetic gravity just by not mentioning it.",
        },
      ],
    },
    {
      id: "math",
      heading: "The Math Behind the Sameness",
      body: [
        {
          type: "paragraph",
          text: "There's nothing mysterious about why this happens. A model that receives no strong directional signal produces the most statistically probable output - the center of mass of everything it has absorbed, which is by definition the average. Add the fact that most tools share the same technical foundation (React, Tailwind, and ShadCN) and aesthetic defaults converge from two directions simultaneously.",
        },
        {
          type: "statistic",
          value: "253",
          label: "Patterns",
          description:
            "Patterns architect Christopher Alexander catalogued in A Pattern Language, each pointing toward a quality he could never quite name",
        },
        {
          type: "paragraph",
          text: "The iteration problem compounds it. When you ask a model to 'improve' what it just made, it treats that output as the reference. That output was already close to the mean. 'Make it better' is an instruction that moves you deeper into the center. Every revision pass is a small step toward sameness dressed as progress.",
        },
        {
          type: "paragraph",
          text: "Anthropic has been straightforward about this. In a recent engineering post, Prithvi Rajasekaran stated that without deliberate intervention, Claude naturally produces layouts that are 'technically functional but visually unremarkable.' Their solution: split work between a generator and a separate evaluator, with originality weighted most heavily and 'telltale signs of AI generation like purple gradients over white cards' explicitly listed as disqualifying. It's a careful system. And the face persists anyway - because taste can't be unit-tested, and a checklist can be completed while the spirit of it evaporates entirely.",
        },
      ],
    },
    {
      id: "architecture",
      heading: "The Same Story in Steel and Concrete",
      subheading:
        "The clearest precedents come not from software, but from architecture.",
      body: [
        {
          type: "paragraph",
          text: "Dieter Rams responded to the chaos of postwar consumer product design with ten principles. Applied to Braun's specific products by a team with genuine craft knowledge, they produced objects that ended up in MoMA. Then the principles spread. What had been radical restraint eventually became the default aesthetic for every tech product regardless of context. Rams grew worried. 'Good design,' he said in later interviews, had stopped functioning as a discipline and started functioning as a brand claim.",
        },
        {
          type: "image",
          src: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=1200&q=80",
          alt: "Overcrowded dense urban housing in Mumbai with buildings packed tightly together",
          caption:
            "Navi Mumbai, planned from scratch. Every block zoned, every building code met. The chaiwala and the sabzi vendor had no address in the plan.",
          size: "wide",
        },
        {
          type: "paragraph",
          text: "When CIDCO built Navi Mumbai as a planned relief valve for an overcrowded city, it did everything right on paper. Zoned sectors, wide roads, housing blocks with correct setbacks and light and ventilation. What it didn't plan for was the chaiwala outside the office gate, the sabzi market that appears every morning in the gap between two buildings, the street corner that becomes a de facto community space because someone put a bench there. The informal layer that makes a neighborhood livable wasn't in the brief -and so it wasn't in the output. Residents got functional units and dead ground floors. The organic life they needed had to be fought for afterward, slowly, against the grain of the original design.",
        },
      ],
    },
    {
      id: "sticky",
      heading: "Why Leaving Is Hard",
      body: [
        {
          type: "paragraph",
          text: "What makes AI design defaults unusually sticky is that they operate on three levels at once, none of them legible from inside the process.",
        },
        {
          type: "list",
          style: "editorial",
          items: [
            {
              label: "Invisible defaults",
              text: "They don't announce themselves. You're not overriding a decision you made - you're overriding a decision embedded in training data and toolchain choices you'll never directly see.",
            },
            {
              label: "Fluency as trap",
              text: "There's no ugliness to push against. The gradient is pleasant. The spacing feels right. The cards are clean. The incentive to fight something that already looks professional is genuinely low.",
            },
            {
              label: "Iteration as convergence",
              text: "Every round of 'make this better' is mechanically a round of 'move this closer to the average.' The tool is following your instruction exactly while pulling you further from what you actually want.",
            },
          ],
        },
        {
          type: "pullquote",
          text: "A system can satisfy every rule and still be dead.",
          attribution: "Christopher Alexander, The Timeless Way of Building",
        },
        {
          type: "paragraph",
          text: "Christopher Alexander -the architect and theorist behind A Pattern Language - feared this exact dynamic. He called design's essential quality 'the quality without a name' specifically because he worried that naming it would make it extractable - something to apply as a checklist rather than cultivate through judgment. He was right to worry. He watched architects lift his patterns and tick every box. The buildings were dead.",
        },
      ],
    },
    {
      id: "practical",
      heading: "What You Can Actually Do About It",
      subheading:
        "The practical implication is straightforward, even if executing it takes discipline.",
      body: [
        {
          type: "paragraph",
          text: "You have to bring your constraints before the model's defaults fill the space. Whatever direction you want, it needs to be present at the start - not layered in later through increasingly frustrated revision requests.",
        },
        {
          type: "list",
          style: "editorial",
          items: [
            {
              label: "Front-load your references, not your requirements",
              text: "Use specific visual references before you type a single requirement. Don't just drop them and ask the model to 'make something like this' - that hands synthesis back to the model, which will average across them. Name explicitly what you're taking from each: the spatial rhythm from this one, the color temperature from that one, the typographic weight from a third. Vague references get averaged. Specific references compound. A prompt that starts with 'reference A for grid density, reference B for tone' produces something far more distinct than one that starts with 'build me a landing page for a fintech startup.'",
            },
            {
              label: "Own the surface layer before you iterate",
              text: "AI-generated interfaces are built in two separable layers: structural decisions (layout, hierarchy, component relationships) and surface decisions (color, type, spacing, motion). The structural layer is useful to let the model handle -it's fast, it's competent, and the defaults are defensible. The surface layer is where identity lives, and where defaults are most aggressive. Swap in your own design tokens before you start iterating and the entire output shifts without dismantling the structure. If you iterate on top of the model's surface choices, each round locks them in deeper. Replace them first, then refine.",
            },
            {
              label: "Commit your design system to the repository",
              text: "For any ongoing project, your type scales, semantic color roles, spacing units, and motion values should live as a file in the codebase -not in a Figma frame, not in your head, not in a previous conversation the model can't see. When the tool has a persistent design reference to anchor to, each generation starts from your constraints rather than from the mean. The model's defaults only fill space that isn't already claimed. Give it less unclaimed space. A design system committed to the repo is the difference between a brief that dies at the end of one conversation and a set of constraints that shape every generation you ever run against that codebase.",
            },
          ],
        },
      ],
    },
    {
      id: "conclusion",
      heading: "The Irreducible Thing",
      body: [
        {
          type: "paragraph",
          text: "None of this eliminates the role. It relocates it.",
          isDropCap: false,
        },
        {
          type: "paragraph",
          text: "The question the model cannot answer is the one that actually matters: what should this feel like, and what constraints communicate that? It's an aesthetic and strategic judgment that requires a point of view - one that can only be built through years of attention, making things, studying what works, developing the kind of taste that can look at two options and know which one is actually right.",
        },
        {
          type: "pullquote",
          text: "AI tools will produce a professional-grade design for anyone who asks. What they can't do is bring a real point of view. That's something you've earned through dedicated effort and practice - and it can't be replicated.",
          attribution: null,
          isClosing: true,
        },
      ],
    },
  ],
};
