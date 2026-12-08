---
title: "DirectXa Hand"
subtitle: "A high-DoF, fully-actuated, whole-hand 3D force-sensitive dexterous hand for embodied AI"
subtitle_zh: "面向具身智能的高自由度全驱全域三维力敏灵巧手"
date: 2026-08-01
weight: 10
summary: >-
  A four-finger, 16-DoF direct-drive hand with whole-hand 3D force sensing,
  built from task-driven optimization into a compact research platform.
tags: ["Hardware", "Simulation", "Embedded"]
status: "Ongoing"
role: "Project lead · mechanical & electrical integration"
cover: "images/projects/directxa-hand/01-render.webp"
cover_alt: "Render of the DirectXa Hand with four fingers, an opposed thumb and a direct-drive palm"
cover_caption: "Fig. 1. Render of the DirectXa Hand."
cover_caption_zh: "图 1. 灵巧手渲染图。"
bilingual: true
links:
  - name: "ICCA 2026 paper"
    url: "/publications/icca-2026/"
  - name: "Patent (CN 202610300934.X)"
    url: ""
featured: true
---

{{% lang-zh %}}
**项目负责人（Project Lead）：** 张振源  
**核心成员：** 王彦一、梁桂瑜、林湘怡、吕京科、张恩瑞  
**指导老师：** 李强

## 一、项目背景

灵巧手是具身智能实现精细物理交互的核心末端执行器。针对常规机械手在关节独立控制精度与多维力感知上的不足，本项目依托高校实验室开展正向研发，研制了一款四指 16 自由度全驱动仿生灵巧手平台——DirectXa Hand。

通过构型协同优化，实现了各关节的高响应独立控制并消除了传统传动滞后；设计了低成本、易维护的微磁-弹性体柔性触觉方案以获取三维接触力；同时结合关节动力学特性构建了高保真仿真环境，支撑算法开发与虚实迁移（Sim2Real）。本项目旨在为具身精细操作提供高确定性、易维护的物理验证载体，并探索科研原型向规范化产品转化的工程落地路径。

## 二、核心研究内容

### 1. 任务驱动的四指 16 自由度全驱动构型优化

采用 16 个独立关节模组直接驱动，彻底消除传统绳驱架构的传动间隙与迟滞；结合操作任务权重、运动学指标与微型电机物理约束开展协同优化，在紧凑的仿生指掌空间内兼顾任务适应性与运动学性能。

### 2. 实用耐磨的微磁弹性三维力触觉感知

借鉴 ReSkin 理念，采用内嵌微型磁体的硅胶软壳配合指骨内置霍尔传感阵列，实时解算接触面的三维力矢量。敏感电路内置于结构件中以实现抗冲击保护，外层硅胶表皮支持低成本快速更换，高度契合高频物理交互与测试需求。

### 3. 关节动力学建模与虚实映射仿真

针对微型关节模组的通讯延迟、非线性摩擦等物理特性进行系统辨识与建模，构建高保真数字孪生仿真环境，提前暴露并优化控制瓶颈，缩小算法从仿真到真机（Sim2Real）的迁移鸿沟。

## 三、研发历程与工程迭代

### 1. 缘起与核心部件选型

在早期基于开源 LEAP Hand 改版的研发中，受限于舵机尺寸，整手装配后体积过于庞大，难以胜任真实场景下的精细操作。我们决心跳出“科研玩具”的局限，延续直驱技术路线打造一款真正具备实用价值的灵巧手。

面对微型直驱驱动器在“性能、体积与散热”之间的“不可能三角”，团队经过广泛调研与测试，最终选用了星际机器人公司（Stella Robot）研发的微型一体化关节模组。该模组在满足输出力矩要求的同时，将体积压缩至仿人手可集成的极限尺寸内，且实现了驱控一体，大幅降低了系统集成的复杂度。

### 2. 跨学科协同与整机重构（2025.12–2026.11）

