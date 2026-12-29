export type BlogSection = { heading: string; paragraphs: string[]; bullets?: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  intro: string;
  sections: BlogSection[];
  takeaway: string;
};

export const posts: BlogPost[] = [
  {
    slug: "how-particle-size-shapes-mineral-performance",
    title: "How Particle Size Shapes Mineral Performance",
    date: "Jun 12, 2026",
    category: "Technology",
    excerpt: "Understanding D50 and particle distribution is key to predicting how a mineral behaves in your formulation. Here's what manufacturers should know.",
    intro: "Particle size is one of the practical factors that determines how an industrial mineral behaves after it enters a formulation. It can influence surface finish, dispersion, processing behaviour and the consistency of the finished product.",
    sections: [
      { heading: "What particle size and D50 mean", paragraphs: ["Particle-size distribution describes the range of particle sizes in a powder. D50 is the median value: half of the measured particles are smaller than this value and half are larger. It is a useful reference point, but it does not describe the complete distribution on its own.", "Two mineral powders can have a similar D50 and still behave differently if one has a much wider distribution. Looking at the full distribution gives formulators a more useful picture than relying on a single number."] },
      { heading: "Why distribution matters in a formulation", paragraphs: ["Finer particles can provide more surface area and may help achieve a smoother appearance or more uniform coverage. They can also increase the demand for wetting agents or dispersants, depending on the material and formulation.", "A controlled distribution can support repeatable processing. Large particles or agglomerates may affect surface appearance, while an inconsistent powder can lead to variation from batch to batch. The right balance depends on the end use rather than simply choosing the finest available grade."] },
      { heading: "Questions to discuss with your mineral supplier", paragraphs: ["Before selecting a grade, define the performance requirement and the conditions under which the powder will be processed. Share the relevant formulation, equipment and quality requirements with your supplier."], bullets: ["What D50 and full particle-size range are required?", "Is the application sensitive to coarse particles or agglomerates?", "How will the powder be dispersed and mixed?", "Which checks will be used to monitor consistency between batches?"] }
    ],
    takeaway: "Choose particle size to match the application, and assess the complete distribution alongside dispersion and finished-product performance."
  },
  {
    slug: "calcium-carbonate-in-modern-paint-systems",
    title: "Calcium Carbonate in Modern Paint Systems",
    date: "May 28, 2026",
    category: "Applications",
    excerpt: "Ultra-fine grades do more than fill — they can influence opacity, sheen control and durability. Explore the role of CaCO₃ in coatings.",
    intro: "Calcium carbonate is widely used as a functional extender in paint and coating formulations. Its contribution depends on particle size, grade quality, loading level and how it works with the other ingredients in the system.",
    sections: [
      { heading: "A functional extender, not just a filler", paragraphs: ["In a well-designed paint formulation, calcium carbonate can help build volume, adjust the balance of ingredients and support the desired finish. Different grades are selected for different requirements, including texture, surface appearance and cost targets.", "The mineral should be evaluated as part of the complete formulation. Binder type, pigment package, additives and application conditions all affect the final result."] },
      { heading: "Particle size, brightness and finish", paragraphs: ["Particle size and distribution can influence smoothness, packing and the appearance of a dry film. Brightness and cleanliness are also important when the coating needs a consistent colour or a clean visual finish.", "Finer grades may be useful where a smoother finish is required, while other grades may be appropriate for textured or economy coatings. A laboratory drawdown and application trial are more reliable than selecting a grade from a specification sheet alone."] },
      { heading: "How to evaluate a grade", paragraphs: ["Compare candidate grades in the actual paint system and at the intended addition level. Record viscosity, dispersion behaviour, application feel and the appearance of the cured film."], bullets: ["Check brightness and the agreed particle-size specification.", "Assess dispersion and compatibility with the formulation.", "Compare sheen, hiding and surface finish in application trials.", "Review batch consistency and packaging suitability."] }
    ],
    takeaway: "The best calcium carbonate grade is the one that meets the coating's performance and processing needs at the required overall formulation cost."
  },
  {
    slug: "choosing-the-right-baryte-grade",
    title: "Choosing the Right Baryte Grade",
    date: "May 09, 2026",
    category: "Products",
    excerpt: "From industrial compounds to specialist applications, baryte specifications matter. A practical guide to selecting a suitable grade.",
    intro: "Barytes, also known as barite, is a naturally occurring mineral valued for its high specific gravity and chemical characteristics. The grade required depends on the application and the customer's technical specification.",
    sections: [
      { heading: "Start with the end-use requirement", paragraphs: ["A grade suitable for one process may not be appropriate for another. Applications can place different emphasis on density, chemical composition, particle size, colour, moisture and handling characteristics.", "For this reason, the first step is to define the purpose of the material and identify any mandatory customer or industry standards. Avoid selecting a grade only by its product name."] },
      { heading: "Understand the key specification points", paragraphs: ["Specific gravity and barium sulphate content are common points of evaluation. Particle-size distribution can affect settling, packing and processing behaviour, while moisture and physical cleanliness can matter during storage and handling.", "The importance of each parameter varies by application. A clear technical data sheet and representative sample help both parties assess whether a material is suitable."] },
      { heading: "A practical selection checklist", paragraphs: ["Share the intended use and the target specification before confirming an order. Where possible, run a trial under normal plant conditions and agree the inspection criteria in advance."], bullets: ["Confirm the required chemical composition and specific gravity.", "Agree particle size and permissible coarse fraction.", "Review moisture, colour and packaging requirements.", "Validate performance with a sample or production trial."] }
    ],
    takeaway: "Match barytes to the application specification first, then confirm suitability through documentation, sampling and process trials."
  },
  {
    slug: "building-a-resilient-mineral-supply-chain",
    title: "Building a Resilient Mineral Supply Chain",
    date: "Apr 21, 2026",
    category: "Industry",
    excerpt: "Consistency and logistics are as important as the material itself. How a multi-location supply network can reduce disruption.",
    intro: "For manufacturers, a mineral supply arrangement is successful only when material quality and delivery reliability work together. Interruptions can affect production schedules, inventory levels and customer commitments.",
    sections: [
      { heading: "Plan beyond the purchase order", paragraphs: ["A resilient supply chain begins with clear forecasts, realistic lead times and agreed product specifications. Buyers and suppliers should communicate expected volumes, seasonal changes and any planned production shutdowns.", "Clear ordering information also reduces avoidable delays. Product grade, quantity, packaging, delivery location and documentation should be confirmed before dispatch."] },
      { heading: "Consistency across production and dispatch", paragraphs: ["Customers need confidence that repeat orders will meet the agreed requirements. Defined quality checks, traceable batch information and clear release procedures help make supply more predictable.", "Where a supplier operates more than one production location, the customer should understand which grades are available at each location and how specifications are kept aligned. A second source should never be assumed to be interchangeable without validation."] },
      { heading: "Practical steps for buyers", paragraphs: ["Build a working relationship with suppliers and review performance regularly. Small improvements in planning and information-sharing can prevent larger production issues."], bullets: ["Share rolling demand forecasts where possible.", "Agree specifications and acceptance criteria in writing.", "Keep suitable safety stock for critical materials.", "Review dispatch updates, documentation and delivery performance."] }
    ],
    takeaway: "Reliable mineral sourcing combines product consistency, transparent communication, realistic planning and dependable logistics."
  },
  {
    slug: "sustainability-in-mineral-processing",
    title: "Sustainability in Mineral Processing",
    date: "Apr 02, 2026",
    category: "Industry",
    excerpt: "Efficient processing and responsible sourcing are reshaping the minerals sector. A look at practical areas of improvement.",
    intro: "Sustainability in mineral processing is built through practical decisions across sourcing, production, energy use, packaging and transport. Progress is most meaningful when improvements are measurable and connected to day-to-day operations.",
    sections: [
      { heading: "Make better use of resources", paragraphs: ["Process planning, equipment maintenance and careful control of production parameters can help reduce avoidable material loss and rework. Consistent operating procedures also support predictable product quality.", "Dust management, housekeeping and safe material handling are important operational priorities at mineral-processing facilities. The right controls depend on the process, equipment and applicable requirements."] },
      { heading: "Consider energy, packaging and transport", paragraphs: ["Energy efficiency can be improved by monitoring equipment performance, avoiding unnecessary idle operation and maintaining machinery appropriately. Packaging choices should protect the product while avoiding unnecessary material use.", "Transport planning also matters. Better load planning and coordinated dispatches can reduce avoidable trips and improve delivery efficiency."] },
      { heading: "Turn intentions into measurable action", paragraphs: ["A useful improvement programme starts with a baseline. Track indicators that are relevant to the facility and review them over time rather than making broad claims without supporting data."], bullets: ["Monitor energy and material use per unit of output.", "Review dust-control and housekeeping procedures.", "Reduce avoidable rework, waste and damaged packaging.", "Evaluate transport planning and supplier practices."] }
    ],
    takeaway: "Responsible processing is a continuous improvement effort: measure the operation, identify practical opportunities and verify the results."
  },
  {
    slug: "fillers-that-cut-cost-without-cutting-quality",
    title: "Fillers That Cut Cost Without Cutting Quality",
    date: "Mar 15, 2026",
    category: "Applications",
    excerpt: "The right functional filler can improve formulation economics. Here's how to balance cost efficiency with product integrity.",
    intro: "Industrial mineral fillers and extenders can help manufacturers manage formulation costs, but the lowest price per tonne does not always deliver the lowest cost in production. Performance, consistency and processing efficiency all matter.",
    sections: [
      { heading: "Look at total formulation value", paragraphs: ["A filler changes more than the raw-material line on a cost sheet. It can influence viscosity, dispersion, processing time, surface finish and the amount of other ingredients needed.", "A lower-priced grade may require additional processing or cause more variation. Compare the cost of the complete formulation and the finished product rather than considering purchase price in isolation."] },
      { heading: "Select the grade for the application", paragraphs: ["Different minerals and grades serve different purposes. Calcium carbonate, barytes and other industrial minerals should be evaluated against the specific requirements of the product being manufactured.", "Particle size, brightness, density, moisture and surface treatment may all be relevant. The correct parameters depend on whether the material is used in paints, plastics, rubber, construction products or another application."] },
      { heading: "Run a controlled trial", paragraphs: ["Change one variable at a time where practical and compare the candidate grade with the current material. Use the same process conditions and record both product quality and production behaviour."], bullets: ["Set measurable acceptance criteria before the trial.", "Compare dispersion, processing and finished-product properties.", "Calculate cost at the actual usage level.", "Confirm supply consistency before scaling up."] }
    ],
    takeaway: "A cost-effective filler is one that meets the required performance consistently while improving the total economics of the formulation."
  }
];

export function getBlogPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
