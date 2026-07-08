const projects = [
  {
    id: "airjam",
    slug: "airjam",
    title: "AirJam Gesture Instrument",
    year: "2026",
    type: "AI Builder / Team Lead",
    metric: "93 / 94 tests passed",
    summary:
      "一个由摄像头驱动的手势乐器，把手部意图通过 YOLO11、HandLandmarks、UDP 和 WebSocket 路由变成可演奏的声音。",
    stack: ["Python", "MaixPy", "YOLO11", "HandLandmarks", "UDP", "WebSocket"],
    problem:
      "AirJam 想回答一个很直接的问题：如果不依赖键盘和实体乐器，人能不能只用手势完成一次轻量的音乐表达？项目的关键不只是识别手势，而是把连续视觉信号变成稳定、可演奏、低延迟的音频事件。",
    role:
      "我作为组长独立完成 Python 后端，负责在 MaixPy 上部署 YOLO11 与 HandLandmarks，设计 8 类手势和 4 种乐器的时序判定、防抖逻辑，以及 UDP/WebSocket 音频路由。",
    process:
      "我把系统拆成视觉识别、手势状态机、事件路由和音频触发四层。为了避免同一手势反复触发，我给不同乐器设计了触发窗口和冷却规则，并构建 94 项单测验证边界行为。",
    impact:
      "项目形成了一个可以现场演示的手势交互乐器原型。测试中 94 项单测通过 93 项，剩余 1 项定位为钢琴重复触发的边界问题，反而帮助团队明确了下一轮优化方向。",
    images: [
      {
        src: "../assets/airjam-promo.png",
        alt: "AirJam Gesture Instrument AirJam宣传图",
        caption: "AirJam宣传图",
      },
      {
        src: "../assets/airjam-future.jpg",
        alt: "AirJam Gesture Instrument AIrJam的未来",
        caption: "AIrJam的未来",
      },
      {
        src: "../assets/airjam-gesture-scene.jpg",
        alt: "AirJam Gesture Instrument 手势识别现场图",
        caption: "手势识别现场图",
      },
    ],
    imageSlots: ["AirJam宣传图", "AIrJam的未来", "手势识别现场图"],
  },
  {
    id: "aigc",
    slug: "aigc-detection",
    title: "AIGC Detection",
    year: "2026",
    type: "Research / Algorithm Reproduction",
    metric: "69.65% accuracy baseline",
    summary:
      "复现 BusterX++ 检测流程，并整理 DiffSeg30k、FakeShield、SID-Set 等数据集用于模型评估。",
    stack: ["PyTorch", "Data Pipeline", "BusterX++", "Evaluation"],
    problem:
      "AIGC detection 的难点在于数据来源复杂、生成痕迹细微、不同数据集格式差异大。这个课题希望用 OPSD 方法和已有检测模型，评估图像生成/篡改检测在多源数据上的表现。",
    role:
      "我在课题组中负责算法复现、数据集构建和实验评估。具体包括 DiffSeg30k、FakeShield、SID-Set 等数据集的搜集、整理、预处理，以及多源标签和样本结构统一。",
    process:
      "我基于既有 sd_inpaint 图像数据集复现 BusterX++ 检测模型，从环境配置、模型推理流程、参数配置到结果统计建立了一条可复用的评估流程。",
    impact:
      "复现实验提供了 69.65% Accuracy 的对比评估结果，为后续 AAAI 待投稿方向的实验设计和方法改进提供了基线。",
    images: [
      {
        src: "../assets/aigc-dataset-classification.png",
        alt: "AIGC Detection 检测结果数据集分类图",
        caption: "检测结果数据集分类",
      },
      {
        src: "../assets/aigc-busterx-example.png",
        alt: "AIGC Detection BusterX++ 示例图",
        caption: "BusterX++示例图",
      },
    ],
    imageSlots: ["检测结果数据集分类", "BusterX++示例图"],
  },
  {
    id: "bert",
    slug: "bert-sentiment",
    title: "BERT Sentiment Classifier",
    year: "2025",
    type: "Course Design / Team Lead",
    metric: "98.2% accuracy, 0.998 AUC",
    summary:
      "微调中文 BERT 情感分类模型，并对比它与通用大模型在效果、成本、延迟和本地部署上的差异。",
    stack: ["BERT", "Gradient Clipping", "Early Stopping", "Model Evaluation"],
    problem:
      "中文情感分类看似可以直接交给通用大模型，但课程设计更想验证一个垂直小模型在固定任务上是否仍然具备效果、成本和本地部署优势。",
    role:
      "我作为组长负责模型训练策略和对比分析方案，重点引入梯度裁剪与早停机制，控制训练稳定性，并设计与通用大模型的效果与成本对比。",
    process:
      "系统围绕数据处理、BERT 微调、训练监控、评估指标和模型对比展开。我重点关注过拟合、训练震荡和指标解释，让结果不只是一个分数，而是能说明为什么小模型适合这个任务。",
    impact:
      "模型在 23998 个测试样本上达到 98.2% Accuracy 与 0.998 AUC，支撑了“垂直任务中微调小模型具有本地部署价值”的判断。",
    images: [
      {
        src: "../assets/bert-interactive-prediction-flow.png",
        alt: "BERT Sentiment Classifier 交互式预测模块任务图",
        caption: "交互式预测模块任务图",
      },
    ],
    imageSlots: ["交互式预测模块任务图"],
  },
  {
    id: "distributed",
    slug: "distributed-engine",
    title: "Distributed Parallel Engine",
    year: "2025",
    type: "Systems / Team Lead",
    metric: "13.72x speedup",
    summary:
      "基于 C++ 构建 Controller/Worker 双机系统，用 Socket、多线程和 SSE 向量化实现并行求和、求最大值与排序。",
    stack: ["C++", "Socket", "Multithreading", "SSE"],
    problem:
      "这个课程设计关注的是：在两台机器之间，怎样把原本单机执行的计算任务拆分、分发、执行并归并结果，同时尽可能提升性能。",
    role:
      "我作为组长负责整体 Controller/Worker 架构设计、Socket 通信、多线程执行和 SSE 向量化优化，并完成求和、求最大值、排序等任务的并行化实现。",
    process:
      "系统通过 Controller 分发任务片段，Worker 并行计算后回传结果，再由 Controller 归并。我把性能优化拆成通信开销、线程并行和指令级加速三个层面分别处理。",
    impact:
      "系统在典型任务中最高获得 13.72x 加速比，让我更清楚地理解了算法之外的系统瓶颈：数据拆分、通信、同步和硬件指令都会影响最终体验。",
    images: [
      {
        src: "../assets/distributed-controller-worker-architecture.png",
        alt: "Distributed Parallel Engine Controller/Worker 架构结构图",
        caption: "Controller/Worker 架构图：Socket RPC 任务分发、本地并行计算与结果归并",
      },
      {
        src: "../assets/distributed-parallel-speedup-results.png",
        alt: "Distributed Parallel Engine 并行加速结果图",
        caption: "并行加速结果图",
      },
    ],
    imageSlots: ["Controller/Worker 架构图", "并行加速结果图"],
  },
  {
    id: "robot",
    slug: "robot-arm-console",
    title: "Vision Robotic Arm Console",
    year: "2026",
    type: "Edge AI / Control System",
    metric: "RK3588 + RKNN deployment",
    summary:
      "把视觉识别、串口协议、机械臂动作组和 FastAPI/WebSocket 控制台接成一个物体分拣闭环。",
    stack: ["RK3588", "RKNN", "YOLO", "FastAPI", "Serial"],
    problem:
      "视觉机械臂分拣系统的目标是把识别结果变成真实动作：模型不仅要看见物体，还要通过控制协议让机械臂完成稳定分拣。",
    role:
      "我协作完成 YOLO 模型 RKNN 部署，并参与 FastAPI/WebSocket 前端控制台开发；系统通过串口协议驱动 LeArm 动作组。",
    process:
      "项目把边缘视觉推理、控制台状态展示、串口动作指令和机械臂动作组串成闭环。我关注的是模型输出到控制指令之间的接口清晰度和调试可见性。",
    impact:
      "这个项目让我更直接地接触了 AI 与硬件系统的连接方式：网页控制台不是装饰，而是调试、监控和交付的关键入口。",
    images: [
      {
        src: "../assets/robot-arm-field.png",
        alt: "Vision Robotic Arm Console 机械臂现场图",
        caption: "机械臂现场图",
      },
      {
        src: "../assets/robot-arm-console.jpg",
        alt: "Vision Robotic Arm Console 控制台界面截图",
        caption: "控制台界面截图",
      },
      {
        src: "../assets/robot-arm-llm-flow.png",
        alt: "Vision Robotic Arm Console 大模型部署与交互流程图",
        caption: "大模型部署与交互流程图",
      },
    ],
    imageSlots: ["机械臂现场图", "控制台界面截图", "大模型部署与交互流程图"],
  },
  {
    id: "travel",
    slug: "ai-travel-planner",
    title: "AI Travel Planner",
    year: "2025",
    type: "Algorithm Competition",
    metric: "+13% demand-match score",
    summary:
      "为多约束旅行规划设计提示词优化和约束校验逻辑，让生成结果更贴合用户需求。",
    stack: ["Python", "Prompting", "Constraint Checking"],
    problem:
      "智能旅行规划不只是生成一段好看的文本，而是要同时满足预算、时间、偏好、路线等多重约束，并让结果真的贴合用户需求。",
    role:
      "我负责多约束旅行规划方案中的提示词优化与约束校验，通过测试分析找到初版回答中不稳定、不匹配的部分。",
    process:
      "我把用户需求拆成可检查的约束项，再通过提示词和校验逻辑让模型输出更稳定。每轮迭代都围绕测试样例中的具体失配问题调整。",
    impact:
      "经过优化后，用户需求匹配评分较初版提升 13%，也让我意识到 AI 应用里“生成”只是开始，约束验证才决定结果是否可信。",
    images: [
      {
        src: "../assets/ai-travel-planner-route-example.png",
        alt: "AI Travel Planner 多约束路线规划示意图",
        caption: "路线规划示意：景点偏好、交通工具、饮食偏好与路径最优约束",
      },
    ],
    imageSlots: ["路线规划示例"],
  },
];