项目历时约一年，最初作为我的本科毕业设计课题启动。在设计流程上，我们首先基于团队发表于 [ICCA 2026](../../publications/icca-2026/) 的优化方法（2023 级本科生<a href="https://wyy-derrick.github.io/" target="_blank" rel="noopener">王彦一</a>为第一作者，本人为第二作者），求解出最大化对指包络空间的灵巧手几何参数；随后由工业设计师梁桂瑜（2022 级毕业生，我的舍友，现就职于大寰机器人）基于该参数完成仿生外观造型；我则主导了整手的内部机电堆叠与工程化落地，涵盖外壳拆件、电机空间布置、结构件设计、电气系统与走线规划及装配工艺设计。

- **初版验证：** 2026 年 5 月，我完成了初版样机的装配并顺利完成本科毕业论文，但初版在结构紧凑度与工程细节上仍存在明显不足。
- **深度重构：** 2026 年 7 月至 11 月，我对初版的内部堆叠方案进行了推倒重来式的系统性重构，彻底理顺了机械干涉、走线冗余与装配公差等问题。
- **产品级样机诞生：** 11 月初，经过多轮迭代，采用 CNC 精密加工铝合金、金属 3D 打印核心结构件及高强度工程材料外壳的第一代完整样机正式装配下线。整机结构紧凑扎实，已具备成熟工业产品的雏形。

{{< project-figrow cols="2" caption="图 2. 初版样机。" alt="DirectXa Hand 初版样机" src1="images/projects/directxa-hand/02-first-prototype-1.webp" src2="images/projects/directxa-hand/02-first-prototype-2.webp" >}}

{{< project-figrow cols="3" caption="图 3. 新版样机装配中。" alt="DirectXa Hand 新版样机装配过程" src1="images/projects/directxa-hand/03-rebuild-1.webp" src2="images/projects/directxa-hand/03-rebuild-2.webp" src3="images/projects/directxa-hand/03-rebuild-3.webp" >}}

### 3. 系统集成与高交会亮相（2026.11）

9 月确定参展中国国际高新技术成果交易会（高交会）后，团队进入紧锣密鼓的系统联调阶段。我将 DirectXa Hand 集成至实验室的越疆（DOBOT）ATOM-W 轮式双臂机器人平台，在约两周内完成了全链路调试：林湘怡（2025 级本科生）主导了灵巧手单机底层调试（我协助完成），我负责机器人本体的硬件与电气集成，张恩瑞（2024 级本科生）完成了双臂联调及 VR 遥操作系统的开发。

在 11 月 26 日至 28 日的高交会深圳技术大学展厅中，该系统顺利完成了全程动态作业演示，吸引了大量行业观众与媒体的驻足交流，显著提升了实验室科研成果的曝光度。此外，我还作为学校学生成果转化项目代表，在学校创业园向李泽湘教授汇报并展示了我们的灵巧手研发进展。

{{< project-figure src="images/projects/directxa-hand/04-testing.webp" alt="DirectXa Hand 样机测试" caption="图 4. 样机测试中。" >}}

{{< project-figure src="images/projects/directxa-hand/05-ready.webp" alt="准备出征高交会的两台 DirectXa Hand 样机" caption="图 5. 准备就绪，出征高交会。" >}}

{{< project-figrow cols="2" caption="图 6. 左：我们的展位；右：我正佩戴 VR 设备进行臂手遥操作展示。" alt="高交会 SZTU 展位与 VR 遥操作演示" src1="images/projects/directxa-hand/06-booth.webp" src2="images/projects/directxa-hand/06-teleoperation.webp" >}}

{{< project-figure src="images/projects/directxa-hand/07-team-booth.webp" alt="团队在高交会展位前合影" caption="图 7. 团队在展位前合影。" >}}

{{< project-figure class="project-figure--portrait" src="images/projects/directxa-hand/08-team-sztu.webp" alt="团队在深圳技术大学展厅前合影" caption="图 8. 团队在深圳技术大学展厅前合影。" >}}

{{< project-figure src="images/projects/directxa-hand/09-li-zexiang.webp" alt="向李泽湘教授介绍 DirectXa Hand" caption="图 9. 我向李泽湘教授介绍灵巧手。" >}}

## 四、未来展望

当前展示的样机为无触觉版本。我们的终极目标是赋予其全手覆盖的高精度三维触觉感知能力，并推动其在工业非标装配、物流分拣以及家庭衣物整理、环境清洁等真实场景中落地，最终打通“几何参数优化 — 本体硬件研发 — 具身场景应用”的全栈闭环。

