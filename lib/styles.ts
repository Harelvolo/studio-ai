export interface StudioStyle {
  id: string;
  name: string;
  description: string;
  icon: string;
  prompt: string;
  negativePrompt: string;
}

export const studioStyles: StudioStyle[] = [
  {
    id: 'professional-corporate',
    name: 'Professional Corporate',
    description: 'Dark background, dramatic lighting',
    icon: '💼',
    prompt: 'professional corporate headshot portrait, dark charcoal background, dramatic studio lighting, Rembrandt lighting, business formal attire, sharp focus, high quality photography, 8k resolution, photorealistic',
    negativePrompt: 'cartoon, anime, painting, low quality, blurry, distorted face',
  },
  {
    id: 'creative-artist',
    name: 'Creative Artist',
    description: 'Colorful bokeh background',
    icon: '🎨',
    prompt: 'creative artist portrait, colorful bokeh background, vibrant colors, artistic studio lighting, creative professional, dynamic composition, high quality photography, 8k resolution, photorealistic',
    negativePrompt: 'cartoon, anime, painting, low quality, blurry, distorted face',
  },
  {
    id: 'executive-portrait',
    name: 'Executive Portrait',
    description: 'White/grey gradient, soft light',
    icon: '👔',
    prompt: 'executive portrait, white grey gradient background, soft natural diffused lighting, refined professional appearance, elegant composition, high quality photography, 8k resolution, photorealistic',
    negativePrompt: 'cartoon, anime, painting, low quality, blurry, distorted face',
  },
  {
    id: 'fashion-editorial',
    name: 'Fashion Editorial',
    description: 'High contrast, black background',
    icon: '✨',
    prompt: 'fashion editorial portrait, pure black background, high contrast dramatic lighting, fashion magazine quality, editorial style photography, sophisticated look, 8k resolution, photorealistic',
    negativePrompt: 'cartoon, anime, painting, low quality, blurry, distorted face',
  },
  {
    id: 'linkedin-professional',
    name: 'LinkedIn Professional',
    description: 'Light blue/grey, natural light',
    icon: '💡',
    prompt: 'LinkedIn professional headshot, light blue grey gradient background, soft natural window lighting, friendly approachable expression, clean professional look, high quality photography, 8k resolution, photorealistic',
    negativePrompt: 'cartoon, anime, painting, low quality, blurry, distorted face',
  },
  {
    id: 'cinematic',
    name: 'Cinematic',
    description: 'Moody, dark, film-like lighting',
    icon: '🎬',
    prompt: 'cinematic portrait, moody dark atmosphere, film-like lighting, dramatic shadows, anamorphic lens look, movie still quality, deep blacks, cinematic color grading, 8k resolution, photorealistic',
    negativePrompt: 'cartoon, anime, painting, low quality, blurry, distorted face',
  },
  {
    id: 'beauty-glamour',
    name: 'Beauty & Glamour',
    description: 'Soft pink/white, beauty lighting',
    icon: '💎',
    prompt: 'beauty glamour portrait, soft pink white background, professional beauty lighting, butterfly lighting setup, flawless skin, glamorous look, beauty photography, 8k resolution, photorealistic',
    negativePrompt: 'cartoon, anime, painting, low quality, blurry, distorted face',
  },
  {
    id: 'outdoor-studio',
    name: 'Outdoor Studio',
    description: 'Nature blur background, golden hour',
    icon: '🌅',
    prompt: 'outdoor studio portrait, lush nature bokeh background, golden hour warm lighting, natural sunlight, professional outdoor photography, warm color tones, 8k resolution, photorealistic',
    negativePrompt: 'cartoon, anime, painting, low quality, blurry, distorted face',
  },
];
