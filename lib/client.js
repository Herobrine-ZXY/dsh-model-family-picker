window.__ModuleLoader__.load({
  id: `dsh-model-family-picker`,
  factory(require) {
    const React = require('react')
    const ReactDOM = require('react-dom')
    const h = React.createElement
    const NS = `dsh-model-family-picker`
    const STYLE_ID = `dsh-model-family-picker-style`

    const EN = {
      'provider.account': `DeepSeek Account`,
      'trigger.fallback': `Select model`,
      'trigger.loading': `Loading models…`,
      'trigger.selectAria': `Select model`,
      'trigger.aria': `Select model, current {model}`,
      'trigger.ariaEffort': `Select model, current {model}, reasoning effort {effort}`,
      'menu.aria': `Model and reasoning effort`,
      'menu.model': `Model`,
      'menu.effort': `Effort`,
      'menu.loading': `Refreshing the model list…`,
      'effort.providerDefault': `Default`,
      'search.placeholder': `Search models…`,
      'search.clear': `Clear search`,
      'search.empty': `No matching models.`,
      'empty.models': `No models available.`,
      'empty.efforts': `This model provides no reasoning effort levels.`,
      'error.action': `Model action failed: {message}`,
      'error.sessionInUse': `This session is already in use, possibly by another running DSH instance (such as dsh web or the desktop app). Quit other running DSH instances and try again.`,
      'warning.groupLoad': `{name} failed to load: {message}`,
      'action.reload': `Reload`,
      'failure.label': `picker error`,
      'failure.handBack': `click to use the default picker`,
    }
    const ZH = {
      'provider.account': `DeepSeek 账号`,
      'trigger.fallback': `请选择模型`,
      'trigger.loading': `正在加载模型…`,
      'trigger.selectAria': `请选择模型`,
      'trigger.aria': `选择模型，当前 {model}`,
      'trigger.ariaEffort': `选择模型，当前 {model}，推理等级 {effort}`,
      'menu.aria': `模型与推理等级`,
      'menu.model': `模型`,
      'menu.effort': `推理等级`,
      'menu.loading': `正在刷新模型列表…`,
      'effort.providerDefault': `Default`,
      'search.placeholder': `搜索模型…`,
      'search.clear': `清除搜索`,
      'search.empty': `没有匹配的模型。`,
      'empty.models': `没有可用的模型。`,
      'empty.efforts': `当前模型未提供推理等级。`,
      'error.action': `模型操作失败：{message}`,
      'error.sessionInUse': `当前会话已被占用，可能是其他正在运行的 DSH 导致的（如其他 dsh web、桌面端），请退出其他正在运行的 DSH 后重试。`,
      'warning.groupLoad': `{name} 加载失败：{message}`,
      'action.reload': `重新加载`,
      'failure.label': `模型选择器错误`,
      'failure.handBack': `点击改用默认选择器`,
    }

    const CSS = `
.dpmp-root{min-width:0;position:relative}
.dpmp-trigger{border-radius:var(--dsw-radius-sm);min-width:0;max-width:min(360px,45cqw);height:28px;color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:none;outline:none;align-items:center;gap:4px;padding:0 4px 0 8px;font-size:13px;font-weight:400;line-height:20px;display:flex}
.dpmp-trigger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}
.dpmp-trigger:focus-visible:not([data-selection-focus]){box-shadow:0 0 0 2px var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary))}
.dpmp-trigger:disabled{color:var(--dsw-alias-label-dimmed);cursor:default}
.dpmp-triggerLabel{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}
.dpmp-triggerEffort{text-overflow:ellipsis;white-space:nowrap;min-width:0;color:var(--dsw-alias-label-caption);flex-shrink:1000;overflow:hidden}
.dpmp-triggerIcon{display:var(--dsh-composer-model-icon-display,none);flex:none}
.dpmp-triggerLabel,.dpmp-triggerEffort{display:var(--dsh-composer-model-text-display,block)}
.dpmp-chevron{color:var(--dsw-alias-label-caption);flex:none;transition:transform .12s}
.dpmp-chevronOpen{transform:rotate(180deg)}
.dpmp-crash{align-items:center;gap:6px;min-width:0;max-width:min(520px,50cqw);border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-interactive-bg-hover-danger);color:var(--dsw-alias-state-error-primary);padding:2px 6px;font-size:11px;line-height:16px;display:flex}
.dpmp-surface{z-index:1100;box-sizing:border-box;width:max-content;min-width:min(240px,100vw - 32px);max-width:min(420px,100vw - 32px);max-height:min(360px,100vh - 96px);border-radius:var(--dsw-radius-lg);box-shadow:var(--dsw-elevation-prominent);color:var(--dsw-alias-label-primary);--dsh-scrollbar-thumb:var(--dsw-alias-scrollbar-bg-l2);--dsh-scrollbar-thumb-hover:var(--dsw-alias-scrollbar-hover-l2);isolation:isolate;flex-direction:column;display:flex;position:fixed;overflow:hidden}
.dpmp-material{position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--dsw-menu-surface-fill,var(--dsw-alias-bg-overlay));backdrop-filter:var(--dsw-menu-backdrop-filter,none);pointer-events:none}
.dpmp-backing{display:none}
html[data-platform='darwin'] .dpmp-backing{display:block;position:absolute;inset:0;z-index:-2;border-radius:inherit;background:var(--dsw-alias-bg-base);pointer-events:none}
.dpmp-menu{flex-direction:column;min-height:0;padding:4px;display:flex}
.dpmp-status,.dpmp-empty{color:var(--dsw-alias-label-tertiary);padding:8px;font-size:12px;line-height:18px}
.dpmp-error,.dpmp-warning{border-radius:var(--dsw-radius-md);background:var(--dsw-alias-interactive-bg-hover-danger);color:var(--dsw-alias-state-error-primary);justify-content:space-between;align-items:flex-start;gap:6px;margin-bottom:3px;padding:6px 7px;font-size:11px;line-height:16px;display:flex}
.dpmp-warning{background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-state-warn-label)}
.dpmp-retry{color:inherit;font:inherit;cursor:pointer;background:0 0;border:none;flex:none;padding:0;font-weight:600}
.dpmp-searchRow{flex-shrink:0;margin:2px 0 3px;position:relative}
.dpmp-search{box-sizing:border-box;width:100%;border-radius:var(--dsw-radius-md);background:0 0;border:0;outline:none;padding:5px 7px;font-size:12px;font-family:inherit;color:inherit}
.dpmp-search::placeholder{color:var(--dsw-alias-label-caption)}
.dpmp-searchWithQuery{padding-right:34px}
.dpmp-searchClear{width:24px;height:24px;color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:none;border-radius:50%;justify-content:center;align-items:center;padding:0;display:inline-flex;position:absolute;top:50%;right:4px;transform:translateY(-50%)}
.dpmp-searchClear:hover,.dpmp-searchClear:focus-visible{background:var(--dsw-alias-interactive-bg-hover);outline:none}
.dpmp-groups{min-height:0;overflow-y:auto}
.dpmp-heading{position:sticky;top:0;z-index:1;padding:4px 7px 2px;border-radius:var(--dsw-radius-md);background:var(--dsw-alias-menu-group-header-fill,var(--dsw-menu-surface-fill,var(--dsw-alias-bg-overlay)));color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:16px;font-weight:500}
.dpmp-group+.dpmp-group{margin-top:3px}
.dpmp-option{box-sizing:border-box;border-radius:var(--dsw-radius-md);width:auto;min-width:100%;min-height:34px;color:inherit;text-align:left;cursor:pointer;background:0 0;border:none;outline:none;align-items:center;gap:6px;padding:5px 7px;display:flex}
.dpmp-option:hover:not(:disabled),.dpmp-option:focus-visible{background:var(--dsw-alias-interactive-bg-hover)}
.dpmp-option:disabled{color:var(--dsw-alias-label-dimmed);cursor:default}
.dpmp-optionCopy{flex-direction:column;flex:1;min-width:0;display:flex}
.dpmp-modelName{color:inherit;text-overflow:ellipsis;white-space:nowrap;font-size:13px;font-weight:400;line-height:18px;overflow:hidden}
.dpmp-check{color:var(--dsw-alias-label-primary);flex:0 0 14px;place-items:center;display:grid}
.dpmp-check svg{width:14px;height:14px}
.dpmp-cell{box-sizing:border-box;border-radius:var(--dsw-radius-md);width:auto;min-width:100%;height:34px;color:var(--dsw-alias-label-primary);cursor:pointer;text-align:left;background:0 0;border:none;outline:none;align-items:center;gap:6px;padding:0 8px;font-size:13px;line-height:20px;display:flex}
.dpmp-cell:hover,.dpmp-cell:focus-visible{background:var(--dsw-alias-interactive-bg-hover)}
.dpmp-cellLabel{white-space:nowrap;flex:none}
.dpmp-cellValue{text-overflow:ellipsis;white-space:nowrap;text-align:right;min-width:0;color:var(--dsw-alias-label-tertiary);flex:auto;overflow:hidden}
.dpmp-cellChevron{width:12px;height:12px;color:var(--dsw-alias-menu-icon);flex:none}
.dpmp-spinner{flex:none;color:var(--dsw-alias-label-tertiary);transform-origin:center;animation:dpmp-spin 1.5s linear infinite}
.dpmp-spinnerTrack,.dpmp-spinnerArc{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.dpmp-spinnerTrack{opacity:.25}
.dpmp-spinnerArc{stroke-dasharray:12 150;animation:dpmp-dash 1.5s ease-in-out infinite}
@keyframes dpmp-spin{to{transform:rotate(360deg)}}
@keyframes dpmp-dash{0%{stroke-dasharray:12 150;stroke-dashoffset:0}50%{stroke-dasharray:24 150;stroke-dashoffset:-6}100%{stroke-dasharray:12 150;stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.dpmp-spinner,.dpmp-spinnerArc{animation:none}.dpmp-spinnerArc{stroke-dasharray:18 150;stroke-dashoffset:-3}}
`
    const CSS_CLASS = {
      root:'dpmp-root', trigger:'dpmp-trigger', triggerLabel:'dpmp-triggerLabel', triggerEffort:'dpmp-triggerEffort',
      triggerIcon:'dpmp-triggerIcon', chevron:'dpmp-chevron', chevronOpen:'dpmp-chevronOpen', crash:'dpmp-crash',
      menu:'dpmp-menu', surface:'dpmp-surface', material:'dpmp-material', backing:'dpmp-backing', status:'dpmp-status',
      error:'dpmp-error', warning:'dpmp-warning', retry:'dpmp-retry', searchRow:'dpmp-searchRow', search:'dpmp-search',
      searchWithQuery:'dpmp-searchWithQuery', searchClear:'dpmp-searchClear', groups:'dpmp-groups', group:'dpmp-group',
      heading:'dpmp-heading', option:'dpmp-option', optionActive:'dpmp-selected', optionCopy:'dpmp-optionCopy',
      modelName:'dpmp-modelName', check:'dpmp-check', cell:'dpmp-cell', cellLabel:'dpmp-cellLabel',
      cellValue:'dpmp-cellValue', cellChevron:'dpmp-cellChevron', spinner:'dpmp-spinner',
      spinnerTrack:'dpmp-spinnerTrack', spinnerArc:'dpmp-spinnerArc',
    }
    const t = (key, params) => {
      const dict = (typeof navigator !== `undefined` && /^zh/i.test(String(navigator.language || ``))) ? ZH : EN
      let text = dict[key] ?? EN[key] ?? key
      if (params) for (const [k, v] of Object.entries(params)) text = text.split(`{${k}}`).join(String(v))
      return text
    }
    const cx = (...parts) => parts.filter((p) => typeof p === `string` && p.length > 0).join(` `)
    const asArray = (v) => Array.isArray(v) ? v : []
    const ACCOUNT_PROVIDER_ID = `deepseek-account`
    // The mixed-model route (dsh-model-crew) is a real selectable route whose
    // panel lives in the `conversation.input.model.options` slot. It gets its
    // own family at the very bottom and a clean "混合模型" label (no
    // "- 混合模型" provider suffix, no "混合模型/混合模型" trigger label).
    const MODEL_CREW_PROVIDER = `model-crew`
    /** Whether one model selection is the dsh-model-crew mixed route. */
    const isCrewSelection = (selection) => selection !== null && selection !== undefined && selection.provider === MODEL_CREW_PROVIDER
    function orderProviders(groups) {
      const rankOf = (id) => id === ACCOUNT_PROVIDER_ID ? 0 : id === `deepseek-official` ? 1 : 2
      return [...asArray(groups)].sort((a, b) => rankOf(a?.id) - rankOf(b?.id))
    }
    function providerLabel(provider, account) {
      if (provider === undefined || provider === null) return `unknown`
      const id = typeof provider.id === `string` && provider.id.length > 0 ? provider.id : `unknown`
      if (id === ACCOUNT_PROVIDER_ID) return account
      return typeof provider.name === `string` && provider.name.length > 0 ? provider.name : id
    }
    function selectionFor(group, model) {
      const defaultEffort = model?.reasoning?.defaultEffort
      return {
        provider: typeof group?.id === `string` && group.id.length > 0 ? group.id : `unknown`,
        model: typeof model?.id === `string` ? model.id : `unknown`,
        ...(defaultEffort === undefined ? {} : { reasoningEffort: defaultEffort }),
      }
    }
    function modelChoices(groups) {
      const choices = []
      for (const group of orderProviders(groups)) {
        for (const model of asArray(group?.models)) {
          choices.push({ group, model, selection: selectionFor(group, model) })
        }
      }
      return choices
    }
    function choiceOf(choices, selection) {
      if (selection === null || selection === undefined) return undefined
      return choices.find((c) => c.selection.provider === selection.provider && c.selection.model === selection.model)
    }
    /** Canonical variant key of one official model name (shared with dsh-model-crew). */
    function variantKeyOfName(name) {
      return String(name || ``).toLowerCase().replace(/[^a-z0-9]+/g, `-`).replace(/^-+|-+$/g, ``)
    }
    /** Routing settings read from the dsh-model-crew config form snapshot. */
    function routingConfigOf(snapshot) {
      let source = snapshot
      if (typeof source === `function`) {
        try { source = source() } catch { source = undefined }
      }
      const value = source !== null && source !== undefined && typeof source === `object`
        ? (source.value !== undefined && source.value !== null ? source.value : source)
        : undefined
      if (value === null || value === undefined || typeof value !== `object`) return { enabled: false, routes: new Map() }
      const routes = new Map()
      for (const item of Array.isArray(value.routes) ? value.routes : []) {
        if (item === null || item === undefined || typeof item !== `object`) continue
        const key = String(item.variant || ``).toLowerCase()
        if (key === ``) continue
        const providers = Array.isArray(item.providers) ? item.providers.map(String).filter(Boolean) : []
        routes.set(key, providers)
      }
      return { enabled: value.routingEnabled !== false, routes }
    }
    /**
     * Collapse provider duplicates of the same official model variant into one
     * row when adaptive routing is enabled, so the model list only offers the
     * model type and never asks the user to pick a provider. The row selects
     * the first provider in the configured (or default) order; the host
     * router then fails over across the variant's providers.
     */
    function collapseChoices(choices, routing) {
      if (routing === null || routing === undefined || routing.enabled === false) {
        return choices.map((choice) => ({ ...choice, routed: false }))
      }
      const byKey = new Map()
      const order = []
      for (const choice of choices) {
        if (choice.selection.provider === MODEL_CREW_PROVIDER) {
          order.push({ single: choice })
          continue
        }
        const name = officialModelName(choice.selection?.model, choice.model?.name)
        const key = variantKeyOfName(name)
        if (key === ``) {
          order.push({ single: choice })
          continue
        }
        if (!byKey.has(key)) {
          const entry = { key, name, choices: [] }
          byKey.set(key, entry)
          order.push({ entry })
        }
        byKey.get(key).choices.push(choice)
      }
      const out = []
      for (const item of order) {
        if (item.single !== undefined) {
          out.push({ ...item.single, routed: false })
          continue
        }
        const entry = item.entry
        const byProvider = new Map()
        for (const choice of entry.choices) {
          if (!byProvider.has(choice.selection.provider)) byProvider.set(choice.selection.provider, choice)
        }
        const configured = routing.routes.get(entry.key) ?? []
        const ordered = []
        const seen = new Set()
        for (const provider of configured) {
          if (byProvider.has(provider) && !seen.has(provider)) {
            ordered.push(byProvider.get(provider))
            seen.add(provider)
          }
        }
        const rest = entry.choices
          .filter((choice) => !seen.has(choice.selection.provider))
          .sort((a, b) => providerPriorityOf(a) - providerPriorityOf(b))
        for (const choice of rest) {
          if (!seen.has(choice.selection.provider)) {
            ordered.push(choice)
            seen.add(choice.selection.provider)
          }
        }
        const primary = ordered[0] ?? entry.choices[0]
        if (primary === undefined) continue
        out.push({
          ...primary,
          routed: true,
          variantKey: entry.key,
          variantName: entry.name,
          providers: ordered.map((choice) => choice.selection.provider),
          members: ordered,
          display: entry.name,
        })
      }
      return out
    }
    /** Choice matching one selection, falling back to the variant row when routed. */
    function choiceForSelection(choices, selection, routing) {
      const exact = choiceOf(choices, selection)
      if (exact !== undefined) return exact
      if (selection === null || selection === undefined) return undefined
      if (routing === null || routing === undefined || routing.enabled === false) return undefined
      for (const choice of choices) {
        const members = Array.isArray(choice.members) ? choice.members : []
        if (members.some((member) => member.selection.provider === selection.provider && member.selection.model === selection.model)) return choice
      }
      const key = variantKeyOfName(officialModelName(selection.model, selection.model))
      return choices.find((choice) => choice.routed === true && choice.variantKey === key)
    }
    /** Exact provider choice for the current selection, or the variant row when routed. */
    function currentChoiceFor(allChoices, choices, selection, routing) {
      if (selection === null || selection === undefined) return undefined
      const exact = choiceOf(allChoices, selection)
      if (exact !== undefined) return exact
      return choiceForSelection(choices, selection, routing)
    }
    /** Whether one visible row represents the given selection (variant-aware). */
    function choiceCarries(choice, selection, routing) {
      if (selection === null || selection === undefined) return false
      if (carries(choice.selection, selection)) return true
      if (routing === null || routing === undefined || routing.enabled === false || choice.routed !== true) return false
      const members = Array.isArray(choice.members) ? choice.members : []
      if (members.some((member) => member.selection.provider === selection.provider && member.selection.model === selection.model)) return true
      return variantKeyOfName(officialModelName(selection.model, selection.model)) === choice.variantKey
    }
    function fill(template, values) {
      let out = template
      for (const [name, value] of Object.entries(values)) out = out.split(`{${name}}`).join(value)
      return out
    }
    function modelLabel(state, copy, routing) {
      const current = state?.current ?? null
      const groups = asArray(state?.groups)
      const choices = collapseChoices(modelChoices(groups), routing)
      const choice = choiceForSelection(choices, current, routing)
      if (choice !== undefined) {
        if (choice.selection.provider === MODEL_CREW_PROVIDER) return officialModelName(choice.selection?.model, choice.model?.name)
        if (choice.routed === true) return choice.display
        return `${normalizeProviderLabel(providerLabel(choice.group, copy.account))}/${officialModelName(choice.selection?.model, choice.model?.name)}`
      }
      if (current === null) return state?.status === `loading` ? copy.loading : copy.fallback
      if (current.provider === MODEL_CREW_PROVIDER) return officialModelName(current.model, current.model)
      if (routing !== null && routing !== undefined && routing.enabled !== false) return officialModelName(current.model, current.model)
      const group = groups.find((candidate) => candidate?.id === current.provider)
      const provider = group === undefined ? current.provider : providerLabel(group, copy.account)
      return `${normalizeProviderLabel(provider)}/${officialModelName(current.model, current.model)}`
    }
    function isGptChoice(choice, current) {
      const hay = `${choice?.selection?.provider ?? current?.provider ?? ``} ${choice?.selection?.model ?? current?.model ?? ``} ${choice?.model?.name ?? ``} ${choice?.group?.name ?? ``}`.toLowerCase()
      return /gpt|openai/.test(hay)
    }
    /** Codex calls the top GPT reasoning level Ultra; the OpenAI API spells that level max. */
    function effortDisplayName(choice, current, effortId, defaultName) {
      const name = String(defaultName ?? effortId ?? ``)
      if (isGptChoice(choice, current) && (effortId === `max` || effortId === `ultra`) && /^max$/i.test(name)) return `Ultra`
      return name
    }
    function effortLabel(state, copy, routing) {
      const choice = choiceForSelection(collapseChoices(modelChoices(asArray(state?.groups)), routing), state?.current ?? null, routing)
      const reasoning = choice?.model?.reasoning
      if (reasoning === undefined) return state?.retainedEffort
      const effort = state?.current?.reasoningEffort ?? reasoning.defaultEffort
      if (effort === undefined) return copy.providerDefault
      const found = asArray(reasoning.efforts).find((level) => level?.id === effort)
      return effortDisplayName(choice, state?.current, found?.id ?? effort, found?.name ?? effort)
    }
    function effortRows(reasoning, providerDefault, choice, current) {
      if (reasoning === undefined) return []
      return [
        ...(reasoning.defaultEffort === undefined ? [{ key: `provider-default`, effort: undefined, label: providerDefault }] : []),
        ...asArray(reasoning.efforts).filter((l) => l !== undefined && l !== null).map((l) => ({
          key: `effort:${String(l.id)}`,
          effort: l.id,
          label: effortDisplayName(choice, current, l.id, typeof l.name === `string` ? l.name : String(l.id)),
        })),
      ]
    }
    function carries(selection, current) {
      return current !== null && current !== undefined && selection.provider === current.provider && selection.model === current.model
    }
    function triggerAria(state, copy, aria, routing) {
      if (state.current === null && state.status === `loading`) return copy.loading
      if (state.current === null) return aria.select
      const model = modelLabel(state, copy, routing)
      const effort = effortLabel(state, copy, routing)
      if (effort === undefined) return aria.model.replace(`{model}`, model)
      return aria.effort.replace(`{model}`, model).replace(`{effort}`, effort)
    }
    function boundaryBonus(name, index) {
      return index === 0 || name.charAt(index - 1) === `-` || name.charAt(index - 1) === `_` ? 8 : 0
    }
    function alignmentScore(name, query) {
      if (query.length > name.length) return undefined
      const noMatch = Number.NEGATIVE_INFINITY
      let previous = Array.from({ length: name.length }, () => noMatch)
      for (let index = 0; index < name.length; index++) if (name.charAt(index) === query.charAt(0)) previous[index] = 1 + boundaryBonus(name, index) - index
      for (let qi = 1; qi < query.length; qi++) {
        const current = Array.from({ length: name.length }, () => noMatch)
        let left = noMatch
        let leftLeft = noMatch
        let bestGapped = noMatch
        for (let index = 0; index < name.length; index++) {
          if (leftLeft !== noMatch) bestGapped = Math.max(bestGapped, leftLeft + index - 2)
          if (name.charAt(index) === query.charAt(qi)) {
            const bonus = 1 + boundaryBonus(name, index)
            let score = noMatch
            if (left !== noMatch) score = left + bonus + 4
            if (bestGapped !== noMatch) score = Math.max(score, bestGapped + bonus + 1 - index)
            current[index] = score
          }
          leftLeft = left
          left = previous[index] ?? noMatch
        }
        previous = current
      }
      let best = noMatch
      for (const score of previous) best = Math.max(best, score)
      return best === noMatch ? undefined : best
    }
    function rankModels(models, rawQuery) {
      if (!Array.isArray(models)) return []
      const query = String(rawQuery ?? ``).trim().toLowerCase()
      if (query === ``) return [...models]
      const ranked = []
      models.forEach((model, index) => {
        if (typeof model?.name !== `string`) return
        const name = model.name.toLowerCase()
        const score = alignmentScore(name, query)
        if (score === undefined) return
        ranked.push({ item: model, index, prefix: name.startsWith(query), score })
      })
      ranked.sort((a, b) => Number(b.prefix) - Number(a.prefix) || b.score - a.score || a.index - b.index)
      return ranked.map((m) => m.item)
    }
    function familyOf(choice) {
      if (choice?.selection?.provider === MODEL_CREW_PROVIDER) return `混合模型`
      // Routed rows already carry the canonical official variant name, so the
      // family is derived from it instead of a provider id (a DeepSeek model
      // served by WorkBuddy still belongs to the DeepSeek family).
      const routedName = choice?.routed === true ? String(choice.variantName || choice.display || ``) : ``
      if (routedName !== ``) {
        if (/^deepseek/i.test(routedName)) return `DeepSeek`
        if (/^claude/i.test(routedName)) return `Claude`
        if (/^gpt|^o\d/i.test(routedName)) return `GPT`
        if (/^gemini/i.test(routedName)) return `Gemini`
        if (/^minimax/i.test(routedName)) return `MiniMax`
        if (/^glm/i.test(routedName)) return `GLM`
        if (/^kimi/i.test(routedName)) return `Kimi`
        if (/^qwen/i.test(routedName)) return `Qwen`
        if (/^grok/i.test(routedName)) return `Grok`
        if (/^mistral/i.test(routedName)) return `Mistral`
        const brand = /^([A-Za-z][A-Za-z0-9]*)/.exec(routedName)
        if (brand !== null) {
          const name = brand[1].replace(/\d+$/, ``)
          if (name.length >= 2) return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase()
        }
        return `其他`
      }
      const hay = `${choice.selection.provider} ${choice.group?.name ?? ``} ${choice.selection.model} ${choice.model?.name ?? ``}`.toLowerCase()
      if (/deepseek/.test(hay)) return `DeepSeek`
      if (/claude|anthropic/.test(hay)) return `Claude`
      if (/gpt|openai/.test(hay)) return `GPT`
      if (/gemini|google/.test(hay)) return `Gemini`
      if (/minimax/.test(hay)) return `MiniMax`
      if (/glm|zhipu/.test(hay)) return `GLM`
      if (/kimi|moonshot/.test(hay)) return `Kimi`
      if (/qwen|qwq/.test(hay)) return `Qwen`
      // Unknown families are derived from the leading brand token instead of
      // being dropped into "其他"; a future vendor/model family therefore
      // becomes its own group without a plugin update.
      const brandMatch = /^([A-Za-z][A-Za-z0-9]*)/.exec(String(choice?.selection?.model || choice?.model?.id || choice?.model?.name || ``))
      if (brandMatch !== null) {
        const brand = brandMatch[1].replace(/\d+$/, ``)
        if (brand.length >= 2) return brand.charAt(0).toUpperCase() + brand.slice(1).toLowerCase()
      }
      return `其他`
    }
    function providerSuffix(choice, account) {
      const id = String(choice.selection.provider || ``)
      if (id === MODEL_CREW_PROVIDER) return ``
      if (id.startsWith(`tokens-anywhere`)) return `Tokens Anywhere`
      if (id === `deepseek-account`) return account
      if (id === `deepseek-official`) return `DeepSeek API`
      if (id === `openai`) return `OpenAI`
      if (id === `cephalon`) return `Cephalon`
      const groupName = String(choice.group?.name || choice.selection.provider || ``).trim()
      return groupName.replace(/^Tokens Anywhere\s*[·路-]?\s*/i, `Tokens Anywhere`).replace(/\s*[·路-]\s*[^·路-]+$/, ` `).trim() || id
    }
    const DISPLAY_BRANDS = [
      [/^deepseek(?=[-. ]|$)/i, `DeepSeek`],
      [/^gemini(?=[-. ]|$)/i, `Gemini`],
      [/^minimax(?=[-. ]|$)/i, `MiniMax`],
      [/^glm(?=[-. ]|$)/i, `GLM`],
      [/^kimi(?=[-. ]|$)/i, `Kimi`],
      [/^qwen([0-9.]+)(?=[-. :]|$)/i, (_, n) => `Qwen${n}`],
      [/^qwen(?=[-. ]|$)/i, `Qwen`],
      [/^qwq(?=[-. ]|$)/i, `QwQ`],
      [/^gpt(?=[-. ]|$)/i, `GPT`],
      [/^claude(?=[-. ]|$)/i, `Claude`],
      [/^grok(?=[-. ]|$)/i, `Grok`],
      [/^mistral(?=[-. ]|$)/i, `Mistral`],
    ]
function normalizeModelDisplayName(rawName) {
      let out = String(rawName || ``).trim()
      for (const [pattern, brand] of DISPLAY_BRANDS) {
        if (!pattern.test(out)) continue
        out = out.replace(pattern, brand)
        break
      }
      out = out.replace(/-([a-z])/g, (_, c) => `-${c.toUpperCase()}`)
      // Unknown brands still get a readable display name instead of a raw id.
      return out.replace(/^[a-z]/, (c) => c.toUpperCase())
    }
    /** One word of an official display name ("astra" -> "Astra"). */
    function officialWord(part) {
      const text = String(part || ``)
      return text.length === 0 ? text : text.charAt(0).toUpperCase() + text.slice(1)
    }
    /**
     * Official display name for the model behind an id. Providers often hand
     * us their raw id, lowercase id, or a provider-specific note such as
     * "GPT-6.3-Astra · ×4.34"; the id is the stable source of truth, so every
     * provider shows the same vendor-official spelling.
     */
    function officialModelName(id, fallbackName) {
      const rawId = String(id || ``).trim()
      const raw = String(fallbackName || rawId || ``).trim()
      const key = rawId.toLowerCase()
      if (key === ``) return normalizeModelDisplayName(raw)
      if (key === `mixed` || key === `model-crew`) return normalizeModelDisplayName(raw)
      // Drop a trailing `-free` offer marker (Our Free Model's free lane) so
      // the free offer merges with the same official model type.
      if (/-free$/.test(key)) return officialModelName(key.slice(0, -5), raw)
      let match = /^claude-(fable|opus|sonnet|haiku)-(\d+)(?:-(\d+))?(?:-(.*))?$/.exec(key)
      if (match !== null) {
        const family = officialWord(match[1])
        const version = match[3] !== undefined ? `${match[2]}.${match[3]}` : match[2]
        const extra = match[4] === undefined || match[4] === `` ? `` : ` ` + match[4].split(`-`).filter(Boolean).map(officialWord).join(` `)
        return `Claude ${family} ${version}${extra}`
      }
      match = /^gpt-(\d+(?:\.\d+)?)(o?)(?:-(.*))?$/.exec(key)
      if (match !== null) {
        const rest = match[3] || ``
        const date = /(?:^|-)(\d{4}-\d{2}-\d{2})$/.exec(rest)
        let clean = rest
        if (date !== null) clean = rest.slice(0, rest.length - date[0].length)
        const words = clean.split(`-`).filter(Boolean).map((part) => (part === `mini` || part === `nano` ? part : officialWord(part)))
        let out = `GPT-${match[1]}${match[2]}`
        if (words.length > 0) out += ` ` + words.join(` `)
        if (date !== null) out += ` (${date[1]})`
        return out
      }
      match = /^o(\d+)(?:-(.*))?$/.exec(key)
      if (match !== null) return `o${match[1]}` + (match[2] ? `-${match[2]}` : ``)
      match = /^deepseek-v(\d+(?:\.\d+)?)(?:-(.*))?$/.exec(key)
      if (match !== null) {
        const words = (match[2] || ``).split(`-`).filter(Boolean).map(officialWord)
        return `DeepSeek-V${match[1]}` + (words.length > 0 ? `-` + words.join(`-`) : ``)
      }
      // Versionless ids (e.g. "deepseek-flash") take their version from the
      // provider-supplied display name when one is available. This keeps the
      // official name provider-independent without hardcoding today's version.
      match = /^deepseek-(.+)$/.exec(key)
      if (match !== null) {
        const fromName = /deepseek[\s\-_]*v?(\d+(?:\.\d+)?)/i.exec(raw)
        const version = fromName !== null ? fromName[1] : ``
        const words = match[1].split(`-`).filter(Boolean).map(officialWord)
        return `DeepSeek${version !== `` ? `-V${version}` : ``}` + (words.length > 0 ? `-` + words.join(`-`) : ``)
      }
      match = /^gemini-(\d+(?:\.\d+)?)(?:-(.*))?$/.exec(key)
      if (match !== null) {
        const words = (match[2] || ``).split(`-`).filter(Boolean).map(officialWord)
        return `Gemini ${match[1]}` + (words.length > 0 ? ` ` + words.join(` `) : ``)
      }
      match = /^minimax-(.+)$/.exec(key)
      if (match !== null) {
        const words = match[1].split(`-`).filter(Boolean).map((part) => (/^m/i.test(part) ? `M${part.slice(1)}` : officialWord(part)))
        return `MiniMax-` + words.join(`-`)
      }
      match = /^glm-(\d+(?:\.\d+)?)(?:-(.*))?$/.exec(key)
      if (match !== null) {
        const words = (match[2] || ``).split(`-`).filter(Boolean).map(officialWord)
        return `GLM-${match[1]}` + (words.length > 0 ? `-` + words.join(`-`) : ``)
      }
      match = /^kimi-k(\d+(?:\.\d+)?)(?:-(.*))?$/.exec(key)
      if (match !== null) {
        const words = (match[2] || ``).split(`-`).filter(Boolean).map(officialWord)
        return `Kimi K${match[1]}` + (words.length > 0 ? ` ` + words.join(` `) : ``)
      }
      match = /^qwen-?(\d+(?:\.\d+)?)(?:-(.*))?$/.exec(key)
      if (match !== null) {
        const rest = (match[2] || ``).split(`:`)[0]
        const words = rest.split(`-`).filter(Boolean).map(officialWord)
        return `Qwen${match[1]}` + (words.length > 0 ? `-` + words.join(`-`) : ``)
      }
      match = /^grok-(\d+(?:\.\d+)?)(?:-(.*))?$/.exec(key)
      if (match !== null) {
        const words = (match[2] || ``).split(`-`).filter(Boolean).map(officialWord)
        return `Grok ${match[1]}` + (words.length > 0 ? ` ` + words.join(` `) : ``)
      }
      return normalizeModelDisplayName(raw)
    }
    function normalizeProviderLabel(label) {
      const s = String(label || ``)
      if (/^deepseek\s+account$/i.test(s)) return `DeepSeek 账号`
      return s
    }
    function choiceDisplay(choice, account) {
      if (typeof choice?.display === `string` && choice.display.length > 0) return choice.display
      const rawName = String(choice.model?.name || choice.selection.model || ``)
      const modelName = officialModelName(choice.selection?.model, rawName)
      const suffix = providerSuffix(choice, account)
      return suffix && suffix !== `DeepSeek` ? `${modelName} - ${suffix}` : modelName
    }
    const FAMILY_ORDER = [`DeepSeek`,`Claude`,`GPT`,`Gemini`,`MiniMax`,`GLM`,`Kimi`,`Qwen`,`其他`,`混合模型`]
    function modelKey(choice) {
      return String(choice.selection.model || choice.model?.name || ``).toLowerCase().replace(/[^a-z0-9]+/g, ``)
    }
    const VERSION_PARTS = /\d+(?:\.\d+)*/g
    function modelVersionOf(choice) {
      const text = officialModelName(choice.selection?.model, choice.model?.name).toLowerCase().replace(/\([^)]*\)/g, ` `).replace(/\b\d{4,}\b/g, ` `)
      const parts = text.match(VERSION_PARTS)
      return parts === null ? [] : parts.flatMap((part) => part.split(`.`).map(Number))
    }
    function compareVersions(a, b) {
      const shared = Math.min(a.length, b.length)
      for (let index = 0; index < shared; index += 1) {
        if (a[index] !== b[index]) return a[index] < b[index] ? -1 : 1
      }
      return a.length - b.length
    }
    /** Descending version order inside one family (newest version first); equal versions fall back to name and provider. */
    function claudeTierOf(choice) {
      const m = /^claude-(fable|opus|sonnet|haiku)/.exec(String(choice.selection.model || ``).toLowerCase())
      return m === null ? 0 : ({ fable: 4, opus: 3, sonnet: 2, haiku: 1 }[m[1]] ?? 0)
    }
    function familyOfChoice(choice) { return familyOf(choice) }
    function capabilityTierOf(choice) {
      const id = String(choice.selection?.model || choice.model?.id || ``).toLowerCase()
      const name = String(choice.model?.name || ``).toLowerCase()
      const text = `${id} ${name}`
      const cl = claudeTierOf(choice)
      if (cl !== 0) return 500 + cl * 10
      if (familyOfChoice(choice) === `DeepSeek`) {
        if (/pro/.test(text)) { const m = /v(\d+(?:\.\d+)?)/.exec(text); return 470 + (m ? Number(m[1]) : 0) }
        if (/flash/.test(text)) { const m = /v(\d+(?:\.\d+)?)/.exec(text); return 450 + (m ? Number(m[1]) : 0) }
        return 445
      }
      if (familyOfChoice(choice) === `GPT`) {
        if (/astra/.test(text)) return 430
        if (/(?:^|[-.])sol/.test(text)) return 420
        if (/terra/.test(text)) return 410
        if (/luna|cyber/.test(text)) return 405
        return 400
      }
      if (familyOfChoice(choice) === `Gemini`) {
        if (/neon/.test(text)) return 390
        if (/carbon|argon/.test(text)) return 385
        if (/hydrogen/.test(text)) return 380
        if (/pro/.test(text)) return 375
        if (/flash/.test(text)) return 370
        return 365
      }
      if (familyOfChoice(choice) === `MiniMax`) {
        const m = /m(\d+(?:\.\d+)?)/.exec(text)
        const v = m ? Number(m[1]) : 0
        if (/flash/.test(text)) return 300 + v
        return 340 + v
      }
      if (familyOfChoice(choice) === `GLM`) {
        const m = /glm-(\d+(?:\.\d+)?)/.exec(text)
        const v = m ? Number(m[1]) : 0
        return /flash/.test(text) ? 250 + v : 270 + v
      }
      if (familyOfChoice(choice) === `Kimi`) {
        const m = /k(\d+(?:\.\d+)?)/.exec(text)
        const v = m ? Number(m[1]) : 0
        if (/code/.test(text)) return 250 + v
        if (/highspeed/.test(text)) return 230 + v
        if (/pro/.test(text)) return 260 + v
        return 240 + v
      }
      if (familyOfChoice(choice) === `Qwen`) {
        const m = /qwen(\d+)/.exec(text)
        return 200 + (m ? Number(m[1]) : 0)
      }
      return 100
    }
    function providerPriorityOf(choice) {
      const id = String(choice.selection.provider || ``).toLowerCase()
  // 账号最优先，其次官方 API
  if (id === `deepseek-account`) return 0
  if (id === `deepseek-official` || id === `deepseek`) return 1
  if (id === `openai` || id === `openai-codex`) return 2
  if (id === `anthropic` || id === `claude`) return 3
  if (id === `google` || id === `google-vertex` || id === `gemini`) return 4
  if (id === `moonshotai` || id === `moonshot` || id === `moonshotai-cn` || id === `kimi-coding`) return 5
  if (id === `zai` || id === `zhipu` || id === `zai-coding-cn`) return 6
  if (id === `minimax` || id === `minimax-cn`) return 7
  if (id === `xai`) return 8
  if (id === `mistral`) return 9
  if (id === `groq`) return 10
  if (id === `cerebras`) return 11
  if (id === `together`) return 12
  if (id === `fireworks`) return 13
  if (id === `nvidia`) return 14
  if (id === `qwen-token-plan` || id === `qwen-token-plan-cn` || id === `qwen-token-plan-individual` || id === `qwen-token-plan-individual-cn`) return 15
  if (id === `huawei` || id === `baichuan` || id === `stepfun`) return 16
  if (id === `tokens-anywhere` || id.startsWith(`tokens-anywhere-`)) return 30
  if (id === `openrouter`) return 31
  if (id === `siliconflow`) return 32
  if (id === `vercel-ai-gateway`) return 33
  if (id === `cloudflare-ai-gateway` || id === `cloudflare-workers-ai`) return 34
  if (id === `github-copilot`) return 35
  if (id === `qiniu`) return 36
  if (id === `huggingface`) return 37
  if (id === `azure`) return 38
  if (id === `amazon-bedrock`) return 39
  if (id === `cephalon`) return 60
  if (id === `model-crew`) return 99
  return 70
}
    /** Descending capability order inside one family: stronger tier first, then version, then official/popular provider, then name and provider. */
    function compareModelChoices(a, b) {
      const tier = capabilityTierOf(b) - capabilityTierOf(a)
      if (tier !== 0) return tier
      const version = compareVersions(modelVersionOf(a), modelVersionOf(b))
      if (version !== 0) return -version
      const priority = providerPriorityOf(a) - providerPriorityOf(b)
      if (priority !== 0) return priority
      const an = officialModelName(a.selection?.model, a.model?.name).toLowerCase(), bn = officialModelName(b.selection?.model, b.model?.name).toLowerCase()
      if (an < bn) return -1
      if (an > bn) return 1
      const ap = String(a.selection.provider || ``), bp = String(b.selection.provider || ``)
      return ap.localeCompare(bp)
    }
        /** Group and order choices exactly like the model pane renders them. */
    function familiesOf(choices) {
      const map = new Map()
      for (const choice of choices) {
        const family = familyOf(choice)
        if (!map.has(family)) map.set(family, [])
        map.get(family).push(choice)
      }
      const known = FAMILY_ORDER.filter((family) => map.has(family) && family !== `其他` && family !== `混合模型`)
      const discovered = [...map.keys()].filter((family) => !FAMILY_ORDER.includes(family)).sort((a, b) => a.localeCompare(b))
      const tail = FAMILY_ORDER.filter((family) => map.has(family) && (family === `其他` || family === `混合模型`))
      return [...known, ...discovered, ...tail].map((family) => ({
        family,
        choices: map.get(family).sort(compareModelChoices),
      }))
    }
    /**
     * Stable cross-plugin ordering API: dsh-model-crew's mixed-model panel calls
     * this while the family picker is active so its rows follow the same family
     * grouping, order and display names as this model pane. The API exists only
     * while this plugin is applied (see `apply`).
     */
    function visibleGroups(rawGroups, hiddenSet) {
      return orderProviders(rawGroups).map((g) => ({
        ...g,
        models: (g.models || []).filter((m) => !(hiddenSet !== undefined && hiddenSet !== null && hiddenSet.has(g.id + `/` + m.id))),
      })).filter((g) => g.models.length > 0)
    }
    function orderGroups(rawGroups) {
      const account = t(`provider.account`)
      let hiddenSet
      try { hiddenSet = new Set(JSON.parse(localStorage.getItem(`dsh-model-picker.hidden.v1`) || `[]`)) } catch { hiddenSet = undefined }
      const routing = routingConfigOf(globalThis.__dshModelCrewRoutingConfig)
      const groups = visibleGroups(rawGroups, hiddenSet)
      const routed = collapseChoices(modelChoices(groups), routing).map((choice) => (
        choice.routed === true
          ? { ...choice, group: { ...choice.group, name: choice.variantName } }
          : choice
      ))
      return familiesOf(routed).map((entry) => ({
        family: entry.family,
        choices: entry.choices.map((choice) => ({
          group: choice.group,
          model: choice.model,
          display: choiceDisplay(choice, account),
          providers: choice.providers,
          routed: choice.routed === true,
          variantKey: choice.variantKey,
        })),
      }))
    }
    function IconModel({ size = 16, className }) {
      return h(`svg`, { width: size, height: size, viewBox: `0 0 16 16`, fill: `none`, stroke: `currentColor`, strokeWidth: 1, className, 'aria-hidden': true, focusable: `false` },
        h(`ellipse`, { cx: 8, cy: 4.4, rx: 4.75, ry: 1.9 }),
        h(`path`, { d: `M3.25 4.4v3.6c0 1.05 2.13 1.9 4.75 1.9s4.75-.85 4.75-1.9V4.4` }),
        h(`path`, { d: `M3.25 8v3.6c0 1.05 2.13 1.9 4.75 1.9s4.75-.85 4.75-1.9V8` }),
      )
    }
    function IconChevronDown({ className }) {
      return h(`svg`, { width: 12, height: 12, viewBox: `0 0 12 12`, fill: `none`, stroke: `currentColor`, strokeWidth: 1.3, strokeLinecap: `round`, strokeLinejoin: `round`, className, 'aria-hidden': true, focusable: `false` },
        h(`path`, { d: `M2.75 4.5 6 7.75l3.25-3.25` }),
      )
    }
    function IconChevronRight({ className }) {
      return h(`svg`, { width: 12, height: 12, viewBox: `0 0 12 12`, fill: `none`, stroke: `currentColor`, strokeWidth: 1.3, strokeLinecap: `round`, strokeLinejoin: `round`, className, 'aria-hidden': true, focusable: `false` },
        h(`path`, { d: `M4.5 2.75 7.75 6 4.5 9.25` }),
      )
    }
    function IconCheck() {
      return h(`svg`, { viewBox: `0 0 14 14`, fill: `none`, stroke: `currentColor`, strokeWidth: 1.6, strokeLinecap: `round`, strokeLinejoin: `round`, 'aria-hidden': true, focusable: `false` }, h(`path`, { d: `M2.75 7.5 5.5 10.25 11.25 4` }))
    }
    function Spinner() {
      return h(`svg`, { className: CSS_CLASS.spinner, width: 14, height: 14, viewBox: `0 0 14 14`, 'aria-hidden': true, focusable: `false` },
        h(`circle`, { className: CSS_CLASS.spinnerTrack, cx: 7, cy: 7, r: 5.4 }),
        h(`path`, { className: CSS_CLASS.spinnerArc, d: `M7 1.6a5.4 5.4 0 0 1 5.4 5.4` }),
      )
    }
    function describeError(error) { return error instanceof Error ? `${error.name}: ${error.message}` : String(error) }
    function SeatFailure({ text }) {
      const [retire, setRetire] = React.useState(false)
      if (retire) throw new Error(`dsh-model-family-picker: ${text}`)
      return h(`button`, { type: `button`, className: CSS_CLASS.crash, role: `alert`, title: text, onClick: () => setRetire(true) },
        `${t(`failure.label`)}: ${text} — ${t(`failure.handBack`)}`)
    }
    class SeatBoundary extends React.Component {
      constructor(props) { super(props); this.state = { message: null } }
      static getDerivedStateFromError(error) { return { message: describeError(error) } }
      componentDidCatch(error) { console.error(`[dsh-model-family-picker] the composer model seat failed to render:`, error) }
      render() { return this.state.message !== null ? h(SeatFailure, { text: this.state.message }) : this.props.children }
    }
    const SEAT_RETRY_MS = 1000
    const SEAT_RETRIES = 10
    const UNREADABLE_STATE = Object.freeze({ current: null, routable: null, groups: [], failures: [], status: `idle`, pending: null, error: null })
    const MARGIN = 12
    const MEASURE_STYLE = { visibility: `hidden`, left: 0, top: 0 }
    function Seat(props) {
      const [attempt, setAttempt] = React.useState(0)
      const resolved = React.useMemo(() => {
        if (props.resolve !== undefined) return props.resolve()
        return {
          available: props.available ?? true,
          ...(props.directory === undefined ? {} : { directory: props.directory }),
          ...(props.load === undefined ? {} : { load: props.load }),
          ...(props.select === undefined ? {} : { select: props.select }),
          ...(props.failure === undefined ? {} : { failure: props.failure }),
          ...(props.routingConfig === undefined ? {} : { routingConfig: props.routingConfig }),
        }
      }, [props.resolve, props.available, props.directory, props.load, props.select, props.failure, props.routingConfig, attempt])
      const failed = resolved.failure !== undefined
      React.useEffect(() => {
        if (!failed || attempt >= SEAT_RETRIES) return
        const timer = setTimeout(() => setAttempt((p) => p + 1), SEAT_RETRY_MS)
        return () => clearTimeout(timer)
      }, [failed, attempt])
      if (failed) return h(SeatFailure, { text: resolved.failure ?? `unknown` })
      if (!resolved.directory || !resolved.load || !resolved.select) return null
      return h(SeatBoundary, null, h(ModelFamilyPicker, {
        locked: props.locked, available: resolved.available ?? true, directory: resolved.directory,
        load: resolved.load, select: resolved.select, renderSlot: props.renderSlot,
        routingConfig: resolved.routingConfig ?? props.routingConfig,
      }))
    }

    function ModelFamilyPicker(props) {
      const { locked, available, directory, load, select, renderSlot } = props
      const routingRef = props.routingConfig
      const [routingRevision, setRoutingRevision] = React.useState(0)
      const state = React.useSyncExternalStore(
        React.useCallback((notify) => { try { return directory.subscribe(notify) } catch { return () => {} } }, [directory]),
        React.useCallback(() => { try { return directory.getSnapshot() } catch { return UNREADABLE_STATE } }, [directory]),
        React.useCallback(() => { try { return directory.getSnapshot() } catch { return UNREADABLE_STATE } }, [directory]),
      )
      const [open, setOpen] = React.useState(false)
      const [pane, setPane] = React.useState(`root`)
      const [detail, setDetail] = React.useState(null)
      const [query, setQuery] = React.useState(``)
      const [selectionFocus, setSelectionFocus] = React.useState(false)
      const [message, setMessage] = React.useState(null)
      const [menuPos, setMenuPos] = React.useState(null)
      const rootRef = React.useRef(null)
      const triggerRef = React.useRef(null)
      const menuRef = React.useRef(null)
      const searchRef = React.useRef(null)
      const focusRequest = React.useRef(null)
      const itemRefs = React.useRef([])
      const id = React.useId()
      const copy = React.useMemo(() => ({ account: t(`provider.account`), loading: t(`trigger.loading`), fallback: t(`trigger.fallback`), providerDefault: t(`effort.providerDefault`) }), [])
      const [hiddenJson, setHiddenJson] = React.useState(() => { try { return localStorage.getItem(`dsh-model-picker.hidden.v1`) || `[]` } catch { return `[]` } })
      React.useEffect(() => {
        const onHidden = () => { try { setHiddenJson(localStorage.getItem(`dsh-model-picker.hidden.v1`) || `[]`) } catch {} }
        window.addEventListener(`dsh-model-picker-hidden-changed`, onHidden)
        window.addEventListener(`storage`, onHidden)
        return () => { window.removeEventListener(`dsh-model-picker-hidden-changed`, onHidden); window.removeEventListener(`storage`, onHidden) }
      }, [])
      React.useEffect(() => {
        const onRouting = () => setRoutingRevision((value) => value + 1)
        window.addEventListener(`dsh-model-crew-routing-changed`, onRouting)
        return () => window.removeEventListener(`dsh-model-crew-routing-changed`, onRouting)
      }, [])
      const hiddenSet = React.useMemo(() => { try { const arr = JSON.parse(hiddenJson); return new Set(Array.isArray(arr) ? arr : []) } catch { return new Set() } }, [hiddenJson])
      const groups = React.useMemo(() => orderProviders(state.groups).map((g) => ({ ...g, models: (g.models || []).filter((m) => !hiddenSet.has(g.id + `/` + m.id)) })).filter((g) => g.models.length > 0), [state.groups, hiddenSet])
      const routing = React.useMemo(() => {
        const base = routingConfigOf(typeof routingRef === `function` ? routingRef() : globalThis.__dshModelCrewRoutingConfig)
        // While the routing settings page is open the picker keeps the
        // provider offers apart, so the page can show every offer.
        if (globalThis.__dshModelCrewRoutingPaused === true) return { enabled: false, routes: base.routes }
        return base
      }, [routingRef, state.groups, routingRevision])
      const allChoices = React.useMemo(() => modelChoices(groups), [groups])
      const choices = React.useMemo(() => collapseChoices(allChoices, routing), [allChoices, routing])
      const failures = Array.isArray(state.failures) ? state.failures : []
      const currentChoice = currentChoiceFor(allChoices, choices, state.current, routing)
      const reasoning = currentChoice?.model?.reasoning
      const label = modelLabel(state, copy, routing)
      const effort = effortLabel(state, copy, routing)
      const busy = state.pending !== null && state.pending !== undefined
      const showSearch = choices.length > 4
      const familyMap = React.useMemo(() => familiesOf(choices), [choices])/*model-key-order-v1*/
      const visibleFamilies = React.useMemo(() => {
        const q = String(query || ``).trim().toLowerCase()
        return familyMap.map(({ family, choices: list }) => {
          const filtered = q === `` ? list : list.filter((choice) => {
            const hay = `${choice.model?.name ?? ``} ${choice.selection.model} ${choiceDisplay(choice, copy.account)} ${choice.selection.provider} ${choice.group?.name ?? ``} ${(choice.providers ?? []).join(` `)}`.toLowerCase()
            return hay.includes(q)
          })
          return { family, choices: q ? rankModels(filtered.map((choice) => ({ name: choiceDisplay(choice, copy.account), choice })), q).map((x) => x.choice) : filtered }
        }).filter((x) => x.choices.length > 0)
      }, [familyMap, query, copy.account])
      const rows = React.useMemo(() => effortRows(reasoning, copy.providerDefault, currentChoice, state?.current), [reasoning, copy.providerDefault, currentChoice, state?.current])
      const close = React.useCallback((restoreFocus = false) => { setOpen(false); setPane(`root`); setDetail(null); setQuery(``); if (restoreFocus) queueMicrotask(() => triggerRef.current?.focus()) }, [])
      const closeAfterSelection = React.useCallback(() => { setSelectionFocus(true); close(true) }, [close])
      const showCrewPanel = React.useCallback(() => {
        setSelectionFocus(true)
        setMessage(null)
        setQuery(``)
        setPane(`root`)
        triggerRef.current?.focus({ preventScroll: true })
      }, [])
      const settle = React.useCallback((result, selection) => {
        if (result === undefined) return
        if (result.ok) {
          if (isCrewSelection(selection)) { showCrewPanel(); return }
          closeAfterSelection(); return
        }
        const error = result.error
        setMessage(error === undefined ? t(`error.action`, { message: `selection rejected` }) : error.code === `session/writer-held` ? t(`error.sessionInUse`) : t(`error.action`, { message: `${error.code}: ${error.message}` }))
      }, [closeAfterSelection, showCrewPanel])
      const submit = React.useCallback((selection) => {
        setSelectionFocus(true)
        setMessage(null)
        triggerRef.current?.focus({ preventScroll: true })
        void select(selection).then((result) => settle(result, selection))
      }, [select, settle])
      const choose = React.useCallback((selection) => {
        if (carries(selection, state.current)) {
          if (isCrewSelection(selection)) { showCrewPanel(); return }
          closeAfterSelection(); return
        }
        if (routing !== null && routing !== undefined && routing.enabled !== false && state.current !== null && state.current !== undefined) {
          // Picking a model type keeps the provider the user is already on when
          // that provider offers the variant, so the host router can stay on
          // the arranged order without forcing a provider switch.
          const key = variantKeyOfName(officialModelName(selection.model, selection.model))
          const row = choices.find((choice) => choice.routed === true && choice.variantKey === key)
          if (row !== undefined && row.selection.provider !== state.current.provider) {
            const same = (row.providers ?? []).includes(state.current.provider)
            if (same) {
              const keep = allChoices.find((choice) => choice.selection.provider === state.current.provider
                && variantKeyOfName(officialModelName(choice.selection.model, choice.model?.name)) === key)
              if (keep !== undefined) {
                const effort = selection.reasoningEffort !== undefined ? selection.reasoningEffort : keep.selection.reasoningEffort
                submit({ provider: keep.selection.provider, model: keep.selection.model, ...(effort === undefined ? {} : { reasoningEffort: effort }) })
                return
              }
            }
          }
        }
        submit(selection)
      }, [closeAfterSelection, state.current, submit, routing, choices, allChoices, showCrewPanel])
      const chooseEffort = React.useCallback((level) => {
        if (state.current === null) return
        const effective = state.current.reasoningEffort ?? reasoning?.defaultEffort
        if (effective === level) { closeAfterSelection(); return }
        submit({ provider: state.current.provider, model: state.current.model, ...(level === undefined ? {} : { reasoningEffort: level }) })
      }, [closeAfterSelection, reasoning?.defaultEffort, state.current, submit])
      const reload = React.useCallback(() => { setMessage(null); load() }, [load])
      const show = React.useCallback(() => {
        setSelectionFocus(false); setQuery(``); setMessage(null); setDetail(null)
        focusRequest.current = state.current === null ? `row` : null
        setPane(state.current === null ? `model` : `root`); setOpen(true); triggerRef.current?.focus({ preventScroll: true }); load()
      }, [load, state.current])
      const drill = React.useCallback((next) => { setQuery(``); focusRequest.current = next === `model` && choices.length > 4 ? `search` : `row`; setPane(next) }, [choices.length])
      const back = React.useCallback((from) => { if (from === `detail`) setDetail(null); focusRequest.current = from === `effort` ? `cell1` : `cell0`; setPane(`root`) }, [])
      // Plugin-owned model-menu panes (e.g. agent-team settings) open here, the
      // same way the shipped selector handles `openPane` from the options slot.
      const openPane = React.useCallback((paneRef) => { setDetail(paneRef); focusRequest.current = `detail`; setPane(`detail`) }, [])
      const moveFocus = React.useCallback((offset) => {
        // Include plugin option rows (`[role="switch"]` / `[role="menuitem"]`,
        // e.g. dsh-model-crew's tick rows and retry buttons) exactly like the
        // shipped selector's moveFocus; itemRefs only knows this picker's own
        // cells and model/effort rows.
        const menu = menuRef.current
        const items = menu === null
          ? itemRefs.current.filter(Boolean)
          : [...menu.querySelectorAll(`button[role="menuitem"]:not([disabled]), button[role="menuitemradio"]:not([disabled]), button[role="switch"]:not([disabled])`)]
        if (items.length === 0) return
        const active = items.findIndex((item) => item === document.activeElement)
        const next = active === -1 ? (offset > 0 ? 0 : items.length - 1) : (active + offset + items.length) % items.length
        items[next]?.focus()
      }, [])
      React.useEffect(() => {
        if (!open) return
        const onPointerDown = (event) => { if (rootRef.current?.contains(event.target) === true || menuRef.current?.contains(event.target) === true) return; close(false) }
        document.addEventListener(`mousedown`, onPointerDown)
        return () => document.removeEventListener(`mousedown`, onPointerDown)
      }, [close, open])
      React.useEffect(() => {
        if (!open) return
        const request = focusRequest.current
        focusRequest.current = null
        if (request === null) return
        if (request === `search`) { searchRef.current?.focus(); return }
        if (request === `detail`) { menuRef.current?.focus(); return }
        const target = request === `row` ? menuRef.current?.querySelector(`[role="menuitemradio"][aria-checked="true"]:not([disabled])`) ?? itemRefs.current.find((item) => item && !item.disabled) : itemRefs.current[request === `cell1` ? 1 : 0]
        target?.focus()
      }, [open, pane, query, showSearch])
      React.useLayoutEffect(() => {
        if (!open || pane !== `model`) return
        const checked = menuRef.current?.querySelector(`[role="menuitemradio"][aria-checked="true"]`)
        if (typeof checked?.scrollIntoView === `function`) checked.scrollIntoView({ block: `nearest` })
      }, [open, pane, query])
      React.useLayoutEffect(() => {
        if (!open) { setMenuPos(null); return }
        const place = () => {
          const rect = triggerRef.current?.getBoundingClientRect()
          if (rect === undefined) return
          const width = menuRef.current?.offsetWidth ?? 0
          const height = menuRef.current?.offsetHeight ?? 0
          let x = rect.right - width
          let y = rect.top - 8 - height
          if (width > 0) x = Math.min(Math.max(x, MARGIN), window.innerWidth - width - MARGIN)
          if (height > 0) y = Math.min(Math.max(y, MARGIN), window.innerHeight - height - MARGIN)
          setMenuPos((prev) => prev !== null && Math.abs(prev.left - x) < 0.5 && Math.abs(prev.top - y) < 0.5 ? prev : { left: x, top: y })
        }
        place()
        window.addEventListener(`scroll`, place, true)
        window.addEventListener(`resize`, place)
        let observer = null
        if (typeof ResizeObserver === `function` && menuRef.current !== null) {
          observer = new ResizeObserver(() => place())
          observer.observe(menuRef.current)
        }
        return () => {
          window.removeEventListener(`scroll`, place, true)
          window.removeEventListener(`resize`, place)
          if (observer !== null) observer.disconnect()
        }
      }, [open, pane, query])/*layout-deps-v1*/
      if (!available) return null
      const onKeyDown = (event) => {
        if (event.nativeEvent.isComposing) return
        if (event.key === `Escape` && open) { event.preventDefault(); if (pane !== `root`) back(pane); else close(true); return }
        if (!open) return
        // A plugin detail pane holds prose and controls rather than menu rows;
        // let its own inputs/switches handle arrows and Tab. Escape still goes back.
        if (pane === `detail`) return
        if (event.key === `ArrowDown` || event.key === `ArrowUp`) { event.preventDefault(); moveFocus(event.key === `ArrowDown` ? 1 : -1); return }
        if (event.key !== `Tab`) return
        if (event.shiftKey) { event.preventDefault(); if (pane !== `root`) back(pane); else close(true); return }
        const focused = document.activeElement
        if (focused instanceof HTMLButtonElement && menuRef.current?.contains(focused) === true
          && [`menuitem`, `menuitemradio`, `switch`].includes(focused.getAttribute(`role`))) {
          event.preventDefault(); focused.click(); return
        }
        if (focused !== triggerRef.current) return
        event.preventDefault()
        if (pane === `model` && showSearch) { searchRef.current?.focus(); return }
        const target = menuRef.current?.querySelector(`[role="menuitemradio"][aria-checked="true"]:not([disabled])`) ?? itemRefs.current.find((item) => item && !item.disabled)
        target?.focus()
      }
      itemRefs.current = []
      let itemIndex = 0
      const itemRef = () => { const at = itemIndex++; return (node) => { itemRefs.current[at] = node } }
      const aria = triggerAria(state, copy, { model: t(`trigger.aria`), effort: t(`trigger.ariaEffort`), select: t(`trigger.selectAria`) }, routing)
      const triggerTitle = effort === undefined ? label : `${label} · ${effort}`
      const modelRow = (choice) => {
        const checked = choiceCarries(choice, state.current, routing)
        const pending = choiceCarries(choice, state.pending, routing)
        return h(`button`, {
          key: `${choice.selection.provider}/${choice.selection.model}/${choice.model.name}`,
          ref: itemRef(), type: `button`, role: `menuitemradio`,
          'aria-checked': checked, disabled: busy || locked,
          className: cx(CSS_CLASS.option, checked && CSS_CLASS.optionActive),
          title: choice.routed === true
            ? `${String(choice.model?.name || choice.selection.model || ``)} · ${(choice.providers ?? []).join(` → `)}`
            : String(choice.model?.name || choice.selection.model || ``),
          'data-routed': choice.routed === true ? `1` : undefined,
          'data-variant': choice.variantKey,
          onClick: () => choose(choice.selection),
        },
          h(`span`, { className: CSS_CLASS.optionCopy }, h(`span`, { className: CSS_CLASS.modelName }, `${choiceDisplay(choice, copy.account)}`)),
          pending ? h(Spinner) : checked ? h(`span`, { className: CSS_CLASS.check }, h(IconCheck)) : null,
        )
      }
      const renderGroup = (entry) => h(`div`, { key: entry.family, className: CSS_CLASS.group },
        h(`div`, { className: CSS_CLASS.heading }, entry.family),
        entry.choices.map((choice) => modelRow(choice)),
      )
      return h(`div`, { ref: rootRef, className: CSS_CLASS.root, onKeyDown },
        h(`button`, {
          ref: triggerRef, type: `button`, className: CSS_CLASS.trigger,
          'aria-label': aria, 'aria-haspopup': `menu`, 'aria-expanded': open,
          'aria-controls': open ? `${id}-menu` : undefined, title: triggerTitle, 'aria-busy': busy,
          'data-selection-focus': selectionFocus ? `` : undefined,
          onBlur: () => setSelectionFocus(false), disabled: locked,
          onClick: () => { if (open) close(true); else show() },
        },
          h(IconModel, { size: 16, className: CSS_CLASS.triggerIcon }),
          h(`span`, { className: CSS_CLASS.triggerLabel }, label),
          effort !== undefined && h(`span`, { className: CSS_CLASS.triggerEffort }, effort),
          busy ? h(Spinner) : h(IconChevronDown, { className: cx(CSS_CLASS.chevron, open && CSS_CLASS.chevronOpen) }),
        ),
        open && ReactDOM.createPortal(h(`div`, { ref: menuRef, id: `${id}-menu`, className: CSS_CLASS.surface, style: menuPos ?? MEASURE_STYLE },
          h(`div`, { className: CSS_CLASS.backing, 'aria-hidden': true }),
          h(`div`, { className: CSS_CLASS.material, 'aria-hidden': true }),
          h(`div`, {
            className: CSS_CLASS.menu,
            role: pane === `detail` ? `group` : `menu`,
            tabIndex: pane === `detail` ? -1 : undefined,
            'aria-label': pane === `detail` ? (detail?.title ?? t(`menu.aria`)) : t(`menu.aria`),
            'aria-busy': state.status === `loading` || busy,
          },
            state.status === `error` && state.error !== null && h(`div`, { className: CSS_CLASS.error },
              h(`span`, null, state.error),
              h(`button`, { type: `button`, className: CSS_CLASS.retry, onClick: reload }, t(`action.reload`)),
            ),
            failures.map((failure) => h(`div`, { key: failure.id, className: CSS_CLASS.warning },
              h(`span`, null, fill(t(`warning.groupLoad`), { name: providerLabel(failure, copy.account), message: failure.message })),
            )),
            message !== null && h(`div`, { className: CSS_CLASS.error },
              h(`span`, null, message),
              h(`button`, { type: `button`, className: CSS_CLASS.retry, onClick: reload }, t(`action.reload`)),
            ),
            pane === `root` && h(`div`, { className: CSS_CLASS.groups },
              h(`button`, { ref: itemRef(), type: `button`, role: `menuitem`, className: CSS_CLASS.cell, onClick: () => drill(`model`) },
                h(`span`, { className: CSS_CLASS.cellLabel }, t(`menu.model`)),
                h(`span`, { className: CSS_CLASS.cellValue }, label),
                h(IconChevronRight, { className: CSS_CLASS.cellChevron }),
              ),
              reasoning !== undefined && h(`button`, { ref: itemRef(), type: `button`, role: `menuitem`, className: CSS_CLASS.cell, onClick: () => drill(`effort`) },
                h(`span`, { className: CSS_CLASS.cellLabel }, t(`menu.effort`)),
                h(`span`, { className: CSS_CLASS.cellValue }, effort ?? copy.providerDefault),
                h(IconChevronRight, { className: CSS_CLASS.cellChevron }),
              ),
              // dsh-model-crew's roster/slider panel. The shipped model seat owns
              // the declaration of `conversation.input.model.options` and only
              // that entry may render it, so this replacement declares its own
              // child slot and model-crew registers its panel there as well.
              typeof renderSlot === `function` && renderSlot(`dsh-model-family-picker.options`, {
                locked: locked === true,
                dismiss: () => close(true),
                reportFailure: (text) => setMessage(text),
                openPane,
              }),
            ),
            pane === `model` && h(React.Fragment, null,
              showSearch && h(`div`, { className: CSS_CLASS.searchRow },
                h(`input`, {
                  ref: searchRef, type: `text`, className: cx(CSS_CLASS.search, query.length > 0 && CSS_CLASS.searchWithQuery),
                  value: query, placeholder: t(`search.placeholder`), 'aria-label': t(`search.placeholder`),
                  spellCheck: false, autoComplete: `off`, onChange: (event) => setQuery(event.target.value),
                }),
                query.length > 0 && h(`button`, { type: `button`, className: CSS_CLASS.searchClear, 'aria-label': t(`search.clear`), onClick: () => { setQuery(``); searchRef.current?.focus() } }, `×`),
              ),
              h(`div`, { className: CSS_CLASS.groups },
                visibleFamilies.length === 0
                  ? h(`div`, { className: CSS_CLASS.status }, query.length > 0 ? t(`search.empty`) : t(`empty.models`))
                  : visibleFamilies.map(renderGroup),
                state.status === `loading` && h(`div`, { className: CSS_CLASS.status }, t(`menu.loading`)),
              ),
            ),
            pane === `effort` && h(React.Fragment, null,
              rows.length === 0 ? h(`div`, { className: CSS_CLASS.status }, t(`empty.efforts`)) : rows.map((row) => {
                const effective = state.current?.reasoningEffort ?? reasoning?.defaultEffort
                const checked = effective === row.effort
                const pending = state.pending !== null && state.pending !== undefined && state.current !== null && state.current !== undefined && state.pending.provider === state.current.provider && state.pending.model === state.current.model && (state.pending.reasoningEffort ?? reasoning?.defaultEffort) === row.effort
                return h(`button`, {
                  key: row.key, ref: itemRef(), type: `button`, role: `menuitemradio`, 'aria-checked': checked,
                  disabled: busy || locked, className: cx(CSS_CLASS.option, checked && CSS_CLASS.optionActive),
                  onClick: () => chooseEffort(row.effort),
                },
                  h(`span`, { className: CSS_CLASS.optionCopy }, h(`span`, { className: CSS_CLASS.modelName }, row.label)),
                  pending ? h(Spinner) : checked ? h(`span`, { className: CSS_CLASS.check }, h(IconCheck)) : null,
                )
              }),
            ),
            pane === `detail` && h(`div`, { className: CSS_CLASS.groups },
              detail !== null && typeof renderSlot === `function`
                ? renderSlot(`dsh-model-family-picker.pane`, {
                  locked: locked === true,
                  dismiss: () => close(true),
                  reportFailure: (text) => setMessage(text),
                  openPane,
                }, { entryKey: detail.key })
                : null,
            ),
          ),
        ), document.body),
      )
    }

    function injectStyles() {
      if (typeof document === `undefined`) return
      if (document.querySelector(`style[data-plugin-css="${STYLE_ID}"]`) !== null) return
      const style = document.createElement(`style`)
      style.dataset.plugin = `dsh-model-family-picker`
      style.dataset.pluginCss = STYLE_ID
      style.textContent = CSS
      document.head.append(style)
    }
    injectStyles()
    function apply(ctx) {
      ctx.inject([`slots`, `modelDirectories`, `sessions`, `remote`, `remote.session`], (scope) => {
        const models = scope.modelDirectories
        const sessions = scope.sessions
        if (typeof window !== `undefined`) {
          scope.effect(() => {
            const api = { version: 1, orderGroups }
            window.__dshModelFamilyPicker = api
            return () => { if (window.__dshModelFamilyPicker === api) delete window.__dshModelFamilyPicker }
          }, `dsh-model-family-picker: model ordering API`)
        }
        scope.effect(() => scope.slots.inject(`conversation.input.model`, () => {
          try {
            const dispose = scope.slots.register({
              name: `conversation.input.model`,
              priority: -1,
              // The shipped `conversation.input.model.options` / `.pane` child
              // slots are declared by the built-in seat and can only be rendered
              // by that entry. Declare our own child slots instead; model-crew
              // registers its roster panel into the options one below so the
              // mixed-model controls stay available while this picker is active.
              children: {
                'dsh-model-family-picker.options': { kind: `list`, scope: `session` },
                'dsh-model-family-picker.pane': { kind: `keyed`, scope: `session` },
              },
              inject: (sessionId) => ({
                resolve: () => {
                  try {
                    const directory = models.directoryFor(sessionId)
                    const available = sessions?.subagentAddress?.(sessionId) === undefined
                    return {
                      available,
                      directory: directory.store,
                      load: () => { if (available) directory.load().catch(() => undefined) },
                      select: (selection) => available ? directory.select(selection) : Promise.resolve(undefined),
                    }
                  } catch (error) {
                    console.error(`[dsh-model-family-picker] the seat could not be wired:`, error)
                    return { available: false, failure: `session ${String(sessionId)}: ${describeError(error)}` }
                  }
                },
              }),
            }, Seat)
            console.info(`[dsh-model-family-picker] shadowed "conversation.input.model" at priority -1`)
            return dispose
          } catch (error) {
            console.warn(`[dsh-model-family-picker] the model seat could not be shadowed`, error)
            return () => {}
          }
        }), `dsh-model-family-picker: model seat`)
      })
    }
    return {
      apply,
      inject: [`slots`, `modelDirectories`, `sessions`, `remote`, `remote.session`],
      // Exposed for offline tests; ignored by the Host.
      internals: {
        officialModelName,
        variantKeyOfName,
        routingConfigOf,
        collapseChoices,
        choiceForSelection,
        choiceCarries,
        modelLabel,
        choiceDisplay,
        orderGroups,
        visibleGroups,
        modelChoices,
        familiesOf,
        isCrewSelection,
      },
    }
  },
})

/* portal-v1 */
