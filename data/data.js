/**
 * 本地数据：直接嵌入，无需后端即可浏览
 * 修改后记得同步更新此文件
 */

// eslint-disable-next-line no-unused-vars
var LOCAL_MODELS = [
  {
    "id": "linear-regression",
    "name": "线性回归",
    "summary": "最简单的预测模型：用一条直线去拟合数据点，比如根据房屋面积预测价格。",
    "flowchart": "linear-regression.png",
    "functionCheatsheet": [
      { "name": "torch.tensor", "brief": "把数据变成模型能算的格式" },
      { "name": "nn.Linear", "brief": "创建线性层，y = wx + b" },
      { "name": "MSELoss", "brief": "算预测和真实值的差距" },
      { "name": "SGD", "brief": "优化器，按梯度更新参数" },
      { "name": "backward", "brief": "反向传播算梯度" },
      { "name": "step", "brief": "用梯度真正更新参数" }
    ],
    "codeBlocks": [
      {
        "title": "完整可运行代码",
        "code": "import torch\nimport torch.nn as nn\n\n# 造房价数据：面积(平米) -> 价格(万元)\nx = torch.tensor([[50], [80], [100], [150]], dtype=torch.float32)\ny = torch.tensor([[100], [160], [200], [300]], dtype=torch.float32)\n\n# 定义模型：一个线性层\nmodel = nn.Linear(1, 1)\n\n# 损失函数：均方误差\nloss_fn = nn.MSELoss()\n\n# 优化器\noptimizer = torch.optim.SGD(model.parameters(), lr=0.0001)\n\n# 训练 1000 轮\nfor epoch in range(1000):\n    pred = model(x)\n    loss = loss_fn(pred, y)\n    loss.backward()\n    optimizer.step()\n    optimizer.zero_grad()\n\n# 预测\nprint('120平米房价:', model(torch.tensor([[120]])).item())",
        "lines": [
          { "lineNumber": 1, "code": "import torch", "comment": "引入 PyTorch 框架" },
          { "lineNumber": 2, "code": "import torch.nn as nn", "comment": "神经网络模块" },
          { "lineNumber": 4, "code": "x = torch.tensor([[50], [80], [100], [150]], dtype=torch.float32)", "comment": "输入：房屋面积", "functionDetail": { "name": "torch.tensor", "meaning": "把数据变成张量", "role": "让数据可被 GPU/CPU 计算", "oneLine": "把列表变成模型能算的格式", "required": "必须" } },
          { "lineNumber": 5, "code": "y = torch.tensor([[100], [160], [200], [300]], dtype=torch.float32)", "comment": "输出：房价标签" },
          { "lineNumber": 7, "code": "model = nn.Linear(1, 1)", "comment": "线性层 y=wx+b", "functionDetail": { "name": "nn.Linear", "meaning": "线性变换层", "role": "实现 y = wx + b", "oneLine": "就是数学里的直线方程", "required": "必须" } },
          { "lineNumber": 9, "code": "loss_fn = nn.MSELoss()", "comment": "均方误差损失", "functionDetail": { "name": "MSELoss", "meaning": "Mean Squared Error", "role": "算预测和真实的差距", "oneLine": "差距越大，这个数越大", "required": "必须" } },
          { "lineNumber": 11, "code": "optimizer = torch.optim.SGD(model.parameters(), lr=0.0001)", "comment": "随机梯度下降优化器", "functionDetail": { "name": "SGD", "meaning": "随机梯度下降", "role": "按梯度更新参数", "oneLine": "告诉模型怎么改才能更好", "required": "必须" }, "functionDetail2": { "name": "lr", "meaning": "学习率", "role": "每次更新迈多大步", "oneLine": "太大容易跑飞，太小学得慢", "required": "必须" } },
          { "lineNumber": 13, "code": "for epoch in range(1000):", "comment": "训练 1000 轮", "functionDetail": { "name": "epoch", "meaning": "轮次", "role": "所有数据过一遍叫一轮", "oneLine": "多轮才能让模型学到位", "required": "必须" } },
          { "lineNumber": 14, "code": "    pred = model(x)", "comment": "前向传播得预测" },
          { "lineNumber": 15, "code": "    loss = loss_fn(pred, y)", "comment": "计算损失" },
          { "lineNumber": 16, "code": "    loss.backward()", "comment": "反向传播算梯度", "functionDetail": { "name": "backward", "meaning": "反向传播", "role": "从损失往回算梯度", "oneLine": "知道每个参数该往哪改", "required": "必须" } },
          { "lineNumber": 17, "code": "    optimizer.step()", "comment": "更新参数", "functionDetail": { "name": "step", "meaning": "执行更新", "role": "按梯度改参数", "oneLine": "真正去改权重", "required": "必须" } },
          { "lineNumber": 18, "code": "    optimizer.zero_grad()", "comment": "清空梯度", "functionDetail": { "name": "zero_grad", "meaning": "清空梯度", "role": "防止梯度累积", "oneLine": "把上一轮的梯度清零", "required": "必须" } }
        ]
      }
    ]
  },
  {
    "id": "logistic-regression",
    "name": "逻辑回归",
    "summary": "二分类神器：用一条曲线把两类数据分开，比如判断邮件是不是垃圾邮件。",
    "flowchart": "logistic-regression.png",
    "functionCheatsheet": [
      { "name": "nn.Module", "brief": "所有模型的基类" },
      { "name": "nn.Linear", "brief": "线性层" },
      { "name": "sigmoid", "brief": "把数值压到 0~1 之间" },
      { "name": "BCELoss", "brief": "二分类交叉熵损失" },
      { "name": "zero_grad", "brief": "清空梯度" }
    ],
    "codeBlocks": [
      {
        "title": "完整可运行代码",
        "code": "import torch\nimport torch.nn as nn\n\n# 数据：学习时间(小时) -> 及格(1)或不及格(0)\nx = torch.tensor([[1], [2], [3], [5]], dtype=torch.float32)\ny = torch.tensor([[0], [0], [1], [1]], dtype=torch.float32)\n\n# 定义逻辑回归模型\nclass Logistic(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.linear = nn.Linear(1, 1)\n    \n    def forward(self, x):\n        return torch.sigmoid(self.linear(x))\n\nmodel = Logistic()\nloss_fn = nn.BCELoss()\noptimizer = torch.optim.SGD(model.parameters(), lr=0.1)\n\n# 训练\nfor epoch in range(1000):\n    pred = model(x)\n    loss = loss_fn(pred, y)\n    loss.backward()\n    optimizer.step()\n    optimizer.zero_grad()\n\n# 预测：学 4 小时能及格吗？\nprint('学4小时及格概率:', model(torch.tensor([[4]])).item())",
        "lines": [
          { "lineNumber": 1, "code": "import torch", "comment": "引入 PyTorch" },
          { "lineNumber": 2, "code": "import torch.nn as nn", "comment": "神经网络模块" },
          { "lineNumber": 4, "code": "x = torch.tensor([[1], [2], [3], [5]], dtype=torch.float32)", "comment": "输入：学习时间" },
          { "lineNumber": 5, "code": "y = torch.tensor([[0], [0], [1], [1]], dtype=torch.float32)", "comment": "输出：及格(1)/不及格(0)" },
          { "lineNumber": 7, "code": "class Logistic(nn.Module):", "comment": "定义模型类", "functionDetail": { "name": "nn.Module", "meaning": "模型基类", "role": "所有神经网络模型的父类", "oneLine": "写模型都要继承它", "required": "必须" } },
          { "lineNumber": 8, "code": "    def __init__(self):", "comment": "初始化" },
          { "lineNumber": 9, "code": "        super().__init__()", "comment": "调用父类初始化" },
          { "lineNumber": 10, "code": "        self.linear = nn.Linear(1, 1)", "comment": "线性层", "functionDetail": { "name": "nn.Linear", "meaning": "线性变换层", "role": "实现 y = wx + b", "oneLine": "就是直线方程", "required": "必须" } },
          { "lineNumber": 11, "code": "    ", "comment": "" },
          { "lineNumber": 12, "code": "    def forward(self, x):", "comment": "前向传播" },
          { "lineNumber": 13, "code": "        return torch.sigmoid(self.linear(x))", "comment": "sigmoid 输出概率", "functionDetail": { "name": "sigmoid", "meaning": "S型函数", "role": "把任意数压到0~1", "oneLine": "输出可以当概率用", "required": "必须" } },
          { "lineNumber": 15, "code": "model = Logistic()", "comment": "创建模型实例" },
          { "lineNumber": 16, "code": "loss_fn = nn.BCELoss()", "comment": "二分类交叉熵损失", "functionDetail": { "name": "BCELoss", "meaning": "Binary Cross Entropy", "role": "二分类问题的损失", "oneLine": "预测越准损失越小", "required": "必须" } },
          { "lineNumber": 17, "code": "optimizer = torch.optim.SGD(model.parameters(), lr=0.1)", "comment": "优化器", "functionDetail": { "name": "SGD", "meaning": "随机梯度下降", "role": "更新参数", "oneLine": "按梯度改权重", "required": "必须" } },
          { "lineNumber": 19, "code": "for epoch in range(1000):", "comment": "训练1000轮" },
          { "lineNumber": 20, "code": "    pred = model(x)", "comment": "前向传播" },
          { "lineNumber": 21, "code": "    loss = loss_fn(pred, y)", "comment": "计算损失" },
          { "lineNumber": 22, "code": "    loss.backward()", "comment": "反向传播" },
          { "lineNumber": 23, "code": "    optimizer.step()", "comment": "更新参数" },
          { "lineNumber": 24, "code": "    optimizer.zero_grad()", "comment": "清空梯度", "functionDetail": { "name": "zero_grad", "meaning": "清空梯度", "role": "防止梯度累积", "oneLine": "清零上一轮梯度", "required": "必须" } }
        ]
      }
    ]
  },
  {
    "id": "mlp",
    "name": "MLP 多层感知机",
    "summary": "把多个神经元堆成多层，加激活函数，能解决更复杂的非线性问题，比如 XOR 分类。",
    "flowchart": "mlp.png",
    "functionCheatsheet": [
      { "name": "nn.Linear", "brief": "全连接层" },
      { "name": "ReLU", "brief": "激活函数，负变0正保留" },
      { "name": "Sequential", "brief": "按顺序把层串起来" },
      { "name": "CrossEntropyLoss", "brief": "多分类损失" }
    ],
    "codeBlocks": [
      {
        "title": "完整可运行代码",
        "code": "import torch\nimport torch.nn as nn\nimport torch.nn.functional as F\n\n# XOR 问题：输入两个 0/1，输出异或结果\nx = torch.tensor([[0,0], [0,1], [1,0], [1,1]], dtype=torch.float32)\ny = torch.tensor([0, 1, 1, 0], dtype=torch.long)  # 类别编号\n\n# 定义 MLP 模型\nclass MLP(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.fc1 = nn.Linear(2, 4)   # 输入2维，隐藏层4维\n        self.fc2 = nn.Linear(4, 2)  # 隐藏层4维，输出2类\n    \n    def forward(self, x):\n        x = F.relu(self.fc1(x))   # 第一层 + 激活\n        x = self.fc2(x)           # 第二层\n        return x\n\nmodel = MLP()\nloss_fn = nn.CrossEntropyLoss()\noptimizer = torch.optim.SGD(model.parameters(), lr=0.1)\n\n# 训练\nfor epoch in range(1000):\n    pred = model(x)\n    loss = loss_fn(pred, y)\n    loss.backward()\n    optimizer.step()\n    optimizer.zero_grad()\n\n# 预测\nwith torch.no_grad():\n    pred = model(x)\n    print('预测结果:', pred.argmax(dim=1).tolist())",
        "lines": [
          { "lineNumber": 1, "code": "import torch", "comment": "引入 PyTorch" },
          { "lineNumber": 2, "code": "import torch.nn as nn", "comment": "神经网络模块" },
          { "lineNumber": 3, "code": "import torch.nn.functional as F", "comment": "函数式接口" },
          { "lineNumber": 5, "code": "x = torch.tensor([[0,0], [0,1], [1,0], [1,1]], dtype=torch.float32)", "comment": "XOR输入数据" },
          { "lineNumber": 6, "code": "y = torch.tensor([0, 1, 1, 0], dtype=torch.long)", "comment": "类别编号(0或1)" },
          { "lineNumber": 8, "code": "class MLP(nn.Module):", "comment": "定义MLP类", "functionDetail": { "name": "nn.Module", "meaning": "模型基类", "role": "所有模型的父类", "oneLine": "必须继承的基类", "required": "必须" } },
          { "lineNumber": 9, "code": "    def __init__(self):", "comment": "初始化" },
          { "lineNumber": 10, "code": "        super().__init__()", "comment": "父类初始化" },
          { "lineNumber": 11, "code": "        self.fc1 = nn.Linear(2, 4)", "comment": "第一层：2输入4输出", "functionDetail": { "name": "nn.Linear", "meaning": "全连接层", "role": "线性变换 y=wx+b", "oneLine": "每个输入连到每个输出", "required": "必须" } },
          { "lineNumber": 12, "code": "        self.fc2 = nn.Linear(4, 2)", "comment": "第二层：4输入2输出" },
          { "lineNumber": 14, "code": "    def forward(self, x):", "comment": "前向传播" },
          { "lineNumber": 15, "code": "        x = F.relu(self.fc1(x))", "comment": "第一层+ReLU激活", "functionDetail": { "name": "F.relu", "meaning": "ReLU激活函数", "role": "负变0，正保留", "oneLine": "加非线性才能学复杂模式", "required": "必须" } },
          { "lineNumber": 16, "code": "        x = self.fc2(x)", "comment": "第二层输出" },
          { "lineNumber": 17, "code": "        return x", "comment": "返回 logits" },
          { "lineNumber": 19, "code": "model = MLP()", "comment": "创建模型" },
          { "lineNumber": 20, "code": "loss_fn = nn.CrossEntropyLoss()", "comment": "多分类交叉熵损失", "functionDetail": { "name": "CrossEntropyLoss", "meaning": "交叉熵损失", "role": "多分类常用损失", "oneLine": "预测越准损失越小", "required": "必须" } },
          { "lineNumber": 21, "code": "optimizer = torch.optim.SGD(model.parameters(), lr=0.1)", "comment": "优化器" },
          { "lineNumber": 23, "code": "for epoch in range(1000):", "comment": "训练1000轮" },
          { "lineNumber": 24, "code": "    pred = model(x)", "comment": "前向传播" },
          { "lineNumber": 25, "code": "    loss = loss_fn(pred, y)", "comment": "计算损失" },
          { "lineNumber": 26, "code": "    loss.backward()", "comment": "反向传播" },
          { "lineNumber": 27, "code": "    optimizer.step()", "comment": "更新参数" },
          { "lineNumber": 28, "code": "    optimizer.zero_grad()", "comment": "清空梯度" },
          { "lineNumber": 30, "code": "with torch.no_grad():", "comment": "不计算梯度", "functionDetail": { "name": "torch.no_grad", "meaning": "不计算梯度", "role": "节省内存，只推理", "oneLine": "预测时不需要算梯度", "required": "可选" } },
          { "lineNumber": 31, "code": "    pred = model(x)", "comment": "预测" },
          { "lineNumber": 32, "code": "    print('预测结果:', pred.argmax(dim=1).tolist())", "comment": "取最大值的索引", "functionDetail": { "name": "argmax", "meaning": "取最大索引", "role": "得到预测的类别", "oneLine": "输出概率最大的类别", "required": "必须" } }
        ]
      }
    ]
  },
  {
    "id": "cnn",
    "name": "CNN 卷积神经网络",
    "summary": "专门处理图像的模型，用卷积核在图上滑动提取特征，比如识别手写数字。",
    "flowchart": "cnn.png",
    "functionCheatsheet": [
      { "name": "nn.Conv2d", "brief": "卷积层，提取局部特征" },
      { "name": "nn.MaxPool2d", "brief": "池化层，缩小尺寸" },
      { "name": "view", "brief": "改变张量形状" },
      { "name": "nn.Dropout", "brief": "随机丢弃，防止过拟合" }
    ],
    "codeBlocks": [
      {
        "title": "完整可运行代码",
        "code": "import torch\nimport torch.nn as nn\nimport torch.nn.functional as F\n\n# 模拟 MNIST 手写数字：28x28 的图，10 个类别\n# 这里用随机数据演示\nx = torch.randn(4, 1, 28, 28)   # 4张图，1通道，28x28像素\ny = torch.tensor([0, 1, 2, 3], dtype=torch.long)\n\nclass CNN(nn.Module):\n    def __init__(self):\n        super().__init__()\n        # 卷积层：1通道 -> 16通道，卷积核3x3\n        self.conv1 = nn.Conv2d(1, 16, kernel_size=3, padding=1)\n        # 池化：2x2区域取最大，尺寸减半\n        self.pool = nn.MaxPool2d(2, 2)\n        # 第二个卷积层\n        self.conv2 = nn.Conv2d(16, 32, kernel_size=3, padding=1)\n        # 全连接层：32*7*7 -> 10\n        self.fc1 = nn.Linear(32 * 7 * 7, 10)\n    \n    def forward(self, x):\n        x = self.pool(F.relu(self.conv1(x)))  # 卷积->激活->池化\n        x = self.pool(F.relu(self.conv2(x)))  # 再来一次\n        x = x.view(x.size(0), -1)             # 展平\n        x = self.fc1(x)                       # 全连接分类\n        return x\n\nmodel = CNN()\nloss_fn = nn.CrossEntropyLoss()\noptimizer = torch.optim.Adam(model.parameters(), lr=0.001)\n\n# 训练\nfor epoch in range(100):\n    pred = model(x)\n    loss = loss_fn(pred, y)\n    loss.backward()\n    optimizer.step()\n    optimizer.zero_grad()\n\nprint('CNN 训练完成')",
        "lines": [
          { "lineNumber": 1, "code": "import torch", "comment": "引入 PyTorch" },
          { "lineNumber": 2, "code": "import torch.nn as nn", "comment": "神经网络模块" },
          { "lineNumber": 3, "code": "import torch.nn.functional as F", "comment": "函数式接口" },
          { "lineNumber": 5, "code": "x = torch.randn(4, 1, 28, 28)", "comment": "4张28x28的图", "functionDetail": { "name": "torch.randn", "meaning": "随机生成张量", "role": "生成随机数据", "oneLine": "造一些随机数当示例数据", "required": "可选" } },
          { "lineNumber": 6, "code": "y = torch.tensor([0, 1, 2, 3], dtype=torch.long)", "comment": "4个类别标签" },
          { "lineNumber": 8, "code": "class CNN(nn.Module):", "comment": "定义CNN模型" },
          { "lineNumber": 9, "code": "    def __init__(self):", "comment": "初始化" },
          { "lineNumber": 10, "code": "        super().__init__()", "comment": "父类初始化" },
          { "lineNumber": 11, "code": "        self.conv1 = nn.Conv2d(1, 16, kernel_size=3, padding=1)", "comment": "卷积层", "functionDetail": { "name": "nn.Conv2d", "meaning": "2D卷积层", "role": "用卷积核提取图像特征", "oneLine": "小窗口在图上滑动找特征", "required": "必须" } },
          { "lineNumber": 12, "code": "        self.pool = nn.MaxPool2d(2, 2)", "comment": "池化层", "functionDetail": { "name": "nn.MaxPool2d", "meaning": "最大池化", "role": "2x2区域取最大，尺寸减半", "oneLine": "缩小图片尺寸，减少计算", "required": "可选" } },
          { "lineNumber": 13, "code": "        self.conv2 = nn.Conv2d(16, 32, kernel_size=3, padding=1)", "comment": "第二层卷积" },
          { "lineNumber": 14, "code": "        self.fc1 = nn.Linear(32 * 7 * 7, 10)", "comment": "全连接层分类", "functionDetail": { "name": "nn.Linear", "meaning": "全连接层", "role": "最终分类", "oneLine": "把特征变成类别分数", "required": "必须" } },
          { "lineNumber": 16, "code": "    def forward(self, x):", "comment": "前向传播" },
          { "lineNumber": 17, "code": "        x = self.pool(F.relu(self.conv1(x)))", "comment": "卷积+激活+池化" },
          { "lineNumber": 18, "code": "        x = self.pool(F.relu(self.conv2(x)))", "comment": "再来一轮" },
          { "lineNumber": 19, "code": "        x = x.view(x.size(0), -1)", "comment": "展平", "functionDetail": { "name": "view", "meaning": "改变形状", "role": "把多维压成一维", "oneLine": "卷积结果是立体的，要压扁", "required": "必须" } },
          { "lineNumber": 20, "code": "        x = self.fc1(x)", "comment": "全连接输出" },
          { "lineNumber": 21, "code": "        return x", "comment": "返回分类分数" },
          { "lineNumber": 23, "code": "model = CNN()", "comment": "创建模型" },
          { "lineNumber": 24, "code": "loss_fn = nn.CrossEntropyLoss()", "comment": "交叉熵损失" },
          { "lineNumber": 25, "code": "optimizer = torch.optim.Adam(model.parameters(), lr=0.001)", "comment": "Adam优化器", "functionDetail": { "name": "Adam", "meaning": "自适应学习率优化器", "role": "自动调学习率", "oneLine": "比SGD更智能，收敛更快", "required": "可选" } },
          { "lineNumber": 27, "code": "for epoch in range(100):", "comment": "训练100轮" },
          { "lineNumber": 28, "code": "    pred = model(x)", "comment": "前向传播" },
          { "lineNumber": 29, "code": "    loss = loss_fn(pred, y)", "comment": "计算损失" },
          { "lineNumber": 30, "code": "    loss.backward()", "comment": "反向传播" },
          { "lineNumber": 31, "code": "    optimizer.step()", "comment": "更新参数" },
          { "lineNumber": 32, "code": "    optimizer.zero_grad()", "comment": "清空梯度" }
        ]
      }
    ]
  },
  {
    "id": "rnn",
    "name": "RNN 循环神经网络",
    "summary": "能处理序列数据，比如一句话或时间序列，有记忆之前内容的能力。",
    "flowchart": "rnn.png",
    "functionCheatsheet": [
      { "name": "nn.RNN", "brief": "循环层" },
      { "name": "hidden state", "brief": "隐藏状态，存记忆" },
      { "name": "embeddings", "brief": "词变成向量" },
      { "name": "pack_padded_sequence", "brief": "处理变长序列" }
    ],
    "codeBlocks": [
      {
        "title": "完整可运行代码",
        "code": "import torch\nimport torch.nn as nn\n\n# 模拟情感分析：序列 -> 正面/负面\n# 假设词汇量100，每句话5个词，共3句话\nvocab_size = 100\nembed_dim = 16\nhidden_dim = 32\n\n# 数据：3句话，每句5个词（用数字表示词ID）\nseq = torch.tensor([[1,2,3,4,5], [6,7,8,9,10], [11,12,13,14,15]])  # (3, 5)\ny = torch.tensor([0, 1, 0])  # 情感标签\n\nclass RNN(nn.Module):\n    def __init__(self, vocab_size, embed_dim, hidden_dim):\n        super().__init__()\n        self.embedding = nn.Embedding(vocab_size, embed_dim)  # 词ID -> 向量\n        self.rnn = nn.RNN(embed_dim, hidden_dim, batch_first=True)\n        self.fc = nn.Linear(hidden_dim, 2)  # 二分类\n    \n    def forward(self, x):\n        x = self.embedding(x)          # (3, 5, 16) 词变向量\n        out, hidden = self.rnn(x)     # out: (3, 5, 32), hidden: (1, 3, 32)\n        last = out[:, -1, :]          # 取最后时刻的隐藏状态\n        x = self.fc(last)             # 分类\n        return x\n\nmodel = RNN(vocab_size, embed_dim, hidden_dim)\nloss_fn = nn.CrossEntropyLoss()\noptimizer = torch.optim.Adam(model.parameters(), lr=0.01)\n\n# 训练\nfor epoch in range(200):\n    pred = model(seq)\n    loss = loss_fn(pred, y)\n    loss.backward()\n    optimizer.step()\n    optimizer.zero_grad()\n\nprint('RNN 训练完成')",
        "lines": [
          { "lineNumber": 1, "code": "import torch", "comment": "引入 PyTorch" },
          { "lineNumber": 2, "code": "import torch.nn as nn", "comment": "神经网络模块" },
          { "lineNumber": 4, "code": "vocab_size = 100", "comment": "词汇量" },
          { "lineNumber": 5, "code": "embed_dim = 16", "comment": "词向量维度" },
          { "lineNumber": 6, "code": "hidden_dim = 32", "comment": "隐藏层维度" },
          { "lineNumber": 8, "code": "seq = torch.tensor([[1,2,3,4,5], ...])", "comment": "3句话，每句5个词ID" },
          { "lineNumber": 9, "code": "y = torch.tensor([0, 1, 0])", "comment": "情感标签" },
          { "lineNumber": 11, "code": "class RNN(nn.Module):", "comment": "定义RNN模型" },
          { "lineNumber": 12, "code": "    def __init__(self, ...):", "comment": "初始化" },
          { "lineNumber": 13, "code": "        super().__init__()", "comment": "父类初始化" },
          { "lineNumber": 14, "code": "        self.embedding = nn.Embedding(vocab_size, embed_dim)", "comment": "词嵌入层", "functionDetail": { "name": "nn.Embedding", "meaning": "词嵌入", "role": "把词ID变成向量", "oneLine": "数字变向量才能计算", "required": "必须" } },
          { "lineNumber": 15, "code": "        self.rnn = nn.RNN(embed_dim, hidden_dim, batch_first=True)", "comment": "RNN循环层", "functionDetail": { "name": "nn.RNN", "meaning": "循环神经网络层", "role": "处理序列，带记忆", "oneLine": "一句一句读，记住前文", "required": "必须" } },
          { "lineNumber": 16, "code": "        self.fc = nn.Linear(hidden_dim, 2)", "comment": "全连接分类" },
          { "lineNumber": 18, "code": "    def forward(self, x):", "comment": "前向传播" },
          { "lineNumber": 19, "code": "        x = self.embedding(x)", "comment": "词变向量" },
          { "lineNumber": 20, "code": "        out, hidden = self.rnn(x)", "comment": "RNN输出", "functionDetail": { "name": "hidden state", "meaning": "隐藏状态", "role": "存着序列的记忆", "oneLine": "记住了前面所有词的信息", "required": "自动" } },
          { "lineNumber": 21, "code": "        last = out[:, -1, :]", "comment": "取最后时刻输出", "functionDetail": { "name": "out[:, -1, :]", "meaning": "切片取最后", "role": "最后时刻状态最全面", "oneLine": "整句的意思在最后一个词", "required": "常用" } },
          { "lineNumber": 22, "code": "        x = self.fc(last)", "comment": "分类" },
          { "lineNumber": 23, "code": "        return x", "comment": "返回结果" },
          { "lineNumber": 25, "code": "model = RNN(...)", "comment": "创建模型" },
          { "lineNumber": 26, "code": "loss_fn = nn.CrossEntropyLoss()", "comment": "交叉熵损失" },
          { "lineNumber": 27, "code": "optimizer = torch.optim.Adam(...)", "comment": "Adam优化器" },
          { "lineNumber": 29, "code": "for epoch in range(200):", "comment": "训练200轮" },
          { "lineNumber": 30, "code": "    pred = model(seq)", "comment": "前向传播" },
          { "lineNumber": 31, "code": "    loss = loss_fn(pred, y)", "comment": "计算损失" },
          { "lineNumber": 32, "code": "    loss.backward()", "comment": "反向传播" },
          { "lineNumber": 33, "code": "    optimizer.step()", "comment": "更新参数" },
          { "lineNumber": 34, "code": "    optimizer.zero_grad()", "comment": "清空梯度" }
        ]
      }
    ]
  },
  {
    "id": "lstm",
    "name": "LSTM",
    "summary": "长短期记忆网络，RNN的升级版，记忆更好，能解决长序列依赖问题。",
    "flowchart": "lstm.png",
    "functionCheatsheet": [
      { "name": "nn.LSTM", "brief": "LSTM层" },
      { "name": "cell state", "brief": "细胞状态，长期记忆" },
      { "name": "gate", "brief": "门控机制，控制信息流" },
      { "name": "hidden state", "brief": "短期记忆" }
    ],
    "codeBlocks": [
      {
        "title": "完整可运行代码",
        "code": "import torch\nimport torch.nn as nn\n\n# 长序列预测：预测下一个数字\n# 序列 [1,2,3,4,5] -> 预测 6\nseq_len = 10\nhidden_dim = 32\n\n# 生成数据：数字序列\ndef make_data():\n    start = torch.randint(1, 5, (1,)).item()\n    seq = torch.tensor([[start + i for i in range(seq_len)]], dtype=torch.float32)  # (1, 10)\n    target = torch.tensor([start + seq_len], dtype=torch.long)  # 下一个数\n    return seq.unsqueeze(-1), target  # (1, 10, 1)\n\nclass LSTM(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.lstm = nn.LSTM(input_size=1, hidden_size=hidden_dim, batch_first=True)\n        self.fc = nn.Linear(hidden_dim, 20)  # 预测0-19的数字\n    \n    def forward(self, x):\n        out, (h, c) = self.lstm(x)  # h是隐藏状态，c是细胞状态\n        last = out[:, -1, :]\n        x = self.fc(last)\n        return x\n\nmodel = LSTM()\nloss_fn = nn.CrossEntropyLoss()\noptimizer = torch.optim.Adam(model.parameters(), lr=0.01)\n\n# 训练\nfor epoch in range(500):\n    x, y = make_data()\n    pred = model(x)\n    loss = loss_fn(pred, y)\n    loss.backward()\n    optimizer.step()\n    optimizer.zero_grad()\n\n# 测试\nwith torch.no_grad():\n    test_seq = torch.tensor([[[1],[2],[3],[4],[5],[6],[7],[8],[9],[10]]], dtype=torch.float32)\n    pred = model(test_seq)\n    print('预测第11个数:', pred.argmax().item())",
        "lines": [
          { "lineNumber": 1, "code": "import torch", "comment": "引入 PyTorch" },
          { "lineNumber": 2, "code": "import torch.nn as nn", "comment": "神经网络模块" },
          { "lineNumber": 4, "code": "seq_len = 10", "comment": "序列长度" },
          { "lineNumber": 5, "code": "hidden_dim = 32", "comment": "隐藏层维度" },
          { "lineNumber": 8, "code": "def make_data():", "comment": "生成数据函数" },
          { "lineNumber": 12, "code": "class LSTM(nn.Module):", "comment": "定义LSTM模型" },
          { "lineNumber": 13, "code": "    def __init__(self):", "comment": "初始化" },
          { "lineNumber": 14, "code": "        super().__init__()", "comment": "父类初始化" },
          { "lineNumber": 15, "code": "        self.lstm = nn.LSTM(input_size=1, hidden_size=hidden_dim, batch_first=True)", "comment": "LSTM层", "functionDetail": { "name": "nn.LSTM", "meaning": "长短期记忆层", "role": "带门控的循环层", "oneLine": "比RNN记性更好，不易忘", "required": "必须" } },
          { "lineNumber": 16, "code": "        self.fc = nn.Linear(hidden_dim, 20)", "comment": "全连接分类" },
          { "lineNumber": 18, "code": "    def forward(self, x):", "comment": "前向传播" },
          { "lineNumber": 19, "code": "        out, (h, c) = self.lstm(x)", "comment": "LSTM输出", "functionDetail": { "name": "(h, c)", "meaning": "隐藏状态和细胞状态", "role": "h短期记忆，c长期记忆", "oneLine": "c记住长期，h记住短期", "required": "自动" } },
          { "lineNumber": 20, "code": "        last = out[:, -1, :]", "comment": "取最后时刻" },
          { "lineNumber": 21, "code": "        x = self.fc(last)", "comment": "分类输出" },
          { "lineNumber": 22, "code": "        return x", "comment": "返回结果" },
          { "lineNumber": 24, "code": "model = LSTM()", "comment": "创建模型" },
          { "lineNumber": 25, "code": "loss_fn = nn.CrossEntropyLoss()", "comment": "交叉熵损失" },
          { "lineNumber": 26, "code": "optimizer = torch.optim.Adam(...)", "comment": "Adam优化器" },
          { "lineNumber": 28, "code": "for epoch in range(500):", "comment": "训练500轮" },
          { "lineNumber": 29, "code": "    x, y = make_data()", "comment": "生成数据" },
          { "lineNumber": 30, "code": "    pred = model(x)", "comment": "前向传播" },
          { "lineNumber": 31, "code": "    loss = loss_fn(pred, y)", "comment": "计算损失" },
          { "lineNumber": 32, "code": "    loss.backward()", "comment": "反向传播" },
          { "lineNumber": 33, "code": "    optimizer.step()", "comment": "更新参数" },
          { "lineNumber": 34, "code": "    optimizer.zero_grad()", "comment": "清空梯度" }
        ]
      }
    ]
  },
  {
    "id": "transformer",
    "name": "Transformer",
    "summary": "用注意力机制处理序列，能并行计算，现在的大语言模型都基于它。",
    "flowchart": "transformer.png",
    "functionCheatsheet": [
      { "name": "nn.Transformer", "brief": "Transformer层" },
      { "name": "self-attention", "brief": "自注意力机制" },
      { "name": "positional encoding", "brief": "位置编码" },
      { "name": "multi-head attention", "brief": "多头注意力" }
    ],
    "codeBlocks": [
      {
        "title": "完整可运行代码",
        "code": "import torch\nimport torch.nn as nn\n\n# 简单翻译任务：数字序列 -> 字母序列\nsrc_vocab = 20   # 源语言词表\ntgt_vocab = 26   # 目标语言词表\nd_model = 64     # 模型维度\n\n# 数据\nsrc = torch.randint(0, src_vocab, (2, 5))  # 2句话，每句5个词\ntgt = torch.randint(0, tgt_vocab, (2, 5))\n\nclass Transformer(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.embedding = nn.Embedding(src_vocab, d_model)\n        self.pos_encoder = nn.Embedding(100, d_model)  # 位置编码\n        self.transformer = nn.Transformer(\n            d_model=d_model,\n            nhead=4,      # 4头注意力\n            num_encoder_layers=2,\n            num_decoder_layers=2,\n            dim_feedforward=128,\n            batch_first=True\n        )\n        self.fc = nn.Linear(d_model, tgt_vocab)\n    \n    def forward(self, src, tgt):\n        # 添加位置信息\n        src_pos = torch.arange(0, src.size(1)).unsqueeze(0).to(src.device)\n        tgt_pos = torch.arange(0, tgt.size(1)).unsqueeze(0).to(tgt.device)\n        \n        src_emb = self.embedding(src) + self.pos_encoder(src_pos)\n        tgt_emb = self.embedding(tgt) + self.pos_encoder(tgt_pos)\n        \n        out = self.transformer(src_emb, tgt_emb)\n        out = self.fc(out)\n        return out\n\nmodel = Transformer()\nloss_fn = nn.CrossEntropyLoss()\noptimizer = torch.optim.Adam(model.parameters(), lr=0.001)\n\n# 训练（简化版）\nfor epoch in range(50):\n    optimizer.zero_grad()\n    output = model(src, tgt)\n    loss = loss_fn(output.view(-1, tgt_vocab), tgt.view(-1))\n    loss.backward()\n    optimizer.step()\n\nprint('Transformer 训练完成')",
        "lines": [
          { "lineNumber": 1, "code": "import torch", "comment": "引入 PyTorch" },
          { "lineNumber": 2, "code": "import torch.nn as nn", "comment": "神经网络模块" },
          { "lineNumber": 4, "code": "src_vocab = 20", "comment": "源词表大小" },
          { "lineNumber": 5, "code": "tgt_vocab = 26", "comment": "目标词表大小" },
          { "lineNumber": 6, "code": "d_model = 64", "comment": "模型维度" },
          { "lineNumber": 8, "code": "src = torch.randint(0, src_vocab, (2, 5))", "comment": "随机生成源数据" },
          { "lineNumber": 9, "code": "tgt = torch.randint(0, tgt_vocab, (2, 5))", "comment": "随机生成目标数据" },
          { "lineNumber": 11, "code": "class Transformer(nn.Module):", "comment": "定义Transformer" },
          { "lineNumber": 12, "code": "    def __init__(self):", "comment": "初始化" },
          { "lineNumber": 13, "code": "        super().__init__()", "comment": "父类初始化" },
          { "lineNumber": 14, "code": "        self.embedding = nn.Embedding(src_vocab, d_model)", "comment": "词嵌入", "functionDetail": { "name": "nn.Embedding", "meaning": "词嵌入", "role": "词ID变向量", "oneLine": "数字变成向量", "required": "必须" } },
          { "lineNumber": 15, "code": "        self.pos_encoder = nn.Embedding(100, d_model)", "comment": "位置编码", "functionDetail": { "name": "positional encoding", "meaning": "位置编码", "role": "告诉模型词的位置", "oneLine": "Transformer不看顺序，要加位置信息", "required": "必须" } },
          { "lineNumber": 16, "code": "        self.transformer = nn.Transformer(...)", "comment": "Transformer层", "functionDetail": { "name": "nn.Transformer", "meaning": "Transformer模型", "role": "编码器+解码器", "oneLine": "并行处理序列的核心", "required": "必须" } },
          { "lineNumber": 17, "code": "            d_model=d_model,", "comment": "模型维度" },
          { "lineNumber": 18, "code": "            nhead=4,", "comment": "4头注意力", "functionDetail": { "name": "multi-head attention", "meaning": "多头注意力", "role": "从多个角度看关系", "oneLine": "多组注意力并行计算", "required": "必须" } },
          { "lineNumber": 19, "code": "            num_encoder_layers=2,", "comment": "2层编码器" },
          { "lineNumber": 20, "code": "            num_decoder_layers=2,", "comment": "2层解码器" },
          { "lineNumber": 21, "code": "            dim_feedforward=128,", "comment": "前馈网络维度" },
          { "lineNumber": 22, "code": "            batch_first=True,", "comment": "batch维度放前面" },
          { "lineNumber": 24, "code": "        self.fc = nn.Linear(d_model, tgt_vocab)", "comment": "输出层" },
          { "lineNumber": 26, "code": "    def forward(self, src, tgt):", "comment": "前向传播" },
          { "lineNumber": 27, "code": "        src_pos = torch.arange(0, src.size(1)).unsqueeze(0)", "comment": "生成位置序号" },
          { "lineNumber": 29, "code": "        src_emb = self.embedding(src) + self.pos_encoder(src_pos)", "comment": "词嵌入+位置编码" },
          { "lineNumber": 30, "code": "        tgt_emb = self.embedding(tgt) + self.pos_encoder(tgt_pos)", "comment": "目标端同样处理" },
          { "lineNumber": 31, "code": "        out = self.transformer(src_emb, tgt_emb)", "comment": "Transformer计算", "functionDetail": { "name": "self-attention", "meaning": "自注意力", "role": "词与词之间的关系", "oneLine": "每个词看其他词的重要性", "required": "核心" } },
          { "lineNumber": 32, "code": "        out = self.fc(out)", "comment": "投影到词表" },
          { "lineNumber": 33, "code": "        return out", "comment": "返回结果" },
          { "lineNumber": 35, "code": "model = Transformer()", "comment": "创建模型" },
          { "lineNumber": 36, "code": "loss_fn = nn.CrossEntropyLoss()", "comment": "交叉熵损失" },
          { "lineNumber": 37, "code": "optimizer = torch.optim.Adam(...)", "comment": "Adam优化器" },
          { "lineNumber": 39, "code": "for epoch in range(50):", "comment": "训练50轮" },
          { "lineNumber": 40, "code": "    optimizer.zero_grad()", "comment": "清空梯度" },
          { "lineNumber": 41, "code": "    output = model(src, tgt)", "comment": "前向传播" },
          { "lineNumber": 42, "code": "    loss = loss_fn(...)", "comment": "计算损失" },
          { "lineNumber": 43, "code": "    loss.backward()", "comment": "反向传播" },
          { "lineNumber": 44, "code": "    optimizer.step()", "comment": "更新参数" }
        ]
      }
    ]
  },
  {
    "id": "yolo",
    "name": "YOLO 目标检测",
    "summary": "实时目标检测算法，一次前向传播同时预测多个物体的位置和类别，速度快。",
    "flowchart": "yolo.png",
    "functionCheatsheet": [
      { "name": "grid cell", "brief": "网格单元，负责检测" },
      { "name": "bbox", "brief": "边界框坐标 (x,y,w,h)" },
      { "name": "confidence", "brief": "置信度，有无物体" },
      { "name": "NMS", "brief": "非极大值抑制，去重" }
    ],
    "codeBlocks": [
      {
        "title": "完整可运行代码（简化版YOLO）",
        "code": "import torch\nimport torch.nn as nn\n\n# 简化版 YOLO：7x7 网格，每个网格预测 2 个框，20 个类别\nS = 7        # 网格大小\nB = 2        # 每个网格预测的框数\nC = 20       # 类别数\n\nclass SimpleYOLO(nn.Module):\n    def __init__(self):\n        super().__init__()\n        # 特征提取 backbone\n        self.backbone = nn.Sequential(\n            nn.Conv2d(3, 64, 7, stride=2, padding=3),  # (224->112)\n            nn.ReLU(),\n            nn.MaxPool2d(2, 2),  # (112->56)\n            nn.Conv2d(64, 192, 3, padding=1),\n            nn.ReLU(),\n            nn.MaxPool2d(2, 2),  # (56->28)\n            nn.Conv2d(192, 128, 1),\n            nn.Conv2d(128, 256, 3, padding=1),\n            nn.MaxPool2d(2, 2),  # (28->14)\n            nn.Conv2d(256, 256, 1),\n            nn.Conv2d(256, 512, 3, padding=1),\n            nn.MaxPool2d(2, 2),  # (14->7)\n        )\n        # 全连接层输出\n        self.fc = nn.Sequential(\n            nn.Flatten(),\n            nn.Linear(512 * 7 * 7, 4096),\n            nn.ReLU(),\n            nn.Dropout(0.5),\n            nn.Linear(4096, S * S * (B * 5 + C))  # 7*7*(2*5+20)\n        )\n    \n    def forward(self, x):\n        x = self.backbone(x)   # 特征提取\n        x = self.fc(x)         # 全连接\n        x = x.view(x.size(0), S, S, B*5 + C)  # (batch, 7, 7, 30)\n        return x\n\n# 模拟数据：2 张 224x224 的图片\nx = torch.randn(2, 3, 224, 224)\n\nmodel = SimpleYOLO()\noutput = model(x)\nprint('输出形状:', output.shape)  # (2, 7, 7, 30)\nprint('每个网格输出:', B*5+C, '个数')\nprint('- 框1: x, y, w, h, confidence')\nprint('- 框2: x, y, w, h, confidence')\nprint('- 20 个类别概率')",
        "lines": [
          { "lineNumber": 1, "code": "import torch", "comment": "引入 PyTorch" },
          { "lineNumber": 2, "code": "import torch.nn as nn", "comment": "神经网络模块" },
          { "lineNumber": 4, "code": "S = 7", "comment": "网格大小7x7，把图分成49个格子", "functionDetail": { "name": "grid cell", "meaning": "网格单元", "role": "把图分成7x7格子", "oneLine": "每个格子负责检测中心落在其中的物体", "required": "核心" } },
          { "lineNumber": 5, "code": "B = 2", "comment": "每个网格预测2个边界框" },
          { "lineNumber": 6, "code": "C = 20", "comment": "20个物体类别" },
          { "lineNumber": 8, "code": "class SimpleYOLO(nn.Module):", "comment": "定义YOLO模型类" },
          { "lineNumber": 9, "code": "    def __init__(self):", "comment": "初始化模型" },
          { "lineNumber": 10, "code": "        super().__init__()", "comment": "父类初始化" },
          { "lineNumber": 11, "code": "        self.backbone = nn.Sequential(", "comment": "特征提取骨干网络（卷积层堆叠）" },
          { "lineNumber": 12, "code": "            nn.Conv2d(3, 64, 7, stride=2, padding=3),", "comment": "第1层：3通道->64通道，7x7卷积，步长2，224->112", "functionDetail": { "name": "nn.Conv2d", "meaning": "卷积层", "role": "提取特征", "oneLine": "用卷积核扫描图像，提取边缘纹理等特征", "required": "必须" } },
          { "lineNumber": 13, "code": "            nn.ReLU(),", "comment": "ReLU激活" },
          { "lineNumber": 14, "code": "            nn.MaxPool2d(2, 2),", "comment": "第1次池化：112->56，尺寸减半" },
          { "lineNumber": 15, "code": "            nn.Conv2d(64, 192, 3, padding=1),", "comment": "第2层：64->192通道，3x3卷积" },
          { "lineNumber": 16, "code": "            nn.ReLU(),", "comment": "激活" },
          { "lineNumber": 17, "code": "            nn.MaxPool2d(2, 2),", "comment": "第2次池化：56->28" },
          { "lineNumber": 18, "code": "            nn.Conv2d(192, 128, 1),", "comment": "第3层：192->128，1x1卷积（降维）" },
          { "lineNumber": 19, "code": "            nn.Conv2d(128, 256, 3, padding=1),", "comment": "第4层：128->256，3x3卷积" },
          { "lineNumber": 20, "code": "            nn.ReLU(),", "comment": "激活" },
          { "lineNumber": 21, "code": "            nn.MaxPool2d(2, 2),", "comment": "第3次池化：28->14" },
          { "lineNumber": 22, "code": "            nn.Conv2d(256, 256, 1),", "comment": "第5层：256->256，1x1卷积" },
          { "lineNumber": 23, "code": "            nn.Conv2d(256, 512, 3, padding=1),", "comment": "第6层：256->512，3x3卷积" },
          { "lineNumber": 24, "code": "            nn.ReLU(),", "comment": "激活" },
          { "lineNumber": 25, "code": "            nn.MaxPool2d(2, 2),", "comment": "第4次池化：14->7" },
          { "lineNumber": 26, "code": "        )", "comment": "骨干网络结束" },
          { "lineNumber": 28, "code": "        self.fc = nn.Sequential(", "comment": "全连接头" },
          { "lineNumber": 29, "code": "            nn.Flatten(),", "comment": "展平：(batch,512,7,7)->(batch,512*7*7=25088)" },
          { "lineNumber": 30, "code": "            nn.Linear(512 * 7 * 7, 4096),", "comment": "全连接：25088->4096" },
          { "lineNumber": 31, "code": "            nn.ReLU(),", "comment": "激活" },
          { "lineNumber": 32, "code": "            nn.Dropout(0.5),", "comment": "随机失活50%", "functionDetail": { "name": "nn.Dropout", "meaning": "随机失活", "role": "防止过拟合", "oneLine": "训练时随机关掉一些神经元", "required": "可选" } },
          { "lineNumber": 33, "code": "            nn.Linear(4096, S * S * (B * 5 + C))", "comment": "输出层：4096->7*7*30=1470", "functionDetail": { "name": "bbox", "meaning": "边界框", "role": "输出x,y,w,h,confidence", "oneLine": "x,y是中心，w,h是宽高，confidence是有物体的置信度", "required": "核心" } },
          { "lineNumber": 34, "code": "        )", "comment": "全连接结束" },
          { "lineNumber": 36, "code": "    def forward(self, x):", "comment": "前向传播" },
          { "lineNumber": 37, "code": "        x = self.backbone(x)", "comment": "特征提取：224x224 -> 512x7x7" },
          { "lineNumber": 38, "code": "        x = self.fc(x)", "comment": "全连接计算" },
          { "lineNumber": 39, "code": "        x = x.view(x.size(0), S, S, B*5 + C)", "comment": "reshape：(batch,1470)->(batch,7,7,30)", "functionDetail": { "name": "view", "meaning": "reshape变形", "role": "改变张量形状", "oneLine": "每个网格30个数：2个框各5个+20个类别", "required": "必须" } },
          { "lineNumber": 40, "code": "        return x", "comment": "返回检测结果" },
          { "lineNumber": 43, "code": "x = torch.randn(2, 3, 224, 224)", "comment": "模拟输入：2张224x224的RGB图" },
          { "lineNumber": 44, "code": "model = SimpleYOLO()", "comment": "创建YOLO模型实例" },
          { "lineNumber": 45, "code": "output = model(x)", "comment": "前向传播" },
          { "lineNumber": 46, "code": "print('输出形状:', output.shape)", "comment": "输出：(2,7,7,30)" },
          { "lineNumber": 47, "code": "print('每个网格输出:', B*5+C, '个数')", "comment": "每个网格30个数" },
          { "lineNumber": 48, "code": "print('- 框1: x, y, w, h, confidence')", "comment": "第1个框：中心坐标+宽高+置信度" },
          { "lineNumber": 49, "code": "print('- 框2: x, y, w, h, confidence')", "comment": "第2个框" },
          { "lineNumber": 50, "code": "print('- 20 个类别概率')", "comment": "20类的分类概率" }
        ]
      }
    ]
  },
  {
    "id": "resnet",
    "name": "ResNet",
    "summary": "残差网络：用跳跃连接解决了深层网络的梯度消失问题，让 CNN 可以做得非常深（152+层），图像分类准确率大幅提升。",
    "flowchart": "resnet.png",
    "functionCheatsheet": [
      { "name": "nn.Conv2d", "brief": "卷积层提取特征" },
      { "name": "nn.BatchNorm2d", "brief": "批标准化，稳定训练" },
      { "name": "nn.ReLU", "brief": "激活函数" },
      { "name": "+ (跳跃连接)", "brief": "残差连接，解决梯度消失" }
    ],
    "codeBlocks": [
      {
        "title": "完整可运行代码",
        "code": "import torch\nimport torch.nn as nn\nimport torch.nn.functional as F\n\n# ResNet 基础块：残差块\nclass ResidualBlock(nn.Module):\n    def __init__(self, in_channels, out_channels, stride=1):\n        super().__init__()\n        self.conv1 = nn.Conv2d(in_channels, out_channels, 3, stride=stride, padding=1)\n        self.bn1 = nn.BatchNorm2d(out_channels)\n        self.conv2 = nn.Conv2d(out_channels, out_channels, 3, padding=1)\n        self.bn2 = nn.BatchNorm2d(out_channels)\n        # 跳跃连接：如果尺寸变了，需要1x1卷积调整\n        self.shortcut = nn.Sequential()\n        if stride != 1 or in_channels != out_channels:\n            self.shortcut = nn.Sequential(\n                nn.Conv2d(in_channels, out_channels, 1, stride=stride),\n                nn.BatchNorm2d(out_channels)\n            )\n    \n    def forward(self, x):\n        out = F.relu(self.bn1(self.conv1(x)))\n        out = self.bn2(self.conv2(out))\n        out += self.shortcut(x)  # 跳跃连接！\n        out = F.relu(out)\n        return out\n\n# 简单的 ResNet-18\nclass SimpleResNet(nn.Module):\n    def __init__(self, num_classes=10):\n        super().__init__()\n        self.conv1 = nn.Conv2d(3, 64, 7, stride=2, padding=3)\n        self.bn1 = nn.BatchNorm2d(64)\n        self.maxpool = nn.MaxPool2d(3, stride=2, padding=1)\n        self.layer1 = ResidualBlock(64, 64)\n        self.layer2 = ResidualBlock(64, 128, stride=2)\n        self.avgpool = nn.AdaptiveAvgPool2d((1, 1))\n        self.fc = nn.Linear(128, num_classes)\n    \n    def forward(self, x):\n        x = F.relu(self.bn1(self.conv1(x)))\n        x = self.maxpool(x)\n        x = self.layer1(x)\n        x = self.layer2(x)\n        x = self.avgpool(x)\n        x = x.view(x.size(0), -1)\n        x = self.fc(x)\n        return x\n\nmodel = SimpleResNet()\nx = torch.randn(2, 3, 224, 224)\noutput = model(x)\nprint('ResNet 输出形状:', output.shape)",
        "lines": [
          { "lineNumber": 1, "code": "import torch", "comment": "引入 PyTorch" },
          { "lineNumber": 2, "code": "import torch.nn as nn", "comment": "神经网络模块" },
          { "lineNumber": 3, "code": "import torch.nn.functional as F", "comment": "函数式接口" },
          { "lineNumber": 5, "code": "class ResidualBlock(nn.Module):", "comment": "残差块定义", "functionDetail": { "name": "ResidualBlock", "meaning": "残差块", "role": "ResNet的基本单元", "oneLine": "包含跳跃连接的块，解决梯度消失", "required": "必须" } },
          { "lineNumber": 6, "code": "    def __init__(self, in_channels, out_channels, stride=1):", "comment": "初始化" },
          { "lineNumber": 7, "code": "        super().__init__()", "comment": "父类初始化" },
          { "lineNumber": 8, "code": "        self.conv1 = nn.Conv2d(in_channels, out_channels, 3, stride=stride, padding=1)", "comment": "第一个卷积" },
          { "lineNumber": 9, "code": "        self.bn1 = nn.BatchNorm2d(out_channels)", "comment": "批标准化", "functionDetail": { "name": "nn.BatchNorm2d", "meaning": "2D批标准化", "role": "让每层的输出稳定", "oneLine": "让训练更稳定，收敛更快", "required": "可选" } },
          { "lineNumber": 10, "code": "        self.conv2 = nn.Conv2d(out_channels, out_channels, 3, padding=1)", "comment": "第二个卷积" },
          { "lineNumber": 11, "code": "        self.bn2 = nn.BatchNorm2d(out_channels)", "comment": "批标准化" },
          { "lineNumber": 12, "code": "        self.shortcut = nn.Sequential()", "comment": "跳跃连接（恒等映射）", "functionDetail": { "name": "shortcut", "meaning": "跳跃连接", "role": "绕过卷积层直接连接", "oneLine": "网络学的是残差（输入-输出差），不是原始映射", "required": "核心" } },
          { "lineNumber": 17, "code": "    def forward(self, x):", "comment": "前向传播" },
          { "lineNumber": 18, "code": "        out = F.relu(self.bn1(self.conv1(x)))", "comment": "卷积+标准化+激活" },
          { "lineNumber": 19, "code": "        out = self.bn2(self.conv2(out))", "comment": "卷积+标准化" },
          { "lineNumber": 20, "code": "        out += self.shortcut(x)", "comment": "跳跃连接！", "functionDetail": { "name": "+=", "meaning": "残差连接", "role": "加上原始输入", "oneLine": "F(x) + x，网络只需学习残差F(x)", "required": "核心" } },
          { "lineNumber": 21, "code": "        out = F.relu(out)", "comment": "最终激活" },
          { "lineNumber": 24, "code": "class SimpleResNet(nn.Module):", "comment": "简单ResNet模型" },
          { "lineNumber": 25, "code": "    def __init__(self, num_classes=10):", "comment": "初始化，num_classes=10分类数" },
          { "lineNumber": 26, "code": "        super().__init__()", "comment": "父类初始化" },
          { "lineNumber": 27, "code": "        self.conv1 = nn.Conv2d(3, 64, 7, stride=2, padding=3)", "comment": "第一层卷积，7x7 kernel，stride=2下采样" },
          { "lineNumber": 28, "code": "        self.bn1 = nn.BatchNorm2d(64)", "comment": "批标准化，64通道" },
          { "lineNumber": 29, "code": "        self.maxpool = nn.MaxPool2d(3, stride=2, padding=1)", "comment": "最大池化，进一步下采样" },
          { "lineNumber": 30, "code": "        self.layer1 = ResidualBlock(64, 64)", "comment": "第1个残差块，64->64通道" },
          { "lineNumber": 31, "code": "        self.layer2 = ResidualBlock(64, 128, stride=2)", "comment": "第2个残差块，64->128通道，stride=2下采样", "functionDetail": { "name": "ResidualBlock", "meaning": "残差块", "role": "ResNet的基本单元", "oneLine": "包含跳跃连接，解决梯度消失", "required": "核心" } },
          { "lineNumber": 32, "code": "        self.avgpool = nn.AdaptiveAvgPool2d((1, 1))", "comment": "自适应平均池化，输出1x1", "functionDetail": { "name": "nn.AdaptiveAvgPool2d", "meaning": "自适应平均池化", "role": "不管输入多大，输出固定大小", "oneLine": "把特征图压成1x1，方便分类", "required": "必须" } },
          { "lineNumber": 33, "code": "        self.fc = nn.Linear(128, num_classes)", "comment": "全连接分类层，128->num_classes" },
          { "lineNumber": 35, "code": "    def forward(self, x):", "comment": "前向传播" },
          { "lineNumber": 36, "code": "        x = F.relu(self.bn1(self.conv1(x)))", "comment": "卷积+批标准化+ReLU" },
          { "lineNumber": 37, "code": "        x = self.maxpool(x)", "comment": "最大池化下采样" },
          { "lineNumber": 38, "code": "        x = self.layer1(x)", "comment": "第1个残差块" },
          { "lineNumber": 39, "code": "        x = self.layer2(x)", "comment": "第2个残差块" },
          { "lineNumber": 40, "code": "        x = self.avgpool(x)", "comment": "全局平均池化" },
          { "lineNumber": 41, "code": "        x = x.view(x.size(0), -1)", "comment": "展平，(batch, 128, 1, 1)->(batch, 128)" },
          { "lineNumber": 42, "code": "        x = self.fc(x)", "comment": "全连接分类" },
          { "lineNumber": 43, "code": "        return x", "comment": "返回分类结果" },
          { "lineNumber": 45, "code": "model = SimpleResNet()", "comment": "创建ResNet模型" },
          { "lineNumber": 46, "code": "x = torch.randn(2, 3, 224, 224)", "comment": "2张224x224的RGB图片" },
          { "lineNumber": 47, "code": "output = model(x)", "comment": "前向传播" },
          { "lineNumber": 48, "code": "print('ResNet 输出形状:', output.shape)", "comment": "输出形状: (2, 10)" }
        ]
      }
    ]
  },
  {
    "id": "unet",
    "name": "U-Net",
    "summary": "图像分割神器：编码器提取特征，解码器还原细节，用跳跃连接保留高分辨率信息，常用于医学影像分割。",
    "flowchart": "unet.png",
    "functionCheatsheet": [
      { "name": "nn.Conv2d", "brief": "卷积提取特征" },
      { "name": "nn.MaxPool2d", "brief": "下采样" },
      { "name": "nn.ConvTranspose2d", "brief": "反卷积上采样" },
      { "name": "cat (跳跃连接)", "brief": "拼接高低层特征" }
    ],
    "codeBlocks": [
      {
        "title": "完整可运行代码",
        "code": "import torch\nimport torch.nn as nn\nimport torch.nn.functional as F\n\n# U-Net 块\nclass UNetBlock(nn.Module):\n    def __init__(self, in_ch, out_ch):\n        super().__init__()\n        self.conv1 = nn.Conv2d(in_ch, out_ch, 3, padding=1)\n        self.conv2 = nn.Conv2d(out_ch, out_ch, 3, padding=1)\n    \n    def forward(self, x):\n        x = F.relu(self.conv1(x))\n        x = F.relu(self.conv2(x))\n        return x\n\n# 简化版 U-Net\nclass SimpleUNet(nn.Module):\n    def __init__(self, in_ch=3, out_ch=2):  # out_ch=2: 前景/背景\n        super().__init__()\n        # 编码器（下采样）\n        self.enc1 = UNetBlock(in_ch, 64)\n        self.pool1 = nn.MaxPool2d(2)\n        self.enc2 = UNetBlock(64, 128)\n        self.pool2 = nn.MaxPool2d(2)\n        \n        # 中间层\n        self.mid = UNetBlock(128, 256)\n        \n        # 解码器（上采样）\n        self.up2 = nn.ConvTranspose2d(256, 128, 2, stride=2)  # 反卷积上采样\n        self.dec2 = UNetBlock(256, 128)  # 256=128+128 (跳跃连接)\n        self.up1 = nn.ConvTranspose2d(128, 64, 2, stride=2)\n        self.dec1 = UNetBlock(128, 64)\n        \n        # 输出层\n        self.out = nn.Conv2d(64, out_ch, 1)\n    \n    def forward(self, x):\n        # 编码\n        e1 = self.enc1(x)      # 保存用于跳跃连接\n        e2 = self.enc2(self.pool1(e1))\n        \n        # 中间\n        m = self.mid(self.pool2(e2))\n        \n        # 解码 + 跳跃连接\n        d2 = self.up2(m)\n        d2 = torch.cat([d2, e2], dim=1)  # 跳跃连接！拼接特征\n        d2 = self.dec2(d2)\n        \n        d1 = self.up1(d2)\n        d1 = torch.cat([d1, e1], dim=1)\n        d1 = self.dec1(d1)\n        \n        return self.out(d1)\n\nmodel = SimpleUNet()\nx = torch.randn(1, 3, 256, 256)  # 1张256x256的图\noutput = model(x)\nprint('输入形状:', x.shape)\nprint('输出形状:', output.shape)  # (1, 2, 256, 256) 每个像素2类\nprint('U-Net 可以对每个像素分类！')",
        "lines": [
          { "lineNumber": 1, "code": "import torch", "comment": "引入 PyTorch" },
          { "lineNumber": 2, "code": "import torch.nn as nn", "comment": "神经网络模块" },
          { "lineNumber": 3, "code": "import torch.nn.functional as F", "comment": "函数式接口" },
          { "lineNumber": 17, "code": "class SimpleUNet(nn.Module):", "comment": "U-Net模型定义", "functionDetail": { "name": "U-Net", "meaning": "U型网络", "role": "编码器-解码器结构", "oneLine": "先下采样提取特征，再上采样还原细节", "required": "必须" } },
          { "lineNumber": 18, "code": "    def __init__(self, in_ch=3, out_ch=2):", "comment": "初始化，in_ch=3输入通道(RGB)，out_ch=2输出类别" },
          { "lineNumber": 19, "code": "        super().__init__()", "comment": "父类初始化" },
          { "lineNumber": 20, "code": "        self.enc1 = UNetBlock(in_ch, 64)", "comment": "编码器第1层，输入->64通道", "functionDetail": { "name": "enc1", "meaning": "编码器第1层", "role": "提取特征并下采样", "oneLine": "像漏斗一样缩小，提取高级特征", "required": "必须" } },
          { "lineNumber": 21, "code": "        self.pool1 = nn.MaxPool2d(2)", "comment": "池化下采样，尺寸减半" },
          { "lineNumber": 22, "code": "        self.enc2 = UNetBlock(64, 128)", "comment": "编码器第2层，64->128通道" },
          { "lineNumber": 23, "code": "        self.pool2 = nn.MaxPool2d(2)", "comment": "池化下采样" },
          { "lineNumber": 25, "code": "        self.mid = UNetBlock(128, 256)", "comment": "中间层（最窄处），128->256通道" },
          { "lineNumber": 28, "code": "        self.up2 = nn.ConvTranspose2d(256, 128, 2, stride=2)", "comment": "反卷积上采样，256->128，尺寸翻倍", "functionDetail": { "name": "nn.ConvTranspose2d", "meaning": "反卷积/转置卷积", "role": "上采样，还原尺寸", "oneLine": "把压缩的特征图放大回来", "required": "必须" } },
          { "lineNumber": 29, "code": "        self.dec2 = UNetBlock(256, 128)", "comment": "解码器第2层，256=128+128（跳跃连接拼接）" },
          { "lineNumber": 30, "code": "        self.up1 = nn.ConvTranspose2d(128, 64, 2, stride=2)", "comment": "反卷积上采样，128->64" },
          { "lineNumber": 31, "code": "        self.dec1 = UNetBlock(128, 64)", "comment": "解码器第1层，128=64+64" },
          { "lineNumber": 33, "code": "        self.out = nn.Conv2d(64, out_ch, 1)", "comment": "输出层，1x1卷积，64->out_ch" },
          { "lineNumber": 35, "code": "    def forward(self, x):", "comment": "前向传播" },
          { "lineNumber": 36, "code": "        e1 = self.enc1(x)", "comment": "编码第1层并保存，用于跳跃连接" },
          { "lineNumber": 37, "code": "        e2 = self.enc2(self.pool1(e1))", "comment": "池化+编码第2层，保存用于跳跃连接" },
          { "lineNumber": 39, "code": "        m = self.mid(self.pool2(e2))", "comment": "中间层处理" },
          { "lineNumber": 42, "code": "        d2 = self.up2(m)", "comment": "上采样" },
          { "lineNumber": 43, "code": "        d2 = torch.cat([d2, e2], dim=1)", "comment": "跳跃连接！拼接解码器和编码器特征", "functionDetail": { "name": "torch.cat", "meaning": "拼接张量", "role": "把解码器和编码器特征在通道维度拼接", "oneLine": "把高层语义+低层细节拼在一起，分割边界更清晰", "required": "核心" } },
          { "lineNumber": 44, "code": "        d2 = self.dec2(d2)", "comment": "解码第2层" },
          { "lineNumber": 46, "code": "        d1 = self.up1(d2)", "comment": "上采样" },
          { "lineNumber": 47, "code": "        d1 = torch.cat([d1, e1], dim=1)", "comment": "跳跃连接拼接" },
          { "lineNumber": 48, "code": "        d1 = self.dec1(d1)", "comment": "解码第1层" },
          { "lineNumber": 50, "code": "        return self.out(d1)", "comment": "输出分割结果" },
          { "lineNumber": 52, "code": "model = SimpleUNet()", "comment": "创建U-Net模型" },
          { "lineNumber": 53, "code": "x = torch.randn(1, 3, 256, 256)", "comment": "1张256x256的RGB图片" },
          { "lineNumber": 54, "code": "output = model(x)", "comment": "前向传播" },
          { "lineNumber": 55, "code": "print('输入形状:', x.shape)", "comment": "输入: (1, 3, 256, 256)" },
          { "lineNumber": 56, "code": "print('输出形状:', output.shape)", "comment": "输出: (1, 2, 256, 256)，每个像素2类" },
          { "lineNumber": 57, "code": "print('U-Net 可以对每个像素分类！')", "comment": "像素级语义分割" }
        ]
      }
    ]
  },
  {
    "id": "vit",
    "name": "ViT",
    "summary": "视觉 Transformer：把图像切成小方块（patch）当成词，用 Transformer 处理，开启了大模型在图像领域的应用。",
    "flowchart": "vit.png",
    "functionCheatsheet": [
      { "name": "patch", "brief": "图像切小块当词" },
      { "name": "nn.TransformerEncoder", "brief": "Transformer 编码器" },
      { "name": "cls token", "brief": "分类标记" },
      { "name": "position embedding", "brief": "位置编码" }
    ],
    "codeBlocks": [
      {
        "title": "完整可运行代码",
        "code": "import torch\nimport torch.nn as nn\n\n# ViT：把图像切成 patch，用 Transformer 处理\nclass SimpleViT(nn.Module):\n    def __init__(self, img_size=224, patch_size=16, in_ch=3, num_classes=10, d_model=256):\n        super().__init__()\n        self.patch_size = patch_size\n        self.num_patches = (img_size // patch_size) ** 2  # (224/16)^2 = 196\n        patch_dim = in_ch * patch_size * patch_size       # 3 * 16 * 16 = 768\n        \n        # 1. Patch Embedding：把每个 patch 变成向量\n        self.patch_embed = nn.Linear(patch_dim, d_model)\n        \n        # 2. 分类 token（类似 BERT 的 [CLS]）\n        self.cls_token = nn.Parameter(torch.randn(1, 1, d_model))\n        \n        # 3. 位置编码（每个 patch 的位置信息）\n        self.pos_embed = nn.Parameter(torch.randn(1, self.num_patches + 1, d_model))\n        \n        # 4. Transformer 编码器\n        encoder_layer = nn.TransformerEncoderLayer(d_model=d_model, nhead=8, batch_first=True)\n        self.transformer = nn.TransformerEncoder(encoder_layer, num_layers=6)\n        \n        # 5. 分类头\n        self.mlp_head = nn.Sequential(\n            nn.LayerNorm(d_model),\n            nn.Linear(d_model, num_classes)\n        )\n    \n    def forward(self, x):\n        batch_size = x.size(0)\n        \n        # 把图切成 patch：(B, 3, 224, 224) -> (B, 196, 768)\n        x = x.unfold(2, self.patch_size, self.patch_size).unfold(3, self.patch_size, self.patch_size)\n        x = x.contiguous().view(batch_size, -1, self.patch_size * self.patch_size * 3)\n        \n        # Patch embedding\n        x = self.patch_embed(x)  # (B, 196, 256)\n        \n        # 加上 CLS token\n        cls_tokens = self.cls_token.expand(batch_size, -1, -1)\n        x = torch.cat([cls_tokens, x], dim=1)  # (B, 197, 256)\n        \n        # 加上位置编码\n        x = x + self.pos_embed\n        \n        # Transformer 处理\n        x = self.transformer(x)\n        \n        # 取 CLS token 做分类\n        cls_output = x[:, 0]\n        return self.mlp_head(cls_output)\n\nmodel = SimpleViT()\nx = torch.randn(2, 3, 224, 224)\noutput = model(x)\nprint('ViT 输出形状:', output.shape)  # (2, 10)",
        "lines": [
          { "lineNumber": 1, "code": "import torch", "comment": "引入 PyTorch" },
          { "lineNumber": 2, "code": "import torch.nn as nn", "comment": "神经网络模块" },
          { "lineNumber": 5, "code": "class SimpleViT(nn.Module):", "comment": "ViT模型定义", "functionDetail": { "name": "ViT", "meaning": "视觉Transformer", "role": "把图像当序列处理", "oneLine": "图像切patch当词，用Transformer学关系", "required": "必须" } },
          { "lineNumber": 6, "code": "    def __init__(self, img_size=224, patch_size=16, in_ch=3, num_classes=10, d_model=256):", "comment": "初始化参数：图大小224，patch16，3通道，10类，模型维度256" },
          { "lineNumber": 7, "code": "        super().__init__()", "comment": "父类初始化" },
          { "lineNumber": 8, "code": "        self.patch_size = patch_size", "comment": "每个patch的大小16x16" },
          { "lineNumber": 9, "code": "        self.num_patches = (img_size // patch_size) ** 2", "comment": "计算patch数量：(224/16)^2=196个", "functionDetail": { "name": "patch", "meaning": "图像块", "role": "图像切分成小方块", "oneLine": "16x16的小方块，相当于Transformer里的词", "required": "核心" } },
          { "lineNumber": 10, "code": "        patch_dim = in_ch * patch_size * patch_size", "comment": "每个patch的维度：3*16*16=768" },
          { "lineNumber": 13, "code": "        self.patch_embed = nn.Linear(patch_dim, d_model)", "comment": "Patch嵌入层，768->256维", "functionDetail": { "name": "patch_embed", "meaning": "patch嵌入", "role": "把图像块变成向量", "oneLine": "每个小方块变成一个向量，类似词嵌入", "required": "必须" } },
          { "lineNumber": 16, "code": "        self.cls_token = nn.Parameter(torch.randn(1, 1, d_model))", "comment": "可学习的[CLS]分类token", "functionDetail": { "name": "cls_token", "meaning": "分类标记", "role": "专门用于分类的可学习向量", "oneLine": "类似BERT的[CLS]，最后拿它做分类", "required": "必须" } },
          { "lineNumber": 19, "code": "        self.pos_embed = nn.Parameter(torch.randn(1, self.num_patches + 1, d_model))", "comment": "位置编码(196+1=197, 256)，可学习", "functionDetail": { "name": "pos_embed", "meaning": "位置编码", "role": "告诉模型patch的位置", "oneLine": "图像没有顺序，要加位置信息", "required": "必须" } },
          { "lineNumber": 22, "code": "        encoder_layer = nn.TransformerEncoderLayer(d_model=d_model, nhead=8, batch_first=True)", "comment": "单层Transformer编码器，8头注意力" },
          { "lineNumber": 23, "code": "        self.transformer = nn.TransformerEncoder(encoder_layer, num_layers=6)", "comment": "6层Transformer堆叠" },
          { "lineNumber": 26, "code": "        self.mlp_head = nn.Sequential(", "comment": "分类头（MLP）" },
          { "lineNumber": 27, "code": "            nn.LayerNorm(d_model),", "comment": "层归一化" },
          { "lineNumber": 28, "code": "            nn.Linear(d_model, num_classes)", "comment": "全连接分类，256->10类" },
          { "lineNumber": 29, "code": "        )", "comment": "分类头结束" },
          { "lineNumber": 32, "code": "    def forward(self, x):", "comment": "前向传播" },
          { "lineNumber": 33, "code": "        batch_size = x.size(0)", "comment": "获取batch大小" },
          { "lineNumber": 36, "code": "        x = x.unfold(2, self.patch_size, self.patch_size).unfold(3, self.patch_size, self.patch_size)", "comment": "在H,W维度滑动切patch", "functionDetail": { "name": "unfold", "meaning": "滑动窗口展开", "role": "把图切成小方块", "oneLine": "224x224 -> 14x14个16x16的块", "required": "核心" } },
          { "lineNumber": 37, "code": "        x = x.contiguous().view(batch_size, -1, self.patch_size * self.patch_size * 3)", "comment": "reshape成(batch, 196, 768)" },
          { "lineNumber": 40, "code": "        x = self.patch_embed(x)", "comment": "Patch嵌入：196x768 -> 196x256" },
          { "lineNumber": 43, "code": "        cls_tokens = self.cls_token.expand(batch_size, -1, -1)", "comment": "复制CLS token到batch大小" },
          { "lineNumber": 44, "code": "        x = torch.cat([cls_tokens, x], dim=1)", "comment": "拼接CLS token到最前面：(batch, 197, 256)" },
          { "lineNumber": 47, "code": "        x = x + self.pos_embed", "comment": "加上位置编码" },
          { "lineNumber": 50, "code": "        x = self.transformer(x)", "comment": "Transformer编码处理" },
          { "lineNumber": 53, "code": "        cls_output = x[:, 0]", "comment": "取第0个位置的CLS token输出" },
          { "lineNumber": 54, "code": "        return self.mlp_head(cls_output)", "comment": "分类头输出10类分数" },
          { "lineNumber": 57, "code": "model = SimpleViT()", "comment": "创建ViT模型实例" },
          { "lineNumber": 58, "code": "x = torch.randn(2, 3, 224, 224)", "comment": "2张224x224的RGB图片" },
          { "lineNumber": 59, "code": "output = model(x)", "comment": "前向传播" },
          { "lineNumber": 60, "code": "print('ViT 输出形状:', output.shape)", "comment": "输出：(2, 10)" }
        ]
      }
    ]
  },
  {
    "id": "bert",
    "name": "BERT 极简版",
    "summary": "双向编码器：读整句话同时看上下文，用掩码语言模型预训练，是大语言模型的基础架构。",
    "flowchart": "transformer.png",
    "functionCheatsheet": [
      { "name": "nn.Embedding", "brief": "词嵌入" },
      { "name": "nn.TransformerEncoder", "brief": "Transformer编码器" },
      { "name": "[MASK]", "brief": "掩码标记，预测被遮住的词" },
      { "name": "bidirectional", "brief": "双向，同时看左右上下文" }
    ],
    "codeBlocks": [
      {
        "title": "完整可运行代码",
        "code": "import torch\nimport torch.nn as nn\n\n# BERT 极简版：理解双向编码器的核心\nclass TinyBERT(nn.Module):\n    def __init__(self, vocab_size=1000, d_model=128, nhead=4, num_layers=2, max_len=128):\n        super().__init__()\n        self.d_model = d_model\n        \n        # 1. 词嵌入\n        self.token_embed = nn.Embedding(vocab_size, d_model)\n        \n        # 2. 位置编码（可学习）\n        self.pos_embed = nn.Embedding(max_len, d_model)\n        \n        # 3. 分段编码（区分句子A和B）\n        self.seg_embed = nn.Embedding(2, d_model)  # 0=A, 1=B\n        \n        # 4. Transformer 编码器\n        encoder_layer = nn.TransformerEncoderLayer(\n            d_model=d_model, nhead=nhead, batch_first=True\n        )\n        self.transformer = nn.TransformerEncoder(encoder_layer, num_layers)\n        \n        # 5. 输出头：预测被掩码的词\n        self.mlm_head = nn.Linear(d_model, vocab_size)\n        \n        # 6. 输出头：判断句子是否相连（NSP任务）\n        self.nsp_head = nn.Linear(d_model, 2)\n    \n    def forward(self, tokens, segments, positions, mask=None):\n        # 三种嵌入相加\n        x = self.token_embed(tokens) + self.pos_embed(positions) + self.seg_embed(segments)\n        \n        # Transformer 编码（双向！）\n        x = self.transformer(x, src_key_padding_mask=mask)\n        \n        # 预测被掩码的词\n        mlm_logits = self.mlm_head(x)  # (batch, seq_len, vocab_size)\n        \n        # 取第一个 token 判断句子关系\n        nsp_logits = self.nsp_head(x[:, 0])  # (batch, 2)\n        \n        return mlm_logits, nsp_logits\n\n# 模拟数据\ntokens = torch.randint(0, 1000, (2, 10))  # 2句话，每句10个词\nsegments = torch.zeros(2, 10, dtype=torch.long)  # 都是A句\npositions = torch.arange(10).unsqueeze(0).expand(2, 10)  # 位置0-9\nmask = None  # 可选的padding mask\n\nmodel = TinyBERT()\nmlm_logits, nsp_logits = model(tokens, segments, positions, mask)\n\nprint('MLM 输出（预测掩码词）:', mlm_logits.shape)  # (2, 10, 1000)\nprint('NSP 输出（句子关系）:', nsp_logits.shape)    # (2, 2)\nprint('BERT 同时做两个任务：填空和句子关系判断！')",
        "lines": [
          { "lineNumber": 1, "code": "import torch", "comment": "引入 PyTorch" },
          { "lineNumber": 2, "code": "import torch.nn as nn", "comment": "神经网络模块" },
          { "lineNumber": 5, "code": "class TinyBERT(nn.Module):", "comment": "BERT极简版定义", "functionDetail": { "name": "BERT", "meaning": "双向编码器表示", "role": "双向Transformer编码器", "oneLine": "同时看句子所有词，理解上下文关系", "required": "必须" } },
          { "lineNumber": 6, "code": "    def __init__(self, vocab_size=1000, d_model=128, nhead=4, num_layers=2, max_len=128):", "comment": "初始化：词表1000，维度128，4头，2层" },
          { "lineNumber": 7, "code": "        super().__init__()", "comment": "父类初始化" },
          { "lineNumber": 8, "code": "        self.d_model = d_model", "comment": "模型维度128" },
          { "lineNumber": 11, "code": "        self.token_embed = nn.Embedding(vocab_size, d_model)", "comment": "词嵌入层，1000词->128维", "functionDetail": { "name": "token_embed", "meaning": "词嵌入", "role": "词ID变成向量", "oneLine": "每个词变成一个128维向量", "required": "必须" } },
          { "lineNumber": 14, "code": "        self.pos_embed = nn.Embedding(max_len, d_model)", "comment": "位置编码（可学习），128位置->128维" },
          { "lineNumber": 17, "code": "        self.seg_embed = nn.Embedding(2, d_model)", "comment": "分段编码（句子A=0, B=1），2类->128维", "functionDetail": { "name": "seg_embed", "meaning": "分段嵌入", "role": "区分两个句子", "oneLine": "BERT输入两个句子，要知道每个词属于A还是B", "required": "必须" } },
          { "lineNumber": 20, "code": "        encoder_layer = nn.TransformerEncoderLayer(", "comment": "定义Transformer编码层" },
          { "lineNumber": 21, "code": "            d_model=d_model, nhead=nhead, batch_first=True", "comment": "维度128，4头注意力" },
          { "lineNumber": 22, "code": "        )", "comment": "编码层定义结束" },
          { "lineNumber": 23, "code": "        self.transformer = nn.TransformerEncoder(encoder_layer, num_layers)", "comment": "2层Transformer堆叠" },
          { "lineNumber": 26, "code": "        self.mlm_head = nn.Linear(d_model, vocab_size)", "comment": "掩码语言模型头：128->1000词表", "functionDetail": { "name": "[MASK]", "meaning": "掩码标记", "role": "随机遮住一些词让模型预测", "oneLine": "类似完形填空，预测被遮住的词是什么", "required": "核心" } },
          { "lineNumber": 29, "code": "        self.nsp_head = nn.Linear(d_model, 2)", "comment": "下一句预测头：128->2类（是/否）", "functionDetail": { "name": "NSP", "meaning": "下一句预测", "role": "判断B是不是A的下一句", "oneLine": "让模型理解句子间关系", "required": "辅助" } },
          { "lineNumber": 32, "code": "    def forward(self, tokens, segments, positions, mask=None):", "comment": "前向传播" },
          { "lineNumber": 33, "code": "        x = self.token_embed(tokens) + self.pos_embed(positions) + self.seg_embed(segments)", "comment": "三种嵌入相加：词+位置+分段" },
          { "lineNumber": 36, "code": "        x = self.transformer(x, src_key_padding_mask=mask)", "comment": "双向Transformer编码！每个词看所有词", "functionDetail": { "name": "bidirectional", "meaning": "双向", "role": "每个词都能看到所有其他词", "oneLine": "不是从左到右，而是一次看全句所有词", "required": "核心" } },
          { "lineNumber": 39, "code": "        mlm_logits = self.mlm_head(x)", "comment": "对每个位置预测词：(batch, seq, vocab)" },
          { "lineNumber": 42, "code": "        nsp_logits = self.nsp_head(x[:, 0])", "comment": "取第0个token判断句子关系" },
          { "lineNumber": 44, "code": "        return mlm_logits, nsp_logits", "comment": "返回两个任务的输出" },
          { "lineNumber": 47, "code": "tokens = torch.randint(0, 1000, (2, 10))", "comment": "模拟输入：2句话，每句10个词ID" },
          { "lineNumber": 48, "code": "segments = torch.zeros(2, 10, dtype=torch.long)", "comment": "分段标记：都是0（句子A）" },
          { "lineNumber": 49, "code": "positions = torch.arange(10).unsqueeze(0).expand(2, 10)", "comment": "位置标记：0-9的位置" },
          { "lineNumber": 50, "code": "mask = None", "comment": "可选的padding mask" },
          { "lineNumber": 52, "code": "model = TinyBERT()", "comment": "创建BERT模型实例" },
          { "lineNumber": 53, "code": "mlm_logits, nsp_logits = model(tokens, segments, positions, mask)", "comment": "前向传播，得到两个输出" },
          { "lineNumber": 55, "code": "print('MLM 输出（预测掩码词）:', mlm_logits.shape)", "comment": "(2, 10, 1000)：每个位置预测1000词" },
          { "lineNumber": 56, "code": "print('NSP 输出（句子关系）:', nsp_logits.shape)", "comment": "(2, 2)：判断句子关系" }
        ]
      }
    ]
  },
  {
    "id": "gan",
    "name": "GAN 极简版",
    "summary": "生成对抗网络：生成器造假图，判别器鉴真假，两者对抗让假图越来越真，是 AI 绘画的基础。",
    "flowchart": "gan.png",
    "functionCheatsheet": [
      { "name": "Generator", "brief": "生成器，从噪声生成假图" },
      { "name": "Discriminator", "brief": "判别器，区分真假" },
      { "name": "BCELoss", "brief": "二分类损失" },
      { "name": "noise", "brief": "随机噪声，生成器的输入" }
    ],
    "codeBlocks": [
      {
        "title": "完整可运行代码",
        "code": "import torch\nimport torch.nn as nn\n\n# GAN：生成器 vs 判别器\n\n# 生成器：把随机噪声变成假图\nclass Generator(nn.Module):\n    def __init__(self, z_dim=100, img_dim=784):  # 784=28*28\n        super().__init__()\n        self.net = nn.Sequential(\n            nn.Linear(z_dim, 256),\n            nn.LeakyReLU(0.2),\n            nn.Linear(256, 512),\n            nn.LeakyReLU(0.2),\n            nn.Linear(512, img_dim),\n            nn.Tanh()  # 输出范围 [-1, 1]\n        )\n    \n    def forward(self, z):\n        return self.net(z)\n\n# 判别器：判断图是真是假\nclass Discriminator(nn.Module):\n    def __init__(self, img_dim=784):\n        super().__init__()\n        self.net = nn.Sequential(\n            nn.Linear(img_dim, 512),\n            nn.LeakyReLU(0.2),\n            nn.Linear(512, 256),\n            nn.LeakyReLU(0.2),\n            nn.Linear(256, 1),\n            nn.Sigmoid()  # 输出概率\n        )\n    \n    def forward(self, img):\n        return self.net(img)\n\n# 超参数\nz_dim = 100\nimg_dim = 784\n\n# 创建网络\nG = Generator(z_dim, img_dim)\nD = Discriminator(img_dim)\n\n# 优化器\ng_optimizer = torch.optim.Adam(G.parameters(), lr=0.0002)\nd_optimizer = torch.optim.Adam(D.parameters(), lr=0.0002)\n\n# 损失函数\ncriterion = nn.BCELoss()\n\n# 模拟训练一轮\nbatch_size = 64\n\n# 1. 训练判别器\nreal_imgs = torch.randn(batch_size, img_dim)  # 模拟真实图片\nreal_labels = torch.ones(batch_size, 1)       # 真=1\nfake_labels = torch.zeros(batch_size, 1)      # 假=0\n\n# 生成假图\nz = torch.randn(batch_size, z_dim)\nfake_imgs = G(z)\n\n# 判别器判断\nd_real = D(real_imgs)\nd_fake = D(fake_imgs.detach())  # 不计算G的梯度\n\nd_loss_real = criterion(d_real, real_labels)\nd_loss_fake = criterion(d_fake, fake_labels)\nd_loss = (d_loss_real + d_loss_fake) / 2\n\n# 2. 训练生成器（让假图骗过判别器）\nz = torch.randn(batch_size, z_dim)\nfake_imgs = G(z)\ng_loss = criterion(D(fake_imgs), real_labels)  # 希望被判为真\n\nprint('判别器损失:', d_loss.item())\nprint('生成器损失:', g_loss.item())\nprint('GAN 训练原理：判别器学分辨真假，生成器学造假，互相博弈！')",
        "lines": [
          { "lineNumber": 1, "code": "import torch", "comment": "引入 PyTorch" },
          { "lineNumber": 2, "code": "import torch.nn as nn", "comment": "神经网络模块" },
          { "lineNumber": 6, "code": "class Generator(nn.Module):", "comment": "生成器类定义", "functionDetail": { "name": "Generator", "meaning": "生成器", "role": "从随机噪声生成假图", "oneLine": "相当于造假者，学着生成逼真的假图", "required": "必须" } },
          { "lineNumber": 7, "code": "    def __init__(self, z_dim=100, img_dim=784):", "comment": "初始化，z_dim=噪声维度100，img_dim=图片维度784(28x28)" },
          { "lineNumber": 8, "code": "        super().__init__()", "comment": "父类初始化" },
          { "lineNumber": 9, "code": "        self.net = nn.Sequential(", "comment": "定义网络结构" },
          { "lineNumber": 10, "code": "            nn.Linear(z_dim, 256),", "comment": "全连接层，100->256" },
          { "lineNumber": 11, "code": "            nn.LeakyReLU(0.2),", "comment": "LeakyReLU激活，负斜率0.2", "functionDetail": { "name": "nn.LeakyReLU", "meaning": " leaky ReLU激活", "role": "允许小的负梯度通过", "oneLine": "比ReLU更适合GAN，防止梯度消失", "required": "推荐" } },
          { "lineNumber": 12, "code": "            nn.Linear(256, 512),", "comment": "全连接层，256->512" },
          { "lineNumber": 13, "code": "            nn.LeakyReLU(0.2),", "comment": "激活函数" },
          { "lineNumber": 14, "code": "            nn.Linear(512, img_dim),", "comment": "输出层，512->784(28x28)" },
          { "lineNumber": 15, "code": "            nn.Tanh()  # 输出范围 [-1, 1]", "comment": "Tanh激活，输出范围[-1,1]", "functionDetail": { "name": "nn.Tanh", "meaning": "双曲正切激活", "role": "把输出压到-1到1之间", "oneLine": "归一化输出，和图片像素范围对应", "required": "必须" } },
          { "lineNumber": 16, "code": "        )", "comment": "网络定义结束" },
          { "lineNumber": 18, "code": "    def forward(self, z):", "comment": "前向传播，输入噪声z" },
          { "lineNumber": 19, "code": "        return self.net(z)", "comment": "通过网络生成假图" },
          { "lineNumber": 22, "code": "class Discriminator(nn.Module):", "comment": "判别器类定义", "functionDetail": { "name": "Discriminator", "meaning": "判别器", "role": "判断图是真是假", "oneLine": "相当于警察，学着分辨真假图", "required": "必须" } },
          { "lineNumber": 23, "code": "    def __init__(self, img_dim=784):", "comment": "初始化，img_dim=图片维度" },
          { "lineNumber": 24, "code": "        super().__init__()", "comment": "父类初始化" },
          { "lineNumber": 25, "code": "        self.net = nn.Sequential(", "comment": "定义网络结构" },
          { "lineNumber": 26, "code": "            nn.Linear(img_dim, 512),", "comment": "全连接层，784->512" },
          { "lineNumber": 27, "code": "            nn.LeakyReLU(0.2),", "comment": "激活函数" },
          { "lineNumber": 28, "code": "            nn.Linear(512, 256),", "comment": "全连接层，512->256" },
          { "lineNumber": 29, "code": "            nn.LeakyReLU(0.2),", "comment": "激活函数" },
          { "lineNumber": 30, "code": "            nn.Linear(256, 1),", "comment": "输出层，256->1（二分类）" },
          { "lineNumber": 31, "code": "            nn.Sigmoid()  # 输出概率", "comment": "Sigmoid输出概率", "functionDetail": { "name": "nn.Sigmoid", "meaning": "S型激活", "role": "输出0-1之间的概率", "oneLine": "接近1表示真图，接近0表示假图", "required": "必须" } },
          { "lineNumber": 32, "code": "        )", "comment": "网络定义结束" },
          { "lineNumber": 34, "code": "    def forward(self, img):", "comment": "前向传播，输入图片" },
          { "lineNumber": 35, "code": "        return self.net(img)", "comment": "返回真假概率" },
          { "lineNumber": 38, "code": "z_dim = 100", "comment": "噪声维度" },
          { "lineNumber": 39, "code": "img_dim = 784", "comment": "图片维度28x28=784" },
          { "lineNumber": 42, "code": "G = Generator(z_dim, img_dim)", "comment": "创建生成器实例" },
          { "lineNumber": 43, "code": "D = Discriminator(img_dim)", "comment": "创建判别器实例" },
          { "lineNumber": 46, "code": "g_optimizer = torch.optim.Adam(G.parameters(), lr=0.0002)", "comment": "生成器优化器", "functionDetail": { "name": "Adam", "meaning": "Adam优化器", "role": "自适应学习率优化", "oneLine": "GAN常用Adam，学习率要小且平衡", "required": "推荐" } },
          { "lineNumber": 47, "code": "d_optimizer = torch.optim.Adam(D.parameters(), lr=0.0002)", "comment": "判别器优化器" },
          { "lineNumber": 50, "code": "criterion = nn.BCELoss()", "comment": "二分类交叉熵损失", "functionDetail": { "name": "BCELoss", "meaning": "二元交叉熵", "role": "二分类损失函数", "oneLine": "判断真假的二分类问题", "required": "必须" } },
          { "lineNumber": 53, "code": "batch_size = 64", "comment": "批次大小" },
          { "lineNumber": 56, "code": "real_imgs = torch.randn(batch_size, img_dim)", "comment": "模拟真实图片（64张28x28）" },
          { "lineNumber": 57, "code": "real_labels = torch.ones(batch_size, 1)", "comment": "真实标签=1" },
          { "lineNumber": 58, "code": "fake_labels = torch.zeros(batch_size, 1)", "comment": "假标签=0" },
          { "lineNumber": 61, "code": "z = torch.randn(batch_size, z_dim)", "comment": "随机噪声(64,100)", "functionDetail": { "name": "noise", "meaning": "随机噪声", "role": "生成器的输入", "oneLine": "从随机数生成有意义的图，从混沌到有序", "required": "必须" } },
          { "lineNumber": 62, "code": "fake_imgs = G(z)", "comment": "生成器造假图" },
          { "lineNumber": 65, "code": "d_real = D(real_imgs)", "comment": "判别器判断真图" },
          { "lineNumber": 66, "code": "d_fake = D(fake_imgs.detach())", "comment": "判别器判断假图（detach阻止梯度传到G）", "functionDetail": { "name": "detach()", "meaning": "分离计算图", "role": "阻止梯度传到生成器", "oneLine": "训练判别器时不影响生成器，防止互相干扰", "required": "必须" } },
          { "lineNumber": 69, "code": "d_loss_real = criterion(d_real, real_labels)", "comment": "真图损失" },
          { "lineNumber": 70, "code": "d_loss_fake = criterion(d_fake, fake_labels)", "comment": "假图损失" },
          { "lineNumber": 71, "code": "d_loss = (d_loss_real + d_loss_fake) / 2", "comment": "判别器总损失（平均）" },
          { "lineNumber": 74, "code": "z = torch.randn(batch_size, z_dim)", "comment": "新的随机噪声" },
          { "lineNumber": 75, "code": "fake_imgs = G(z)", "comment": "再生成假图" },
          { "lineNumber": 76, "code": "g_loss = criterion(D(fake_imgs), real_labels)", "comment": "生成器损失：希望被判为真", "functionDetail": { "name": "g_loss", "meaning": "生成器损失", "role": "让假图被判为真", "oneLine": "生成器的目标：骗过判别器，让它认为假图是真图", "required": "核心" } },
          { "lineNumber": 79, "code": "print('判别器损失:', d_loss.item())", "comment": "打印判别器损失" },
          { "lineNumber": 80, "code": "print('生成器损失:', g_loss.item())", "comment": "打印生成器损失" }
        ]
      }
    ]
  },
  {
    "id": "random-forest",
    "name": "随机森林",
    "summary": "传统机器学习强模型：用多棵决策树投票，抗过拟合能力强，不需要调参太多，表格数据预测首选。",
    "flowchart": "random-forest.png",
    "functionCheatsheet": [
      { "name": "DecisionTree", "brief": "决策树，做判断" },
      { "name": "RandomForest", "brief": "多棵树投票" },
      { "name": "fit", "brief": "训练模型" },
      { "name": "predict", "brief": "预测结果" }
    ],
    "codeBlocks": [
      {
        "title": "完整可运行代码",
        "code": "import numpy as np\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score\n\n# 造数据：根据花的花瓣长度/宽度判断种类\n# 3种花，每类50个样本\nnp.random.seed(42)\n\n# 类别0：花瓣短而小\nclass_0 = np.random.randn(50, 2) * 0.5 + np.array([1.5, 0.3])\n# 类别1：花瓣中等\nclass_1 = np.random.randn(50, 2) * 0.5 + np.array([4.0, 1.3])\n# 类别2：花瓣长而大\nclass_2 = np.random.randn(50, 2) * 0.5 + np.array([5.5, 2.0])\n\n# 合并数据\nX = np.vstack([class_0, class_1, class_2])\ny = np.array([0]*50 + [1]*50 + [2]*50)\n\n# 划分训练集和测试集\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3)\n\n# 创建随机森林模型\nrf = RandomForestClassifier(\n    n_estimators=100,  # 100棵树\n    max_depth=5,       # 树最大深度\n    random_state=42\n)\n\n# 训练\nrf.fit(X_train, y_train)\n\n# 预测\ny_pred = rf.predict(X_test)\n\n# 评估准确率\nacc = accuracy_score(y_test, y_pred)\nprint(f'随机森林准确率: {acc:.2%}')\n\n# 预测一朵新花\nnew_flower = np.array([[5.0, 1.8]])\npred = rf.predict(new_flower)\nprint(f'新花预测类别: {pred[0]}')",
        "lines": [
          { "lineNumber": 1, "code": "import numpy as np", "comment": "引入 NumPy数组库" },
          { "lineNumber": 2, "code": "from sklearn.ensemble import RandomForestClassifier", "comment": "随机森林分类器", "functionDetail": { "name": "RandomForestClassifier", "meaning": "随机森林分类器", "role": "多棵决策树投票", "oneLine": "建很多决策树，让它们投票决定结果", "required": "必须" } },
          { "lineNumber": 3, "code": "from sklearn.model_selection import train_test_split", "comment": "数据集划分工具", "functionDetail": { "name": "train_test_split", "meaning": "训练测试划分", "role": "把数据分成训练和测试", "oneLine": "避免用测试集训练，防止作弊", "required": "必须" } },
          { "lineNumber": 4, "code": "from sklearn.metrics import accuracy_score", "comment": "准确率评估函数" },
          { "lineNumber": 7, "code": "np.random.seed(42)", "comment": "设置随机种子，结果可复现" },
          { "lineNumber": 10, "code": "class_0 = np.random.randn(50, 2) * 0.5 + np.array([1.5, 0.3])", "comment": "类别0：花瓣短而小，50个样本，中心在(1.5,0.3)" },
          { "lineNumber": 12, "code": "class_1 = np.random.randn(50, 2) * 0.5 + np.array([4.0, 1.3])", "comment": "类别1：花瓣中等，50个样本，中心在(4.0,1.3)" },
          { "lineNumber": 14, "code": "class_2 = np.random.randn(50, 2) * 0.5 + np.array([5.5, 2.0])", "comment": "类别2：花瓣长而大，50个样本，中心在(5.5,2.0)" },
          { "lineNumber": 17, "code": "X = np.vstack([class_0, class_1, class_2])", "comment": "合并特征数据：150个样本，每个2个特征" },
          { "lineNumber": 18, "code": "y = np.array([0]*50 + [1]*50 + [2]*50)", "comment": "合并标签：前50个是0，中间50是1，后50是2" },
          { "lineNumber": 21, "code": "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3)", "comment": "划分训练集70%和测试集30%", "functionDetail": { "name": "train_test_split", "meaning": "训练测试划分", "role": "把数据分成训练和测试", "oneLine": "避免用测试集训练，防止作弊", "required": "必须" } },
          { "lineNumber": 24, "code": "rf = RandomForestClassifier(n_estimators=100, max_depth=5, random_state=42)", "comment": "创建随机森林，100棵树，最大深度5", "functionDetail": { "name": "n_estimators", "meaning": "树的数量", "role": "森林里有多少棵树", "oneLine": "树越多越稳定，但计算越慢", "required": "必须" } },
          { "lineNumber": 30, "code": "rf.fit(X_train, y_train)", "comment": "在训练集上训练模型", "functionDetail": { "name": "fit", "meaning": "拟合/训练", "role": "让模型学习数据规律", "oneLine": "输入数据和标签，模型自己找规律", "required": "必须" } },
          { "lineNumber": 33, "code": "y_pred = rf.predict(X_test)", "comment": "在测试集上预测", "functionDetail": { "name": "predict", "meaning": "预测", "role": "对新数据做预测", "oneLine": "输入新数据，输出预测结果", "required": "必须" } },
          { "lineNumber": 36, "code": "acc = accuracy_score(y_test, y_pred)", "comment": "计算预测准确率" },
          { "lineNumber": 40, "code": "new_flower = np.array([[5.0, 1.8]])", "comment": "新花的特征：花瓣长5.0，宽1.8" },
          { "lineNumber": 41, "code": "pred = rf.predict(new_flower)", "comment": "预测这朵花属于哪一类" }
        ]
      }
    ]
  },
  {
    "id": "kmeans",
    "name": "K-Means",
    "summary": "无监督学习入门：把数据自动分成 K 类，不需要标签，常用于客户分群、图像压缩。",
    "flowchart": "kmeans.png",
    "functionCheatsheet": [
      { "name": "KMeans", "brief": "K均值聚类" },
      { "name": "centroid", "brief": "质心，类的中心" },
      { "name": "inertia", "brief": "类内距离和，越小越好" },
      { "name": "fit_predict", "brief": "训练并预测类别" }
    ],
    "codeBlocks": [
      {
        "title": "完整可运行代码",
        "code": "import numpy as np\nfrom sklearn.cluster import KMeans\nimport matplotlib.pyplot as plt\n\n# 造数据：3个簇\nnp.random.seed(42)\n\n# 簇1：中心在(2,2)\ncluster1 = np.random.randn(30, 2) * 0.4 + np.array([2, 2])\n# 簇2：中心在(-1,3)\ncluster2 = np.random.randn(30, 2) * 0.4 + np.array([-1, 3])\n# 簇3：中心在(0,-1)\ncluster3 = np.random.randn(30, 2) * 0.4 + np.array([0, -1])\n\n# 合并数据\nX = np.vstack([cluster1, cluster2, cluster3])\n\n# 创建 K-Means 模型，K=3\nkmeans = KMeans(n_clusters=3, random_state=42, n_init=10)\n\n# 训练和预测\nlabels = kmeans.fit_predict(X)\n\n# 查看结果\nprint('每个点的类别:', labels)\nprint('质心坐标:')\nprint(kmeans.cluster_centers_)\nprint(f'类内距离和 (inertia): {kmeans.inertia_:.2f}')\n\n# 预测新点\nnew_points = np.array([[2, 2.5], [-0.5, 2.5], [0.5, -0.5]])\npredicted = kmeans.predict(new_points)\nprint(f'新点预测类别: {predicted}')",
        "lines": [
          { "lineNumber": 1, "code": "import numpy as np", "comment": "引入 NumPy数组库" },
          { "lineNumber": 2, "code": "from sklearn.cluster import KMeans", "comment": "K-Means聚类算法", "functionDetail": { "name": "KMeans", "meaning": "K均值聚类", "role": "把数据分成K类", "oneLine": "自动找K个中心，每个点归到最近的中心", "required": "必须" } },
          { "lineNumber": 5, "code": "np.random.seed(42)", "comment": "设置随机种子，结果可复现" },
          { "lineNumber": 8, "code": "cluster1 = np.random.randn(30, 2) * 0.4 + np.array([2, 2])", "comment": "簇1：30个点，中心在(2,2)，标准差0.4" },
          { "lineNumber": 10, "code": "cluster2 = np.random.randn(30, 2) * 0.4 + np.array([-1, 3])", "comment": "簇2：30个点，中心在(-1,3)" },
          { "lineNumber": 12, "code": "cluster3 = np.random.randn(30, 2) * 0.4 + np.array([0, -1])", "comment": "簇3：30个点，中心在(0,-1)" },
          { "lineNumber": 15, "code": "X = np.vstack([cluster1, cluster2, cluster3])", "comment": "合并数据：90个样本，每个2维特征" },
          { "lineNumber": 18, "code": "kmeans = KMeans(n_clusters=3, random_state=42, n_init=10)", "comment": "创建K-Means，K=3，随机种子42，运行10次取最优", "functionDetail": { "name": "n_clusters", "meaning": "簇的数量K", "role": "要分成几类", "oneLine": "K是超参数，得先知道大概分几类", "required": "必须" } },
          { "lineNumber": 21, "code": "labels = kmeans.fit_predict(X)", "comment": "训练并预测每个点的类别", "functionDetail": { "name": "fit_predict", "meaning": "训练并预测", "role": "一次性训练和预测", "oneLine": "输入数据，输出每个点属于哪类", "required": "必须" } },
          { "lineNumber": 24, "code": "print('每个点的类别:', labels)", "comment": "打印90个点的类别标签（0/1/2）" },
          { "lineNumber": 25, "code": "print('质心坐标:')", "comment": "打印3个簇的中心坐标" },
          { "lineNumber": 26, "code": "print(kmeans.cluster_centers_)", "comment": "3个质心坐标，每个是2维", "functionDetail": { "name": "centroid", "meaning": "质心", "role": "类的中心点", "oneLine": "每类的平均位置，新点离哪个近就归哪类", "required": "核心" } },
          { "lineNumber": 27, "code": "print(f'类内距离和 (inertia): {kmeans.inertia_:.2f}')", "comment": "所有点到各自质心的距离平方和", "functionDetail": { "name": "inertia", "meaning": "类内平方和", "role": "每个点到质心的距离平方和", "oneLine": "越小说明聚得越紧，选K时看肘部法则", "required": "评估" } },
          { "lineNumber": 30, "code": "new_points = np.array([[2, 2.5], [-0.5, 2.5], [0.5, -0.5]])", "comment": "3个新点的坐标" },
          { "lineNumber": 31, "code": "predicted = kmeans.predict(new_points)", "comment": "预测这3个新点分别属于哪类" }
        ]
      }
    ]
  }
];

