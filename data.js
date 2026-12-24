// Fixed 5-day workout plan, transcribed from the user's Trainerize program.
// Each exercise: { name, sets, reps, unit: 'lbs'|'bodyweight', perSide: bool }

const CARDIO_WARMUP_NOTE = '7–10 min on the StairMaster, spin bike, or incline treadmill walk (8% incline)';

const UPPER_BODY_WARMUP_STRETCHES = ['Forward arm circles — 2×10 each side', 'Backward arm circles — 2×10 each side'];
const LEG_WARMUP_STRETCHES = [
  'Single leg swings, front-to-back — 10 each leg',
  'Single leg swings, side-to-side — 10 each leg',
  'Bird dog — 10 each side, hold 3 sec',
  'Walking lunges — 10 each leg',
  'Body weight squats — 2×10',
];

// ~5 min of static stretching targeting the muscles just trained, held ~20-30 sec each.
const BACK_BICEPS_COOLDOWN = {
  target: 'lats, mid-back, biceps',
  stretches: [
    "Child's pose — 30 sec",
    'Cat-cow — 8 slow reps',
    'Cross-body bicep stretch — 20 sec each arm',
    'Standing forward fold — 30 sec',
    'Seated spinal twist — 20 sec each side',
  ],
};
const LEGS_COOLDOWN = {
  target: 'quads, hamstrings, calves, glutes',
  stretches: [
    'Standing quad stretch — 20 sec each leg',
    'Seated forward fold (hamstrings) — 30 sec',
    'Wall calf stretch — 20 sec each leg',
    'Figure-4 glute stretch — 20 sec each leg',
    'Butterfly stretch (inner thigh) — 30 sec',
  ],
};
const SHOULDERS_ABS_COOLDOWN = {
  target: 'shoulders, delts, abs/core',
  stretches: [
    'Cross-body shoulder stretch — 20 sec each arm',
    'Overhead triceps/shoulder stretch — 20 sec each arm',
    'Cobra stretch (abs) — 30 sec',
    "Child's pose (shoulders) — 30 sec",
    'Seated spinal twist (obliques) — 20 sec each side',
  ],
};
const CHEST_TRICEPS_COOLDOWN = {
  target: 'chest, triceps, shoulders',
  stretches: [
    'Doorway chest stretch — 30 sec',
    'Overhead triceps stretch — 20 sec each arm',
    'Cross-body shoulder stretch — 20 sec each arm',
    'Cat-cow — 8 slow reps',
    "Child's pose — 30 sec",
  ],
};

