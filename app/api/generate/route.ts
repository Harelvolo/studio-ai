import { NextRequest, NextResponse } from 'next/server'
import { fal } from '@fal-ai/client'
import { v2 as cloudinary } from 'cloudinary'
import { studioStyles } from '@/lib/styles'

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

fal.config({
  credentials: process.env.FAL_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { image, styleId, numOutputs } = await request.json()

    if (!image || !styleId) {
      return NextResponse.json({ error: 'Image and style are required' }, { status: 400 })
    }

    const style = studioStyles.find(s => s.id === styleId)
    if (!style) {
      return NextResponse.json({ error: 'Invalid style selected' }, { status: 400 })
    }

    // Upload reference image to Cloudinary to get a public URL
    let imageUrl: string
    try {
      const uploadResult = await cloudinary.uploader.upload(image, {
        folder: 'studioai/references',
        resource_type: 'image',
      })
      imageUrl = uploadResult.secure_url
    } catch (uploadError) {
      console.error('Cloudinary upload error:', uploadError)
      return NextResponse.json({ error: 'Failed to upload reference image' }, { status: 500 })
    }

    // Call fal.ai API with face-preserving model
    // Cast to unknown to accommodate extra fields (image_url, ip_adapter_scale)
    // that the strict SDK types don't include but the API accepts at runtime
    const result = await fal.subscribe('fal-ai/flux/dev', {
      input: {
        prompt: style.prompt,
        negative_prompt: style.negativePrompt,
        image_url: imageUrl,
        num_images: numOutputs,
        image_size: 'square_hd',
        guidance_scale: 3.5,
        num_inference_steps: 28,
        enable_safety_checker: true,
        ip_adapter_scale: 0.8,
      } as unknown as Parameters<typeof fal.subscribe<'fal-ai/flux/dev'>>[1]['input'],
      logs: false,
    })

    // Extract image URLs from the result
    const images = (result.data as { images?: Array<{ url: string }> })?.images?.map((img) => img.url) || []

    if (images.length === 0) {
      return NextResponse.json({ error: 'No images were generated' }, { status: 500 })
    }

    return NextResponse.json({ images })
  } catch (error) {
    console.error('Generation error:', error)
    const message = error instanceof Error ? error.message : 'Failed to generate images'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
