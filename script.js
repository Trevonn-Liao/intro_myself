const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const modal = document.querySelector("#detailModal");
const modalTitle = document.querySelector("#modalTitle");
const modalKicker = document.querySelector("#modalKicker");
const modalBody = document.querySelector("#modalBody");

const modalContent = {
  education: {
    kicker: "基本信息",
    title: "学历信息",
    body: [
      "全日制计算机硕士。",
    ]
  },
  direction: {
    kicker: "求职方向",
    title: "后端开发工程师",
    body: [
      "主要方向为 Java / Go / Agent 开发，关注后端业务系统、AI 应用接入、数据库与缓存、工程效率和自动化交付。",
      "目标是在业务系统中承担接口设计、模块开发、AI 能力集成、联调排查、部署验证和持续优化工作。"
    ]
  },
  core: {
    kicker: "核心能力",
    title: "从需求到交付的工程闭环",
    body: [
      "能够拆解需求、设计接口、实现业务逻辑、处理数据链路、完成测试验证并参与部署上线。",
      "重视代码可维护性、接口稳定性、问题定位效率和团队协作质量。"
    ]
  },
  "skill-backend": {
    kicker: "Skill Tree",
    title: "综合开发能力",
    body: ["技能树按求职能力分级：编程语言、框架、数据库、中间件、AI / Agent、测试开发、Android 和工程化。每个分支下面是可继续扩展的具体技能节点。"]
  },
  "skill-language": {
    kicker: "Skill Branch",
    title: "编程语言",
    body: ["以 Java 和 Go 作为主要后端开发语言，覆盖业务系统开发、服务端接口实现和工程项目实践。"]
  },
  "skill-framework": {
    kicker: "Skill Branch",
    title: "框架",
    body: ["框架分支当前以 Spring Boot 为核心，可后续继续补充 Spring Cloud、Gin、Hertz 等真实熟悉内容。"]
  },
  "skill-database": {
    kicker: "Skill Branch",
    title: "数据库",
    body: ["数据库分支包含 MySQL 和 Redis。MySQL 负责结构化数据建模与查询，Redis 负责缓存、热点数据和性能优化场景。"]
  },
  "skill-middleware": {
    kicker: "Skill Branch",
    title: "中间件",
    body: ["中间件分支包含 Kafka、RabbitMQ、RocketMQ，体现异步解耦、消息流转、削峰填谷和系统扩展意识。"]
  },
  "skill-ai": {
    kicker: "Skill Branch",
    title: "AI / Agent",
    body: ["AI 能力分支包含 Spring AI Alibaba、LangChain4j 和 RAG，适合展示 Java 后端与智能体应用、知识库问答、模型能力接入的结合。"]
  },
  "skill-testdev": {
    kicker: "Skill Branch",
    title: "测试开发",
    body: ["测试开发分支体现自动化测试、测试平台、接口验证、结果采集和质量效率工具建设能力。"]
  },
  "skill-android": {
    kicker: "Skill Branch",
    title: "Android",
    body: ["Android 分支体现客户端开发、移动端接口联调、数据展示和移动端问题排查能力。"]
  },
  "skill-devops": {
    kicker: "Skill Branch",
    title: "工程化",
    body: ["工程化分支包含 Docker、K8s、Jenkins 和 Git，用于支撑部署、协作、构建流水线和交付效率。"]
  },
  "skill-go": {
    kicker: "Skill Node",
    title: "Go",
    body: ["具备 Go 服务端项目实践，了解工程结构、接口开发、模块拆分和轻量服务构建。"]
  },
  "skill-java": {
    kicker: "Skill Node",
    title: "Java",
    body: ["熟悉 Java 后端开发，能够结合 Spring 生态完成业务建模、接口实现和服务端工程开发。"]
  },
  "skill-mysql": {
    kicker: "Skill Node",
    title: "MySQL",
    body: ["关注表结构设计、索引意识、SQL 编写、数据一致性和常见查询性能问题。"]
  },
  "skill-redis": {
    kicker: "Skill Node",
    title: "Redis",
    body: ["理解缓存使用场景、热点数据、过期策略和后端服务中的缓存链路。"]
  },
  "skill-kafka": {
    kicker: "Skill Node",
    title: "Kafka",
    body: ["了解消息队列在异步解耦、削峰、事件流转和系统扩展中的作用。"]
  },
  "skill-rabbitmq": {
    kicker: "Skill Node",
    title: "RabbitMQ",
    body: ["了解 RabbitMQ 在异步任务、消息投递、业务解耦和可靠消费场景中的应用。"]
  },
  "skill-rocketmq": {
    kicker: "Skill Node",
    title: "RocketMQ",
    body: ["了解 RocketMQ 在高吞吐消息、顺序消息、事务消息和分布式业务流转中的使用场景。"]
  },
  "skill-springai": {
    kicker: "Skill Node",
    title: "Spring AI Alibaba",
    body: ["关注 Spring AI Alibaba 在 Java 生态中接入大模型、构建 AI 应用和整合企业业务能力的实践。"]
  },
  "skill-langchain4j": {
    kicker: "Skill Node",
    title: "LangChain4j",
    body: ["了解 LangChain4j 在 Java Agent、工具调用、提示词编排和模型能力封装中的使用方式。"]
  },
  "skill-rag": {
    kicker: "Skill Node",
    title: "RAG",
    body: ["理解 RAG 的基础链路：文档处理、向量检索、上下文增强、模型生成和答案质量优化。"]
  },
  "skill-autotest": {
    kicker: "Skill Node",
    title: "自动化测试",
    body: ["具备自动化测试意识，关注接口验证、回归测试、任务执行和测试结果反馈。"]
  },
  "skill-platform": {
    kicker: "Skill Node",
    title: "测评平台",
    body: ["具备测试平台或测评平台实践思路，关注任务调度、结果采集、报告展示和质量效率提升。"]
  },
  "skill-android-app": {
    kicker: "Skill Node",
    title: "Android 客户端开发",
    body: ["具备 Android 客户端开发经验，理解页面交互、接口请求、数据展示和移动端工程流程。"]
  },
  "skill-mobile-debug": {
    kicker: "Skill Node",
    title: "移动端联调",
    body: ["能够配合后端接口完成移动端联调，定位请求、数据展示、环境配置和端侧异常问题。"]
  },
  "skill-docker": {
    kicker: "Skill Node",
    title: "Docker",
    body: ["能够使用容器化方式整理运行环境，支持服务部署、联调和交付流程标准化。"]
  },
  "skill-k8s": {
    kicker: "Skill Node",
    title: "K8s",
    body: ["了解 Kubernetes 基础概念和云原生部署思路，适合继续深化服务治理与运维协作。"]
  },
  "skill-jenkins": {
    kicker: "Skill Node",
    title: "Jenkins",
    body: ["熟悉自动化构建、流水线触发和 CI/CD 流程中的基础实践。"]
  },
  "skill-spring": {
    kicker: "Skill Node",
    title: "Spring Boot",
    body: ["能够基于 Spring Boot 搭建后端服务，完成 Controller、Service、数据访问和配置管理。"]
  },
  "skill-git": {
    kicker: "Skill Node",
    title: "Git",
    body: ["熟悉分支协作、提交管理、代码合并和多人项目中的版本控制流程。"]
  },
  "exp-aia": {
    kicker: "Experience Timeline",
    title: "友邦保险 AIA / 后端开发实习",
    body: [
      "在世界五百强金融企业工程环境中参与后端开发实习，积累规范化研发流程、接口开发、联调协作和问题排查经验。",
      "可继续替换为真实时间、所在团队、业务模块、技术栈、具体产出和量化成果。"
    ]
  },
  "project-feed": {
    kicker: "Project Experience",
    title: "Go 语言实战项目 / feed_system",
    body: [
      "<strong>技术栈：</strong>Go、服务端工程、接口开发。",
      "<strong>核心亮点：</strong>体现 Go 项目结构、业务模块拆分、接口实现和后端工程实践。",
      "<strong>个人职责：</strong>负责服务端逻辑实现、接口组织、代码结构维护和项目沉淀。"
    ]
  },
  "project-test": {
    kicker: "Project Experience",
    title: "自动化测试平台 / test_automation",
    body: [
      "<strong>技术栈：</strong>自动化测试、平台工程、DevOps。",
      "<strong>核心亮点：</strong>围绕任务执行、结果管理、报告展示和流程自动化构建平台能力。",
      "<strong>个人职责：</strong>参与平台功能设计与实现，关注测试验证效率和工程交付闭环。"
    ]
  },
  "badge-api": {
    kicker: "Achievement Badge",
    title: "接口开发",
    body: ["能够根据业务需求拆分接口、定义请求响应、实现核心逻辑并完成联调验证。"]
  },
  "badge-db": {
    kicker: "Achievement Badge",
    title: "数据库设计",
    body: ["具备基础建模、表结构设计、索引意识和数据链路排查能力。"]
  },
  "badge-cache": {
    kicker: "Achievement Badge",
    title: "缓存优化",
    body: ["理解缓存命中、过期策略、热点数据和后端性能优化中的缓存使用方式。"]
  },
  "badge-test": {
    kicker: "Achievement Badge",
    title: "测试验证",
    body: ["重视功能验证、异常路径、接口联调和自动化测评平台带来的质量提升。"]
  },
  "badge-cicd": {
    kicker: "Achievement Badge",
    title: "CI/CD",
    body: ["熟悉自动化构建、部署流程和研发效率优化，能够配合完成工程链路落地。"]
  },
  "badge-debug": {
    kicker: "Achievement Badge",
    title: "问题排查",
    body: ["关注日志、链路、数据、环境和配置等常见问题来源，能够有条理地定位问题。"]
  }
};

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.classList.toggle("active");
  navLinks.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const typewriter = document.querySelector("#typewriter");