// Winter-theme day icons: hand-drawn (not emoji) so the theme reads as its
// own thing rather than borrowing another icon set. One shared minimal body
// silhouette per icon (dim, low-opacity) with the day's target muscle group
// redrawn bold/highlighted on top -- the same technique muscle-group
// selectors use in real fitness apps, chosen because abstract single-shape
// icons didn't read clearly as a body part at this size. `currentColor`
// picks up --day-color via .day-icon-badge's `color`, so these tint
// per-day automatically, same as the emoji-based themes. Legs and Legs
// (Optional) intentionally share WINTER_ICON_LEGS, not separate icons.
const WINTER_ICON_BACK_BICEPS = `<svg viewBox="0 0 24 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
  <g stroke-width="1.6" opacity="0.3">
    <circle cx="12" cy="3.5" r="2.2" /><path d="M9 7 L15 7" /><path d="M9 7 L8 16 L16 16 L15 7" />
    <path d="M9.5 16 L8 22 L7.3 27" /><path d="M14.5 16 L16 22 L16.7 27" />
  </g>
  <g stroke-width="2.6">
    <path d="M9 7 L6 12" /><path d="M6 12 L5 18" /><path d="M15 7 L18 12" /><path d="M18 12 L19 18" />
  </g>
  <circle cx="6.3" cy="11" r="1.6" fill="currentColor" stroke="none" />
  <circle cx="17.7" cy="11" r="1.6" fill="currentColor" stroke="none" />
</svg>`;
const WINTER_ICON_LEGS = `<svg viewBox="0 0 24 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
  <g stroke-width="1.6" opacity="0.3">
    <circle cx="12" cy="3.5" r="2.2" /><path d="M9 7 L15 7" /><path d="M9 7 L8 16 L16 16 L15 7" />
    <path d="M9 7 L6 12 L5 18" /><path d="M15 7 L18 12 L19 18" />
  </g>
  <g stroke-width="2.6">
    <path d="M9.5 16 L8 22" /><path d="M8 22 L7.3 27" /><path d="M14.5 16 L16 22" /><path d="M16 22 L16.7 27" />
  </g>
</svg>`;
const WINTER_ICON_SHOULDERS_ABS = `<svg viewBox="0 0 24 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
  <g stroke-width="1.6" opacity="0.3">
    <circle cx="12" cy="3.5" r="2.2" /><path d="M9 7 L8 16 L16 16 L15 7" />
    <path d="M9 7 L6 12 L5 18" /><path d="M15 7 L18 12 L19 18" />
    <path d="M9.5 16 L8 22 L7.3 27" /><path d="M14.5 16 L16 22 L16.7 27" />
  </g>
  <g stroke-width="2.6"><path d="M8.5 7.4 L15.5 7.4" /></g>
  <circle cx="8.5" cy="7.4" r="1.9" fill="currentColor" stroke="none" />
  <circle cx="15.5" cy="7.4" r="1.9" fill="currentColor" stroke="none" />
  <g stroke-width="1.8"><path d="M10.5 12 L13.5 12" /><path d="M10.5 14.6 L13.5 14.6" /></g>
</svg>`;
const WINTER_ICON_CHEST_TRICEPS = `<svg viewBox="0 0 24 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
  <g stroke-width="1.6" opacity="0.3">
    <circle cx="12" cy="3.5" r="2.2" /><path d="M9 7 L15 7" /><path d="M9 7 L8 16 L16 16 L15 7" />
    <path d="M9 7 L6 12" /><path d="M15 7 L18 12" />
    <path d="M9.5 16 L8 22 L7.3 27" /><path d="M14.5 16 L16 22 L16.7 27" />
  </g>
  <g stroke-width="2.6">
    <path d="M9 7 L8.4 11.5 L15.6 11.5 L15 7" /><path d="M6 12 L5 18" /><path d="M18 12 L19 18" />
  </g>
</svg>`;
const WINTER_ICON_CARDIO = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M3 12 L7 12 L9 6 L12 18 L14 9 L16 14 L18 12 L21 12" />
</svg>`;
// Extra body-region icons for the Custom Day picker (Winter theme), beyond
// the ones the fixed 5-day plan already needed.
const WINTER_ICON_FULL_BODY = `<svg viewBox="0 0 24 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="12" cy="3.5" r="2.2" stroke-width="1.6" opacity="0.3" />
  <g stroke-width="2.6">
    <path d="M9 7 L15 7" /><path d="M9 7 L8 16 L16 16 L15 7" />
    <path d="M9 7 L6 12 L5 18" /><path d="M15 7 L18 12 L19 18" />
    <path d="M9.5 16 L8 22 L7.3 27" /><path d="M14.5 16 L16 22 L16.7 27" />
  </g>
</svg>`;
const WINTER_ICON_UPPER_BODY = `<svg viewBox="0 0 24 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="12" cy="3.5" r="2.2" stroke-width="1.6" opacity="0.3" />
  <g stroke-width="1.6" opacity="0.3">
    <path d="M9.5 16 L8 22 L7.3 27" /><path d="M14.5 16 L16 22 L16.7 27" />
  </g>
  <g stroke-width="2.6">
    <path d="M9 7 L15 7" /><path d="M9 7 L8 16 L16 16 L15 7" />
    <path d="M9 7 L6 12 L5 18" /><path d="M15 7 L18 12 L19 18" />
  </g>
</svg>`;
const WINTER_ICON_GLUTES = `<svg viewBox="0 0 24 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
  <g stroke-width="1.6" opacity="0.3">
    <circle cx="12" cy="3.5" r="2.2" /><path d="M9 7 L15 7" />
    <path d="M9 7 L8 15.5" /><path d="M15 7 L16 15.5" />
    <path d="M9 7 L6 12 L5 18" /><path d="M15 7 L18 12 L19 18" />
    <path d="M8.5 19.5 L7.3 27" /><path d="M15.5 19.5 L16.7 27" />
  </g>
  <g stroke-width="2.8">
    <path d="M7.5 15.5 Q9 20 12 19.3 Q15 20 16.5 15.5" />
    <path d="M12 16.8 L12 19.3" stroke-width="1.6" />
  </g>
