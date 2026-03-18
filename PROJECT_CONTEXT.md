# 深度学习小白学习站 - 项目与优化备忘

> 本文档供下次聊天无缝衔接：记录网站定位、主要功能、技术结构、近期优化与数据约定，便于继续优化。

---

## 一、网站定位

- **名称**：深度学习小白学习站
- **目标用户**：纯零基础小白，完全不懂代码、不懂深度学习
- **核心目标**：只看案例就能看懂每一个函数、每一行代码；不教搭环境、不讲复杂原理、不强调运行部署，专注「这个函数叫什么、这行在干嘛、为什么要写、不写会怎样」

---

## 二、主要功能（当前已实现）

| 功能 | 说明 |
|------|------|
| **模型库** | 15 个模型：线性回归、逻辑回归、K-Means、随机森林、MLP、CNN、ResNet、U-Net、RNN、LSTM、Transformer、ViT、BERT、YOLO、GAN；列表页卡片展示，点击进详情 |
| **模型详情页** | 一句话小白介绍 → **本模型必学函数速查表** → 流程图（可点击放大）→ 逐行代码 + 右侧极简注释 → 首次出现的函数下方有「小白函数详解」块（函数/中文意思/作用/小白一句话理解/必须写吗？）→ 可展开的长解读（? 按钮）→ 在线编辑器 + 运行代码 → 运行结果面板（带「运行结果」标题、支持中文）→ 标记已学、我的笔记 |
| **小白词典** | 术语列表 + 搜索；点击术语弹窗显示白话解释；详情页内术语可点击同款弹窗 |
| **学习计划** | 从 plan.json 读顺序；进度条；已学/未学、每模型笔记（localStorage） |
| **关于** | 本站说明与本地运行方式 |
| **主题** | 深色/浅色切换，localStorage 记忆 |

---

## 三、技术结构

- **前端**：多页 HTML（index / models / model / dictionary / plan / about），CSS（main.css，Tailwind CDN），JS（app / api / models / model-detail / editor / dictionary / plan）
- **后端**（可选）：Python Flask（backend/app.py），提供 /api/models、/api/models/<id>、/api/terms、/api/plan、/api/run；run_code.py 安全执行用户代码（子进程、超时、import 白名单）
- **数据**：
  - `data/data.js`：纯前端模式下直接嵌入的本地数据（models、terms、plan 三个变量）
  - `data/models.json`、`data/terms.json`、`data/plan.json`：后端模式时用的 JSON 文件
  - `images/flowcharts/`：流程图（含 placeholder.svg）
- **本地运行**：
  - **纯前端模式**：直接用浏览器打开 `index.html` 或各 HTML 文件即可浏览（推荐，双击即用）
  - **含在线运行代码**：`cd backend && pip install -r requirements.txt && pip install numpy && python app.py`，访问 http://localhost:5000

---

## 四、数据约定（便于继续加内容、改展示）

### models.json 每个模型

- `id`、`name`、`summary`（即「一句话小白介绍」）
- `flowchart`：文件名，相对 images/flowcharts/
- **`functionCheatsheet`**（数组）：`{ "name": "函数或写法", "brief": "极简说明" }`，用于详情页顶部「本模型必学函数速查表」
- `codeBlocks[]`：每块 `title`、`code`（完整可运行字符串）、`lines[]`
- `lines[]` 每行：`lineNumber`、`code`、`comment`（极简中文作用，显示在行右侧）、`explanation`（可展开的长解读，可选）
- **首次出现的函数**：该行增加 `functionDetail`（及可选的 `functionDetail2`），格式固定：
  - `name`：函数名或写法
  - `meaning`：中文意思
  - `role`：作用
  - `oneLine`：小白一句话理解
  - `required`：必须 / 可选

### terms.json

- 数组，每项 `id`、`name`、`explanation`（纯白话，无专业黑话）、可选 `codeExample`（代码示例字符串，弹窗中展示）

### plan.json

- 数组，每项 `modelId`、`label`、`suggestedMinutes`

---

## 五、近期已完成的优化（聊天中做过的事）

1. **模型库为空**：models.html 未引入 api.js → 已补 `<script src="./js/api.js"></script>`
2. **运行结果不美观**：后端 PYTHONIOENCODING=utf-8、Flask JSON_AS_ASCII=False；前端运行结果区加「运行结果」标题面板、stderr 标注、错误样式、无输出提示
3. **每行代码旁加详细注释**：按「第一次出现的函数」补全 models.json 中 comment/explanation，并增加 functionDetail
4. **代码函数学习形式统一**：
   - 每个模型顶部「本模型必学函数速查表」（functionCheatsheet）
   - 每行右侧「极简中文作用」（comment）
   - 第一次出现的函数自动展开「小白函数详解」块（functionDetail/functionDetail2，五条：函数/中文意思/作用/小白一句话理解/必须写吗？）
   - 线性回归、逻辑回归已按此形式完整改写；MLP/CNN/RNN/LSTM/Transformer/YOLO 已加 functionCheatsheet，详解块可按需继续补

---

## 六、可延续的优化方向（下次聊天可直接做）

- 为 MLP、CNN、RNN、LSTM、Transformer、YOLO 的代码行补充 `functionDetail`，使「首次出现的函数」都有五条小白详解
- 按「代码函数学习」规则检查并统一各模型的 summary、comment、explanation 用语（全中文、无专业黑话）
- 为每个模型补充或替换为更清晰的流程图（images/flowcharts/）
- 词典 terms.json 与各模型中新出现的函数/术语对齐，避免有词无解释
- 若需要「完整可复制代码」单独区块，可在详情页或数据中增加字段并在前端展示

---

## 七、关键文件路径速查

| 用途 | 路径 |
|------|------|
| 模型数据（含速查表、逐行、函数详解） | data/models.json（后端）/ data/data.js（纯前端） |
| 术语 | data/terms.json（后端）/ data/data.js（纯前端） |
| 学习计划顺序 | data/plan.json（后端）/ data/data.js（纯前端） |
| 详情页渲染（速查表 + 详解块） | js/model-detail.js |
| 全局样式（速查表、详解块、运行结果面板） | css/main.css |
| 在线运行 | js/editor.js、backend/run_code.py、backend/app.py |
| 项目说明与运行方式 | README.md |

---

*文档最后更新：新增 7 个模型（ResNet、U-Net、ViT、BERT、GAN、随机森林、K-Means），总计 15 个模型；所有模型已添加官方流程图。*
