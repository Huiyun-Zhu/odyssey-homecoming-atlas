# Odyssey Homecoming Atlas

这是整个项目的信息，我们写在了overleaf 链接 https://www.overleaf.com/project/68476146749967b7fd1d8c7f  主要是分析奥德赛，这7位英雄的返乡之路，我们目前需要建一个网站，特洛伊归航项目｜互动地图与报告需求

1. 网站要呈现什么？

我们希望做一个可以点击和切换的互动地图，展示不同英雄从特洛伊归航的路线，以及同一段叙事在不同解释下会如何改变地图。用户既可以沿着某位英雄的航程看下去，也可以点开某个地点，查看它为什么会被标在这里。

英雄名单需要先统一。项目说明点名了 6 位英雄，目前 Overleaf 报告加上 Philoctetes 后有 7 位。 网站最终收录哪些英雄，需要和报告采用同一份名单。

2. 地图怎么交互？

顶部切换英雄，侧边栏切换假设。 选中英雄后，默认展示一条主路线。侧栏列出该英雄的其他路线方案和地点假设，用户可以按需切换。

主视图聚焦地中海，保留缩放和拖动。 如果一个假设把地点放到地中海之外，切换时自动调整地图视野。总览可以展示所有英雄的路线，进入单个英雄后则只显示相关地点，避免标记堆在一起。

点开地点就能看证据。 信息卡先展示古典原文的相关段落及出处，再展示该地点的候选位置、提出者和依据，例如学术论文的引文、考古发现、地理条件或当地文化传统。也应说明证据能支持到哪一步。

同一站有多个候选地点时，用同一个叙事节点关联。 比如奥德修斯的一处停靠地被不同学者放在相距很远的岛屿，可以先点击这一站，再从侧栏切换候选位置，让地图跳到对应地点。也可以提供一个「比较候选地点」选项，同时显示几个点。

完整路线与单点假设分开显示。 有些学者重建了整条航线，可以作为一套路线切换。有些研究只讨论某个地点，就把它挂在该站下面，显示为候选点。原文点名的地点、推测地点和推断航段，用不同的点型或线型标明。

3. 网站和报告怎么分工？

核心工作是 Mapping。 先整理各英雄的地点、坐标、原文、假设和证据，再用同一份资料同时推进网站和报告。网站负责让用户探索和比较，报告负责解释我们如何选点、构建路线、比较距离与航行时间，以及结论有哪些限制。网站完成后，可以选几张关键交互截图放进报告。

代码和地图数据统一放在 GitHub。报告在 Overleaf 协作，可以先发一份章节模板，让大家按同一结构写：

原文与归航概况 → 已知地点 → 候选位置与证据 → 路线和距离比较 → 结论与局限。

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://odyssey-homecoming-atlas.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/12002311-e8a6-4f61-b3a7-8a77ad261f7f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