</svg>`;
const WINTER_ICON_ABS = `<svg viewBox="0 0 24 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
  <g stroke-width="1.6" opacity="0.3">
    <circle cx="12" cy="3.5" r="2.2" /><path d="M9 7 L15 7" /><path d="M9 7 L8 16 L16 16 L15 7" />
    <path d="M9 7 L6 12 L5 18" /><path d="M15 7 L18 12 L19 18" />
    <path d="M9.5 16 L8 22 L7.3 27" /><path d="M14.5 16 L16 22 L16.7 27" />
  </g>
  <g stroke-width="1.9">
    <path d="M10.3 9.6 L13.7 9.6" /><path d="M10.3 12.2 L13.7 12.2" /><path d="M10.3 14.8 L13.7 14.8" />
  </g>
</svg>`;
const WINTER_ICON_SHOULDERS = `<svg viewBox="0 0 24 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
  <g stroke-width="1.6" opacity="0.3">
    <circle cx="12" cy="3.5" r="2.2" /><path d="M9 7 L8 16 L16 16 L15 7" />
    <path d="M9 7 L6 12 L5 18" /><path d="M15 7 L18 12 L19 18" />
    <path d="M9.5 16 L8 22 L7.3 27" /><path d="M14.5 16 L16 22 L16.7 27" />
  </g>
  <g stroke-width="2.6"><path d="M8.5 7.4 L15.5 7.4" /></g>
  <circle cx="8.5" cy="7.4" r="1.9" fill="currentColor" stroke="none" />
  <circle cx="15.5" cy="7.4" r="1.9" fill="currentColor" stroke="none" />
</svg>`;
const WINTER_ICON_CHEST = `<svg viewBox="0 0 24 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
  <g stroke-width="1.6" opacity="0.3">
    <circle cx="12" cy="3.5" r="2.2" /><path d="M9 7 L15 7" /><path d="M9 7 L8 16 L16 16 L15 7" />
    <path d="M9 7 L6 12 L5 18" /><path d="M15 7 L18 12 L19 18" />
    <path d="M9.5 16 L8 22 L7.3 27" /><path d="M14.5 16 L16 22 L16.7 27" />
  </g>
  <g stroke-width="2.6"><path d="M9 7 L8.4 11.5 L15.6 11.5 L15 7" /></g>
</svg>`;
const WINTER_ICON_CLASS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="8" cy="6" r="2.1" fill="currentColor" stroke="none" />
  <path d="M8 8.6 C5 9 4.3 11.5 4.3 14.5 L4.3 18" />
  <path d="M8 8.6 C11 9 11.7 11.5 11.7 14.5 L11.7 18" />
  <circle cx="16.5" cy="6" r="2.1" fill="currentColor" stroke="none" />
  <path d="M16.5 8.6 C13.8 9 13.1 11.5 13.1 14.5 L13.1 18" />
  <path d="M16.5 8.6 C19.2 9 19.9 11.5 19.9 14.5 L19.9 18" />
</svg>`;

const CARDIO_META = { id: 'cardio', name: 'Cardio', icon: '🍁', color: '#a0653a', holidayIcon: '🦌', holidayColor: '#a8463a', winterIcon: WINTER_ICON_CARDIO, winterColor: '#4a7a99' };
const CARDIO_ACTIVITIES = ['Incline Treadmill Walk', 'StairMaster', 'Spin Bike', 'Elliptical', 'Swimming', 'Outdoor Run/Walk', 'Other'];

const CLASS_META = { id: 'class', name: 'Class', icon: '🧘', color: '#6b4570', holidayIcon: '🎄', holidayColor: '#3f7a52', winterIcon: WINTER_ICON_CLASS, winterColor: '#5d8fa3' };
const CLASS_TYPES = ['Lagree', 'Spin', 'Pilates', 'Yoga', 'Hot Yoga', 'Hot Pilates', 'Other'];

// Config driving the two "simple" activity types (not the fixed 5-day lifting
// plan): a single activity/type pick + duration + optional notes each.
const ACTIVITY_TYPES = {
  cardio: { meta: CARDIO_META, options: CARDIO_ACTIVITIES, optionLabel: 'Activity', saveLabel: 'Save Cardio' },
  class: { meta: CLASS_META, options: CLASS_TYPES, optionLabel: 'Class type', saveLabel: 'Save Class' },
};

