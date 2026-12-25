/* GitHub Release Studio adapter for the locally bundled github-chinese engine (MIT). */
import { createController, type Controller, type ControllerSettings } from '../vendor/github-chinese/src/core/controller'
import { createChineseReadme, type ChineseReadme } from '../vendor/github-chinese/src/core/chinese-readme'
import { createReleaseDownloads, type ReleaseDownloads } from '../vendor/github-chinese/src/core/release-downloads'
import { TURBO_RESET_EVENT, TURBO_TRANSLATING_EVENT } from '../vendor/github-chinese/src/core/turbo-bridge'
import { zhCN } from '../vendor/github-chinese/src/locales/zh-CN'
import { DEFAULT_BILINGUAL_SCOPES, isBilingualStyle } from '../vendor/github-chinese/src/shared/bilingual'
import { sanitizeTimeFormat } from '../vendor/github-chinese/src/shared/time-format'
import type { ReleaseCountsResult, ReleaseRef } from '../vendor/github-chinese/src/shared/github-api'

// These globals are supplied by common.js in the same isolated world.
declare const EXT: { runtime: {
  id: string
  getURL(path: string): string
  onMessage: { addListener(listener: (msg: { type?: string; settings?: unknown } | undefined,
    sender: { id?: string; url?: string; tab?: unknown }) => void): void }
} }
declare function bgSend(type: string, payload?: object): Promise<{ settings?: unknown; error?: string; assets?: unknown; limitedUntil?: unknown }>
declare function releasePage(url: string): { repo: string; tag: string } | null
declare function sameRepo(a: string, b: string): boolean
declare function parseAssetUrl(url: string): { owner: string; repo: string; tag: string; asset: string } | null

const sensitivePath = /^\/(?:login|logout|session|sessions|signup|join|password_reset|oauth|checkout)(?:\/|$)|^\/settings\/(?:billing|payments|tokens|personal-access-tokens)(?:\/|$)/i
const README_LABELS: Record<string, string> = {
  readmeSwitched: '已切换到中文版',
  showOriginal: '显示原文',
  showChinese: '显示中文版',
}

export function translationSettings(value: Record<string, unknown>): ControllerSettings {
  return {
    enabled: true,
    translation: value.translation === true,
    bilingual: value.bilingual === true,
    bilingualStyle: isBilingualStyle(value.bilingualStyle) ? value.bilingualStyle : 'inline',
    bilingualScopes: DEFAULT_BILINGUAL_SCOPES,
    translateTime: value.translateTime === true,
    timeFormat: value.timeFormat === 'custom' ? 'custom' : 'default',
    customTimeFormat: sanitizeTimeFormat(value.customTimeFormat),
    translateTitle: true,
    excludedPaths: [],
  }
}

export async function requestReleaseCounts(release: ReleaseRef): Promise<ReleaseCountsResult> {
  const page = releasePage(location.href)
  const repo = `${release.owner}/${release.repo}`
  if (!page || !sameRepo(page.repo, repo) || (page.tag && page.tag !== release.tag)) return { kind: 'failed' }
  const result = await bgSend('release-counts', { repo, tag: release.tag })
  if (result.error || !Array.isArray(result.assets)) return { kind: 'failed' }
  const counts = new Map<string, number>()
  for (const item of result.assets) {
    const url = item && typeof item.url === 'string' ? parseAssetUrl(item.url) : null
    if (url && sameRepo(`${url.owner}/${url.repo}`, repo) && url.tag === release.tag && url.asset === item.name &&
        Number.isSafeInteger(item.downloads) && item.downloads >= 0) counts.set(url.asset, item.downloads)
  }
  const until = typeof result.limitedUntil === 'number' && result.limitedUntil > Date.now() ? result.limitedUntil : undefined
  return until && !counts.size ? { kind: 'limited', until } : { kind: 'ok', counts, ...(until ? { limitedUntil: until } : {}) }
}

if (location.origin === 'https://github.com' && window.top === window) {
  let controller: Controller | undefined
  let readme: ChineseReadme | undefined
  let downloads: ReleaseDownloads | undefined
  let current: Record<string, unknown> | undefined
  let revision = 0
  const workerUrl = EXT.runtime.getURL('src/worker.js')

  window.addEventListener(TURBO_TRANSLATING_EVENT, (event) => {
    if (controller?.translator.active) event.preventDefault()
  })

  function sync(): void {
    if (!current || !document.documentElement) return
    const settings = translationSettings(current)
    if (controller) controller.updateSettings(settings)
    else if (settings.translation) controller = createController({
      bundle: zhCN,
      timeLang: 'zh-CN',
      settings,
      customEntries: {},
      isPathExcluded: pathname => sensitivePath.test(pathname),
      onReset: () => { window.dispatchEvent(new Event(TURBO_RESET_EVENT)) },
    })
    if (settings.translation && current.chineseReadme === true) {
      if (readme) readme.refresh()
      else readme = createChineseReadme(document, {
        active: () => current?.translation === true && current?.chineseReadme === true,
        locale: () => 'zh-CN',
        label: key => README_LABELS[key] ?? '',
      })
    } else {
      readme?.stop()
      readme = undefined
    }
    if (current.downloadCount === true) {
      downloads ??= createReleaseDownloads(document, {
        active: () => current?.downloadCount === true && !!releasePage(location.href),
        lang: () => 'zh-CN',
        label: count => `下载 ${count} 次`,
        request: requestReleaseCounts,
      })
    } else {
      downloads?.stop()
      downloads = undefined
    }
  }

  function apply(value: unknown): void {
    if (typeof value !== 'object' || !value || !('translation' in value) || !('downloadCount' in value)) return
    current = value as Record<string, unknown>
    sync()
  }

  document.addEventListener('DOMContentLoaded', sync, { once: true })
  EXT.runtime.onMessage.addListener((msg, sender) => {
    if (sender.id !== EXT.runtime.id || sender.tab || sender.url !== workerUrl || msg?.type !== 'settings-updated') return
    revision++
    apply(msg.settings)
  })
  void bgSend('page-settings').then(response => { if (!revision) apply(response.settings) })
}
