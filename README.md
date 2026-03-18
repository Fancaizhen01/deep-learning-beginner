# 深度学习小白学习站 🎓

> 面向零基础新手的深度学习学习网站：每个模型配有完整可运行代码、逐行中文详解、官方流程图，支持在线运行代码（需启动后端）、学习进度与笔记、小白术语词典。

## ✨ 特色功能

- 📚 **15个经典模型**：从线性回归到GAN，覆盖CNN、RNN、Transformer等主流架构
- 📝 **逐行中文注释**：每行代码都有大白话解释，小白也能看懂
- 🖼️ **官方流程图**：每个模型配有经典架构图，直观理解原理
- 🎯 **函数速查表**：每个模型的核心函数一张图总结
- 💻 **在线运行代码**：启动后端后可直接在浏览器运行Python代码
- 📖 **小白词典**：深度学习术语大白话解释
- 📊 **学习计划**：推荐学习顺序，记录学习进度和笔记
- 🌓 **主题切换**：深色/浅色模式自由切换

## 🚀 快速开始

### 纯前端模式（推荐新手）
直接用浏览器打开 `index.html` 即可浏览全部内容：

```bash
# 方式1：直接双击打开
index.html

# 方式2：用简单HTTP服务器（某些浏览器需要）
npx serve
# 或
python -m http.server 8080
```

然后访问 http://localhost:8080

### 带后端模式（可在线运行代码）

1. **安装依赖**
```bash
cd backend
pip install -r requirements.txt
```

2. **启动后端**
```bash
python app.py
```

3. **访问网站**
打开浏览器访问 http://localhost:5000

## 📁 项目结构

```
深度学习小白学习站/
├── index.html          # 首页
├── models.html         # 模型库列表
├── model.html          # 模型详情页
├── dictionary.html     # 小白词典
├── plan.html           # 学习计划
├── about.html          # 关于页面
├── css/
│   └── main.css        # 全局样式
├── js/
│   ├── app.js          # 全局功能（主题、导航、术语弹窗）
│   ├── api.js          # API接口（本地数据/后端）
│   ├── models.js       # 模型列表页
│   ├── model-detail.js # 模型详情渲染
│   ├── dictionary.js   # 词典页
│   ├── plan.js         # 学习计划
│   └── editor.js       # 代码编辑器
├── data/
│   ├── data.js         # 本地数据（模型、术语、计划）
│   ├── models.json     # 后端用：模型数据
│   ├── terms.json      # 后端用：术语数据
│   └── plan.json       # 后端用：学习顺序
├── images/
│   └── flowcharts/     # 模型流程图
├── backend/            # Python后端（可选）
│   ├── app.py          # Flask入口
│   ├── run_code.py     # 安全执行用户代码
│   └── config.py       # 配置
└── README.md           # 本文件
```

## 📚 包含模型

| 模型 | 类型 | 难度 |
|------|------|------|
| 线性回归 | 基础 | ⭐ |
| 逻辑回归 | 基础 | ⭐ |
| K-Means | 无监督 | ⭐ |
| 随机森林 | 传统ML | ⭐ |
| MLP | 神经网络 | ⭐⭐ |
| CNN | 图像 | ⭐⭐ |
| ResNet | 深层CNN | ⭐⭐⭐ |
| U-Net | 图像分割 | ⭐⭐⭐ |
| RNN | 序列 | ⭐⭐ |
| LSTM | 长序列 | ⭐⭐⭐ |
| Transformer | 注意力 | ⭐⭐⭐ |
| ViT | 视觉Transformer | ⭐⭐⭐⭐ |
| BERT | 大模型基础 | ⭐⭐⭐⭐ |
| YOLO | 目标检测 | ⭐⭐⭐ |
| GAN | 生成式AI | ⭐⭐⭐⭐ |

## 🛠️ 技术栈

- **前端**：原生HTML + CSS + JavaScript（无框架依赖）
- **后端**：Python Flask（可选）
- **数据**：本地JSON/JS变量（纯前端）或后端API
- **代码运行**：Python子进程（后端模式）

## 📄 许可证

MIT License - 可自由使用、修改、分发

## 🙏 致谢

- 流程图来源于各模型经典论文和Wikimedia Commons
- 代码示例参考PyTorch官方文档和经典教程

---

**适合人群**：深度学习零基础小白、想快速了解主流模型的学生、需要复习核心概念的学习者

**不适用人群**：需要深入数学推导、想系统学习深度学习理论的研究者
