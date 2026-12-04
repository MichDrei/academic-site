# Windows 11 从零上线指南

> **不需要把 GitHub 账号、密码或 Token 交给任何人。**
> 下面的流程全部在你的电脑和 GitHub 网页上完成，我只需要在必要时帮你改配置。

## 0. 准备

安装两个工具（PowerShell 里执行，装完**重开一个 PowerShell 窗口**）：

```powershell
winget install --id Git.Git -e
winget install --id Hugo.Hugo.Extended -e
```

检查：

```powershell
git --version
hugo version    # 必须包含 "extended"
```

如果 `winget` 找不到 Hugo，去 <https://github.com/gohugoio/hugo/releases>
下载 `hugo_extended_0.171.0_windows-amd64.zip`，解压后把 `hugo.exe` 放到
`C:\Users\<你>\bin`，再把这个目录加入 PATH。

## 1. 解压并本地预览

把 `ZhangZhenyuan-Academic-Site.zip` 解压到一个**短路径**，例如：

```text
C:\Users\<你>\academic-site
```

PowerShell：

```powershell
cd C:\Users\<你>\academic-site
# 如果解压后多了一层目录：
# cd .\zhenyuan-academic-site

hugo server
```

浏览器打开 <http://localhost:1313>。按 `Ctrl+C` 停止。

先本地看一眼，确认头像、文字、CV 都正常，再推 GitHub。

## 2. 建 GitHub 仓库并推送

### 方式 A：网页 + Git（推荐，最直观）

1. 打开 <https://github.com/new>，新建仓库：
   - 名字：`academic-site`（或你喜欢的名字）
   - **不要**勾选 “Add a README file”
   - Public
2. 在 PowerShell 里：

```powershell
cd C:\Users\<你>\academic-site
git init -b main
git add .
git commit -m "Initial academic website"
git remote add origin https://github.com/<你的用户名>/academic-site.git
git push -u origin main
```

第一次 push 会弹出浏览器让你登录 GitHub；登录后 Windows 凭据管理器会记住，
以后不用再输密码。

### 方式 B：GitHub CLI（更省事）

```powershell
winget install --id GitHub.cli -e
gh auth login          # 选 GitHub.com → HTTPS → 浏览器登录
cd C:\Users\<你>\academic-site
git init -b main
git add .
git commit -m "Initial academic website"
gh repo create academic-site --public --source=. --remote=origin --push
```

## 3. 改 baseURL

打开 `config\_default\config.yaml`，把：

```yaml
baseURL: "https://YOUR-USERNAME.github.io/"
```

改成你的真实地址：

- 仓库名是 `academic-site`：
  `https://<你的用户名>.github.io/academic-site/`
- 仓库名是 `<你的用户名>.github.io`：
  `https://<你的用户名>.github.io/`

保存后重新 `hugo server` 检查，再：

```powershell
git add config/_default/config.yaml
git commit -m "Set site URL"
git push
```

> GitHub Actions 构建时会用 Pages 提供的真实地址覆盖 `baseURL`；
> 改这里主要是为了保证本地绝对链接正确。

## 4. 开启 GitHub Pages

1. 打开仓库 → **Settings** → **Pages**
2. **Build and deployment → Source** 选择 **GitHub Actions**
3. 回到 **Actions** 标签，等 `Deploy to GitHub Pages` 变成绿色
4. 打开 `https://<你的用户名>.github.io/academic-site/`

之后每次 `git push` 到 `main` 都会自动重新部署。

## 5. 以后更新内容

```powershell
cd C:\Users\<你>\academic-site

# 换 CV
copy C:\Users\<你>\Downloads\new-cv.pdf static\uploads\CV.pdf

# 换头像
copy C:\Users\<你>\Pictures\me.jpg static\uploads\avatar.jpg

git add .
git commit -m "Update CV and avatar"
git push
```

CV 页面和页脚的 “Last updated” 会自动变。原理：本地用 Hugo 的 `os.Stat`
读 PDF 修改时间；GitHub Actions 里因为 checkout 会重置时间，工作流改用
`git log` 读这个 PDF 最后一次提交的日期。

## 6. 常见问题

**`hugo` 不是内部或外部命令**
装完重开 PowerShell；或检查 `hugo.exe` 所在目录是否在 PATH。

**`hugo server` 报端口被占用**
```powershell
hugo server --port 1314
```

**部署后页面没有样式 / 链接跳到 404**
`baseURL` 不对，或者仓库不是从 `main` 分支发布。按第 3、4 步检查。

**push 时提示认证失败**
```powershell
git credential-manager github logout
git credential-manager github login
```
或重新执行 `gh auth login`。

**GitHub Actions 红了**
打开 Actions → 失败的 job，把报错发我。最常见的是 Hugo 版本或 Pages
没有切到 “GitHub Actions”。

## 7. 想让我帮你改配置？

不需要给我 GitHub 权限。你只要告诉我：

- GitHub 用户名和仓库名（用于 `baseURL`）
- 你的 Google Scholar / GitHub / ORCID / LinkedIn 链接
- 申请季（目前写的是 Fall 2027）

我可以把对应文件改好，你再 pull / 覆盖后 push。
