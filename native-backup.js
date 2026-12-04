import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

window.masarefyNativeBackup = {
  async saveBackup(contents, fileName) {
    const saved = await Filesystem.writeFile({
      path: `Masarefy/${fileName}`,
      data: contents,
      directory: Directory.Documents,
      encoding: Encoding.UTF8,
      recursive: true
    });

    await Share.share({
      title: 'نسخة احتياطية من مصاريفي',
      text: 'اختر حفظ في الملفات للاحتفاظ بالنسخة على الهاتف، أو Google Drive لرفعها.',
      url: saved.uri,
      dialogTitle: 'حفظ النسخة الاحتياطية'
    });

    return saved.uri;
  }
};
