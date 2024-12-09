import { FileService } from './utils/file';

async function main() {
  try {
    await FileService.syncFromExcel();
  } catch (error) {
    console.error('❌ 同步失败:', error);
    process.exit(1);
  }
}

main();
