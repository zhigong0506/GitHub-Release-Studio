/* Shared type declarations for the classic-script extension sources. */

declare function importScripts(...urls: string[]): void;

interface Window {
  __grsMirrorUi?: boolean;
}

type SiteKind = 'path' | 'prefix';
type BilingualStyle = 'inline' | 'brackets' | 'hover';
type TimeFormat = 'default' | 'custom';

interface Route {
  name: string;
  prefix: string;
}

interface RouteRow extends Route {
  authorized?: boolean;
  enabled?: boolean;
}

interface Site {
  name: string;
  base: string;
  kind: SiteKind;
}

interface Settings {
  concurrency: number;
  subfolder: boolean;
  autoProbe: boolean;
  maxRetries: number;
  extraRoutes: Route[];
  useMirrors: boolean;
  notify: boolean;
  translation: boolean;
  chineseReadme: boolean;
  bilingual: boolean;
  bilingualStyle: BilingualStyle;
  captureLinks: boolean;
  translateTime: boolean;
  timeFormat: TimeFormat;
  customTimeFormat: string;
  downloadCount: boolean;
  segEnabled: boolean;
  threads: number;
  segMaxMB: number;
  preferRoute: string;
  ghBoost: boolean;
  ghSite: string;
  ghSiteCustom: string;
  ghSiteCache: string;
  enabledMirrors: string[];
  poolCustomized: boolean;
}

interface PageSettings {
  captureLinks: boolean;
  translation: boolean;
  chineseReadme: boolean;
  bilingual: boolean;
  bilingualStyle: BilingualStyle;
  translateTime: boolean;
  timeFormat: TimeFormat;
  customTimeFormat: string;
  downloadCount: boolean;
}

interface AssetInfo {
  owner: string;
  repo: string;
  tag: string;
  asset: string;
}

interface PageInfo {
  repo: string;
  tag: string;
}

interface ReleaseAsset {
  name: string;
  size: number;
  downloads: number | null;
  digest: string;
  url: string;
}

interface Release {
  tag: string;
  name: string;
  prerelease: boolean;
  published: string | null;
  assets: ReleaseAsset[];
}

interface ReleaseList {
  repo: string;
  via: string;
  releases: Release[];
}

interface AssetItem {
  url: string;
  name: string;
  size: number | null;
  tag?: string;
  downloads?: number | null;
}

interface ContentAsset {
  url: string;
  name: string;
  size: number | null;
  tag: string;
}

interface CacheEntry<T> {
  value: T;
  until: number;
}

interface EnqueueReply {
  added?: number;
  duplicate?: number;
  invalid?: number;
  full?: number;
  error?: string;
}

interface MirrorWebStat {
  ok: boolean;
  kind?: string;
  ms: number;
  ttfb?: number;
  reason?: string;
  code?: number;
  final?: string;
  ts?: number;
}

interface PrecheckResult {
  ok: boolean;
  ms: number;
  opaque?: boolean;
  reason?: string;
}

interface MirrorPreStat extends PrecheckResult {
  ts: number;
}

interface MirrorDlStat {
  ok: boolean;
  bps: number;
  ms: number;
  code: number;
  err: string;
  ts: number;
}

interface MirrorStatRecord {
  web?: MirrorWebStat;
  pre?: MirrorPreStat;
  dl?: MirrorDlStat;
}

interface MirrorCandidate {
  origin: string;
  base: string;
  prefix: string;
  host: string;
  name: string;
  kind: string;
  knownKind: boolean;
  inRoutes: boolean;
  inSites: boolean;
}

interface MirrorRow extends MirrorCandidate {
  authorized?: boolean;
  enabled?: boolean;
  web?: MirrorWebStat | null;
  pre?: MirrorPreStat | null;
  dl?: MirrorDlStat | null;
  saveError?: string;
}

interface SiteProbeRow {
  name?: string;
  base: string;
  kind: string;
  ok: boolean;
  ms: number;
  ttfb: number;
  code: number;
  reason: string;
  final: string;
  ts?: number;
}

interface SiteProbeEntry {
  ts: number;
  list: SiteProbeRow[];
}

interface SiteProbeReport {
  ts?: number;
  expiresAt?: number;
  list: SiteProbeRow[];
  cached?: boolean;
  error?: string;
}

interface ProbeRow {
  name: string;
  prefix: string;
  ok: boolean;
  bps: number;
  bytes: number;
  partial: boolean;
  ms: number;
  elapsed: number;
  code: number;
  err: string;
}

interface MeasureRow {
  prefix: string;
  ok?: boolean;
  bps?: number;
}

interface ProbeEntry {
  ts: number;
  list: ProbeRow[];
}

interface ProbeReport {
  ts: number;
  expiresAt?: number;
  list: ProbeRow[];
}

interface ProbePoolReply {
  list?: MirrorRow[];
  ts?: number;
  dlAttempted?: boolean;
  dlMeasured?: boolean;
  error?: string;
}

interface PoolState {
  candidates?: MirrorRow[];
  routes?: RouteRow[];
  sites?: Array<Site | null>;
}

interface MirrorPoolReply extends PoolState {
  list?: MirrorRow[];
  dlAttempted?: boolean;
  dlMeasured?: boolean;
  error?: string;
  pool?: unknown;
  settings?: Settings;
  siteProbe?: SiteProbeEntry | null;
}

interface MirrorPoolState extends PoolState {
  pool: unknown;
  settings: Settings;
  candidates: MirrorRow[];
  routes: RouteRow[];
  sites: Array<Site | null>;
  siteProbe: SiteProbeEntry | null;
}

interface SettingsReply {
  settings: Settings;
  configured?: boolean;
  error?: string;
}

interface PageSettingsReply {
  settings?: PageSettings;
  error?: string;
}

