# Steam × PS Plus 会免游戏显示

**psplus-steam-overlay** 是一款浏览器用户脚本（Userscript，支持 Tampermonkey、脚本猫、Violentmonkey 等），能帮助你在浏览 **Steam** 商店时，以贴合 Steam 原生视觉的方式发现游戏在 **PS Plus** 各档位的状态（1 档会免 / 2·3 档入库），并提供当期动态速览与临期倒计时提醒。

![Steam × PS Plus 介绍图](./assets/intro.png)

---

## 功能特性

* **Steam 原生风详情页展示**：
  * **右上信息栏一行概览**：在简介下方插入极简 `PS Plus:` 行，动态对齐 Steam 原生「最近评测 / 发行日期 / 开发者」列宽，点击可平滑定位并高亮完整状态卡片。
  * **右侧栏完整状态卡片**：仿 Steam 原生 `.block` 卡片置于右侧栏顶部（`/sub/` 与 `/bundle/` 页面自动回退至购买区上方），完整保留多重记录（跨档位、PS4/PS5 版本、多次进出库），每条均可直达对应 PlayStation Store 页面。
* **顶部当期动态速览**：在 Steam 顶部右侧操作栏新增 `PS Plus` 下拉面板，全站任意页面一键查看 **1档 领取中 / 即将会免** 与 **2·3档 即将入库 / 即将出库**；自动拉取并本地缓存 Steam 封面与中文名，支持进 Steam 详情页或直达 PS Store 领取。
* **临期倒计时与分层提醒**：针对 `1档 领取中` 与 `2/3档 即将出库` 自动计算剩余天数：
  * **常规（> 7 天）**：日期旁附柔和倒计时（如 `剩 16 天`）。
  * **临期预警（4 ~ 7 天）**：切换为琥珀橙警示色。
  * **紧急倒计时（0 ~ 3 天）**：升级为红橙高亮 + 右上角入口倒计时标签与轻量脉冲提醒；点开面板查看后自动静默，进入最后 1 天或出现新一轮临期批次时自动复提醒。
* **全页面无遮挡适配**：支持 Steam 商店首页、搜索结果、搜索下拉联想、捆绑包、集合包、愿望单、购物车与站外内嵌挂件。列表行改为平台图标旁的行内徽标，不遮挡缩略图与 Steam 原生旗标；纯图卡片、愿望单与购物车锚定封面左下角，多记录堆叠显示且支持悬停查看全部明细。
* **缓存秒开与后台同步**：首次访问自动拉取数据到本地，后续访问优先使用本地缓存即时渲染，后台静默检查仓库更新（带超时回退）；顶部动态面板底部显示数据更新时间并提供「刷新数据」一键原地强制刷新入口。
* **数据来源**：由 GitHub Actions 定时检查飞书多维表格更新。Steam AppID 匹配优先级为：人工校对表 `data/data.csv` > 缓存 > [ludoteca.dev](https://ludoteca.dev) 跨平台等价表（按 PS 产品码 / 名称精确匹配，并用 Steam 商店名交叉验证）> Steam 名称搜索（按名称相似度接受，DLC/资料片只要名字对得上也算匹配）。

### 状态色阶说明

| 视觉色系 | 对应状态 | 说明 |
| :--- | :--- | :--- |
| **PS 蓝** | `1档 会免领取中` / `2·3档 在库` | 当前可领或可玩（> 7 天） |
| **青蓝** | `1档 即将会免` / `2·3档 即将入库` | 已官宣即将加入 |
| **琥珀橙** | `即将出库` / 临期 `4 ~ 7 天` | 提醒抓紧游玩或领取 |
| **红橙 + 脉冲** | 截止 / 出库 `0 ~ 3 天` | 最后冲刺提醒（查看后静默，末日复提醒） |
| **暗灰蓝** | `1档 会免过` / `2·3档 已出库` | 历史记录降噪显示，不干扰浏览 |

---

## 快速开始

1. 浏览器安装用户脚本管理器（任选其一即可）。
    * **Tampermonkey**：[Chrome](https://chrome.google.com/webstore/detail/dhdgffkkebhmkfjojejmpbldmpobfkfo) / [Edge](https://microsoftedge.microsoft.com/addons/detail/iikmkjmpaadaobahmlepeloendndfphd) / [Firefox](https://addons.mozilla.org/zh-CN/firefox/addon/tampermonkey/)
    * **脚本猫 (ScriptCat)**：[官网安装](https://docs.scriptcat.org/)
2. 安装脚本
    * [Github Raw](https://raw.githubusercontent.com/oXnMe/psplus-steam-overlay/main/userscript/steam-psplus.user.js)（数据更新走 GitHub Raw）
    * [Greasy Fork](https://greasyfork.org/zh-CN/scripts/588437)（数据更新走 jsDelivr CDN）
    * [脚本猫 (ScriptCat)](https://scriptcat.org/zh-CN/script-show-page/9745)（数据更新走 jsDelivr CDN）

---

## 更多

飞书多维表格由[斯凯范特西](https://space.bilibili.com/1386040715)大佬整理

大佬 B 站：[https://space.bilibili.com/1386040715](https://space.bilibili.com/1386040715)

跨平台 ID 匹配数据来自 [ludoteca.dev](https://ludoteca.dev)（Open Database License, ODbL 1.0）。

如有显示问题、数据错误或其他 Bug，请提 [Issue](https://github.com/oXnMe/psplus-steam-overlay/issues)。
