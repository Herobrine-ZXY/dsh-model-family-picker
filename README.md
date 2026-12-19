# dsh-model-family-picker

DSH 客户端模型选择器插件：先按模型家族分组，组内同一模型来自不同提供方时，用 `- 提供商` 区分。

例如 `DeepSeek-V4.1-Flash` 会把 DeepSeek 账号、Tokens Anywhere 等提供方下的同名模型放在同一个 `DeepSeek` 组中；每个条目显示为 `模型名 - 提供方`。

插件通过 `conversation.input.model` 槽位以 priority -1 覆盖自带模型选择器，保留模型目录读取、模型选择和推理等级功能。

## 与 dsh-model-crew 自适应路由（0.3.0）

- 当 `dsh-model-crew` 启用自适应路由时，本插件把**同一官方型号**的多个提供商行合并为一行：列表里只显示型号名（不带 ` - 提供商`），trigger 也只用官方型号名；选中该行时按当前排好序的提供商顺序取第一个提供商，随后由 Host 在额度/余额不足等失败时自动切换。
- 路由配置通过 `window.__dshModelCrewRoutingConfig`（`dsh-model-crew` 客户端的实时配置快照）读取，并在收到 `dsh-model-crew-routing-changed` 事件后重新渲染。未启用路由或未安装 `dsh-model-crew` 时，保持原有的按提供商显示与 `- 提供商` 后缀。
- 合并后的行带 `routed`、`variantKey` 与 `providers` 字段；鼠标悬停提示会显示该型号的提供商尝试顺序。`choiceCarries` / `choiceForSelection` / `modelLabel` 都按型号匹配当前选择，因此旧会话里选的是同一型号的另一个提供商时，列表中仍会正确显示为已选中。
- `window.__dshModelFamilyPicker.orderGroups(groups)`（供 `dsh-model-crew` 面板使用）现在同时应用隐藏模型过滤与型号合并：隐藏的提供商/模型不会出现在面板中，合并行的 `display` 为官方型号名，并附带 `providers`、`routed`、`variantKey`。
- 命名与路由保持同一套规则：`officialModelName` / `variantKeyOfName` 与 `dsh-model-crew` 的 `routing.js` 及客户端镜像逐字一致（由 `dsh-model-crew` 的 family-picker-runtime 测试校验）。
- 命名时会去掉末尾的 `-free` 提供标记：`deepseek-v4.1-flash-free` 与 `deepseek-v4.1-flash` 归为同一个型号 `DeepSeek-V4.1-Flash`，免费通道作为该型号的一个提供商选项，不再单独显示为 `DeepSeek-V4.1-Flash-Free`。
- 当 `dsh-model-crew` 的模型路由设置页打开时，本插件暂停合并显示（读取 `window.__dshModelCrewRoutingPaused`），这样设置页能看到同一型号的每一个提供商选项；关闭后恢复合并。

## 与 dsh-model-crew（混合模型）兼容

- 本插件覆盖 `conversation.input.model` 后，内置选择器的 `conversation.input.model.options` / `.pane` 子槽位仍归内置条目声明，覆盖者无法渲染（slots 的声明是排他的）。因此本插件声明自己的子槽位 `dsh-model-family-picker.options`（list）与 `dsh-model-family-picker.pane`（keyed），并在根菜单/详情页里渲染它们。
- `dsh-model-crew` 会把同一份名单/滑条面板同时注册到内置的 `conversation.input.model.options` 与本插件的 `dsh-model-family-picker.options`；启用本插件时，面板显示在根菜单「模型 / 推理等级」两行之后（最下面），整行勾选、真实滑条、搜索、孤儿行、保存队列都有；切回内置选择器时使用原槽位。
- 排序/显示同步：本插件在启用期间公开 `window.__dshModelFamilyPicker = { version: 1, orderGroups(groups) }`（禁用/卸载时在 effect 清理里删除）。`dsh-model-crew` 的面板用它获取家族分组、族内顺序与行显示名，因此勾选面板与「模型」选择界面完全同序；余额显示在每一行右侧（同一提供商重复）。内置选择器生效（API 不存在）时，面板回到按提供商分组。
- 模型列表最下面新增「混合模型」家族；混合路由行与 trigger 都只显示「混合模型」（不带 ` - 混合模型` 后缀，也不显示 `混合模型/混合模型`）。
- 在模型列表里点选「混合模型」后，菜单不再关闭，而是直接回到根菜单并显示 `dsh-model-crew` 的勾选面板；焦点留在输入框的模型按钮上，菜单保持打开，按 ↓/Tab 回到菜单后可进入勾选面板。用户不用再重新打开菜单就能勾选模型和调推理等级（0.4.0）。
- `moveFocus` / Tab 激活会包含插件行（`role="switch"`、`role="menuitem"`），因此面板里的行、搜索、重试可用键盘操作。
- **已知限制**：内置 `agent-team` 入口与设置面板只注册在内置的 `conversation.input.model.options` / `.pane`，本插件当前不渲染它们。需要 Agent Team 时请暂时禁用本插件，或后续在本插件里补齐。其它依赖内置 options/pane 子槽位的插件同理，可注册到 `dsh-model-family-picker.options` / `.pane` 来获得兼容（或告诉我们补）。

## 命名与排序

- 显示名以模型官方命名为准，按模型 id 归一化，同一个模型在所有提供商下同名：`gpt-6.3-astra` → `GPT-6.3 Astra`，`claude-fable-5-2` → `Claude Fable 5.2`，`deepseek-v4.1-flash` → `DeepSeek-V4.1-Flash`，`gemini-3.1-pro-preview` → `Gemini 3.1 Pro Preview`，`kimi-k3.1-pro-highspeed` → `Kimi K3.1 Pro Highspeed`，`minimax-m3` → `MiniMax-M3`，`qwen3-embedding:latest` → `Qwen3-Embedding`，`grok-4.7` → `Grok 4.7`。
- 提供商后缀（`- DeepSeek 账号`、`- Cephalon`、`- Tokens Anywhere`、`- WorkBuddy` 等）保留，用来区分同一模型的不同路由；输入框触发标签同样使用官方名（如 `Tokens Anywhere · GPT/GPT-6.3 Astra`）。
- 排序：已知家族按 DeepSeek、Claude、GPT、Gemini、MiniMax、GLM、Kimi、Qwen 排列，新家族自动按名称排在其后，最后是其他、混合模型；族内按能力档位从高到低，再按版本号从新到旧，同版本按提供商优先级（DeepSeek 账号 → 官方 API → 知名平台 → Cephalon → 混合模型）。未知品牌会从模型 id 自动提取并成为独立分组（如 `grok-*` → Grok、`llama-*` → Llama），无需为每个新厂商改代码。
- 提供商原始名称中的附加标签（如 WorkBuddy 的 `×4.34` / `免费`、Tokens Anywhere 的 `(1214)`）不进入统一模型名；鼠标悬停在条目上可查看原始名称。
- 没有版本号的 id（如 `deepseek-flash`）会从提供商展示名里取版本号，再套用同一套官方格式，不再针对某个具体版本写死显示名。
