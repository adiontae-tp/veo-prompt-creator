"use client";

import { useState, useCallback, useEffect } from "react";

type SelectionGroup =
  | "contentType"
  | "personType"
  | "age"
  | "gender"
  | "ethnicity"
  | "style"
  | "action"
  | "emotion"
  | "dialogue"
  | "setting"
  | "angle"
  | "shot"
  | "movement"
  | "lighting"
  | "mood"
  | "ratio";

type Selections = Record<SelectionGroup, string[]>;

interface Option {
  label: string;
  value: string;
}

interface SectionProps {
  title: string;
  group: SelectionGroup;
  options: Option[];
  selections: Selections;
  onToggle: (group: SelectionGroup, value: string, single: boolean) => void;
  single?: boolean;
  columns?: number;
}

const Section = ({
  title,
  group,
  options,
  selections,
  onToggle,
  single = true,
  columns = 4,
}: SectionProps) => {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wide">
        {title}
      </h3>
      <div
        className="grid gap-2"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {options.map((option) => {
          const isSelected = selections[group].includes(option.value);
          return (
            <button
              key={option.value}
              onClick={() => onToggle(group, option.value, single)}
              className={`px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 border-2 text-center ${
                isSelected
                  ? "bg-gradient-to-r from-violet-500 to-purple-600 text-white border-violet-400 shadow-lg shadow-violet-500/30"
                  : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/20"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// UGC Content Types
const CONTENT_TYPES: Option[] = [
  { label: "Talking Head", value: "talking head video" },
  { label: "Product Review", value: "product review video" },
  { label: "Testimonial", value: "testimonial video" },
  { label: "Tutorial", value: "tutorial video" },
  { label: "Unboxing", value: "unboxing video" },
  { label: "Day in the Life", value: "day in the life vlog" },
  { label: "Get Ready With Me", value: "get ready with me video" },
  { label: "Reaction", value: "reaction video" },
];

// Person Types
const PERSON_TYPES: Option[] = [
  { label: "Content Creator", value: "content creator" },
  { label: "Influencer", value: "influencer" },
  { label: "Customer", value: "happy customer" },
  { label: "Expert", value: "industry expert" },
  { label: "Everyday Person", value: "everyday person" },
  { label: "Professional", value: "professional" },
  { label: "Student", value: "college student" },
  { label: "Parent", value: "parent" },
];

// Age Groups
const AGE_OPTIONS: Option[] = [
  { label: "Teen", value: "teenage" },
  { label: "20s", value: "in their 20s" },
  { label: "30s", value: "in their 30s" },
  { label: "40s", value: "in their 40s" },
  { label: "50s", value: "in their 50s" },
  { label: "60+", value: "senior" },
];

// Gender
const GENDER_OPTIONS: Option[] = [
  { label: "Woman", value: "woman" },
  { label: "Man", value: "man" },
];

// Ethnicity/Appearance
const ETHNICITY_OPTIONS: Option[] = [
  { label: "Caucasian", value: "caucasian" },
  { label: "Black", value: "black" },
  { label: "Asian", value: "asian" },
  { label: "Hispanic", value: "hispanic" },
  { label: "Middle Eastern", value: "middle eastern" },
  { label: "South Asian", value: "south asian" },
  { label: "Mixed", value: "mixed ethnicity" },
];

// Style/Look
const STYLE_OPTIONS: Option[] = [
  { label: "Casual", value: "dressed casually" },
  { label: "Professional", value: "dressed professionally" },
  { label: "Trendy", value: "dressed trendy and stylish" },
  { label: "Athleisure", value: "wearing athleisure" },
  { label: "Minimal", value: "dressed minimally" },
  { label: "Glam", value: "dressed glamorously" },
  { label: "Cozy", value: "dressed cozy in loungewear" },
  { label: "Business", value: "in business attire" },
];

// Actions
const ACTION_OPTIONS: Option[] = [
  { label: "Speaking to Camera", value: "speaking directly to camera" },
  { label: "Holding Product", value: "holding and showing a product" },
  { label: "Demonstrating", value: "demonstrating how to use something" },
  { label: "Reacting", value: "reacting with surprise and excitement" },
  { label: "Explaining", value: "explaining enthusiastically" },
  { label: "Reviewing", value: "giving an honest review" },
  { label: "Unboxing", value: "opening and unboxing a package" },
  { label: "Applying Product", value: "applying a product" },
  { label: "Showing Results", value: "showing before and after results" },
  { label: "Recommending", value: "recommending to viewers" },
  { label: "Comparing", value: "comparing two options" },
  { label: "Storytelling", value: "telling a personal story" },
];

// Emotions
const EMOTION_OPTIONS: Option[] = [
  { label: "Excited", value: "looking excited and enthusiastic" },
  { label: "Happy", value: "smiling and happy" },
  { label: "Genuine", value: "looking genuine and authentic" },
  { label: "Surprised", value: "pleasantly surprised" },
  { label: "Impressed", value: "looking impressed" },
  { label: "Confident", value: "confident and assured" },
  { label: "Friendly", value: "warm and friendly" },
  { label: "Relatable", value: "relatable and down-to-earth" },
];

// Dialogue Options - Practice Plan App Testimonials
const DIALOGUE_OPTIONS: Option[] = [
  // Core Value Props
  { label: "Eliminates Guesswork", value: "says: That's why the Practice Plan App is crucial. We eliminate the guesswork. Every drill, every transition, every water break is scheduled." },
  { label: "Game Changer", value: "says: This app has been an absolute game changer for my coaching." },
  { label: "Saves Hours", value: "says: I used to spend hours planning practice. Now it takes me minutes." },
  { label: "Finally Organized", value: "says: For the first time ever, my practices are actually organized." },
  { label: "No More Chaos", value: "says: No more standing around wondering what to do next. Everything is planned out." },

  // Time & Efficiency
  { label: "More Time Coaching", value: "says: I spend less time planning and more time actually coaching my players." },
  { label: "Quick Setup", value: "says: I can set up an entire week of practices in under 10 minutes." },
  { label: "Night Before Stress", value: "says: No more staying up the night before trying to figure out what we're doing at practice." },
  { label: "Streamlined Process", value: "says: The whole planning process is just so streamlined now." },
  { label: "Time Back", value: "says: This app gave me my evenings back. I actually have time for my family now." },

  // Organization & Structure
  { label: "Every Minute Planned", value: "says: Every single minute of practice is accounted for. It's beautiful." },
  { label: "Smooth Transitions", value: "says: The transitions between drills are so smooth now. No more wasted time." },
  { label: "Perfect Flow", value: "says: Practice just flows perfectly from one drill to the next." },
  { label: "Nothing Forgotten", value: "says: I never forget anything anymore. It's all right there in the app." },
  { label: "Structure Kids Need", value: "says: Kids thrive with structure, and this app helps me provide exactly that." },

  // Team Improvement
  { label: "Team Got Better", value: "says: My team has gotten so much better since I started using this." },
  { label: "Players Love It", value: "says: My players actually love practice now because it's well organized." },
  { label: "Focused Practice", value: "says: Our practices are so much more focused. We get twice as much done." },
  { label: "Real Results", value: "says: We're seeing real results on the field because of how we practice now." },
  { label: "Maximized Time", value: "says: We maximize every second of practice time now." },

  // Coach Perspective
  { label: "Wish I Had Sooner", value: "says: I wish I had this when I first started coaching." },
  { label: "Confident Coach", value: "says: I feel so much more confident walking into practice now." },
  { label: "Professional Feel", value: "says: It makes me feel like a professional coach, even though I'm a volunteer." },
  { label: "Prepared Always", value: "says: I'm always prepared now. No more winging it." },
  { label: "Stress Free", value: "says: Coaching used to stress me out. Now I actually enjoy it." },

  // Specific Features
  { label: "Drill Library", value: "says: The drill library is incredible. So many options for every skill." },
  { label: "Easy to Use", value: "says: It's so easy to use. Even if you're not tech savvy, you can figure it out." },
  { label: "Drag and Drop", value: "says: I just drag and drop drills into my practice plan. It's that simple." },
  { label: "Timer Feature", value: "says: The built-in timer keeps everything on track. No more running over." },
  { label: "Share with Team", value: "says: I can share the practice plan with my assistant coaches instantly." },

  // Parent/Player Testimonials
  { label: "Parent Noticed", value: "says: Even the parents have noticed how much more organized practices are." },
  { label: "Kids Engaged", value: "says: My kid actually stays engaged the whole practice now." },
  { label: "Player Progress", value: "says: I've seen my skills improve so much since coach started using this." },
  { label: "Fun Practices", value: "says: Practice is actually fun now because we're always doing something." },
  { label: "No Standing Around", value: "says: We don't just stand around anymore. Every minute counts." },

  // Different Sports Context
  { label: "Soccer Coach", value: "says: As a soccer coach, this app has transformed how I run training sessions." },
  { label: "Basketball Coach", value: "says: Basketball practice used to be chaos. Not anymore." },
  { label: "Baseball Coach", value: "says: Managing batting practice, fielding drills, everything is so much easier now." },
  { label: "Football Coach", value: "says: With so many players to manage, this app is essential." },
  { label: "Youth Sports", value: "says: Youth sports coaching just got a whole lot easier." },

  // Recommendations
  { label: "Tell Everyone", value: "says: I tell every coach I know about this app." },
  { label: "Must Have", value: "says: If you're coaching, you need this app. Period." },
  { label: "Try It", value: "says: Just try it for one practice. You'll never go back." },
  { label: "Worth Every Penny", value: "says: It's worth every penny. Best investment I've made for my team." },
  { label: "Download Now", value: "says: Seriously, download it right now. You won't regret it." },

  // Problem/Solution
  { label: "Used to Wing It", value: "says: I used to just wing it at practice. That doesn't work." },
  { label: "Frustrated Before", value: "says: I was so frustrated with how practices were going. Then I found this." },
  { label: "Kids Were Bored", value: "says: My players were getting bored and distracted. This fixed that." },
  { label: "Wasted Time Before", value: "says: We used to waste so much time. Now every minute is productive." },
  { label: "Finally Found It", value: "says: I've tried other apps. This is the one that actually works." },
];

// Settings
const SETTING_OPTIONS: Option[] = [
  { label: "Bedroom", value: "in a cozy bedroom" },
  { label: "Living Room", value: "in a stylish living room" },
  { label: "Kitchen", value: "in a modern kitchen" },
  { label: "Bathroom", value: "in a clean bathroom" },
  { label: "Office", value: "in a home office" },
  { label: "Outdoors", value: "outdoors in natural setting" },
  { label: "Cafe", value: "in a trendy cafe" },
  { label: "Car", value: "sitting in a car" },
  { label: "Gym", value: "at the gym" },
  { label: "Studio", value: "in a content studio with ring light" },
  { label: "Neutral BG", value: "against a clean neutral background" },
  { label: "Aesthetic BG", value: "with aesthetic background decor" },
];

// Camera Angles
const ANGLE_OPTIONS: Option[] = [
  { label: "Eye Level", value: "eye-level shot" },
  { label: "Slight High", value: "slightly high angle, flattering" },
  { label: "Low Angle", value: "low angle, powerful" },
  { label: "Selfie Style", value: "selfie angle, handheld" },
];

// Shot Types
const SHOT_OPTIONS: Option[] = [
  { label: "Close Up", value: "close-up shot" },
  { label: "Medium", value: "medium shot, waist up" },
  { label: "Medium Close", value: "medium close-up, chest up" },
  { label: "Wide", value: "wide shot, full body" },
];

// Camera Movement
const MOVEMENT_OPTIONS: Option[] = [
  { label: "Static", value: "static camera" },
  { label: "Slight Movement", value: "subtle natural movement" },
  { label: "Handheld", value: "handheld authentic feel" },
  { label: "Slow Zoom In", value: "slow zoom in" },
];

// Lighting
const LIGHTING_OPTIONS: Option[] = [
  { label: "Ring Light", value: "ring light, even lighting" },
  { label: "Natural", value: "natural window light" },
  { label: "Soft Studio", value: "soft studio lighting" },
  { label: "Golden Hour", value: "warm golden hour light" },
  { label: "Bright & Airy", value: "bright and airy lighting" },
  { label: "Moody", value: "moody dramatic lighting" },
];

// Mood/Vibe
const MOOD_OPTIONS: Option[] = [
  { label: "Authentic", value: "authentic UGC feel" },
  { label: "Professional", value: "polished and professional" },
  { label: "Casual", value: "casual and relaxed vibe" },
  { label: "Energetic", value: "high energy and dynamic" },
  { label: "Intimate", value: "intimate and personal" },
  { label: "Aspirational", value: "aspirational lifestyle" },
];

// Aspect Ratio
const RATIO_OPTIONS: Option[] = [
  { label: "9:16 Vertical", value: "9:16 vertical format" },
  { label: "1:1 Square", value: "1:1 square format" },
  { label: "16:9 Landscape", value: "16:9 landscape format" },
  { label: "4:5 Portrait", value: "4:5 portrait format" },
];

export default function VeoPromptBuilder() {
  const [toast, setToast] = useState("");

  const [selections, setSelections] = useState<Selections>({
    contentType: [],
    personType: [],
    age: [],
    gender: [],
    ethnicity: [],
    style: [],
    action: [],
    emotion: [],
    dialogue: [],
    setting: [],
    angle: [],
    shot: [],
    movement: [],
    lighting: [],
    mood: [],
    ratio: [],
  });

  const handleToggle = useCallback(
    (group: SelectionGroup, value: string, single: boolean) => {
      setSelections((prev) => {
        const current = prev[group];
        if (single) {
          return {
            ...prev,
            [group]: current.includes(value) ? [] : [value],
          };
        } else {
          return {
            ...prev,
            [group]: current.includes(value)
              ? current.filter((v) => v !== value)
              : [...current, value],
          };
        }
      });
    },
    []
  );

  const generatePrompt = useCallback(() => {
    const parts: string[] = [];

    // Build subject description
    const subjectParts: string[] = [];

    if (selections.gender.length > 0) {
      let subject = `A ${selections.gender[0]}`;
      if (selections.age.length > 0) subject = `A ${selections.age[0]} ${selections.gender[0]}`;
      if (selections.ethnicity.length > 0) subject = `A ${selections.ethnicity[0]} ${selections.age.length > 0 ? selections.age[0] : ''} ${selections.gender[0]}`.replace(/\s+/g, ' ');
      subjectParts.push(subject.trim());
    }

    if (selections.personType.length > 0 && subjectParts.length > 0) {
      subjectParts[0] += `, ${selections.personType[0]}`;
    } else if (selections.personType.length > 0) {
      subjectParts.push(`A ${selections.personType[0]}`);
    }

    if (selections.style.length > 0) {
      subjectParts.push(selections.style[0]);
    }

    if (selections.emotion.length > 0) {
      subjectParts.push(selections.emotion[0]);
    }

    if (selections.action.length > 0) {
      subjectParts.push(selections.action[0]);
    }

    if (selections.setting.length > 0) {
      subjectParts.push(selections.setting[0]);
    }

    if (subjectParts.length > 0) {
      parts.push(subjectParts.join(", "));
    }

    // Dialogue - what they say
    if (selections.dialogue.length > 0) {
      parts.push(selections.dialogue[0]);
    }

    // Content type
    if (selections.contentType.length > 0) {
      parts.push(selections.contentType[0]);
    }

    // Technical specs
    const techParts: string[] = [];
    if (selections.shot.length > 0) techParts.push(selections.shot[0]);
    if (selections.angle.length > 0) techParts.push(selections.angle[0]);
    if (selections.movement.length > 0) techParts.push(selections.movement[0]);
    if (techParts.length > 0) parts.push(techParts.join(", "));

    // Lighting
    if (selections.lighting.length > 0) {
      parts.push(selections.lighting[0]);
    }

    // Mood
    if (selections.mood.length > 0) {
      parts.push(selections.mood[0]);
    }

    // Aspect ratio
    if (selections.ratio.length > 0) {
      parts.push(selections.ratio[0]);
    }

    return parts.length > 0 ? parts.join(". ") + "." : "";
  }, [selections]);

  const [prompt, setPrompt] = useState("");

  useEffect(() => {
    setPrompt(generatePrompt());
  }, [generatePrompt]);

  const copyPrompt = () => {
    if (prompt) {
      navigator.clipboard.writeText(prompt);
      setToast("Copied!");
      setTimeout(() => setToast(""), 2000);
    }
  };

  const clearAll = () => {
    setSelections({
      contentType: [],
      personType: [],
      age: [],
      gender: [],
      ethnicity: [],
      style: [],
      action: [],
      emotion: [],
      dialogue: [],
      setting: [],
      angle: [],
      shot: [],
      movement: [],
      lighting: [],
      mood: [],
      ratio: [],
    });
    setToast("Cleared!");
    setTimeout(() => setToast(""), 2000);
  };

  const selectionCount = Object.values(selections).flat().length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent mb-2">
            UGC Prompt Builder
          </h1>
          <p className="text-slate-400">
            Click to select options • Build your perfect UGC video prompt
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Character & Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Content Type */}
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <h2 className="text-lg font-semibold text-white mb-4">Content Type</h2>
              <Section
                title=""
                group="contentType"
                options={CONTENT_TYPES}
                selections={selections}
                onToggle={handleToggle}
                columns={4}
              />
            </div>

            {/* Character */}
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <h2 className="text-lg font-semibold text-white mb-4">Character</h2>

              <Section
                title="Gender"
                group="gender"
                options={GENDER_OPTIONS}
                selections={selections}
                onToggle={handleToggle}
                columns={2}
              />

              <Section
                title="Age"
                group="age"
                options={AGE_OPTIONS}
                selections={selections}
                onToggle={handleToggle}
                columns={6}
              />

              <Section
                title="Ethnicity"
                group="ethnicity"
                options={ETHNICITY_OPTIONS}
                selections={selections}
                onToggle={handleToggle}
                columns={4}
              />

              <Section
                title="Type"
                group="personType"
                options={PERSON_TYPES}
                selections={selections}
                onToggle={handleToggle}
                columns={4}
              />

              <Section
                title="Style"
                group="style"
                options={STYLE_OPTIONS}
                selections={selections}
                onToggle={handleToggle}
                columns={4}
              />
            </div>

            {/* Action & Emotion */}
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <h2 className="text-lg font-semibold text-white mb-4">Action & Emotion</h2>

              <Section
                title="What are they doing?"
                group="action"
                options={ACTION_OPTIONS}
                selections={selections}
                onToggle={handleToggle}
                columns={3}
              />

              <Section
                title="How do they feel?"
                group="emotion"
                options={EMOTION_OPTIONS}
                selections={selections}
                onToggle={handleToggle}
                columns={4}
              />
            </div>

            {/* What They Say - Practice Plan App */}
            <div className="bg-gradient-to-br from-emerald-500/10 to-green-600/10 rounded-2xl p-5 border border-emerald-500/30">
              <h2 className="text-lg font-semibold text-white mb-2">What They Say</h2>
              <p className="text-sm text-slate-400 mb-4">Practice Plan App testimonials</p>

              <Section
                title="Core Benefits"
                group="dialogue"
                options={DIALOGUE_OPTIONS.slice(0, 5)}
                selections={selections}
                onToggle={handleToggle}
                columns={3}
              />

              <Section
                title="Time & Efficiency"
                group="dialogue"
                options={DIALOGUE_OPTIONS.slice(5, 10)}
                selections={selections}
                onToggle={handleToggle}
                columns={3}
              />

              <Section
                title="Organization"
                group="dialogue"
                options={DIALOGUE_OPTIONS.slice(10, 15)}
                selections={selections}
                onToggle={handleToggle}
                columns={3}
              />

              <Section
                title="Team Results"
                group="dialogue"
                options={DIALOGUE_OPTIONS.slice(15, 20)}
                selections={selections}
                onToggle={handleToggle}
                columns={3}
              />

              <Section
                title="Coach Experience"
                group="dialogue"
                options={DIALOGUE_OPTIONS.slice(20, 25)}
                selections={selections}
                onToggle={handleToggle}
                columns={3}
              />

              <Section
                title="App Features"
                group="dialogue"
                options={DIALOGUE_OPTIONS.slice(25, 30)}
                selections={selections}
                onToggle={handleToggle}
                columns={3}
              />

              <Section
                title="Parent & Player"
                group="dialogue"
                options={DIALOGUE_OPTIONS.slice(30, 35)}
                selections={selections}
                onToggle={handleToggle}
                columns={3}
              />

              <Section
                title="Sports Specific"
                group="dialogue"
                options={DIALOGUE_OPTIONS.slice(35, 40)}
                selections={selections}
                onToggle={handleToggle}
                columns={3}
              />

              <Section
                title="Recommendations"
                group="dialogue"
                options={DIALOGUE_OPTIONS.slice(40, 45)}
                selections={selections}
                onToggle={handleToggle}
                columns={3}
              />

              <Section
                title="Problem & Solution"
                group="dialogue"
                options={DIALOGUE_OPTIONS.slice(45, 50)}
                selections={selections}
                onToggle={handleToggle}
                columns={3}
              />
            </div>

            {/* Setting */}
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <h2 className="text-lg font-semibold text-white mb-4">Setting</h2>
              <Section
                title=""
                group="setting"
                options={SETTING_OPTIONS}
                selections={selections}
                onToggle={handleToggle}
                columns={4}
              />
            </div>

            {/* Camera & Lighting */}
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <h2 className="text-lg font-semibold text-white mb-4">Camera & Lighting</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Section
                    title="Shot Type"
                    group="shot"
                    options={SHOT_OPTIONS}
                    selections={selections}
                    onToggle={handleToggle}
                    columns={2}
                  />

                  <Section
                    title="Angle"
                    group="angle"
                    options={ANGLE_OPTIONS}
                    selections={selections}
                    onToggle={handleToggle}
                    columns={2}
                  />
                </div>

                <div>
                  <Section
                    title="Movement"
                    group="movement"
                    options={MOVEMENT_OPTIONS}
                    selections={selections}
                    onToggle={handleToggle}
                    columns={2}
                  />

                  <Section
                    title="Lighting"
                    group="lighting"
                    options={LIGHTING_OPTIONS}
                    selections={selections}
                    onToggle={handleToggle}
                    columns={2}
                  />
                </div>
              </div>
            </div>

            {/* Mood & Format */}
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <h2 className="text-lg font-semibold text-white mb-4">Mood & Format</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Section
                  title="Vibe"
                  group="mood"
                  options={MOOD_OPTIONS}
                  selections={selections}
                  onToggle={handleToggle}
                  columns={2}
                />

                <Section
                  title="Aspect Ratio"
                  group="ratio"
                  options={RATIO_OPTIONS}
                  selections={selections}
                  onToggle={handleToggle}
                  columns={2}
                />
              </div>
            </div>
          </div>

          {/* Right Column - Output */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 bg-gradient-to-br from-violet-500/10 to-purple-600/10 rounded-2xl p-5 border border-violet-500/30">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Your Prompt</h2>
                <span className="text-xs text-slate-400 bg-white/10 px-2 py-1 rounded-full">
                  {selectionCount} selected
                </span>
              </div>

              <div className="bg-black/40 rounded-xl p-4 min-h-[200px] mb-4 border border-white/10">
                <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                  {prompt || "Select options above to build your prompt..."}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={copyPrompt}
                  disabled={!prompt}
                  className="flex-1 py-3 px-4 rounded-xl font-semibold bg-gradient-to-r from-violet-500 to-purple-600 text-white hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Copy Prompt
                </button>
                <button
                  onClick={clearAll}
                  className="py-3 px-4 rounded-xl font-semibold bg-white/10 text-slate-300 hover:bg-white/20 transition-all"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Toast */}
        <div
          className={`fixed bottom-6 right-6 bg-violet-500 text-white px-5 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg ${
            toast
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4 pointer-events-none"
          }`}
        >
          {toast}
        </div>
      </div>
    </div>
  );
}
