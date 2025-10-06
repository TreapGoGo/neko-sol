import {
  Connection,
  PublicKey,
  Keypair,
  Transaction,
  sendAndConfirmTransaction,
  SystemProgram,
  LAMPORTS_PER_SOL,
} from '@solana/web3.js';
import {
  createMint,
  getOrCreateAssociatedTokenAccount,
  mintTo,
  getAccount,
  TOKEN_PROGRAM_ID,
} from '@solana/spl-token';

/**
 * Solana Neko 服务类
 * 处理所有与 Solana 区块链的交互
 */
export class SolanaNekoService {
  private connection: Connection;

  constructor(rpcUrl: string = 'https://api.devnet.solana.com') {
    this.connection = new Connection(rpcUrl, 'confirmed');
  }

  /**
   * 获取连接对象
   */
  getConnection(): Connection {
    return this.connection;
  }

  /**
   * 获取钱包余额（SOL）
   */
  async getBalance(publicKey: PublicKey): Promise<number> {
    const balance = await this.connection.getBalance(publicKey);
    return balance / LAMPORTS_PER_SOL;
  }

  /**
   * 请求空投（仅 Devnet）
   */
  async requestAirdrop(publicKey: PublicKey, amount: number = 2): Promise<string> {
    const signature = await this.connection.requestAirdrop(
      publicKey,
      amount * LAMPORTS_PER_SOL
    );
    
    await this.connection.confirmTransaction(signature);
    return signature;
  }

  /**
   * 创建好感度 Token Mint
   * 每个猫娘都有独立的好感度 Token
   */
  async createAffectionToken(
    payer: Keypair,
    decimals: number = 0
  ): Promise<PublicKey> {
    const mint = await createMint(
      this.connection,
      payer,
      payer.publicKey, // mint authority
      null, // freeze authority (null means no freeze)
      decimals // 0 decimals for integer affection points
    );

    console.log('Created Affection Token Mint:', mint.toBase58());
    return mint;
  }

  /**
   * 为用户铸造好感度 Token
   */
  async mintAffectionTokens(
    payer: Keypair,
    mint: PublicKey,
    userPublicKey: PublicKey,
    amount: number
  ): Promise<string> {
    // 获取或创建用户的关联代币账户
    const tokenAccount = await getOrCreateAssociatedTokenAccount(
      this.connection,
      payer,
      mint,
      userPublicKey
    );

    // 铸造代币到用户账户
    const signature = await mintTo(
      this.connection,
      payer,
      mint,
      tokenAccount.address,
      payer.publicKey,
      amount
    );

    console.log('Minted Affection Tokens:', amount, 'Signature:', signature);
    return signature;
  }

  /**
   * 获取用户的好感度分数
   */
  async getAffectionScore(
    mint: PublicKey,
    userPublicKey: PublicKey
  ): Promise<number> {
    try {
      const tokenAccount = await getOrCreateAssociatedTokenAccount(
        this.connection,
        Keypair.generate(), // 临时 keypair，仅用于查询
        mint,
        userPublicKey,
        true // allowOwnerOffCurve
      );

      const accountInfo = await getAccount(this.connection, tokenAccount.address);
      return Number(accountInfo.amount);
    } catch (error) {
      console.error('Error getting affection score:', error);
      return 0;
    }
  }

  /**
   * 获取交易浏览器链接
   */
  getExplorerUrl(signature: string, network: string = 'devnet'): string {
    return `https://explorer.solana.com/tx/${signature}?cluster=${network}`;
  }

  /**
   * 获取账户浏览器链接
   */
  getAccountExplorerUrl(address: string, network: string = 'devnet'): string {
    return `https://explorer.solana.com/address/${address}?cluster=${network}`;
  }
}

// 导出单例实例
export const solanaService = new SolanaNekoService(
  process.env.NEXT_PUBLIC_RPC_URL || 'https://api.devnet.solana.com'
);

