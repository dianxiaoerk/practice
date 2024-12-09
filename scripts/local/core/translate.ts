import axios from 'axios';
import md5 from 'md5';
import config from '../config';

/**
 * 百度翻译服务
 */
class TranslateService {
  private readonly config = config.translate.config;
  private _apiCallCount: number = 0;

  constructor() {
    // 验证配置
    if (!this.config) {
      throw new Error('翻译服务配置缺失，请检查配置文件');
    }

    if (!this.config.appId || !this.config.secret) {
      console.warn('⚠️ 翻译服务未配置 appId 或 secret，部分功能可能无法使用');
      return;
    }

    if (!this.config.baseUrl) {
      console.warn('⚠️ 翻译服务未配置接口地址，部分功能可能无法使用');
      return;
    }

    console.log('✅ 翻译服务初始化成功');
  }

  // 获取API调用次数
  get apiCallCount(): number {
    return this._apiCallCount;
  }

  private generateSign(text: string, salt: string): string {
    const str = this.config.appId + text + salt + this.config.secret;
    return md5(str);
  }

  //英文转换有时候会有问题单引号返回的时候会变成双引号 这里做下处理
  private replaceSingleQuote(text: string): string {
    const serialized = JSON.stringify(text);

    // 如果包含转义的双引号，说明是韩文带双引号的情况，直接返回
    if (serialized.includes('\\"')) {
      return text;
    }

    // 如果包含单引号，替换为双引号
    if (text.includes("'")) {
      // 如果文本以单引号开始和结束，只替换内部的单引号
      if (text.startsWith("'") && text.endsWith("'")) {
        const inner = text.slice(1, -1);
        return `'${inner.replace(/'/g, '"')}'`;
      }
      // 其他情况，替换所有单引号
      return text.replace(/'/g, '"');
    }

    // 其他情况直接返回
    return text;
  }

  // 批量翻译文本
  async translateGroup(texts: string[], to: string): Promise<string[]> {
    // 按照最大字符数分批
    const batches: string[][] = [];
    let currentBatch: string[] = [];
    let currentBatchLength = 0;

    for (const text of texts) {
      // 计算当前文本的字符长度（包括分隔符）
      const textLength = text.length + (currentBatch.length > 0 ? this.config.delimiter.length : 0);

      // 如果当前批次为空，或者添加当前文本后不超过最大长度，则添加到当前批次
      if (currentBatch.length === 0 || currentBatchLength + textLength <= this.config.maxCharsPerRequest) {
        currentBatch.push(text);
        currentBatchLength += textLength;
      } else {
        // 当前批次已满，创建新批次
        batches.push([...currentBatch]);
        currentBatch = [text];
        currentBatchLength = text.length;
      }
    }

    // 添加最后一个批次
    if (currentBatch.length > 0) {
      batches.push(currentBatch);
    }

    const results: string[] = [];
    for (let i = 0; i < batches.length; i++) {
      const batch = batches[i];
      if (!Array.isArray(batch) || batch.length === 0) {
        console.warn(`⚠️ 跳过无效的批次 ${i + 1}`);
        continue;
      }

      const batchText = batch.join(this.config.delimiter);
      console.log(`🔄 正在翻译第 ${i + 1}/${batches.length} 批，共 ${batch.length} 条，字符数：${batchText.length}...`);

      try {
        // 添加延迟避免请求过快
        if (i > 0) {
          await new Promise((resolve) => setTimeout(resolve, this.config.delayBetweenRequests));
        }

        const batchResults = await this.translateBatch(batch, to);
        results.push(...batchResults);
      } catch (error) {
        console.error(`❌ 第 ${i + 1} 批翻译失败:`, error);
        // 如果翻译失败，使用原文
        results.push(...batch);
      }
    }

    return results;
  }

  // 翻译单批文本
  private async translateBatch(texts: string[], to: string): Promise<string[]> {
    const q = texts.join(this.config.delimiter);
    const salt = Date.now().toString();
    const appid = this.config.appId;
    const sign = this.generateSign(q, salt);

    const res = await axios({
      url: this.config.baseUrl,
      method: 'post',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      data: new URLSearchParams({
        q,
        from: this.config.from,
        to,
        appid,
        salt,
        sign,
      }).toString(),
    });

    this._apiCallCount++;
    console.log(`📊 API调用次数: ${this._apiCallCount}`);

    if (res.data.error_code) {
      throw new Error(`翻译失败: ${res.data.error_msg}`);
    }

    // 将翻译结果按原文本数量拆分
    return res.data.trans_result.map((item: any) => this.replaceSingleQuote(item.dst));
  }
}

export const translate = new TranslateService();
