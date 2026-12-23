import { cdn } from '@/shared/utils/cdn';

const FolderIcon = cdn('trash/Folder.webp');
const ImageIcon = cdn('trash/File.webp');
const FigmaIcon = cdn('trash/Plain.webp');
const BootstrapIcon = cdn('trash/bootstrap.webp');
const DocIcon = cdn('trash/Text.webp');
const VideoIcon = cdn('trash/Quick-time.webp');
const JqueryIcon = cdn('trash/jquery.webp');
const ChartIcon = cdn('trash/Numbers.webp');

interface BinItem {
  name: string,
  type: string,
  icon: string,
}
const files: BinItem[] = [
  { name: "Projects-2020", type: "folder", icon: FolderIcon },
  { name: "SaaS-App-Kit.png", type: "image", icon: ImageIcon },
  { name: "Design.fig", type: "figma", icon: FigmaIcon },
  { name: "Bootstrap", type: "bootstrap", icon: BootstrapIcon },
  { name: "AI-will-replace-developers", type: "doc", icon: DocIcon },
  { name: "AE-Tutorial.mp4", type: "video", icon: VideoIcon },
  { name: "jQuery", type: "js", icon: JqueryIcon },
  { name: "Today's-Sales", type: "chart", icon: ChartIcon },
  { name: "UI8.png", type: "image", icon: ImageIcon },
  { name: "UI-Kit-Description", type: "doc", icon: DocIcon  },
];
export function Bin() {
  return (
        <div className="bg-white grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-1 md:gap-6 p-4">
        {files.map((file, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center cursor-pointer rounded-lg
             bg-white p-3 transition transform duration-300 ease-out
             hover:scale-105 hover:shadow-lg hover:bg-gray-50"
          >
            {/* File/Folder Icon */}
            <img
              src={file.icon}
              alt={file.name}
              className="w-[48px] max-h-[48px] object-contain transition-transform duration-300 ease-out hover:scale-110"
            />

            {/* File Name */}
            <p className="mt-2 text-sm text-gray-700 text-center truncate w-24">
              {file.name}
            </p>
          </div>

        ))}
      </div>
  );
}
