import type { PresetPrompt } from './types';

export const COLOR_GRADE_PROMPTS: PresetPrompt[] = [
  {
    name: 'Blade Runner 2049',
    prompt: 'Apply a moody, cyberpunk color grade with high contrast, dominant teal and orange tones, and a slightly desaturated, cinematic look reminiscent of the film Blade Runner 2049.',
  },
  {
    name: 'The Matrix',
    prompt: 'Grade the image with the iconic green-tinted, monochromatic digital aesthetic of The Matrix. Increase contrast and add a cool, dystopian feel.',
  },
  {
    name: 'Wes Anderson',
    prompt: 'Implement a whimsical, symmetrical color palette with pastel yellows, pinks, and blues. Keep the image bright, with slightly desaturated but distinct colors, capturing the signature style of Wes Anderson.',
  },
  {
    name: 'Mad Max: Fury Road',
    prompt: 'Transform the image with a high-contrast, heavily saturated orange and teal color grade. Boost the vibrancy to create a post-apocalyptic, high-octane desert feel like Mad Max: Fury Road.',
  },
  {
    name: 'Golden Hour Glow',
    prompt: 'Bathe the image in a warm, soft, golden light, enhancing highlights and creating a dreamy, magical atmosphere reminiscent of sunset.',
  },
  {
    name: 'Neon Dreams',
    prompt: 'Introduce vibrant neon pink and cyan lighting, especially in the shadows and highlights, to give the image a futuristic, Blade Runner-esque nightlife feel.',
  },
  {
    name: 'Vintage Film',
    prompt: 'Apply a retro film look with slightly faded colors, increased grain, and a warm, nostalgic tint. Mute the blacks and give it an analog feel.',
  },
  {
    name: 'Film Noir',
    prompt: 'Convert the image to a high-contrast black and white. Deepen the blacks and brighten the whites to create dramatic shadows and a classic, mysterious Film Noir atmosphere.',
  },
];


export const EDIT_MODE_PROMPTS: PresetPrompt[] = [
    {
        name: 'Must Try: Subway Scene',
        prompt: 'Recreate the scene as a photorealistic, long-exposure photograph of a subway platform. The subject from the original image should be the person walking past, captured with significant motion blur from a slow shutter speed. They should be wearing blue jeans. The background must remain perfectly sharp. The main background element is a large pavement mosaic sign reading "CosmicEternity/ACC" in white tiles on a black tile background, with glossy white subway tile walls and a modern, metallic silver bench below the sign. Use bright, even fluorescent lighting. The aesthetic is urban, clean, and graphic with a minimalist black, white, and silver color palette.',
    },
    {
        name: 'Surreal Scenery',
        prompt: 'Change the background to a surreal, dreamlike landscape with floating islands and a pastel-colored sky.'
    },
    {
        name: 'Fantasy Glimmer',
        prompt: 'Add magical, glowing particles of light floating around the subject and enhance the background with subtle fantasy elements.'
    },
    {
        name: 'Cinematic Rain',
        prompt: 'Add realistic, cinematic rain to the scene, including wet surfaces and reflections. Make the mood dramatic and slightly melancholic.'
    },
    {
        name: 'Holographic Overlay',
        prompt: 'Superimpose a semi-transparent, futuristic holographic interface or data display over the image.'
    }
];