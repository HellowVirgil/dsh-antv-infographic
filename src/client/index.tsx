/** DSH browser entry: use the chat markdown slot on DSH 0.4. */
import type { Context } from '@deepseek-ai/cordis'
import type { MarkdownDelegateFenceInfo } from '@deepseek-ai/dsh-client-ui-primitives/client'
import type { ReactNode } from 'react'
import { prefetchInfographicAsset } from './asset-loader.ts'
import { installDomFenceRenderer } from './dom-fence.tsx'
import {
  renderInfographicFence, renderInfographicFenceNode,
  type InfographicFenceContext,
} from './fence-render.tsx'
import { ensureInfographicStyles } from './styles.ts'

const slot = 'conversation.chat.markdown.fence'
type FenceProps = MarkdownDelegateFenceInfo & { children?: ReactNode }
interface FenceSlots {
  inject(name: typeof slot, mount: () => () => void): () => void
  register(options: { name: typeof slot; key: string; id: string }, layer: (props: FenceProps) => ReactNode): () => void
}

export const inject = ['slots']

export function InfographicLayer({ code, streaming, children }: FenceProps): ReactNode {
  return renderInfographicFenceNode(code, 'infographic', !streaming) ?? children
}

export function apply(ctx: Context): () => void {
  ensureInfographicStyles()
  prefetchInfographicAsset()
  const { slots } = ctx as Context & { slots?: FenceSlots }
  if (!slots?.inject || !slots.register) return installDomFenceRenderer()
  return slots.inject(slot, () => {
    const dispose = slots.register({ name: slot, key: 'infographic', id: 'dsh-antv-infographic/fence/infographic' }, InfographicLayer)
    console.info('[dsh-antv-infographic] native fence slot active')
    return dispose
  })
}

export { renderInfographicFence }
export type { InfographicFenceContext }
