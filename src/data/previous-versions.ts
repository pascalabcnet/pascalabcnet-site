type LocalizedText = { ru: string; en: string };
type ArchivedDownload = {
  filename: string;
  label: LocalizedText;
  description: LocalizedText;
};
type PreviousVersion = {
  version: string;
  directory: string;
  releaseNotes: LocalizedText;
  downloads: ArchivedDownload[];
};

// Add a release here when its installers move to the archive.
// Both language versions use this list; current installers stay on the download page.
export const previousVersions: PreviousVersion[] = [
  {
    version: '4.0',
    directory: '/downloads/PreviousVersions/4_0/',
    releaseNotes: {
      ru: '/whats-new/pascalabcnet-4.0/',
      en: '/en/whats-new/pascalabcnet-4.0/',
    },
    downloads: [
      {
        filename: 'PascalABCNETSetup.exe',
        label: { ru: 'StandardPack для Windows', en: 'StandardPack for Windows' },
        description: { ru: '.NET Framework 4.7.2', en: '.NET Framework 4.7.2' },
      },
      {
        filename: 'PascalABCNETSetupNet10.exe',
        label: { ru: 'Net10Pack для Windows', en: 'Net10Pack for Windows' },
        description: { ru: '.NET Framework 4.7.2 и .NET 10', en: '.NET Framework 4.7.2 and .NET 10' },
      },
      {
        filename: 'PascalABCNET-Console-net10.zip',
        label: { ru: 'Консольный компилятор', en: 'Console compiler' },
        description: { ru: '.NET 10', en: '.NET 10' },
      },
    ],
  },
].sort((a, b) => b.version.localeCompare(a.version, 'en', { numeric: true }));