// Every user-created custom day gets this same warm-up/cool-down automatically
// (not authored per custom day) so the log form stays consistent without
// making the "create a day" form ask for stretch routines too.
const GENERIC_WARMUP = {
  cardio: CARDIO_WARMUP_NOTE,
  stretches: ['Arm circles — 2×10 each direction', 'Leg swings — 10 each direction per leg', 'Body weight squats — 2×10'],
};
const GENERIC_COOLDOWN = {
  target: 'whatever you trained',
  stretches: [
    "Child's pose — 30 sec",
    'Standing forward fold — 30 sec',
    'Cross-body shoulder stretch — 20 sec each arm',
    'Standing quad stretch — 20 sec each leg',
  ],
};

// Quick-pick options for the custom day creator. Icons are drawn from the same
// fall reference set used elsewhere, skipping ones already assigned to a
// built-in day/activity. Colors stay in the same warm/muted family as the
// built-in day colors but are new hues so custom days stay visually distinct.
const CUSTOM_DAY_ICON_PRESETS = ['🍷', '🥾', '🌰', '🥧', '🍯', '🧺', '🧸', '🍪', '🦔', '🪵'];
const CUSTOM_DAY_COLOR_PRESETS = ['#3d5a6c', '#a85a6b', '#4a6741', '#7a4a2b', '#8a6d3f', '#5c4a6b'];

// Same custom-day presets, swapped in when the Holiday theme is active, so
// a day created in December still gets on-theme suggestions.
const CUSTOM_DAY_ICON_PRESETS_HOLIDAY = ['🎄', '🎁', '⛄', '❄️', '🦌', '🧦', '🍪', '🕯️', '🔔', '🧣'];
const CUSTOM_DAY_COLOR_PRESETS_HOLIDAY = ['#b7342f', '#2f6b4a', '#a8822f', '#8c2f3a', '#3d6b7a', '#5c4a6b'];

// Winter theme's custom-day presets: hand-drawn body-region icons (same
// language as the fixed-day icons) instead of emoji, covering common custom
// workout focuses beyond the fixed plan's own muscle groups.
const CUSTOM_DAY_ICON_PRESETS_WINTER = [
  WINTER_ICON_FULL_BODY,
  WINTER_ICON_UPPER_BODY,
  WINTER_ICON_LEGS,
  WINTER_ICON_GLUTES,
  WINTER_ICON_ABS,
  WINTER_ICON_SHOULDERS,
  WINTER_ICON_CHEST,
  WINTER_ICON_BACK_BICEPS,
  WINTER_ICON_CARDIO,
  WINTER_ICON_CLASS,
];
const CUSTOM_DAY_COLOR_PRESETS_WINTER = ['#3f6e8c', '#3f8f95', '#5a7fa6', '#2f5c75', '#6fa3b8', '#4a7a99'];

