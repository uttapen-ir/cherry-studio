import type { AgentSessionScheduledRun } from '@shared/ai/agentSessionDelivery'

import type { MessageListItem } from '../types'

/** The task run whose report a user message carries, from its delivery or a forked copy's snapshot. */
export function getScheduledRunReport(
  message: Pick<MessageListItem, 'role' | 'delivery' | 'scheduledRunReport'>
): AgentSessionScheduledRun | undefined {
  if (message.role !== 'user') return undefined
  return message.delivery?.scheduledRun ?? message.scheduledRunReport
}

/** The task a report came from: its recorded name, else the run session's name, else its ID. */
export function scheduledRunReportTaskName(run: AgentSessionScheduledRun, senderSessionName?: string): string {
  return run.taskName ?? (senderSessionName?.trim() || run.taskId)
}