const gesturePresets = {
  pinch: {
    label: "Pinch",
    instrument: "Piano",
    tone: 523.25,
    color: "#ffce54",
    projectId: "airjam",
    message:
      "Pinch routes to Piano: gesture landmarks are debounced before the WebSocket note event fires.",
  },
  fist: {
    label: "Fist",
    instrument: "Drum",
    tone: 146.83,
    color: "#f45d48",
    projectId: "airjam",
    message:
      "Fist hits Drum: a compact gesture state machine keeps repeated triggers under control.",
  },
  open: {
    label: "Open Palm",
    instrument: "Synth Pad",
    tone: 329.63,
    color: "#4dd8b7",
    projectId: "airjam",
    message:
      "Open Palm stretches into Synth Pad: the browser receives a WebSocket-style signal from the vision backend.",
  },
  point: {
    label: "Point",
    instrument: "Detector",
    tone: 659.25,
    color: "#8cc8ff",
    projectId: "aigc",
    message:
      "Point inspects generated images: data cleaning, labels, inference, and evaluation become one pipeline.",
  },
  two: {
    label: "Two Fingers",
    instrument: "Classifier",
    tone: 392,
    color: "#c2ff5b",
    projectId: "bert",
    message:
      "Two Fingers compares signals: a compact BERT model proves small task-specific models can still win.",
  },
  swipe: {
    label: "Swipe",
    instrument: "Parallel Engine",
    tone: 246.94,
    color: "#ff9a3d",
    projectId: "distributed",
    message:
      "Swipe distributes work: controller, workers, sockets, and SIMD turn one task into many lanes.",
  },
  grab: {
    label: "Grab",
    instrument: "Robot Arm",
    tone: 220,
    color: "#d9d2c3",
    projectId: "robot",
    message:
      "Grab selects objects: vision, RKNN deployment, serial commands, and action groups close the loop.",
  },
  route: {
    label: "Route",
    instrument: "Planner",
    tone: 587.33,
    color: "#f7a8c4",
    projectId: "travel",
    message:
      "Route balances constraints: prompts and validation logic convert fuzzy travel needs into ranked plans.",
  },
};

