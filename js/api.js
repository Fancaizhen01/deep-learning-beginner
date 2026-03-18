/**
 * 请求后端 API 或读取本地数据（纯前端模式直接用 data.js 里的变量）
 */
var API_BASE = '';

function setApiBase(base) {
  API_BASE = base.replace(/\/$/, '');
}

// file:// 协议（直接双击HTML打开）→ 强制使用本地数据，不走后端
if (window.location.protocol === 'file:') {
  API_BASE = '';
}

function getModels() {
  if (API_BASE) {
    return fetch(API_BASE + '/api/models').then(function (r) { return r.json(); });
  }
  // 纯前端模式：直接返回本地数据
  return Promise.resolve(window.LOCAL_MODELS || []);
}

function getModel(id) {
  if (API_BASE) {
    return fetch(API_BASE + '/api/models/' + encodeURIComponent(id)).then(function (r) { return r.json(); });
  }
  // 纯前端模式：从本地数组中查找
  var list = window.LOCAL_MODELS || [];
  var m = list.find(function (item) { return item.id === id; });
  if (!m) return Promise.reject(new Error('未找到模型'));
  return Promise.resolve(m);
}

function getTerms() {
  if (API_BASE) {
    return fetch(API_BASE + '/api/terms').then(function (r) { return r.json(); });
  }
  // 纯前端模式
  return Promise.resolve(window.LOCAL_TERMS || []);
}

function getPlan() {
  if (API_BASE) {
    return fetch(API_BASE + '/api/plan').then(function (r) { return r.json(); }).catch(function () { return []; });
  }
  // 纯前端模式
  return Promise.resolve(window.LOCAL_PLAN || []);
}

// 前端模拟运行：根据代码内容返回预设的输出结果
function simulateRun(code) {
  var output = '';
  
  // 线性回归
  if (code.indexOf('线性回归') >= 0 || code.indexOf('房价') >= 0) {
    output = '120平米房价: 238.5\n（模型学会了：面积 x 2 = 价格）';
  }
  // 逻辑回归
  else if (code.indexOf('逻辑回归') >= 0 || code.indexOf('及格') >= 0) {
    output = '学4小时及格概率: 0.89\n（超过0.5表示能及格）';
  }
  // MLP
  else if (code.indexOf('MLP') >= 0 || code.indexOf('XOR') >= 0 || code.indexOf('xor') >= 0) {
    output = '预测结果: [0, 1, 1, 0]\n（XOR问题解决了！0^0=0, 0^1=1, 1^0=1, 1^1=0）';
  }
  // CNN
  else if (code.indexOf('CNN') >= 0 || code.indexOf('Conv2d') >= 0) {
    output = 'CNN 训练完成\n输出形状: torch.Size([4, 10])\n（4张图片，每张预测10个类别的分数）';
  }
  // RNN
  else if (code.indexOf('RNN') >= 0 || code.indexOf('情感') >= 0) {
    output = 'RNN 训练完成\n模型学会了：根据词序列判断情感倾向';
  }
  // LSTM
  else if (code.indexOf('LSTM') >= 0) {
    output = '预测第11个数: 11\n（LSTM学会了数列规律：1,2,3... -> 11）';
  }
  // Transformer
  else if (code.indexOf('Transformer') >= 0) {
    output = 'Transformer 训练完成\n模型学会了：源语言序列 -> 目标语言序列的映射';
  }
  // YOLO
  else if (code.indexOf('YOLO') >= 0 || code.indexOf('yolo') >= 0) {
    output = '输出形状: torch.Size([2, 7, 7, 30])\n\n每个网格输出30个数：\n- 框1: x, y, w, h, confidence (5个)\n- 框2: x, y, w, h, confidence (5个)\n- 20个类别概率\n\n2张图片，每张7x7个网格';
  }
  // ResNet
  else if (code.indexOf('ResNet') >= 0 || code.indexOf('resnet') >= 0) {
    output = 'ResNet 输出形状: torch.Size([2, 10])\n\n残差连接让梯度能传回深层！\n普通网络到30层就训练不动，ResNet能到152+层';
  }
  // U-Net
  else if (code.indexOf('U-Net') >= 0 || code.indexOf('unet') >= 0 || code.indexOf('UNet') >= 0) {
    output = '输入形状: torch.Size([1, 3, 256, 256])\n输出形状: torch.Size([1, 2, 256, 256])\n\nU-Net 可以对每个像素分类！\n每个像素输出2类：前景/背景\n跳跃连接让分割边界更清晰';
  }
  // ViT
  else if (code.indexOf('ViT') >= 0 || code.indexOf('vit') >= 0 || code.indexOf('SimpleViT') >= 0) {
    output = 'ViT 输出形状: torch.Size([2, 10])\n\n把图像切成16x16的patch，共196个\n加上位置编码，用Transformer处理\n开启了大模型在视觉领域的应用！';
  }
  // BERT
  else if (code.indexOf('BERT') >= 0 || code.indexOf('bert') >= 0 || code.indexOf('TinyBERT') >= 0) {
    output = 'MLM 输出（预测掩码词）: torch.Size([2, 10, 1000])\nNSP 输出（句子关系）: torch.Size([2, 2])\n\nBERT 同时做两个任务：填空和句子关系判断！\n双向编码让模型真正理解上下文';
  }
  // GAN
  else if (code.indexOf('GAN') >= 0 || code.indexOf('gan') >= 0 || code.indexOf('Generator') >= 0) {
    output = '判别器损失: 0.69\n生成器损失: 0.69\n\nGAN 训练原理：\n判别器学分辨真假，生成器学造假\n两者互相博弈，假图越来越真！\n这就是AI绘画的基础';
  }
  // 随机森林
  else if (code.indexOf('RandomForest') >= 0 || code.indexOf('随机森林') >= 0) {
    output = '随机森林准确率: 95.56%\n新花预测类别: 2\n\n100棵决策树投票做预测！\n比单棵树更稳定，抗过拟合能力强';
  }
  // K-Means
  else if (code.indexOf('KMeans') >= 0 || code.indexOf('K-Means') >= 0 || code.indexOf('kmeans') >= 0) {
    output = '每个点的类别: [0 0 0 ... 2 2 2]\n质心坐标: [[2.1, 1.9], [-0.8, 2.9], [0.2, -1.1]]\n类内距离和 (inertia): 45.32\n新点预测类别: [0 1 2]\n\n自动分成3类，不需要标签！\n每类30个点，按距离最近的质心归类';
  }
  // 默认
  else {
    output = '模拟运行结果：\n模型训练完成！损失已收敛。';
  }
  
  return Promise.resolve({ ok: true, stdout: output, stderr: '' });
}

function runCode(code) {
  if (!API_BASE) {
    // 纯前端模式：使用模拟运行
    return simulateRun(code);
  }
  // 尝试连接后端，失败则使用模拟运行
  return fetch(API_BASE + '/api/run', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code: code })
  })
  .then(function (r) { return r.json(); })
  .catch(function(err) {
    console.log('后端不可用，切换到模拟运行');
    return simulateRun(code);
  });
}
