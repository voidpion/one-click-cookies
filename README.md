# One Click Cookies

一键复制当前网站所有 Cookie 的 Chrome 浏览器扩展。

## 功能

- **一键复制** — 点击工具栏图标，即可将当前网站的所有 Cookie 复制到剪贴板
- **标准格式** — Cookie 以 `name=value; name2=value2` 格式输出，可直接用于 HTTP 请求头、curl 命令等场景
- **数量提示** — 复制成功后，图标上会短暂显示蓝色角标，展示已复制的 Cookie 数量
- **无需配置** — 没有弹窗、没有设置页，点击即用

## 在开发者模式下安装使用

1. 克隆或下载本项目到本地：

   ```bash
   git clone https://github.com/user/one-click-cookies.git
   ```

2. 打开 Chrome 浏览器，在地址栏输入 `chrome://extensions/` 并回车

3. 打开右上角的 **开发者模式** 开关

4. 点击左上角 **加载已解压的扩展程序** 按钮

5. 选择本项目所在的文件夹（包含 `manifest.json` 的目录）

6. 扩展安装完成后，工具栏会出现 One Click Cookies 图标。访问任意网站，点击图标即可复制该网站的所有 Cookie

## 使用场景

- 调试接口时快速获取 Cookie，粘贴到 Postman / curl / fetch 等工具中
- 在多个浏览器或环境间同步登录状态
- 分析网站的 Cookie 组成