const fallbackProject = {
  id: "build-log",
  title: "Build Log",
  year: "2026",
  type: "Personal Website",
  metric: "Build > Talk",
  summary:
    "第一个个人作品：它不是简历页面，而是一个展示想法如何变成原型的小系统。",
  stack: ["HTML", "CSS", "JavaScript", "Interaction Design"],
};

const fallbackGesture = {
  label: "Unknown Signal",
  instrument: "Noise Gate",
  tone: 110,
  color: "#e8e0cf",
  projectId: "build-log",
  message:
    "Unknown signal caught by the fallback route: every rough prototype needs a graceful default state.",
};

function getGesturePreset(gesture) {
  return gesturePresets[gesture] ?? fallbackGesture;
}

function routeGestureToInstrument(gesture) {
  const preset = getGesturePreset(gesture);
  return {
    instrument: preset.instrument,
    tone: preset.tone,
    color: preset.color,
  };
}

function selectProjectByGesture(gesture) {
  const preset = getGesturePreset(gesture);
  return projects.find((project) => project.id === preset.projectId) ?? fallbackProject;
}

function getProjectLink(project) {
  return `./projects/${project.slug}.html`;
}

function getProjectDetail(idOrSlug) {
  return (
    projects.find((project) => project.id === idOrSlug || project.slug === idOrSlug) ??
    fallbackProject
  );
}