// eslint-disable-next-line no-unused-vars
var LOCAL_TERMS = [
  {"id": "numpy", "name": "numpy", "explanation": "Python 里最常用的数学计算库，能算数组、矩阵、加减乘除，深度学习里算损失、梯度都会用到。", "codeExample": "import numpy as np\nx = np.array([1, 2, 3])\ny = x * 2 + 1\nprint(y)"},
  {"id": "gradient", "name": "梯度", "explanation": "可以理解成「往哪个方向走能让损失变小」的指向，模型根据梯度来更新参数。", "codeExample": "loss.backward()\ngrad = w.grad\nw.data -= lr * grad"},
  {"id": "loss", "name": "损失", "explanation": "模型预测和正确答案差多少的一个数，越小说明模型越准，训练目标就是让损失变小。", "codeExample": "loss_fn = nn.MSELoss()\nloss = loss_fn(pred, y_true)\nprint(loss.item())"},
  {"id": "learning_rate", "name": "学习率", "explanation": "每次参数更新迈的步长：太大容易跑飞，太小学得慢，常从 0.01 或 0.1 试起。", "codeExample": "lr = 0.01\noptimizer = torch.optim.SGD(model.parameters(), lr=lr)"},
  {"id": "epoch", "name": "epoch", "explanation": "把所有训练数据完整看过一遍就叫一轮（一个 epoch），一般要跑很多轮模型才学得好。", "codeExample": "for epoch in range(100):\n    pred = model(x)\n    loss.backward()\n    optimizer.step()"},
  {"id": "activation", "name": "激活函数", "explanation": "在神经元输出上加的一层非线性变换，比如 ReLU、sigmoid，没有它网络只能学线性关系。", "codeExample": "out = F.relu(self.fc(x))"},
  {"id": "relu", "name": "ReLU", "explanation": "把负数变成 0、正数保留的函数，简单好用，大部分网络都用它做激活。", "codeExample": "x = torch.tensor([-1.0, 0.5, 2.0])\ny = F.relu(x)  # [0, 0.5, 2]"},
  {"id": "sigmoid", "name": "sigmoid", "explanation": "把任意实数压成 0～1 之间的数，常用来表示概率或二分类的输出。", "codeExample": "p = F.sigmoid(x)  # 输出概率"},
  {"id": "convolution", "name": "卷积", "explanation": "用一个小窗口在数据上滑动做运算，用来提取局部特征，比如图像里的边缘、纹理。", "codeExample": "conv = nn.Conv2d(3, 16, kernel_size=3)"},
  {"id": "pooling", "name": "池化", "explanation": "把一小块区域压成一个数（比如取最大或平均），用来缩小尺寸、减少计算量。", "codeExample": "pool = nn.MaxPool2d(2)\nout = pool(x)"},
  {"id": "cnn", "name": "CNN", "explanation": "卷积神经网络，专门处理像图像这种有网格结构的数据，通过卷积层提取特征。", "codeExample": "class CNN(nn.Module):\n    def __init__(self):\n        self.conv1 = nn.Conv2d(3, 32, 3)"},
  {"id": "rnn", "name": "RNN", "explanation": "循环神经网络，能处理序列数据（如一句话、一段声音），有「记忆」前面内容的能力。", "codeExample": "rnn = nn.RNN(input_size=64, hidden_size=128)"},
  {"id": "lstm", "name": "LSTM", "explanation": "长短期记忆网络，是 RNN 的一种，记性更好，能学到更长的依赖关系。", "codeExample": "lstm = nn.LSTM(64, 128)"},
  {"id": "transformer", "name": "Transformer", "explanation": "用注意力机制处理序列的模型，不按顺序一步步算，能同时看整段内容，很多大模型都基于它。", "codeExample": "encoder = nn.TransformerEncoderLayer(d_model=512, nhead=8)"},
  {"id": "attention", "name": "注意力", "explanation": "模型在算当前结果时「关注」哪一部分输入，让重要的部分权重大、不重要的权重小。", "codeExample": "scores = torch.matmul(q, k.transpose(-2,-1))\nweights = F.softmax(scores, dim=-1)"},
  {"id": "embedding", "name": "嵌入", "explanation": "把离散的东西（如词、ID）变成一串连续的数字向量，方便模型计算。", "codeExample": "embed = nn.Embedding(num_words=10000, embed_dim=256)"},
  {"id": "batch", "name": "批", "explanation": "一次喂给模型的一小撮样本数量，比如 batch=32 表示一次用 32 条数据算一遍再更新参数。", "codeExample": "train_loader = DataLoader(dataset, batch_size=32)"},
  {"id": "forward", "name": "前向传播", "explanation": "从输入算到输出的过程，得到预测值和损失。", "codeExample": "def forward(self, x):\n    return self.fc(x)"},
  {"id": "backward", "name": "反向传播", "explanation": "从损失往回算，得到每个参数该往哪改、改多少（梯度），然后才能更新参数。", "codeExample": "loss.backward()\noptimizer.step()"},
  {"id": "overfitting", "name": "过拟合", "explanation": "模型把训练集背得太熟，换新数据就变差，就像死记硬背不会举一反三。", "codeExample": "# 加 Dropout 或减少参数"},
  {"id": "regularization", "name": "正则化", "explanation": "给模型加一点约束，防止参数长得太大，减轻过拟合。", "codeExample": "optimizer = torch.optim.SGD(params, weight_decay=1e-4)"},
  {"id": "dropout", "name": "Dropout", "explanation": "训练时随机把一部分神经元关掉，让模型别太依赖某几个神经元，减轻过拟合。", "codeExample": "x = F.dropout(x, p=0.5)"},
  {"id": "optimizer", "name": "优化器", "explanation": "根据梯度更新参数的方式，比如 SGD、Adam，决定「怎么走、走多快」。", "codeExample": "optimizer = torch.optim.Adam(model.parameters(), lr=0.001)"},
  {"id": "yolo", "name": "YOLO", "explanation": "一种做目标检测的模型，能在图里框出物体并认出是什么，速度快、用得广。", "codeExample": "boxes, scores, classes = model(img)"},
  {"id": "mlp", "name": "MLP", "explanation": "多层感知机，就是多层的全连接网络，一层层算下去，能拟合比较复杂的关系。", "codeExample": "class MLP(nn.Module):\n    def __init__(self):\n        self.fc1 = nn.Linear(784, 256)"},
  {"id": "softmax", "name": "softmax", "explanation": "把一堆数变成一组概率，和为 1，多分类时常用它得到「属于每一类的概率」。", "codeExample": "probs = F.softmax(logits, dim=1)"},
  {"id": "cross_entropy", "name": "交叉熵", "explanation": "分类任务里常用的损失，预测越准损失越小。", "codeExample": "loss_fn = nn.CrossEntropyLoss()"},
  {"id": "mean_squared_error", "name": "均方误差", "explanation": "预测和真实值的差的平方再平均，回归任务里常用，越小拟合越好。", "codeExample": "loss_fn = nn.MSELoss()"},
  {"id": "weight", "name": "权重", "explanation": "模型里要学的参数，决定了输入怎么组合成输出，训练就是在调这些数。", "codeExample": "# model.parameters() 就是所有权重"},
  {"id": "bias", "name": "偏置", "explanation": "加在神经元输出上的一个常数项，和权重一起学，让模型更灵活。", "codeExample": "# nn.Linear 自带 bias"},
  {"id": "resnet", "name": "ResNet", "explanation": "残差网络，用跳跃连接解决了深层网络的梯度消失问题，让神经网络可以做得非常深。", "codeExample": "out = self.conv(x) + x  # 跳跃连接"},
  {"id": "unet", "name": "U-Net", "explanation": "U型网络，编码器提取特征，解码器还原细节，用跳跃连接保留高分辨率信息，常用于图像分割。", "codeExample": "torch.cat([up, skip], dim=1)  # 跳跃连接"},
  {"id": "vit", "name": "ViT", "explanation": "视觉Transformer，把图像切成小方块(patch)当成词，用Transformer处理图像，开启了大模型在视觉领域的应用。", "codeExample": "patches = img.unfold(2, 16, 16).unfold(3, 16, 16)"},
  {"id": "bert", "name": "BERT", "explanation": "双向编码器表示，同时看句子所有词的上下文，用掩码语言模型预训练，是大语言模型的基础。", "codeExample": "transformer = nn.TransformerEncoder(...)"},
  {"id": "gan", "name": "GAN", "explanation": "生成对抗网络，生成器和判别器互相博弈，让生成器能造出逼真的假图，是AI绘画的基础。", "codeExample": "fake = G(noise); real_or_fake = D(fake)"},
  {"id": "random_forest", "name": "随机森林", "explanation": "多棵决策树投票做预测，抗过拟合能力强，是传统机器学习中表格数据预测的首选算法。", "codeExample": "rf = RandomForestClassifier(n_estimators=100)"},
  {"id": "kmeans", "name": "K-Means", "explanation": "K均值聚类，自动把数据分成K类，不需要标签，常用于客户分群和图像压缩。", "codeExample": "kmeans = KMeans(n_clusters=3)"},
  {"id": "skip_connection", "name": "跳跃连接", "explanation": "ResNet等网络中把输入直接加到输出上，让网络学残差而不是原始映射，解决梯度消失。", "codeExample": "out = F(x) + x  # 残差连接"},
  {"id": "batch_norm", "name": "批标准化", "explanation": "对每批数据做标准化，让网络训练更稳定、更快收敛，是现代深度网络的标配。", "codeExample": "nn.BatchNorm2d(num_features)"},
  {"id": "transposed_conv", "name": "反卷积", "explanation": "转置卷积，用于上采样放大特征图，常见于U-Net等分割网络的解码器部分。", "codeExample": "nn.ConvTranspose2d(in_ch, out_ch, 2, stride=2)"},
  {"id": "cls_token", "name": "CLS Token", "explanation": "BERT和ViT中专门用于分类的特殊标记，模型最后取这个token的输出做分类。", "codeExample": "cls_token = nn.Parameter(torch.randn(1, 1, d_model))"},
  {"id": "generator", "name": "生成器", "explanation": "GAN中负责生成假数据的网络，目标是骗过判别器，从噪声生成逼真的样本。", "codeExample": "class Generator(nn.Module): ..."},
  {"id": "discriminator", "name": "判别器", "explanation": "GAN中负责判断真假的网络，目标是区分真实数据和生成器造的假数据。", "codeExample": "class Discriminator(nn.Module): ..."},
  {"id": "decision_tree", "name": "决策树", "explanation": "通过一系列if-else判断做决策，可解释性强，随机森林的基本组成单元。", "codeExample": "from sklearn.tree import DecisionTreeClassifier"},
  {"id": "centroid", "name": "质心", "explanation": "K-Means中每类的中心点，所有点按距离归类到最近的质心，质心再不断更新。", "codeExample": "kmeans.cluster_centers_"},
  {"id": "unsupervised", "name": "无监督学习", "explanation": "不需要标签，让模型自己发现数据的结构和模式，如聚类、降维、生成。", "codeExample": "# K-Means, GAN, 自编码器都是无监督"}
];

