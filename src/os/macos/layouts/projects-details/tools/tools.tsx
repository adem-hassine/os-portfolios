import { type Project, type ServiceCategory, snippets } from '@/os/macos/data/projects';
import { useEffect, useState } from 'react';

interface ToolsProps {
  project: Project;
}

const getSecurityCodeSnippet = (serviceCategory: ServiceCategory) => {
  return serviceCategory.snippet || snippets.filter(value => serviceCategory.category === value.category)[0];
};

const AnimatedCode = ({ serviceCategory }: { serviceCategory: ServiceCategory }) => {
  const [displayedCode, setDisplayedCode] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const snippet = getSecurityCodeSnippet(serviceCategory);

  useEffect(() => {
    setDisplayedCode('');
    setCurrentIndex(0);
    // Add a small delay to ensure the component is fully mounted
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, [serviceCategory]);

  useEffect(() => {
    if (isVisible && currentIndex < snippet.code.length) {
      const timer = setTimeout(() => {
        setDisplayedCode(prev => prev + snippet.code[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 30); // Typing speed

      return () => clearTimeout(timer);
    }
  }, [currentIndex, snippet.code, isVisible]);

  return (
    <div className="w-full h-[250px] bg-gray-900 rounded-lg p-4 overflow-hidden relative">
      {/* Terminal Header */}
      <div className="flex items-center space-x-2 mb-3">
        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        <span className="text-gray-400 text-xs ml-2">{snippet.title}</span>
      </div>

      {/* Code Content */}
      <div className="font-mono text-xs text-green-400 leading-tight overflow-hidden h-[180px]">
        <pre className="whitespace-pre-wrap">
          {displayedCode}
          <span className="animate-pulse">|</span>
        </pre>
      </div>
    </div>
  );
};

export default function TechTabs({ project }: ToolsProps) {
  const [activeTab, setActiveTab] = useState(0); // Default: Backend tab
  const [hoveredItem, setHoveredItem] = useState(
    project.categoryServices[0].services[0], // Default: first item in Backend
  );

  return (
    <div className="w-full max-w-5xl mx-auto  px-2 py-[5px]">
      {/* Top Tabs */}
      <div className="flex gap-2 mb-4 overflow-x-auto flex-wrap">
        {project.categoryServices.map((tab, index) => (
          <button
            key={tab.category}
            onClick={() => {
              setActiveTab(index);
              setHoveredItem(project.categoryServices[index].services[0]);
            }}
            className={`px-3 py-[6px] rounded-[11px] font-regular transition-colors duration-300 cursor-pointer ${
              index === activeTab
                ? 'gradient-bg text-white shadow-md font-medium'
                : 'bg-white text-purple-light hover:bg-gray-200 border-purple-light border-[2px]'
            }`}
          >
            {tab.category}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className={'bg-[#F7F7F7] rounded-lg p-3'}>
        <div className="flex">
          {/* Left Side: Small Icons */}
          <div className="flex flex-col gap-4 w-[45px]">
            {project.categoryServices[activeTab].services.map((item, idx) => (
              <div
                key={item.icon ?? idx}
                onMouseEnter={() => {
                  setHoveredItem(item);
                  console.log('Hovering over:', item.technology);
                }}
                className={`relative group flex items-center p-[3px] justify-center overflow-visible bg-white rounded-lg cursor-pointer border transition-all duration-300 w-[32px] h-[32px] ${
                  hoveredItem.icon === item.icon
                    ? 'border-[#DBE7FF] bg-blue-50 shadow-md'
                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                }`}
              >
                <img src={item.icon} alt={item.technology ?? `icon-${idx}`} className="w-full h-auto object-contain" />

                {/* Hover Tooltip */}
                <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-purple-light text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 shadow-xl">
                  {item.technology || 'Technology'}
                  {/* Arrow pointing to the icon */}
                  <div className="absolute left-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-[6px] border-b-[6px] border-l-[6px] border-transparent border-l-purple-light"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side: Animated Security Code */}
          <div className="w-full">
            <AnimatedCode serviceCategory={project.categoryServices[activeTab]} />
          </div>
        </div>
      </div>
    </div>
  );
}
