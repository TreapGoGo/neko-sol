'use client';

import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useEffect, useState } from 'react';
import { Keypair, PublicKey } from '@solana/web3.js';
import { solanaService } from './lib/solana-service';

export default function Home() {
  const { publicKey, signTransaction } = useWallet();
  const { connection } = useConnection();
  const [balance, setBalance] = useState<number | null>(null);
  const [affectionMint, setAffectionMint] = useState<string | null>(null);
  const [affectionScore, setAffectionScore] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string>('');

  // 获取余额
  useEffect(() => {
    if (publicKey) {
      updateBalance();
    }
  }, [publicKey]);

  const updateBalance = async () => {
    if (!publicKey) return;
    try {
      const bal = await solanaService.getBalance(publicKey);
      setBalance(bal);
    } catch (error) {
      console.error('Error getting balance:', error);
    }
  };

  // 请求空投
  const handleAirdrop = async () => {
    if (!publicKey) return;
    setLoading(true);
    setStatus('请求空投中...');
    try {
      const signature = await solanaService.requestAirdrop(publicKey, 2);
      setStatus(`空投成功！交易签名: ${signature.slice(0, 20)}...`);
      await updateBalance();
    } catch (error: any) {
      setStatus(`空投失败: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // 创建好感度 Token
  const handleCreateAffectionToken = async () => {
    if (!publicKey) return;
    setLoading(true);
    setStatus('创建好感度Token中...');
    
    try {
      // 创建临时的 payer（实际生产环境应该使用服务器端钱包）
      const payer = Keypair.generate();
      
      // 先给 payer 空投一些 SOL
      setStatus('为服务器钱包充值...');
      await solanaService.requestAirdrop(payer.publicKey, 2);
      await new Promise(resolve => setTimeout(resolve, 2000)); // 等待确认
      
      // 创建 Token Mint
      setStatus('创建好感度Token Mint...');
      const mint = await solanaService.createAffectionToken(payer);
      setAffectionMint(mint.toBase58());
      
      // 为用户铸造初始好感度
      setStatus('铸造初始好感度...');
      await solanaService.mintAffectionTokens(payer, mint, publicKey, 10);
      
      setStatus(`好感度Token创建成功！Mint地址: ${mint.toBase58().slice(0, 20)}...`);
      
      // 更新好感度分数
      await updateAffectionScore(mint);
    } catch (error: any) {
      setStatus(`创建失败: ${error.message}`);
      console.error('Error creating affection token:', error);
    } finally {
      setLoading(false);
    }
  };

  // 增加好感度（模拟对话）
  const handleIncreaseAffection = async () => {
    if (!publicKey || !affectionMint) {
      setStatus('请先创建好感度Token！');
      return;
    }
    
    setLoading(true);
    setStatus('增加好感度中...');
    
    try {
      // 创建临时的 payer
      const payer = Keypair.generate();
      await solanaService.requestAirdrop(payer.publicKey, 1);
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mint = new PublicKey(affectionMint);
      
      // 铸造 5 点好感度（模拟一次对话）
      const signature = await solanaService.mintAffectionTokens(
        payer,
        mint,
        publicKey,
        5
      );
      
      setStatus(`好感度 +5！交易: ${signature.slice(0, 20)}...`);
      
      // 更新显示
      await updateAffectionScore(mint);
    } catch (error: any) {
      setStatus(`增加失败: ${error.message}`);
      console.error('Error increasing affection:', error);
    } finally {
      setLoading(false);
    }
  };

  // 更新好感度分数
  const updateAffectionScore = async (mint: PublicKey) => {
    if (!publicKey) return;
    try {
      const score = await solanaService.getAffectionScore(mint, publicKey);
      setAffectionScore(score);
    } catch (error) {
      console.error('Error updating affection score:', error);
    }
  };

  // 获取好感度等级
  const getAffectionLevel = (score: number) => {
    if (score < 100) return { name: '初识', icon: '🤍', color: 'text-gray-400' };
    if (score < 500) return { name: '青铜之心', icon: '🟤', color: 'text-amber-600' };
    if (score < 2000) return { name: '白银之心', icon: '⚪', color: 'text-slate-300' };
    if (score < 5000) return { name: '黄金之心', icon: '🟡', color: 'text-yellow-400' };
    if (score < 10000) return { name: '铂金之心', icon: '💎', color: 'text-cyan-400' };
    return { name: '至高羁绊', icon: '💖', color: 'text-pink-500' };
  };

  const currentLevel = getAffectionLevel(affectionScore);

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900">
      <div className="container mx-auto px-4 py-8">
        {/* 头部 */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              🐱 Neko-Sol
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              AI猫娘养成游戏 · Solana Devnet
            </p>
          </div>
          <WalletMultiButton />
        </div>

        {/* 主内容 */}
        {!publicKey ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-6">🔌</div>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
              请先连接钱包
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              使用 Phantom 或 Solflare 钱包连接到 Solana Devnet
            </p>
          </div>
        ) : (
          <div className="grid gap-6 max-w-4xl mx-auto">
            {/* 钱包信息卡片 */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
                💼 钱包信息
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">地址:</span>
                  <code className="text-sm bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded">
                    {publicKey.toBase58().slice(0, 8)}...{publicKey.toBase58().slice(-8)}
                  </code>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">余额:</span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">
                    {balance !== null ? `${balance.toFixed(4)} SOL` : '加载中...'}
                  </span>
                </div>
                <button
                  onClick={handleAirdrop}
                  disabled={loading}
                  className="w-full mt-4 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition"
                >
                  {loading ? '处理中...' : '🪂 请求空投 (2 SOL)'}
                </button>
              </div>
            </div>

            {/* 好感度系统卡片 */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
                💝 好感度系统
              </h2>
              
              {affectionMint ? (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl">{currentLevel.icon}</span>
                      <span className={`text-lg font-bold ${currentLevel.color}`}>
                        {currentLevel.name}
                      </span>
                    </div>
                    <div className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                      {affectionScore} 点
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min((affectionScore % 100) / 100 * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex justify-between">
                      <span>Token Mint:</span>
                      <a 
                        href={solanaService.getAccountExplorerUrl(affectionMint)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:underline font-mono"
                      >
                        {affectionMint.slice(0, 8)}...{affectionMint.slice(-8)}
                      </a>
                    </div>
                  </div>
                  
                  <button
                    onClick={handleIncreaseAffection}
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition"
                  >
                    {loading ? '处理中...' : '💬 模拟对话 (+5 好感度)'}
                  </button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">🎁</div>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    创建你的第一个好感度Token，开始与猫娘的互动！
                  </p>
                  <button
                    onClick={handleCreateAffectionToken}
                    disabled={loading}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition"
                  >
                    {loading ? '创建中...' : '✨ 创建好感度Token'}
                  </button>
                </div>
              )}
            </div>

            {/* 状态消息 */}
            {status && (
              <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
                <p className="text-blue-800 dark:text-blue-200 text-sm">
                  📡 {status}
                </p>
              </div>
            )}

            {/* 说明卡片 */}
            <div className="bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
              <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                ℹ️ 使用说明
              </h3>
              <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                <li>• 确保钱包已切换到 Devnet 网络</li>
                <li>• 余额不足时可以请求空投获取测试 SOL</li>
                <li>• 创建好感度Token后，可以模拟对话增加好感度</li>
                <li>• 所有交易都在 Solana Devnet 上，点击交易链接可查看详情</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