function buildGestureEvent(gesture) {
  const preset = getGesturePreset(gesture);
  const project = selectProjectByGesture(gesture);

  return {
    gesture,
    label: preset.label,
    instrument: preset.instrument,
    tone: preset.tone,
    color: preset.color,
    message: preset.message,
    project,
  };
}

function createAudioTone(frequency, duration = 0.2) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const context = new AudioContext();
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(frequency, context.currentTime);
  gain.gain.setValueAtTime(0.0001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.12, context.currentTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);

  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + duration + 0.02);
}

function renderProject(project) {
  const focusTitle = document.querySelector("[data-focus-title]");
  const focusMeta = document.querySelector("[data-focus-meta]");
  const focusSummary = document.querySelector("[data-focus-summary]");
  const focusStack = document.querySelector("[data-focus-stack]");

  if (!focusTitle || !focusMeta || !focusSummary || !focusStack) return;

  focusTitle.textContent = project.title;
  focusMeta.textContent = `${project.year} / ${project.type} / ${project.metric}`;
  focusSummary.textContent = project.summary;
  focusStack.innerHTML = project.stack
    .map((item) => `<span>${item}</span>`)
    .join("");
}

function renderGestureEvent(event) {
  const stage = document.querySelector("[data-stage]");
  const signal = document.querySelector("[data-signal]");
  const readout = document.querySelector("[data-readout]");
  const instrument = document.querySelector("[data-instrument]");
  const wave = document.querySelector("[data-wave]");

  document.documentElement.style.setProperty("--signal-color", event.color);
  if (stage) stage.dataset.active = event.gesture;
  if (signal) signal.textContent = event.label;
  if (readout) readout.textContent = event.message;
  if (instrument) instrument.textContent = event.instrument;
  if (wave) {
    wave.animate(
      [
        { transform: "scaleX(0.88)", opacity: 0.6 },
        { transform: "scaleX(1.08)", opacity: 1 },
        { transform: "scaleX(0.96)", opacity: 0.72 },
      ],
      { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" },
    );
  }

  renderProject(event.project);
}

function renderProjectCards() {
  const timeline = document.querySelector("[data-timeline]");
  if (!timeline) return;

  timeline.innerHTML = projects
    .map(
      (project) => `
        <a class="build-card" href="${getProjectLink(project)}" data-project-card="${project.id}">
          <div class="build-card__year">${project.year}</div>
          <h3>${project.title}</h3>
          <p>${project.summary}</p>
          <div class="build-card__metric">${project.metric} / Open detail</div>
        </a>
      `,
    )
    .join("");
}

function bindGestureControls() {
  const buttons = document.querySelectorAll("[data-gesture]");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const gesture = button.getAttribute("data-gesture") ?? "unknown";
      const event = buildGestureEvent(gesture);
      buttons.forEach((item) => item.removeAttribute("aria-pressed"));
      button.setAttribute("aria-pressed", "true");
      renderGestureEvent(event);
      createAudioTone(event.tone);
    });
  });
}

function bindProjectCards() {
  document.addEventListener("click", (event) => {
    const card = event.target.closest("[data-project-card]");
    if (!card) return;
    const project = projects.find((item) => item.id === card.dataset.projectCard);
    if (project) renderProject(project);
  });
}

function init() {
  renderProjectCards();
  bindGestureControls();
  bindProjectCards();
  renderGestureEvent(buildGestureEvent("open"));
}

window.PersonalSite = { projects, getGesturePreset, routeGestureToInstrument, selectProjectByGesture, getProjectLink, getProjectDetail, buildGestureEvent };

if (typeof document !== "undefined") {
  init();
}
