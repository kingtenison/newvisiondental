// Explicit HowTo schemas for the two articles that teach a real step-by-step process.
export const howToSteps: Record<string, { name: string; description: string; steps: string[] }> = {
  "emergency-dentist-accra-what-to-do": {
    name: "What to do in the first 60 minutes of a dental emergency in Accra",
    description: "Immediate triage steps for toothache, swelling, a knocked-out tooth, a broken tooth and bleeding, before you reach a dentist in Accra.",
    steps: [
      "For severe toothache: rinse with warm salt water, gently floss to remove trapped food, take an over-the-counter painkiller if safe for you, and call the clinic the same day. Do not put aspirin on the gum.",
      "For facial or gum swelling: apply a cold compress for ten minutes at a time and keep your head elevated. Swelling with fever or difficulty swallowing means go to hospital; otherwise call immediately for an urgent assessment.",
      "For a knocked-out tooth: hold it by the crown, rinse gently in clean water without scrubbing, replace it in the socket if possible, or store it in milk or saliva and arrive within the hour.",
      "For a broken tooth: save every fragment, rinse with warm water, use a cold compress, avoid chewing on that side, and cover sharp edges with clean gauze.",
      "For bleeding: apply firm continuous pressure with clean gauze for ten minutes. If bleeding soaks a second pad or will not stop after twenty minutes, go to a hospital emergency department."
    ]
  },
  "tooth-extraction-cost-ghana": {
    name: "How to care for your mouth after a tooth extraction",
    description: "Aftercare steps that reduce the risk of a dry socket and support healing after simple or wisdom tooth removal.",
    steps: [
      "Bite on the gauze pack for 30–60 minutes and replace it if it becomes soaked.",
      "Rest for the rest of the day and avoid strenuous activity for 48 hours.",
      "Start gentle warm salt-water rinses after 24 hours; do not rinse vigorously for the first day.",
      "Eat soft, cool foods for the first 24–48 hours and avoid hot drinks, alcohol and straws.",
      "Take prescribed medication as directed and attend any review appointment.",
      "Contact the clinic if you develop severe pain, fever, persistent bleeding or swelling that worsens after day three."
    ]
  }
};