const phrases = [
  "Java / Spring Boot / 微服务",
  "Go / MySQL / Redis / Kafka",
  "Docker / K8s / Jenkins / Git",
  "自动化测评平台 & DevOps 实践"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  if (!typewriter) return;

  const currentPhrase = phrases[phraseIndex];
  typewriter.textContent = currentPhrase.slice(0, charIndex);

  if (prefersReducedMotion) {
    typewriter.textContent = phrases[0];
    return;
  }

  if (!isDeleting && charIndex < currentPhrase.length) {
    charIndex += 1;
    window.setTimeout(typeLoop, 72);
    return;
  }

  if (!isDeleting && charIndex === currentPhrase.length) {
    isDeleting = true;
    window.setTimeout(typeLoop, 1200);
    return;
  }

  if (isDeleting && charIndex > 0) {
    charIndex -= 1;
    window.setTimeout(typeLoop, 34);
    return;
  }

  isDeleting = false;
  phraseIndex = (phraseIndex + 1) % phrases.length;
  window.setTimeout(typeLoop, 260);
}

typeLoop();

const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

function renderBody(lines) {
  if (lines.length === 1) {
    return `<p>${lines[0]}</p>`;
  }

  return `<ul>${lines.map((line) => `<li>${line}</li>`).join("")}</ul>`;
}

