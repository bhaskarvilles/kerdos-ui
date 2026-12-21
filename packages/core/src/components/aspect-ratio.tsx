/**
 * AspectRatio Component
 * Displays content within a desired ratio
 */
'use client'

import * as AspectRatioPrimitive from '@radix-ui/react-aspect-ratio'

/**
 * Keeps its child at a fixed width-to-height ratio.
 *
 * @example
 * ```tsx
 * <AspectRatio ratio={16 / 9}><img src="..." alt="" className="h-full w-full object-cover" /></AspectRatio>
 * ```
 */
export const AspectRatio = AspectRatioPrimitive.Root
