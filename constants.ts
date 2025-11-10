import { Exercise, BreathworkPreset, BreathworkPhaseType, Bandha, SafetyWarning } from './types';

export const DEFAULT_EXERCISES: Exercise[] = [
  {
    id: 'ex_breath_awareness',
    name: 'Breath Awareness',
    defaults: {
      mode: 'COUNT_DOWN',
      durationMinutes: 10,
    },
  },
  {
    id: 'ex_body_scan',
    name: 'Body Scan',
    defaults: {
      mode: 'COUNT_DOWN',
      durationMinutes: 15,
    },
  },
  {
    id: 'ex_mindful_observation',
    name: 'Mindful Observation',
    defaults: {
      mode: 'COUNT_UP',
      durationMinutes: 5,
    },
  },
];

export const DISTRACTION_TAGS: string[] = [
  'Sound',
  'Thought',
  'Sensation',
  'Emotion',
  'Urge',
  'External',
  'Daydreaming',
  'Planning',
  'Other',
];

export const BREATHWORK_PRESETS: BreathworkPreset[] = [
  {
    id: 'bw_diaphragmatic',
    name: 'Diaphragmatic Breathing',
    description: 'Trains belly-first nasal breathing to engage the diaphragm, reduce accessory tension, and calm the nervous system.',
    instructions: {
        title: "Diaphragmatic (Belly) Breathing",
        steps: [
            "Lie on your back with knees bent or sit comfortably in a chair.",
            "Place one hand on your chest and the other on your belly, just below your rib cage.",
            "Breathe in slowly through your nose. As you inhale, focus on allowing your belly to rise. The hand on your chest should remain as still as possible.",
            "Exhale slowly through your mouth. Feel the hand on your belly lower as you gently press the air out.",
            "Continue this pattern, keeping the breath smooth and relaxed. The goal is to make the belly move with each breath, not the chest."
        ]
    },
    rounds: 1, // Represents a continuous practice for a set duration
    phases: [
      { type: BreathworkPhaseType.Inhale, durationSec: 4, name: 'Inhale' },
      { type: BreathworkPhaseType.Exhale, durationSec: 6, name: 'Exhale' },
    ],
    canUseBandhas: false,
  },
  {
    id: 'bw_box',
    name: 'Box Breathing (4-4-4-4)',
    description: 'Equal inhale/hold/exhale/hold to stabilize rhythm, attention, and arousal.',
    instructions: {
        title: "Box Breathing",
        steps: [
            "Sit or stand with your back straight, or lie down comfortably.",
            "Close your eyes and relax your shoulders and jaw.",
            "Breathe in slowly through your nose to a count of 4, feeling your belly expand.",
            "Hold your breath for a count of 4.",
            "Breathe out slowly and steadily through your mouth for a count of 4.",
            "Hold your breath again for another count of 4.",
            "Repeat the process for the desired number of rounds."
        ]
    },
    rounds: 8,
    phases: [
      { type: BreathworkPhaseType.Inhale, durationSec: 4, name: 'Inhale' },
      { type: BreathworkPhaseType.Hold, durationSec: 4, name: 'Hold' },
      { type: BreathworkPhaseType.Exhale, durationSec: 4, name: 'Exhale' },
      { type: BreathworkPhaseType.Hold, durationSec: 4, name: 'Hold' },
    ],
    canUseBandhas: false,
  },
  {
    id: 'bw_478',
    name: '4-7-8 Breathing',
    description: 'Short inhale, longer hold, and long exhale to quickly settle the system.',
     instructions: {
        title: "4-7-8 Breathing",
        steps: [
            "Sit comfortably with a straight back, or lie down if you prefer.",
            "Rest your tongue gently against the roof of your mouth, just behind your top front teeth.",
            "Breathe in silently through your nose for a count of 4.",
            "Hold your breath for a count of 7.",
            "Breathe out forcefully through your mouth for a count of 8, making a 'whoosh' sound.",
            "This completes one breath. Repeat the process up to 3 more times for a total of 4 rounds.",
            "It's normal to feel lightheaded at first. Start with a maximum of 4 rounds."
        ]
    },
    rounds: 4,
    phases: [
      { type: BreathworkPhaseType.Inhale, durationSec: 4, name: 'Inhale' },
      { type: BreathworkPhaseType.Hold, durationSec: 7, name: 'Hold' },
      { type: BreathworkPhaseType.Exhale, durationSec: 8, name: 'Exhale' },
      { type: BreathworkPhaseType.Gap, durationSec: 1, name: 'Prepare' },
    ],
    canUseBandhas: false,
  },
   {
    id: 'bw_cyclic_retention',
    name: 'Cyclic Deep Breathing + Retention',
    description: 'An intense practice involving cycles of deep, fast breathing followed by an extended breath hold to build resilience and energize the body.',
    instructions: {
        title: 'Cyclic Deep Breathing + Retention',
        steps: [
            "This is an intense practice. It is critical to practice lying down in a safe, comfortable place.",
            "Round 1: Begin breathing deeply and rapidly for about 45 seconds. Breathe into the belly, then chest, and let go without forcing the exhale.",
            "After the final breath, exhale fully but without force. Hold the breath for 60 seconds. Relax into the hold.",
            "When the hold is complete, take a deep 'recovery' breath in and hold it for 15 seconds.",
            "This completes one round. You will have a short gap to prepare before the next round begins.",
            "Listen to your body. If 60 seconds is too long for the hold, breathe earlier. Do not push to the point of severe discomfort."
        ]
    },
    rounds: 3,
    phases: [
      { type: BreathworkPhaseType.SighInhale, durationSec: 45, name: 'Breathe Deep & Fast' },
      { type: BreathworkPhaseType.Hold, durationSec: 60, name: 'Exhale & Hold' },
      { type: BreathworkPhaseType.Inhale, durationSec: 15, name: 'Recovery Hold' },
      { type: BreathworkPhaseType.Gap, durationSec: 5, name: 'Prepare' },
    ],
    canUseBandhas: false,
    safetyWarning: SafetyWarning.PracticeLyingDown,
  },
  {
    id: 'bw_nadi_shodhana_142',
    name: 'Alternate Nostril (1:4:2)',
    description: 'Advanced pranayama with holds to balance energy and deepen focus.',
    instructions: {
        title: 'Alternate Nostril (Nadi Shodhana)',
        steps: [
            "Sit in a comfortable meditation posture with your spine straight.",
            "Form the Vajra Fist with your right hand: curl your index and middle fingers into your palm. You will use your thumb to close your right nostril and your ring/little fingers to close your left.",
            "Close your right nostril with your thumb and inhale through your left nostril for 4 seconds.",
            "Close both nostrils and hold your breath for 16 seconds. During this hold, apply the body locks (Bandhas): gently tuck your chin and engage your pelvic floor.",
            "Keeping the left nostril closed, release your thumb and exhale through your right nostril for 8 seconds.",
            "Inhale through your right nostril for 4 seconds.",
            "Close both nostrils and hold for 16 seconds, again applying the body locks.",
            "Release your ring/little fingers and exhale through your left nostril for 8 seconds. This completes one full round."
        ],
        image: 'VAJRA_FIST',
    },
    rounds: 6,
    phases: [
      { type: BreathworkPhaseType.InhaleLeft, durationSec: 4, name: 'Inhale Left' },
      { type: BreathworkPhaseType.Hold, durationSec: 16, name: 'Hold', bandhas: [Bandha.Neck, Bandha.Lower] },
      { type: BreathworkPhaseType.ExhaleRight, durationSec: 8, name: 'Exhale Right' },
      { type: BreathworkPhaseType.InhaleRight, durationSec: 4, name: 'Inhale Right' },
      { type: BreathworkPhaseType.Hold, durationSec: 16, name: 'Hold', bandhas: [Bandha.Neck, Bandha.Lower] },
      { type: BreathworkPhaseType.ExhaleLeft, durationSec: 8, name: 'Exhale Left' },
    ],
    canUseBandhas: true,
    safetyWarning: SafetyWarning.PracticeLyingDown,
  },
  {
    id: 'bw_spinal',
    name: 'Spinal Breathing',
    description: 'A subtle internal practice visualizing breath moving up and down the spine to calm the nervous system.',
    instructions: {
        title: 'Spinal Breathing',
        steps: [
            "Sit comfortably with a straight back and close your eyes.",
            "Breathe slowly and deeply through the nose. Do not force the breath; keep it relaxed.",
            "As you inhale, visualize your attention moving upward inside the spine: from the base to the point between the eyebrows.",
            "As you exhale, visualize your attention moving downward from between the eyebrows back down the spine to the base.",
            "Continue this pattern smoothly and effortlessly. The key is a steady, deep flow of air and a mental “sweep” up and down the spine.",
            "Start with 5 minutes before meditation, gradually working up to 10 minutes."
        ]
    },
    rounds: 1,
    phases: [
      { type: BreathworkPhaseType.Inhale, durationSec: 5, name: 'Inhale Up Spine' },
      { type: BreathworkPhaseType.Exhale, durationSec: 5, name: 'Exhale Down Spine' },
    ],
    canUseBandhas: false,
  },
    {
    id: 'bw_coherent',
    name: 'Coherent Breathing',
    description: 'Smooth, even nasal breaths around six per minute to balance autonomic tone.',
    instructions: {
        title: 'Coherent Breathing',
        steps: [
            "Sit or lie down comfortably.",
            "Breathe gently in through your nose for 5.5 seconds.",
            "Breathe gently out through your nose for 5.5 seconds.",
            "Do not pause between breaths. Let the rhythm be smooth and continuous.",
            "Continue for 5-15 minutes for a calming and balancing effect."
        ]
    },
    rounds: 1,
    phases: [
      { type: BreathworkPhaseType.Inhale, durationSec: 5.5, name: 'Inhale' },
      { type: BreathworkPhaseType.Exhale, durationSec: 5.5, name: 'Exhale' },
    ],
    canUseBandhas: false,
  },
  {
    id: 'bw_exhale_emphasis',
    name: 'Exhale Emphasis (1:2)',
    description: 'Lengthen the exhale to roughly twice the inhale to downshift arousal and ease stress.',
    instructions: {
        title: 'Exhale-Emphasis 1:2',
        steps: [
            "Sit or lie down comfortably.",
            "Inhale gently through your nose for a count of 4.",
            "Exhale slowly and completely through your nose or mouth for a count of 8.",
            "Focus on making the exhale twice as long as the inhale.",
            "Continue for 3-10 minutes."
        ]
    },
    rounds: 1,
    phases: [
      { type: BreathworkPhaseType.Inhale, durationSec: 4, name: 'Inhale' },
      { type: BreathworkPhaseType.Exhale, durationSec: 8, name: 'Exhale' },
    ],
    canUseBandhas: false,
  },
  {
    id: 'bw_sigh',
    name: 'Physiological Sigh',
    description: 'One full inhale + a short top-up sniff, then a long exhale to relieve tension rapidly.',
    instructions: {
        title: 'Physiological Sigh',
        steps: [
            "This can be done anytime, sitting or standing.",
            "Take a full, deep breath in through your nose.",
            "When you feel your lungs are full, take another short, sharp sniff of air to top them off completely.",
            "Exhale slowly and fully through your mouth, letting all the air out.",
            "This is one cycle. Repeat 5-10 times to quickly reduce feelings of stress or tension."
        ]
    },
    rounds: 5,
    phases: [
      { type: BreathworkPhaseType.SighInhale, durationSec: 2.5, name: 'Deep Inhale' },
      { type: BreathworkPhaseType.SighInhaleTopUp, durationSec: 0.5, name: 'Top Up' },
      { type: BreathworkPhaseType.SighExhale, durationSec: 5, name: 'Long Sigh' },
      { type: BreathworkPhaseType.Gap, durationSec: 1, name: 'Prepare' },
    ],
    canUseBandhas: false,
  },
];