const WORKOUT_PLAN = [
  {
    id: 'back-biceps',
    name: 'Back / Biceps',
    icon: '🧣',
    color: '#8c3a4a',
    holidayIcon: '🧤',
    holidayColor: '#c0203d',
    winterIcon: WINTER_ICON_BACK_BICEPS,
    winterColor: '#3f6e8c',
    warmup: { cardio: CARDIO_WARMUP_NOTE, stretches: UPPER_BODY_WARMUP_STRETCHES },
    cooldown: BACK_BICEPS_COOLDOWN,
    exercises: [
      { name: 'Lat Machine Wide Grip Pulldown', sets: 3, reps: 10, unit: 'lbs' },
      { name: 'Cable Seated Row', sets: 3, reps: 10, unit: 'lbs' },
      { name: 'Dumbbell Standing Row', sets: 3, reps: 10, unit: 'lbs', equipmentSwitchable: true },
      { name: 'Dumbbell Bicep Curl', sets: 3, reps: 10, unit: 'lbs' },
      { name: 'Dumbbell Single Arm Bent Over Row', sets: 3, reps: 10, unit: 'lbs', perSide: true },
      { name: 'Dumbbell Incline Rear Row', sets: 3, reps: 10, unit: 'lbs' },
      { name: 'Dumbbell Incline Bicep Curl', sets: 3, reps: 10, unit: 'lbs' },
      { name: 'Hyperextension Roman Chair', sets: 3, reps: 10, unit: 'bodyweight' },
      { name: 'Superman', sets: 3, reps: 10, unit: 'bodyweight' },
    ],
  },
  {
    id: 'legs',
    name: 'Legs',
    icon: '🎃',
    color: '#6b7d4f',
    holidayIcon: '⛄',
    holidayColor: '#2f6b4a',
    winterIcon: WINTER_ICON_LEGS,
    winterColor: '#3f8f95',
    warmup: { cardio: CARDIO_WARMUP_NOTE, stretches: LEG_WARMUP_STRETCHES },
    cooldown: LEGS_COOLDOWN,
    exercises: [
      { name: 'Dumbbell Squat', sets: 3, reps: 10, unit: 'lbs', equipmentSwitchable: true },
      { name: 'Dumbbell Reverse Lunge', sets: 3, reps: 10, unit: 'lbs', perSide: true },
      { name: 'Dumbbell Step Up', sets: 3, reps: 8, unit: 'lbs', perSide: true },
      { name: 'Dumbbell Split Squat', sets: 3, reps: 8, unit: 'lbs', perSide: true },
      { name: 'Side Lunge', sets: 3, reps: 10, unit: 'bodyweight', perSide: true },
      { name: 'Dumbbell Glute Bridge Floor', sets: 3, reps: 10, unit: 'lbs' },
      { name: 'Fire Hydrant', sets: 3, reps: 10, unit: 'bodyweight', perSide: true },
      { name: 'Machine Leg Press', sets: 3, reps: 10, unit: 'lbs' },
      { name: 'Leg Press Machine Calf Raise', sets: 3, reps: 10, unit: 'lbs' },
    ],
  },
  {
    id: 'shoulders-abs',
    name: 'Shoulders / Abs',
    icon: '☕',
    color: '#d2691e',
    holidayIcon: '🔔',
    holidayColor: '#a8822f',
    winterIcon: WINTER_ICON_SHOULDERS_ABS,
    winterColor: '#5a7fa6',
    warmup: { cardio: CARDIO_WARMUP_NOTE, stretches: UPPER_BODY_WARMUP_STRETCHES },
    cooldown: SHOULDERS_ABS_COOLDOWN,
    exercises: [
      { name: 'Dumbbell Seated Shoulder Press', sets: 3, reps: 10, unit: 'lbs', equipmentSwitchable: true },
      { name: 'Dumbbell Single Arm Lateral Raise', sets: 3, reps: 10, unit: 'lbs', perSide: true },
      { name: 'Dumbbell Front Raise', sets: 3, reps: 10, unit: 'lbs' },
      { name: 'Dumbbell 90 Degree Lateral Raise', sets: 3, reps: 10, unit: 'lbs' },
      { name: 'Dumbbell Upright Row', sets: 3, reps: 10, unit: 'lbs' },
      { name: 'Machine Seated Shoulder Press', sets: 3, reps: 10, unit: 'lbs' },
      { name: 'Dumbbell Side Bend', sets: 3, reps: 10, unit: 'lbs', perSide: true },
      { name: 'Toe Touch', sets: 3, reps: 10, unit: 'bodyweight' },
      { name: 'V Up', sets: 3, reps: 10, unit: 'bodyweight' },
    ],
  },
  {
    id: 'chest-triceps',
    name: 'Chest / Triceps',
    icon: '🧶',
    color: '#b5482f',
    holidayIcon: '🎁',
    holidayColor: '#8c2f3a',
    winterIcon: WINTER_ICON_CHEST_TRICEPS,
    winterColor: '#2f5c75',
    warmup: { cardio: CARDIO_WARMUP_NOTE, stretches: UPPER_BODY_WARMUP_STRETCHES },
    cooldown: CHEST_TRICEPS_COOLDOWN,
    exercises: [
      { name: 'Dumbbell Bench Press', sets: 3, reps: 10, unit: 'lbs', equipmentSwitchable: true },
      { name: 'Bench Dip', sets: 3, reps: 10, unit: 'bodyweight' },
      { name: 'Dumbbell Pullover', sets: 3, reps: 10, unit: 'lbs' },
      { name: 'Dumbbell Tricep Kickback', sets: 3, reps: 10, unit: 'lbs', perSide: true },
      { name: 'Dumbbell Incline Bench Chest Press', sets: 3, reps: 10, unit: 'lbs', equipmentSwitchable: true },
      { name: 'Cable Straight Bar Tricep Pushdown', sets: 3, reps: 10, unit: 'lbs' },
      { name: 'Cable Single Arm Standing Fly', sets: 3, reps: 10, unit: 'lbs', perSide: true },
      { name: 'Machine Seated Chest Fly', sets: 3, reps: 10, unit: 'lbs' },
    ],
  },
  {
    id: 'legs-optional',
    name: 'Legs (Optional)',
    icon: '🍂',
    color: '#c48a1f',
    holidayIcon: '❄️',
    holidayColor: '#3d6b7a',
    winterIcon: WINTER_ICON_LEGS,
    winterColor: '#6fa3b8',
    warmup: { cardio: CARDIO_WARMUP_NOTE, stretches: LEG_WARMUP_STRETCHES },
    cooldown: LEGS_COOLDOWN,
    exercises: [
      { name: 'Dumbbell Front Squat', sets: 3, reps: 10, unit: 'lbs', equipmentSwitchable: true },
      { name: 'Dumbbell Deadlift', sets: 3, reps: 10, unit: 'lbs', equipmentSwitchable: true },
      { name: 'Dumbbell Forward Lunge', sets: 3, reps: 8, unit: 'lbs', perSide: true },
      { name: 'Box Pistol Squat', sets: 3, reps: 8, unit: 'bodyweight', perSide: true },
      { name: 'Dumbbell Walking Lunge', sets: 3, reps: 8, unit: 'lbs', perSide: true },
      { name: 'Dumbbell Calf Raise', sets: 3, reps: 10, unit: 'lbs' },
      { name: 'Straight Leg Kickback', sets: 3, reps: 10, unit: 'bodyweight', perSide: true },
      { name: 'Single Leg Glute Bridge', sets: 3, reps: 10, unit: 'bodyweight', perSide: true },
    ],
  },
];

