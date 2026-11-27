export interface Project {
  name: string;
  descriptor: string;
  discipline: string;
  year: string;
  type: string;
  theme: 'atlas' | 'bloom' | 'goodform' | 'fieldnote';
  metric: string;
  brief: string;
  approach: string;
  explored: string;
}

// Fictional concept studies; replace with approved client work when available.
export const projects: Project[] = [
  { name: 'Atlas', descriptor: 'Money, in motion.', discipline: 'Fintech · Product design', year: '2025', type: 'Concept study', theme: 'atlas', metric: 'A clearer kind of banking', brief: 'Make the everyday money picture easier to understand, without making people work for clarity.', approach: 'A calm financial home where useful context sits beside every decision.', explored: 'Product strategy · Identity direction · Mobile experience' },
  { name: 'Bloom', descriptor: 'Room to feel better.', discipline: 'Health · Digital platform', year: '2025', type: 'Concept study', theme: 'bloom', metric: 'A little more you.', brief: 'Wellbeing should support real life—not turn feeling better into another performance metric.', approach: 'Gentle rituals, flexible progress, and language that meets people where they are.', explored: 'Experience strategy · Visual system · Responsive platform' },
  { name: 'Goodform', descriptor: 'Find your form.', discipline: 'Fitness · E-commerce', year: '2025', type: 'Concept study', theme: 'goodform', metric: 'Feel good about showing up.', brief: 'Bring movement, membership, and a distinct point of view into one welcoming digital home.', approach: 'Expressive art direction paired with a simple path from discovery to first class.', explored: 'Brand world · Commerce concept · Membership journey' },
  { name: 'Fieldnote', descriptor: 'The bigger picture.', discipline: 'Climate tech · Data', year: '2025', type: 'Concept study', theme: 'fieldnote', metric: 'Make the invisible visible.', brief: 'Turn complex environmental signals into something teams can understand and act on together.', approach: 'Dense information shaped into an approachable visual narrative with a clear sense of change.', explored: 'Data storytelling · Dashboard concept · Interaction design' },
  { name: 'Daybreak', descriptor: 'A brighter start.', discipline: 'Climate · Energy platform', year: '2025', type: 'Concept study', theme: 'fieldnote', metric: 'Power for the everyday.', brief: 'Help households see how energy choices connect to daily routines and a changing grid.', approach: 'A warm energy companion that makes consumption understandable, not intimidating.', explored: 'Service concept · Energy dashboard · Responsive product' },
  { name: 'Common Ground', descriptor: 'Closer to home.', discipline: 'Community · Digital platform', year: '2025', type: 'Concept study', theme: 'bloom', metric: 'Good things grow together.', brief: 'Help neighbors discover local events, share resources, and find their people.', approach: 'Community as an active, welcoming invitation, with local discovery at its heart.', explored: 'Community strategy · Platform identity · Local discovery' },
  { name: 'Arcwell', descriptor: 'Care, in your corner.', discipline: 'Health · Mobile product', year: '2025', type: 'Concept study', theme: 'atlas', metric: 'A more human health journey.', brief: 'Make the in-between moments of a care journey feel less fragmented and more human.', approach: 'A reassuring mobile companion that keeps next steps and useful context close at hand.', explored: 'Care journey · Mobile product · Inclusive interaction' },
  { name: 'Offscript', descriptor: 'Make room to play.', discipline: 'Culture · Commerce', year: '2025', type: 'Concept study', theme: 'goodform', metric: 'For the joy of the unexpected.', brief: 'Give independent culture and unexpected finds a storefront with character and room to roam.', approach: 'Discovery comes first: bold collections, playful details, and a flexible editorial rhythm.', explored: 'Commerce concept · Art direction · Discovery experience' }
];