下一阶段，实验室硕士研究生吕京科将主导三维触觉传感系统的整手集成。依托现有技术积累，团队计划在 2027 年冲击 IEEE RA-L、IEEE/ASME T-MECH、IROS 等机器人领域顶级期刊与会议（预计产出 1–3 篇高水平论文，我将继续作为项目负责人及核心作者推进），并同步开展商业化落地的初步探索。

欢迎持续关注，见证实验室在具身灵巧操作领域的更多突破。
{{% /lang-zh %}}

{{% lang-en %}}
**Project Lead:** Zhenyuan Zhang  
**Core members:** Yanyi Wang, Guiyu Liang, Xiangyi Lin, Jingke Lyu, Enrui Zhang  
**Advisor:** Prof. Qiang Li

## 1. Project background

Dexterous hands are the core end-effectors for fine physical interaction in embodied AI. To address the limited independent joint-control precision and multidimensional force sensing of conventional robotic hands, this project developed a four-finger, 16-DoF, fully actuated bio-inspired dexterous hand platform—DirectXa Hand—through original research in a university laboratory.

Through co-optimization of the mechanism, every joint achieves highly responsive independent control while the transmission lag of conventional tendon-driven architectures is eliminated. A low-cost, easy-to-maintain micro-magnetic elastomer tactile design acquires three-dimensional contact forces. A high-fidelity simulation environment built around joint dynamics supports algorithm development and sim-to-real transfer. The project aims to provide a highly deterministic, easy-to-maintain physical validation platform for fine embodied manipulation, and to explore an engineering path from research prototype to standardized product.

## 2. Core research

### 2.1 Task-driven four-finger, 16-DoF fully actuated configuration optimization

Sixteen independent joint modules drive the hand directly, eliminating the transmission clearance and hysteresis of conventional tendon-driven architectures. Task weights, kinematic metrics and micro-motor constraints are optimized jointly so that task adaptability and kinematic performance are balanced within a compact bio-inspired finger-and-palm envelope.

### 2.2 Practical, wear-resistant micro-magnetic 3D force sensing

Inspired by ReSkin, a silicone skin with embedded micro-magnets works with a Hall-sensor array inside each phalanx to resolve the three-dimensional contact-force vector in real time. The sensitive electronics sit inside the structural parts for impact protection, while the outer silicone skin can be replaced quickly and at low cost—an important property for high-frequency physical interaction and testing.

### 2.3 Joint dynamics and sim-to-real mapping

We identify and model the communication delay, nonlinear friction and other physical characteristics of the micro joint modules, and build a high-fidelity digital-twin simulation environment. This exposes and helps optimize control bottlenecks before hardware testing and narrows the sim-to-real gap.

## 3. Development and engineering iterations

### 3.1 Origins and core component selection

Our early work modified an open-source LEAP Hand, but the servos were too large: the assembled hand was bulky and could not perform fine manipulation in realistic scenarios. We decided to move beyond a “research toy” and continue the direct-drive route to build a genuinely practical dexterous hand.

Micro direct-drive actuators present an “impossible triangle” of performance, size and heat dissipation. After extensive surveying and testing, the team selected the micro integrated joint module developed by Stella Robot. It meets the torque requirement, compresses the volume to the limit for integration in a human-scale hand, and integrates the drive and control electronics, greatly reducing system-integration complexity.

### 3.2 Cross-disciplinary collaboration and full-hand reconstruction (Dec 2025–Nov 2026)

The project lasted about one year and began as my undergraduate thesis. In the design flow, we first used the optimization method published by the team at [ICCA 2026](../../publications/icca-2026/) (<a href="https://wyy-derrick.github.io/" target="_blank" rel="noopener">Yanyi Wang</a>, undergraduate class of 2023, is first author; I am second author) to solve for the hand geometry that maximizes the opposed-finger envelope space. Industrial designer Guiyu Liang (class of 2022, my roommate, now at DH Robotics) then completed the bio-inspired exterior based on those parameters. I led the internal electromechanical stacking and engineering implementation, including shell splitting, motor placement, structural-part design, the electrical system and cable routing, and assembly-process design.