// Extra searchable suggestions for the Custom Day exercise name field,
// covering equipment types the fixed 5-day plan doesn't already have an
// exercise for. Merged below with every exercise name already used in
// WORKOUT_PLAN so the full history (built-in days + custom days) groups
// under one consistent name in Trends.
const EXTRA_EXERCISE_NAME_PRESETS = [
  // Barbell
  'Barbell Back Squat',
  'Barbell Front Squat',
  'Barbell Deadlift',
  'Barbell Romanian Deadlift',
  'Barbell Bench Press',
  'Barbell Incline Bench Press',
  'Barbell Overhead Press',
  'Barbell Row',
  'Barbell Hip Thrust',
  'Barbell Lunge',
  'Barbell Good Morning',
  'Barbell Bicep Curl',
  'Barbell Shrug',
  // Dumbbell (beyond what's already in the fixed plan)
  'Dumbbell Goblet Squat',
  'Dumbbell Romanian Deadlift',
  'Dumbbell Chest Fly',
  'Dumbbell Skull Crusher',
  'Dumbbell Hammer Curl',
  'Dumbbell Concentration Curl',
  'Dumbbell Renegade Row',
  'Dumbbell Thruster',
  'Dumbbell Lateral Lunge',
  'Dumbbell Arnold Press',
  // Cable
  'Cable Squat',
  'Cable Deadlift',
  'Cable Chest Press',
  'Cable Face Pull',
  'Cable Bicep Curl',
  'Cable Glute Kickback',
  'Cable Tricep Rope Pushdown',
  'Cable Crossover',
  'Cable Woodchopper',
  // Bodyweight
  'Push Up',
  'Pull Up',
  'Chin Up',
  'Tricep Dip',
  'Plank',
  'Mountain Climber',
  'Burpee',
  'Jump Squat',
  'Sit Up',
  'Bicycle Crunch',
  // Machine
  'Adductor Machine',
  'Abductor Machine',
  'Glute Master',
  'Hack Squat Machine',
  'Leg Press Machine',
  'Leg Extension Machine',
  'Seated Leg Curl Machine',
  'Lying Leg Curl Machine',
  'Hip Thrust Machine',
  'Glute Kickback Machine',
  'Calf Raise Machine',
  'Smith Machine Squat',
  'Chest Press Machine',
  'Pec Deck / Chest Fly Machine',
  'Shoulder Press Machine',
  'Rear Delt Fly Machine',
  'Lat Pulldown Machine',
  'Seated Row Machine',
  'Assisted Pull-Up Machine',
  'Assisted Dip Machine',
  'Bicep Curl Machine',
  'Preacher Curl Machine',
  'Tricep Extension Machine',
  'Ab Crunch Machine',
  'Torso Rotation Machine',
  'Multi-Hip Machine',
  'Reverse Hyperextension Machine',
];

const EXERCISE_NAME_PRESETS = Array.from(
  new Set([...WORKOUT_PLAN.flatMap((day) => day.exercises.map((ex) => ex.name)), ...EXTRA_EXERCISE_NAME_PRESETS])
).sort((a, b) => a.localeCompare(b));
