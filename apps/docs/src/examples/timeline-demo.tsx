'use client'
import { GitCommit, Rocket, AlertTriangle, UserPlus } from 'lucide-react'
import { Timeline, TimelineItem } from '@kerdosui/react'

export default function TimelineDemo() {
  return (
    <Timeline className="w-full max-w-md">
      <TimelineItem icon={<Rocket />} status="success" title="Deployed to production" time="2 min ago">
        Version 2.1.0 is live in all regions.
      </TimelineItem>
      <TimelineItem icon={<AlertTriangle />} status="warning" title="Latency above threshold" time="1 h ago">
        p95 reached 480 ms for 6 minutes.
      </TimelineItem>
      <TimelineItem icon={<GitCommit />} title="Merged pull request #482" time="3 h ago">
        Add keyboard shortcuts to the command palette.
      </TimelineItem>
      <TimelineItem icon={<UserPlus />} title="Grace joined the team" time="Yesterday" />
    </Timeline>
  )
}