// eslint-disable-next-line no-unused-vars
var LOCAL_PLAN = [
  { "modelId": "linear-regression", "label": "线性回归", "suggestedMinutes": 30 },
  { "modelId": "logistic-regression", "label": "逻辑回归", "suggestedMinutes": 30 },
  { "modelId": "mlp", "label": "MLP 多层感知机", "suggestedMinutes": 45 },
  { "modelId": "kmeans", "label": "K-Means 聚类", "suggestedMinutes": 30 },
  { "modelId": "random-forest", "label": "随机森林", "suggestedMinutes": 45 },
  { "modelId": "cnn", "label": "CNN 卷积神经网络", "suggestedMinutes": 60 },
  { "modelId": "resnet", "label": "ResNet 残差网络", "suggestedMinutes": 75 },
  { "modelId": "unet", "label": "U-Net 图像分割", "suggestedMinutes": 75 },
  { "modelId": "rnn", "label": "RNN 循环神经网络", "suggestedMinutes": 60 },
  { "modelId": "lstm", "label": "LSTM", "suggestedMinutes": 60 },
  { "modelId": "transformer", "label": "Transformer", "suggestedMinutes": 90 },
  { "modelId": "vit", "label": "ViT 视觉Transformer", "suggestedMinutes": 90 },
  { "modelId": "bert", "label": "BERT 极简版", "suggestedMinutes": 90 },
  { "modelId": "yolo", "label": "YOLO 目标检测", "suggestedMinutes": 90 },
  { "modelId": "gan", "label": "GAN 生成对抗网络", "suggestedMinutes": 90 }
];
