import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

window.factorNativeShare = async (blob, fileName) => {
  const base64 = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('خواندن تصویر ناموفق بود'));
    reader.onload = () => resolve(String(reader.result).split(',')[1]);
    reader.readAsDataURL(blob);
  });

  const path = `factor-${Date.now()}.png`;
  await Filesystem.writeFile({
    path,
    data: base64,
    directory: Directory.Cache,
    recursive: true,
  });
  const file = await Filesystem.getUri({ path, directory: Directory.Cache });
  await Share.share({
    title: 'تصویر فاکتور',
    text: 'تصویر فاکتور فروش',
    files: [file.uri],
    dialogTitle: 'اشتراک‌گذاری تصویر فاکتور',
  });
};
