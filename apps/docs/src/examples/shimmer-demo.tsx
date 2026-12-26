import { Shimmer } from '@kerdosui/react'

export default function ShimmerDemo() {
  return (
    <div className="flex flex-col items-center gap-3 text-sm">
      <Shimmer>Thinking...</Shimmer>
      <Shimmer duration={3} className="text-lg font-semibold">
        Searching 1,240 documents
      </Shimmer>
    </div>
  )
}
