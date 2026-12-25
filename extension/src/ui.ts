/* Shared, text-only DOM rendering for the popup and isolated Release panel. */
var StudioUI: StudioUI = (function (): StudioUI {
  'use strict';
  var live = new Set<TaskStatus>(['queued', 'probing', 'downloading', 'paused']);
  var labels: Record<TaskStatus, string> = { queued: '排队中', probing: '正在连接', downloading: '下载中', paused: '已暂停', done: '已完成', failed: '失败', canceled: '已取消' };
  var countFormat = new Intl.NumberFormat('zh-CN');
  function el<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string | null, text?: string | null): HTMLElementTagNameMap[K] {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  function text(node: HTMLElement, value: string) { if (node.textContent !== value) node.textContent = value; }
  function button(className: string, label: string): HTMLButtonElement { var b = el('button', className, label); b.type = 'button'; return b; }
  function status(node: HTMLElement, message: string, error?: boolean) { text(node, message || ''); node.classList.toggle('error', !!error); }
  function enqueueMessage(r: EnqueueReply) {
    return [r.added && '已加入 ' + r.added + ' 个', r.duplicate && r.duplicate + ' 个已在队列', r.invalid && r.invalid + ' 个附件无效', r.full && '队列已满'].filter(Boolean).join(' · ') || '没有新增任务';
  }
  function assetRow<T extends AssetItem>(item: T, onCheck: (item: T, checked: boolean) => void, showCount: boolean): AssetRowRef {
    var row = el('label', 'asset-row'), check = el('input'), file = el('span', 'file'), meta = el('span', 'file-meta');
    var badge = el('span', 'tag');
    check.type = 'checkbox';
    check.setAttribute('aria-label', '选择 ' + item.name);
    check.addEventListener('change', function () { onCheck(item, check.checked); });
    var size = item.size != null ? fmtSize(item.size) : '—';
    var count = showCount && item.downloads != null && Number.isSafeInteger(item.downloads) ? countFormat.format(item.downloads) + ' 次下载' : '';
    meta.textContent = count ? size + ' · ' + count : size;
    file.append(el('span', 'file-name', item.name), meta);
    row.append(check, file, badge);
    return { row: row, check: check, badge: badge };
  }
  function paintAsset(ref: AssetRowRef, selected: boolean, task?: TaskStatusLike | null, downloaded?: number | null) {
    var label = task ? labels[task.status] : downloaded ? '已下载' : '';
    ref.check.checked = selected;
    ref.check.disabled = !!task;
    ref.badge.hidden = !label;
    ref.badge.className = 'tag' + (task?.status === 'paused' ? ' paused' : !task && downloaded ? ' done' : '');
    text(ref.badge, label);
  }
  function taskIndex(tasks: TaskView[]): Map<string, TaskView> {
    return new Map(tasks.filter(function (t) { return live.has(t.status); }).map(function (t): [string, TaskView] { return [assetKey(t.url), t]; }));
  }
  function queue(box: HTMLElement, report: (message: string, error?: boolean) => void, refresh: () => unknown): (tasks: TaskView[]) => QueueCounts {
    var rows = new Map<string, QueueRowRef>();
    var empty = el('div', 'queue-empty minor', '暂无下载任务');
    box.append(empty);
    function create(t: TaskView): QueueRowRef {
      var row = el('div', 'task-row'), head = el('div', 'task-head'), name = el('span', 'task-name', t.name);
      var tag = el('span', 'tag'), details = el('div', 'task-meta'), actions = el('div', 'task-actions'), progress = el('progress', 'task-progress');
      var pause = button('text-button', '暂停'), cancel = button('text-button', '取消');
      var ref: QueueRowRef = { row: row, tag: tag, details: details, progress: progress, actions: actions, pause: pause, busy: false, mode: 'pause-task' };
      progress.max = 100;
      progress.setAttribute('aria-label', t.name + ' 下载进度');
      async function control(type: string) {
        if (ref.busy) return;
        ref.busy = pause.disabled = cancel.disabled = true;
        var r = await bgSend<SimpleReply>(type, { id: t.id });
        if (r.error) report(r.error, true);
        await refresh();
        ref.busy = pause.disabled = cancel.disabled = false;
      }
      pause.addEventListener('click', function () { void control(ref.mode); });
      cancel.addEventListener('click', function () { void control('cancel-task'); });
      head.append(name, tag); actions.append(pause, cancel); row.append(head, progress, details, actions);
      return ref;
    }
    return function paint(tasks: TaskView[]): QueueCounts {
      var active = tasks.filter(function (t) { return live.has(t.status); });
      var recent = tasks.filter(function (t) { return !live.has(t.status); }).slice(-4).reverse();
      var visible = active.concat(recent);
      var keep = new Set(visible.map(function (t) { return t.id; }));
      for (var [id, stale] of rows) if (!keep.has(id)) { stale.row.remove(); rows.delete(id); }
      empty.hidden = visible.length > 0;
      var before = empty.nextSibling;
      for (var t of visible) {
        var r = rows.get(t.id);
        if (!r) { r = create(t); rows.set(t.id, r); }
        if (r.row !== before) box.insertBefore(r.row, before);
        before = r.row.nextSibling;
        var isLive = live.has(t.status), paused = t.status === 'paused', isData = t.status === 'downloading' || paused;
        text(r.tag, labels[t.status] || '未知');
        r.tag.className = 'tag' + (t.status === 'done' ? ' done' : t.status === 'failed' ? ' fail' : paused ? ' paused' : '');
        var total = t.total || t.size || 0, pct = total ? Math.min(100, Math.round(t.received / total * 100)) : 0;
        r.progress.hidden = !isData;
        if (total) r.progress.value = pct;
        else r.progress.removeAttribute('value');
        var laneNote = t.lanes?.filter(function (l) { return (l.on || 0) > 0; }).sort(function (a, b) { return b.bps - a.bps; })
          .slice(0, 2).map(function (l) { return (l.n || '直连') + ' ' + fmtSpeed(l.bps); }).join(' · ');
        var bits = [t.route, laneNote, isData && total ? pct + '%' : '', t.speed > 0 && !paused ? fmtSpeed(t.speed) : '', t.error];
        var line = bits.filter(Boolean).join(' · ');
        r.details.hidden = !line; text(r.details, line);
        r.actions.hidden = !isLive;
        r.mode = paused ? 'resume-task' : 'pause-task';
        text(r.pause, paused ? '继续' : '暂停');
      }
      return { active: active.length, paused: active.filter(function (t) { return t.status === 'paused'; }).length };
    };
  }
  return { el: el, text: text, button: button, status: status, enqueueMessage: enqueueMessage,
    assetRow: assetRow, paintAsset: paintAsset, taskIndex: taskIndex, queue: queue };
})();
