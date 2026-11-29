// Settings for the two-part evaluation study (eval/). It has its own page, styles and app
// (index.html, style.css, app.js here); answers use the same row format as the other studies,
// so the same Google Sheet script (apps-script/Code.gs) works for it. See README, "Evaluation study".
window.STUDY_CONFIG = {
  // Change this when you start a new round, so returning raters start fresh.
  studyId: "avatar-eval-v1",

  title: "ASL Avatar Evaluation",

  // The web app URL of this study's own Google Sheet ("Avatar eval study results"). Leave empty
  // to run in demo mode: answers stay in the browser (and are sent once a URL is filled in).
  scriptUrl: "https://script.google.com/macros/s/AKfycbzzrTy45y1uPXbmLtAKnLC5G6ls0zVctaMtzFoqt6KStAUX0GCdCCz8lYIbT_evuEBAVw/exec",

  intro: `In this study you will watch short clips of American Sign Language. Each clip shows a real person signing an English sentence next to four 3D avatars, and you rate how well each avatar signs it.

There are no right or wrong answers; we are interested in your own judgement.`,

  // Highlighted box on the welcome page and before each part; `short` is repeated above the questions of every clip.
  focus: {
    title: "Please focus on the hands",
    text: "Rate the signing mainly by what the hands express: handshapes, hand and arm movements, and where the hands are placed. Facial expressions and mouth movements are not part of this evaluation, so please do not let them affect your ratings.",
    short: "Judge the hands only. Facial expression is not part of this evaluation.",
  },

  notes: [
    "Please use a computer rather than a phone.",
    "You can replay each clip as often as you like before answering.",
    "Your progress is saved: close the page and come back later with the same participant ID.",
    "We do not ask for your name or any contact details.",
  ],

  consent: "I agree to take part in this study and understand my answers will be recorded anonymously.",

  // Background questions, asked once before Part 1. Same as the other studies, so groups can be compared.
  survey: [
    {
      id: "hearing_status",
      text: "Which best describes your hearing status?",
      options: [
        { value: "Deaf", label: "Deaf" },
        { value: "Hard of hearing", label: "Hard of hearing" },
        { value: "Hearing", label: "Hearing" },
        { value: "Prefer not to say", label: "Prefer not to say" },
      ],
    },
    {
      id: "asl_level",
      text: "How would you rate your ASL proficiency?",
      options: [
        { value: "1 None", label: "No knowledge of ASL" },
        { value: "2 Beginner", label: "Beginner: I know some signs or basic phrases" },
        { value: "3 Intermediate", label: "Intermediate: I can hold simple conversations" },
        { value: "4 Advanced", label: "Advanced: I can follow most conversations comfortably" },
        { value: "5 Native/fluent", label: "Native or fluent: ASL is my first language, or I use it fluently every day" },
      ],
    },
    {
      id: "asl_age_learned",
      text: "At what age did you start learning ASL?",
      options: [
        { value: "1 From birth", label: "From birth (e.g., I grew up with ASL at home)" },
        { value: "2 Age 1-5", label: "Between ages 1 and 5" },
        { value: "3 Age 6-12", label: "Between ages 6 and 12" },
        { value: "4 Age 13-17", label: "Between ages 13 and 17" },
        { value: "5 Age 18+", label: "Age 18 or older" },
        { value: "6 Never", label: "I have not learned ASL" },
      ],
    },
    {
      id: "asl_years",
      text: "How many years have you been using ASL?",
      options: [
        { value: "0 None", label: "I don't use ASL" },
        { value: "1 Under 1 year", label: "Less than 1 year" },
        { value: "2 1-3 years", label: "1–3 years" },
        { value: "3 4-10 years", label: "4–10 years" },
        { value: "4 Over 10 years", label: "More than 10 years" },
      ],
    },
    {
      id: "asl_frequency",
      text: "How often do you use ASL?",
      options: [
        { value: "1 Daily", label: "Daily" },
        { value: "2 Weekly", label: "Weekly" },
        { value: "3 Monthly", label: "Monthly" },
        { value: "4 Rarely", label: "Rarely" },
        { value: "5 Never", label: "Never" },
      ],
    },
  ],

  // The parts, in the order raters see them. Clips are shuffled within each part. A part with
  // skip: true is left out of the study (its clips and answers stay as they are).
  parts: [
    {
      id: "compare",
      name: "Compare four avatars",
      summary: "Rate four avatars from 1 to 5, then pick the best one.",
      // Labels drawn above the video's panels, left to right.
      panels: ["GT Video", "Avatar A", "Avatar B", "Avatar C", "Avatar D"],
      instructions: `Each clip shows the real signer (GT Video) on the left and four avatars, A, B, C and D. The avatars were created by computer from the English sentence alone; they never saw the video, so they will not copy the signer's exact timing or style.

Watch the clip, then rate each avatar from 1 to 5 for how well its signing conveys the meaning of the real signer:

5 Fully: the same meaning as the real signer; a signer would understand it without the English text.
4 Mostly: the meaning is clear; small errors in handshape or movement do not change it.
3 Partly: about half of the meaning comes across; some signs are unclear or wrong.
2 Barely: only a few signs are recognizable; the overall meaning is lost.
1 Not at all: no recognizable signs, or a different meaning.

Finally, choose the one avatar that conveys the meaning best. If several seem close, pick the one you think is slightly better.`,
      // The questions asked for each clip, in order. A question with rows asks the same scale once per row
      // (one saved answer per row id). value: what is saved; the Sheet's Mapping tab says which system each letter is.
      questions: [
        {
          id: "rating",
          text: "How well does each avatar convey the meaning of the signing in the real video (GT Video)?",
          scale: true,
          rows: [
            { id: "rating_A", label: "Avatar A" },
            { id: "rating_B", label: "Avatar B" },
            { id: "rating_C", label: "Avatar C" },
            { id: "rating_D", label: "Avatar D" },
          ],
          options: [
            { value: "1", label: "Not at all" },
            { value: "2", label: "Barely" },
            { value: "3", label: "Partly" },
            { value: "4", label: "Mostly" },
            { value: "5", label: "Fully" },
          ],
        },
        {
          id: "best_of_four",
          text: "Which avatar conveys the meaning best?",
          options: [
            { value: "A", label: "Avatar A", keys: ["a"] },
            { value: "B", label: "Avatar B", keys: ["b"] },
            { value: "C", label: "Avatar C", keys: ["c"] },
            { value: "D", label: "Avatar D", keys: ["d"] },
          ],
        },
      ],
    },
    {
      // GT Mesh rating. Set skip: true to leave it out of the study.
      id: "recon",
      skip: false,
      name: "Rate the GT Mesh",
      summary: "Rate how well the GT Mesh reflects the real video (GT Video).",
      panels: ["GT Video", "GT Mesh"],
      instructions: `Each clip shows one sentence in two panels side by side. On the left is a real person signing (GT Video). On the right is a 3D avatar (GT Mesh) that was reconstructed from that real video and should copy the person's motion: hand shapes, arm and hand movements, and body posture.

Watch the clip, then rate how well the GT Mesh reflects the signing in the real video, from 1 (very poorly) to 5 (very well).`,
      question: {
        // Same id, wording and scale as the GT Mesh study (mesh/), so the answers can be compared clip by clip.
        id: "mesh_fidelity",
        text: "How well does the GT Mesh reflect the signing in the real video (GT Video)?",
        scale: true,
        options: [
          { value: "1", label: "Very poorly" },
          { value: "2", label: "Poorly" },
          { value: "3", label: "Moderately" },
          { value: "4", label: "Well" },
          { value: "5", label: "Very well" },
        ],
      },
    },
  ],

  // Raters can answer only after the clip has played to the end once.
  requireFullWatch: true,

  completionCode: "",
};
