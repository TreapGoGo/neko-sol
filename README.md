# 🐱 Neko-Sol - AI猫娘养成游戏

基于 Solana 区块链和 AI 技术的二次元猫娘养成游戏 MVP 版本

## ✨ 已实现功能

### 核心功能
- ✅ **钱包连接**: 支持 Phantom 和 Solflare 钱包
- ✅ **Solana Devnet 集成**: 完整的区块链交互
- ✅ **好感度系统**: 基于 SPL Token 的链上好感度存储
- ✅ **实时余额查询**: 查看钱包 SOL 余额
- ✅ **Devnet 空投**: 获取测试 SOL
- ✅ **好感度等级系统**: 6 个等级从初识到至高羁绊

### 链上操作
1. 创建好感度 Token Mint（每个猫娘独立）
2. 铸造好感度 Token 到用户账户
3. 实时查询好感度分数
4. 所有交易可在 Solana Explorer 查看

## 🚀 快速开始

### 1. 前置要求

- Node.js 18+ 
- npm 或 yarn
- Phantom 或 Solflare 钱包浏览器扩展

### 2. 安装依赖

```bash
npm install
```

### 3. 启动开发服务器

```bash
npm run dev
```

### 4. 访问应用

打开浏览器访问: [http://localhost:3000](http://localhost:3000)

## 📖 使用指南

### 第一次使用

1. **安装钱包**
   - 安装 [Phantom](https://phantom.app/) 或 [Solflare](https://solflare.com/) 钱包扩展

2. **切换到 Devnet**
   - 在钱包设置中切换网络到 `Devnet`
   - Phantom: 设置 → 开发者设置 → 测试网络 → Devnet
   - Solflare: 设置 → 网络 → Devnet

3. **连接钱包**
   - 点击页面右上角的 "Select Wallet" 按钮
   - 选择你的钱包并授权连接

4. **获取测试 SOL**
   - 点击 "请求空投 (2 SOL)" 按钮
   - 等待几秒钟，余额会更新

5. **创建好感度 Token**
   - 点击 "创建好感度Token" 按钮
   - 等待交易确认（约 10-15 秒）
   - 创建成功后会显示 Token Mint 地址

6. **模拟对话增加好感度**
   - 点击 "模拟对话 (+5 好感度)" 按钮
   - 每次点击会增加 5 点好感度
   - 好感度进度条会实时更新

### 好感度等级系统

| 等级 | 图标 | 所需好感度 | 说明 |
|------|------|-----------|------|
| 初识 | 🤍 | 0-99 | 刚刚认识 |
| 青铜之心 | 🟤 | 100-499 | 开始熟悉 |
| 白银之心 | ⚪ | 500-1999 | 成为朋友 |
| 黄金之心 | 🟡 | 2000-4999 | 深厚友谊 |
| 铂金之心 | 💎 | 5000-9999 | 特殊关系 |
| 至高羁绊 | 💖 | 10000+ | 灵魂伴侣 |

## 🛠️ 技术架构

### 前端
- **Next.js 14**: React 框架，App Router
- **TypeScript**: 类型安全
- **TailwindCSS**: 样式框架

### 区块链
- **Solana Devnet**: 测试网络
- **@solana/web3.js**: Solana SDK
- **@solana/spl-token**: SPL Token 标准库
- **@solana/wallet-adapter**: 钱包集成

### 核心组件
```
app/
├── layout.tsx              # 根布局
├── page.tsx                # 主页面（钱包连接、链上操作）
├── providers/
│   └── WalletProvider.tsx  # 钱包 Provider
└── lib/
    └── solana-service.ts   # Solana 服务层
```

## 🔍 查看链上数据

所有交易和账户都可以在 Solana Explorer 查看：

- **交易浏览**: https://explorer.solana.com/?cluster=devnet
- **账户查询**: 点击页面中的链接可直接跳转

## ⚠️ 注意事项

1. **仅用于测试**: 这是 Devnet 版本，所有 Token 都没有真实价值
2. **钱包网络**: 确保钱包切换到 Devnet 网络
3. **空投限制**: Devnet 空投可能有频率限制，如果失败请稍后再试
4. **临时钱包**: MVP 版本使用临时生成的服务器钱包，生产环境需要持久化

## 🎯 下一步计划

### 待实现功能（按优先级）

1. **AI 对话集成**
   - [ ] 集成 Swarms Cloud API
   - [ ] 实现聊天界面
   - [ ] 自动计算对话 token 并转换为好感度

2. **猫娘人格系统**
   - [ ] 创建预设猫娘人格数据
   - [ ] 实现人格选择界面
   - [ ] 猫娘立绘和头像

3. **NFT 铸造**
   - [ ] 集成 Metaplex
   - [ ] 真实 NFT 铸造功能
   - [ ] NFT 元数据和图片上传

4. **增强功能**
   - [ ] 会话历史持久化
   - [ ] 多个猫娘管理
   - [ ] 好感度排行榜
   - [ ] 移动端适配

## 🐛 故障排除

### 钱包无法连接
- 确保已安装钱包扩展
- 刷新页面重试
- 检查钱包是否解锁

### 空投失败
- Devnet 可能临时不可用，稍后再试
- 尝试使用 [Solana 水龙头](https://faucet.solana.com/)

### 交易失败
- 检查钱包余额是否足够（需要 ~0.01 SOL 用于交易费）
- 确认钱包在 Devnet 网络
- 查看浏览器控制台的详细错误信息

### 页面报错
- 清除浏览器缓存
- 删除 `.next` 文件夹并重新运行 `npm run dev`

## 📚 相关资源

- [Solana 官方文档](https://docs.solana.com/)
- [SPL Token 文档](https://spl.solana.com/token)
- [Phantom 钱包](https://phantom.app/)
- [Solflare 钱包](https://solflare.com/)
- [Solana Explorer (Devnet)](https://explorer.solana.com/?cluster=devnet)

## 📝 开发日志

详细的开发进度和技术决策请查看 [PRODUCT_SPEC.md](./PRODUCT_SPEC.md)

## 📄 许可证

MIT License

---

**🎉 享受与你的猫娘互动吧！喵~ 🐱**