interface StateReply {
  tasks: TaskView[];
  pending?: number;
  histVer?: number;
  historyTotal?: number;
  error?: string;
}

interface HistoryReply {
  hist: Record<string, number>;
  ver: number;
  error?: string;
}

interface ListReleasesReply extends ReleaseList {
  error?: string;
}

interface ListAssetsReply {
  repo: string;
  via: string;
  release: Release;
  error?: string;
}

interface ProbeReply extends ProbeReport {
  error?: string;
}

interface OpenMirrorReply {
  ok?: boolean;
  site?: Site;
  fallback?: boolean;
  reused?: boolean;
  error?: string;
}

interface OpenSourceReply {
  ok?: boolean;
  reused?: boolean;
  error?: string;
}

interface MirrorSwitchReply {
  ok?: boolean;
  site?: Site;
  url?: string;
  error?: string;
}

interface RefreshPoolReply {
  from?: string;
  count?: number;
  error?: string;
}

interface TokenReply {
  ok?: boolean;
  configured?: boolean;
  error?: string;
}

interface SimpleReply {
  ok?: boolean;
  error?: string;
}

type TaskStatus = 'queued' | 'probing' | 'downloading' | 'paused' | 'done' | 'failed' | 'canceled';

interface TaskSample {
  now: number;
  n: number;
}

interface TaskLane {
  n: string;
  p: string;
  bps: number;
  on: number;
  dead: boolean;
}

interface TaskStatusLike {
  status: TaskStatus;
}

interface Task {
  id: string;
  url: string;
  name: string;
  path: string;
  size: number;
  total: number;
  received: number;
  status: TaskStatus;
  tries: number;
  route: string;
  error: string;
  speed?: number;
  segmented?: boolean;
  dlId?: number;
  blob?: string;
  opening?: boolean;
  controlling?: boolean;
  sample?: TaskSample | null;
  single?: boolean;
  attempt?: number;
  mirrorEpoch?: number;
  mirrorOrigins?: string[];
  mirrorRevoked?: boolean;
  lanes?: TaskLane[];
}

interface TaskView {
  id: string;
  name: string;
  url: string;
  status: TaskStatus;
  route: string;
  size: number;
  total: number;
  received: number;
  speed: number;
  error: string;
  segmented: boolean;
  lanes?: TaskLane[];
}

interface Viewer {
  role: 'ui' | 'off' | 'mirror' | 'page';
  url?: string;
  repo?: string;
  releases?: boolean;
}

interface RouteChoice {
  name: string;
  prefix: string;
  bps?: number;
  preferred?: boolean;
}

interface OffLaneInput {
  url: string;
  name: string;
  prefix: string;
  hint: number;
}

interface OffMessage {
  type: string;
  id: string;
  assetUrl: string;
  size: number;
  digest: string;
  threads?: number;
  preferred?: number;
  urls?: unknown;
  url?: string;
  total?: number;
  received?: number;
  speed?: number;
  lanes?: TaskLane[];
  message?: string;
  target?: string;
  [key: string]: unknown;
}

interface MirrorPanelChanged {
  candidates?: MirrorRow[];
  settings?: Settings | null;
  routes?: RouteRow[];
  error?: string;
}

interface MirrorPanelOptions {
  root: HTMLElement;
  summaryEl?: HTMLElement | null;
  statusEl?: HTMLElement | null;
  renderReport?: (box: HTMLElement, list: MirrorRow[]) => void;
  onStatus?: (message: string, error?: boolean) => void;
  onChanged?: (state: MirrorPanelChanged) => void;
}

interface MirrorPanelInstance {
  refresh(keepSelection?: boolean): Promise<MirrorPoolReply | null>;
  probeAll(extra?: { origins?: string[] }): Promise<MirrorPoolReply | null>;
}

interface MirrorPanelGlobal {
  create(opts: MirrorPanelOptions): MirrorPanelInstance;
}

declare var MirrorPanel: MirrorPanelGlobal;

interface AssetRowRef {
  row: HTMLLabelElement;
  check: HTMLInputElement;
  badge: HTMLSpanElement;
}

interface QueueCounts {
  active: number;
  paused: number;
}

interface QueueRowRef {
  row: HTMLDivElement;
  tag: HTMLSpanElement;
  details: HTMLDivElement;
  progress: HTMLProgressElement;
  actions: HTMLDivElement;
  pause: HTMLButtonElement;
  busy: boolean;
  mode: string;
}

interface StudioUI {
  el<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string | null, text?: string | null): HTMLElementTagNameMap[K];
  text(node: HTMLElement, value: string): void;
  button(className: string, label: string): HTMLButtonElement;
  status(node: HTMLElement, message: string, error?: boolean): void;
  enqueueMessage(r: EnqueueReply): string;
  assetRow<T extends AssetItem>(item: T, onCheck: (item: T, checked: boolean) => void, showCount: boolean): AssetRowRef;
  paintAsset(ref: AssetRowRef, selected: boolean, task?: TaskStatusLike | null, downloaded?: number | null): void;
  taskIndex(tasks: TaskView[]): Map<string, TaskView>;
  queue(box: HTMLElement, report: (message: string, error?: boolean) => void, refresh: () => unknown): (tasks: TaskView[]) => QueueCounts;
}

interface ContentPanelView {
  host: HTMLDivElement;
  fab: HTMLButtonElement;
  card: HTMLElement;
  close: HTMLButtonElement;
  list: HTMLDivElement;
  all: HTMLButtonElement;
  go: HTMLButtonElement;
  status: HTMLDivElement;
  assetTitle: HTMLHeadingElement;
  queueTitle: HTMLHeadingElement;
  queuePainter: (tasks: TaskView[]) => QueueCounts;
}
