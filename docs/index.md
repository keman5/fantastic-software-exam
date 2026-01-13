---
layout: home
title: 软考笔记
titleTemplate: 软件设计师中级软考笔记
description: 软考中级软件设计师完整学习指南。系统掌握17个核心章节，涵盖计算机基础、软件工程、面向对象、算法数据结构等所有考试知识点。

hero:
  name: 软考笔记
  text: 软件设计师中级
  tagline: 系统学习 · 高效备考 · 顺利通过软考
  actions:
    - theme: brand
      text: 开始学习
      link: /software-designer/
    - theme: alt
      text: 基础理论
      link: /software-designer/01-computer-architecture/
    - theme: alt
      text: 算法数据结构
      link: /software-designer/13-data-structure/

features:
  - icon:
      src: /icons/rocket.svg
    title: 17个核心章节
    details: 完整覆盖软考大纲，从计算机基础到高级应用，系统性学习
    link: /software-designer/
    linkText: 查看课程
  - icon:
      src: /icons/globe.svg
    title: 248课时内容
    details: 深度讲解每个知识点，理论与实践相结合，考试重点突出
    link: /software-designer/01-computer-architecture/
    linkText: 开始学习
  - icon:
      src: /icons/heart.svg
    title: 完全免费开源
    details: 所有学习资料完全免费，持续更新，欢迎贡献改进
    link: https://github.com/keman5/fantastic-software-exam
    linkText: GitHub 仓库
  - icon:
      src: /icons/code.svg
    title: 实战导向
    details: 不只是理论讲解，每章都有实例分析和练习题，学以致用
  - icon:
      src: /icons/files.svg
    title: 考试技巧
    details: 针对软考特点，提供解题技巧和应试策略，提高通过率
    link: /software-designer/09-data-flow-diagram/
    linkText: 解题技巧
  - icon:
      src: /icons/wrench.svg
    title: 知识体系完整
    details: 从基础理论到实际应用，构建完整的软件设计师知识体系
    link: /software-designer/
    linkText: 知识体系
---

## 选择你的学习路线

<div class="learning-paths">
  <a href="/software-designer/01-computer-architecture/" class="path-card">
    <span class="path-icon">�️</span>
    <h3>基础理论篇</h3>
    <p class="path-duration">约 107 课时</p>
    <p class="path-desc">计算机组成、操作系统、数据库、网络、信息安全基础知识</p>
    <span class="path-cta">开始学习 →</span>
  </a>
  <a href="/software-designer/07-system-development/" class="path-card">
    <span class="path-icon">⚙️</span>
    <h3>软件工程篇</h3>
    <p class="path-duration">约 40 课时</p>
    <p class="path-desc">系统开发、项目管理、数据流图等软件工程核心内容</p>
    <span class="path-cta">开始学习 →</span>
  </a>
  <a href="/software-designer/10-object-oriented/" class="path-card">
    <span class="path-icon">🎯</span>
    <h3>面向对象篇</h3>
    <p class="path-duration">约 36 课时</p>
    <p class="path-desc">面向对象技术、UML建模、程序设计等现代开发方法</p>
    <span class="path-cta">开始学习 →</span>
  </a>
  <a href="/software-designer/13-data-structure/" class="path-card">
    <span class="path-icon">🧮</span>
    <h3>算法数据结构篇</h3>
    <p class="path-duration">约 42 课时</p>
    <p class="path-desc">数据结构、算法基础、算法应用等核心编程能力</p>
    <span class="path-cta">开始学习 →</span>
  </a>
</div>

## 课程统计

<div class="stats-grid">
  <div class="stat-item">
    <span class="stat-number">{{ (stats.wordCount / 10000).toFixed(1) }}万</span>
    <span class="stat-label">教程字数</span>
    <span class="stat-desc">深度详解，干货满满</span>
  </div>
  <div class="stat-item">
    <span class="stat-number">{{ stats.notesCount }}</span>
    <span class="stat-label">学霸笔记</span>
    <span class="stat-desc">每节课精华，一图搞定</span>
  </div>
  <div class="stat-item">
    <span class="stat-number">17</span>
    <span class="stat-label">核心章节</span>
    <span class="stat-desc">完整覆盖考试大纲</span>
  </div>
  <div class="stat-item">
    <span class="stat-number">248</span>
    <span class="stat-label">总课时数</span>
    <span class="stat-desc">系统深入学习</span>
  </div>
  <div class="stat-item">
    <span class="stat-number">5</span>
    <span class="stat-label">知识模块</span>
    <span class="stat-desc">理论到实践全覆盖</span>
  </div>
</div>

<script setup>
import stats from './data/stats.json'
</script>

## 学习收获

完成本课程学习，你将获得：

- **扎实的理论基础**：掌握计算机科学核心理论知识
- **实践应用能力**：能够进行系统分析和软件设计
- **考试应试技巧**：熟练掌握各类题型的解题方法
- **职业发展助力**：具备中级软件设计师专业能力
- **完整知识体系**：构建系统性的软件开发知识框架

## 准备好了吗

<div class="final-cta">
  <p class="cta-highlight">以上内容全部免费</p>
  <p class="cta-subtitle">只需要持续学习时间</p>
  <a href="/software-designer/" class="cta-button">立即开始学习</a>
</div>