function openModal(key) {
  const content = modalContent[key];
  if (!content) return;

  modalKicker.textContent = content.kicker;
  modalTitle.textContent = content.title;
  modalBody.innerHTML = renderBody(content.body);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".modal-trigger").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    openModal(trigger.dataset.modal);
  });

  trigger.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModal(trigger.dataset.modal);
    }
  });
});

document.querySelectorAll("[data-close-modal]").forEach((closeButton) => {
  closeButton.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});

const canUseParallax = !prefersReducedMotion && window.matchMedia("(pointer: fine)").matches;

if (canUseParallax) {
  const stage = document.querySelector(".world-stage");

  window.addEventListener("mousemove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 2;
    const y = (event.clientY / window.innerHeight - 0.5) * 2;
    document.documentElement.style.setProperty("--mouse-x", x.toFixed(3));
    document.documentElement.style.setProperty("--mouse-y", y.toFixed(3));

    if (stage) {
      stage.style.transform = `rotateY(${x * 5}deg) rotateX(${-y * 4}deg)`;
    }
  });

  document.querySelectorAll("[data-tilt-card]").forEach((card) => {
    card.addEventListener("mouseleave", () => {
      if (card.classList.contains("world-stage")) {
        card.style.transform = "";
      }
    });
  });
}

document.querySelector("#year").textContent = new Date().getFullYear();
