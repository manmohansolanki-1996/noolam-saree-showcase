// Builds full Gemini image prompts from short structured descriptors in content/catalog.json,
// so the catalog only needs a few plain-English fields per image, not hand-written prose.

const CAMERA_REALISM =
  "Shot on a 50mm prime lens at f/2, shallow depth of field with soft natural background bokeh, " +
  "candid unposed feel as if caught in a genuine passing moment, natural skin texture with visible " +
  "pores and subtle real-skin imperfections, true-to-life color grading (not oversaturated), slight " +
  "natural film grain, like an unretouched RAW photograph from a real photographer on location — " +
  "not an airbrushed, plastic-skinned or CGI-rendered look.";

const QUALITY_SUFFIX =
  `${CAMERA_REALISM} Accurate hands and anatomy, correct garment construction and drape, no distorted ` +
  "limbs, no duplicated people, no nonsensical text or watermarks, sharp focus on the subject, 4k detail.";

const PRODUCT_QUALITY_SUFFIX =
  "Shot like a real e-commerce product photograph on a real camera with a macro lens, soft natural " +
  "shadow, true fabric texture and weave visible up close, accurate color, no CGI-rendered or plastic " +
  "look, no distorted construction, no text or watermarks, sharp focus, 4k detail.";

const CATEGORY_NOTE = {
  women: "Indian woman model, culturally appropriate heritage styling, tasteful jewellery.",
  men: "Indian male model, regal tailored menswear styling, confident natural pose.",
  kids:
    "Real Indian child model(s), age-appropriate and modest festive clothing, natural candid joyful " +
    "expression, comfortable movement, no adult makeup, no adult poses, no sexualized styling.",
};

const DEFAULT_ASPECT = {
  hero: "16:9",
  archive: "3:4",
  studio: "3:4",
  fanCards: "3:4",
  rail: "3:4",
  museLifestyle: "3:4",
  reels: "9:16",
  occasion: "3:4",
  campaign: "4:3",
};

function base(category, parts) {
  const note = CATEGORY_NOTE[category] || "";
  return [...parts, note, QUALITY_SUFFIX].filter(Boolean).join(" ");
}

function productBase(parts) {
  return [...parts, PRODUCT_QUALITY_SUFFIX].filter(Boolean).join(" ");
}

export function buildPrompt(category, section, item) {
  const aspectRatio = DEFAULT_ASPECT[section] || "3:4";

  switch (section) {
    case "hero":
    case "campaign":
      return {
        aspectRatio,
        prompt: base(category, [
          `A full-bleed candid documentary-style photograph showing ${item.garment}, inside ${item.setting}, as if a photographer walked in and caught the moment naturally.`,
          `Mood: ${item.mood}.`,
        ]),
      };

    case "archive":
      return {
        aspectRatio,
        prompt: base(category, [
          `A tall vertical candid portrait photograph of ${item.garment}, set in ${item.setting}, caught mid-movement or mid-glance rather than stiffly posed.`,
          "Composed for a frame with generous headroom and a plain upper background area suitable for an ornamental arch overlay.",
        ]),
      };

    case "studio":
      return {
        aspectRatio,
        prompt: base(category, [
          `A full-length lookbook photograph of a model wearing a complete styled look: ${item.garment}, photographed candidly against a clean soft warm-ivory backdrop as if stepping forward naturally rather than stiffly posing.`,
          "Soft natural shadow beneath the model, genuine relaxed expression.",
        ]),
      };

    case "fanCards":
      return {
        aspectRatio,
        prompt: base(category, [
          `A full-length fashion photograph of a model wearing ${item.garment}, caught in a natural candid moment — a slight turn, a genuine smile or glance — rather than a stiff pose.`,
          `The background is a clean solid studio colour close to ${item.colorHex}, no scenery, no props, just the model and the colour backdrop.`,
          "Centered composition, soft natural shadow.",
        ]),
      };

    case "rail":
      return {
        aspectRatio,
        prompt: productBase([
          `A product-only photograph of ${item.garment}, shown as a single garment hanging naturally (ghost-mannequin or invisible-mannequin style), no visible person, no face.`,
          "Plain soft neutral white-grey studio background, centered, full garment visible top to bottom.",
        ]),
      };

    case "museLifestyle":
      return {
        aspectRatio,
        prompt: base(category, [
          `A warm candid lifestyle photograph, genuinely caught in motion: ${item.garment}.`,
          "Natural available light, intimate handheld-camera framing, a real documentary snapshot rather than a posed studio shot.",
        ]),
      };

    case "reels":
      return {
        aspectRatio,
        prompt: base(category, [
          `A vertical 9:16 candid photograph styled like a video reel cover, caught mid-action: ${item.garment}.`,
          `Setting mood evokes ${item.location || "an Indian heritage location"}.`,
          "Dynamic, naturally caught composition with room at the bottom for a title caption overlay.",
        ]),
      };

    case "occasion":
      return {
        aspectRatio,
        prompt: base(category, [
          `A tall, elegant candid portrait photograph of ${item.garment}, a genuine unguarded moment rather than a stiff formal pose.`,
          "Rich, celebratory wedding-occasion mood, soft golden-hour or warm indoor light, fine fabric detail clearly visible, arch-topped portrait framing in mind.",
        ]),
      };

    default:
      return {
        aspectRatio: "3:4",
        prompt: base(category, [`${item.garment} in ${item.setting || "a premium Indian fashion setting"}.`]),
      };
  }
}