- **First prototype:** In May 2026 I assembled the first prototype and completed my undergraduate thesis. The prototype still fell short in compactness and engineering detail.
- **Deep rebuild:** From July to November 2026 I systematically rebuilt the internal stacking, resolving mechanical interference, cable redundancy and assembly tolerances.
- **Product-grade prototype:** In early November, after several iterations, the first complete prototype came off the assembly bench, combining CNC-machined aluminum, metal-3D-printed core structures and high-strength engineering-plastic shells. Compact and robust, it already resembles a mature industrial product.

{{< project-figrow cols="2" caption="Fig. 2. First prototype." alt="DirectXa Hand first prototype" src1="images/projects/directxa-hand/02-first-prototype-1.webp" src2="images/projects/directxa-hand/02-first-prototype-2.webp" >}}

{{< project-figrow cols="3" caption="Fig. 3. Rebuilding the new prototype." alt="DirectXa Hand new prototype assembly" src1="images/projects/directxa-hand/03-rebuild-1.webp" src2="images/projects/directxa-hand/03-rebuild-2.webp" src3="images/projects/directxa-hand/03-rebuild-3.webp" >}}

### 3.3 System integration and the China Hi-Tech Fair (Nov 2026)

After confirming our participation in the China Hi-Tech Fair (CHTF) in September, the team entered an intensive system-integration phase. I integrated DirectXa Hand onto the lab's DOBOT ATOM-W wheeled dual-arm mobile manipulator and completed the full pipeline in about two weeks. Xiangyi Lin (undergraduate class of 2025) led low-level debugging of the hand with my support; I was responsible for the robot's hardware and electrical integration; and Enrui Zhang (undergraduate class of 2024) completed the dual-arm integration and the VR teleoperation system.

At the SZTU pavilion during CHTF, 26–28 November, the system ran continuous dynamic demonstrations that attracted industry visitors and media, significantly increasing the visibility of the lab's work. I also represented the university's student technology-transfer projects at the campus innovation park, where I reported our dexterous-hand progress to Prof. Li Zexiang and demonstrated the hand.

{{< project-figure src="images/projects/directxa-hand/04-testing.webp" alt="DirectXa Hand prototype testing" caption="Fig. 4. Prototype testing." >}}

{{< project-figure src="images/projects/directxa-hand/05-ready.webp" alt="Two DirectXa Hand prototypes ready for CHTF" caption="Fig. 5. Ready for CHTF." >}}

{{< project-figrow cols="2" caption="Fig. 6. Left: our booth; right: VR bimanual teleoperation demo." alt="SZTU booth and VR teleoperation at CHTF" src1="images/projects/directxa-hand/06-booth.webp" src2="images/projects/directxa-hand/06-teleoperation.webp" >}}

{{< project-figure src="images/projects/directxa-hand/07-team-booth.webp" alt="Team at the DirectXa Hand booth" caption="Fig. 7. Team at the booth." >}}

{{< project-figure class="project-figure--portrait" src="images/projects/directxa-hand/08-team-sztu.webp" alt="Team at the SZTU pavilion" caption="Fig. 8. Team at the SZTU pavilion." >}}

{{< project-figure src="images/projects/directxa-hand/09-li-zexiang.webp" alt="Presenting DirectXa Hand to Prof. Li Zexiang" caption="Fig. 9. Presenting the hand to Prof. Li Zexiang." >}}

## 4. Outlook

The current prototype is the non-tactile version. Our ultimate goal is to give it full-hand, high-precision 3D tactile sensing and deploy it in industrial non-standard assembly, logistics sorting, home laundry and cleaning, closing the full stack from geometry optimization to hardware development to embodied applications.

Next, Jingke Lyu, a master's student in the lab, will lead the full-hand integration of the 3D tactile sensing system. Building on the current work, the team plans to target top robotics journals and conferences—IEEE RA-L, IEEE/ASME T-MECH and IROS—in 2027 (1–3 papers; I will continue as project lead and core author), while exploring early steps toward commercialization.

More updates from the lab's embodied dexterous-manipulation work are coming soon.
{{% /lang-en %}}
