import { useWindowSize } from '@/shared/hooks';
import { IcoMoonIcon } from '@/shared/components/icons/IcoMoonIcon';
import useIsMobile from '@/shared/hooks/useIsMobile';
import { useDockStore } from '@/os/macos/stores/dock';
import { minMarginX, minMarginY } from '@/utils';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import SidebarContent from './window-container/components/SidebarContent.tsx';

// Distance between the bottom of a mobile-fullscreen window and the floating dock.
const DOCK_GAP = 20;
const MIN_FULLSCREEN_HEIGHT = 200;

const FullIcon = ({ size }: { size: number }) => (
  <svg
    className="icon"
    viewBox="0 0 13 13"
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    fillRule="evenodd"
    clipRule="evenodd"
    strokeLinejoin="round"
    strokeMiterlimit={2}
  >
    <path d="M9.26 12.03L.006 2.73v9.3H9.26zM2.735.012l9.3 9.3v-9.3h-9.3z" />
  </svg>
);

const ExitFullIcon = ({ size }: { size: number }) => (
  <svg
    className="icon"
    viewBox="0 0 19 19"
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    fillRule="evenodd"
    clipRule="evenodd"
    strokeLinejoin="round"
    strokeMiterlimit={2}
  >
    <path d="M18.373 9.23L9.75.606V9.23h8.624zM.6 9.742l8.623 8.624V9.742H.599z" />
  </svg>
);

interface TrafficProps {
  id: string;
  max: boolean;
  aspectRatio?: number;
  disableMax?: boolean;
  setMax: (id: string, target?: boolean) => void;
  setMin: (id: string) => void;
  close: (id: string) => void;
  onMinimize?: () => void;
  onClose?: () => void;
  onMaximize?: () => void;
}

interface WindowProps extends TrafficProps {
  title: string;
  min: boolean;
  width?: number;
  height?: number;
  minWidth?: number;
  minHeight?: number;
  x?: number;
  y?: number;
  z: number;
  focus: (id: string) => void;
  openApp: (id: string) => void;
  children: React.ReactNode;
  withSidebar?: boolean;
}

interface WindowState {
  width: number;
  height: number;
  x: number;
  y: number;
}

const TrafficLights = ({ id, close, aspectRatio, disableMax: disableMaxProp, max, setMax, setMin, onMinimize, onClose, onMaximize }: TrafficProps) => {
  const disableMax = disableMaxProp ?? aspectRatio !== undefined;

  const closeWindow = (e: React.MouseEvent | React.TouchEvent): void => {
    e.stopPropagation();
    if (onClose) {
      onClose();
    } else {
      close(id);
    }
  };

  const minimizeWindow = (e: React.MouseEvent | React.TouchEvent): void => {
    e.stopPropagation();
    if (onMinimize) {
      onMinimize();
    } else {
      setMin(id);
    }
  };

  const maximizeWindow = (e: React.MouseEvent | React.TouchEvent): void => {
    e.stopPropagation();
    if (onMaximize) {
      onMaximize();
    } else {
      setMax(id);
    }
  };
  const handleMinimize = () => {
    minimizeWindow(new MouseEvent('click') as any);
  };
  return (
    <div className="traffic-lights group/traffic flex flex-row absolute left-0 top-0 space-x-2 pl-2.5 mt-2 pointer-events-auto z-10">
      <button
        className="window-btn bg-[#ff5f57] hover:bg-[#ff5f57] pointer-events-auto ring-1 ring-black/10 active:bg-[#bf4943]"
        onClick={closeWindow}
        onTouchEnd={closeWindow}
        onMouseDown={e => e.stopPropagation()}
        aria-label="Close window"
        title="Close"
      >
        <span className="icon i-gg:close text-[8px] text-black/70 opacity-0 group-hover/traffic:opacity-100 transition-opacity duration-100" />
      </button>
      <button
        className="window-btn bg-[#febc2e] hover:bg-[#febc2e] pointer-events-auto ring-1 ring-black/10 active:bg-[#bf8d23]"
        onClick={handleMinimize}
        onTouchEnd={handleMinimize}
        onMouseDown={e => e.stopPropagation()}
        aria-label="Minimize window"
        title="Minimize"
      >
        <span className="icon i-fe:minus text-[10px] text-black/70 opacity-0 group-hover/traffic:opacity-100 transition-opacity duration-100" />
      </button>
      <button
        className={`window-btn pointer-events-auto ring-1 ring-black/10 ${
          disableMax ? 'bg-[#c4c4c4]' : 'bg-[#28c840] hover:bg-[#28c840] active:bg-[#1f9930]'
        }`}
        onClick={maximizeWindow}
        onTouchEnd={maximizeWindow}
        onMouseDown={e => e.stopPropagation()}
        disabled={disableMax}
        aria-label={max ? 'Restore window' : 'Maximize window'}
        title={max ? 'Restore' : 'Maximize'}
      >
        {!disableMax && (
          <span className="opacity-0 group-hover/traffic:opacity-100 transition-opacity duration-100 text-black/70">
            {max ? <ExitFullIcon size={9} /> : <FullIcon size={6} />}
          </span>
        )}
      </button>
    </div>
  );
};

const Window = (props: WindowProps) => {
  const dockSize = useDockStore(state => state.dockSize);
  const { winWidth, winHeight } = useWindowSize();
  const windowRef = useRef<HTMLDivElement>(null);

  const initWidth = Math.min(winWidth - minMarginX * 2, props.width || 640);
  const initHeight = Math.min(winHeight - minMarginY - dockSize - 50, props.height || 400);

  const initX = Math.max(minMarginX, (winWidth - initWidth) / 2 + (props.x || 0));
  const initY = Math.max(minMarginY, (winHeight - dockSize - 50 - initHeight) / 2 + (props.y || 0));
  const isMobile = useIsMobile();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [state, setState] = useState<WindowState>({
    width: initWidth,
    height: initHeight,
    x: initX,
    y: initY,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizeHandle, setResizeHandle] = useState<string>('');

  const [isMinimizing, setIsMinimizing] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isMaximizing, setIsMaximizing] = useState(false);

  const updateWindowSize = useCallback(() => {
    const newMaxWidth = winWidth - minMarginX * 2;
    const newMaxHeight = winHeight - minMarginY - dockSize - 50;

    setState(prevState => ({
      ...prevState,
      width: Math.min(newMaxWidth, prevState.width),
      height: Math.min(newMaxHeight, prevState.height),
      x: Math.max(minMarginX, Math.min(prevState.x, newMaxWidth - prevState.width + minMarginX)),
      y: Math.max(minMarginY, Math.min(prevState.y, newMaxHeight - prevState.height + minMarginY)),
    }));
  }, [winWidth, winHeight, dockSize]);

  useEffect(() => {
    updateWindowSize();
  }, [updateWindowSize]);

  const handleMinimizeAnimation = () => {
    setIsMinimizing(true);
    // Hide content immediately when animation starts
    setTimeout(() => {
      props.setMin(props.id);
      setIsMinimizing(false);
    }, 300);
  };

  const handleCloseAnimation = () => {
    setIsClosing(true);
    setTimeout(() => {
      props.close(props.id);
      setIsClosing(false);
    }, 300);
  };

  const handleMaximizeAnimation = () => {
    if (!props.max) {
      setIsMaximizing(true);
      props.setMax(props.id);
      setTimeout(() => {
        setIsMaximizing(false);
      }, 350);
    } else {
      props.setMax(props.id);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (props.max || props.min || isMobile) return;

    e.preventDefault();
    e.stopPropagation();

    const rect = windowRef.current?.getBoundingClientRect();
    if (!rect) return;

    setDragOffset({
      x: e.clientX - state.x,
      y: e.clientY - state.y,
    });

    setIsDragging(true);
    props.focus(props.id);
  };

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (props.max) return;

      e.preventDefault();

      if (isDragging) {
        const newX = e.clientX - dragOffset.x;
        const newY = e.clientY - dragOffset.y;

        // Constrain to bounds
        const maxX = winWidth - state.width - minMarginX;
        const maxY = winHeight - state.height - 20;
        setState(prev => ({
          ...prev,
          x: Math.max(minMarginX, Math.min(newX, maxX)),
          y: Math.max(minMarginY, Math.min(newY, maxY)),
        }));
      } else if (isResizing && resizeHandle) {
        setState(prev => {
          let newState = { ...prev };
          const minWidth = props.minWidth || 200;
          const minHeight = props.minHeight || 150;

          // Calculate available screen space
          const headerHeight = 28; // macOS-style header height
          const availableWidth = winWidth - minMarginX * 2;
          const availableHeight = winHeight - dockSize - minMarginY - headerHeight;

          // Calculate maximum dimensions based on current position
          const maxWidthFromPosition = winWidth - prev.x - minMarginX;
          const maxHeightFromPosition = winHeight - prev.y - dockSize - minMarginY;

          if (resizeHandle.includes('e')) {
            // East resize - constrain to screen right edge
            const maxWidth = Math.min(availableWidth, maxWidthFromPosition);
            newState.width = Math.max(minWidth, Math.min(maxWidth, e.clientX - prev.x));
          }

          if (resizeHandle.includes('w')) {
            // West resize - constrain to screen left edge and don't move past right edge
            const newWidth = Math.max(minWidth, prev.width + (prev.x - e.clientX));
            const newX = prev.x + prev.width - newWidth;

            // Ensure window doesn't go past left edge
            if (newX >= minMarginX) {
              newState.width = newWidth;
              newState.x = newX;
            } else {
              // Constrain to left edge
              newState.width = prev.width + (prev.x - minMarginX);
              newState.x = minMarginX;
            }
          }

          if (resizeHandle.includes('s')) {
            // South resize - constrain to screen bottom edge (accounting for dock)
            const maxHeight = Math.min(availableHeight, maxHeightFromPosition);
            newState.height = Math.max(minHeight, Math.min(maxHeight, e.clientY - prev.y));
          }

          if (resizeHandle.includes('n')) {
            // North resize - constrain to header area and don't move past bottom edge
            const newHeight = Math.max(minHeight, prev.height + (prev.y - e.clientY));
            const newY = prev.y + prev.height - newHeight;

            // Ensure window doesn't go past header area
            const minY = headerHeight + minMarginY;
            if (newY >= minY) {
              newState.height = newHeight;
              newState.y = newY;
            } else {
              // Constrain to header area
              newState.height = prev.height + (prev.y - minY);
              newState.y = minY;
            }
          }

          return newState;
        });
      }
    },
    [
      isDragging,
      isResizing,
      resizeHandle,
      dragOffset,
      state.width,
      state.height,
      winWidth,
      winHeight,
      dockSize,
      props.max,
      props.minWidth,
      props.minHeight,
    ],
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setIsResizing(false);
    setResizeHandle('');
  }, []);

  // Resize handlers
  const handleResizeStart = (e: React.MouseEvent, handle: string) => {
    if (props.max || props.min || isMobile) return;

    e.preventDefault();
    e.stopPropagation();

    setIsResizing(true);
    setResizeHandle(handle);
    props.focus(props.id);
  };

  // Global mouse events
  useEffect(() => {
    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.userSelect = 'none';
      document.body.style.cursor = isDragging ? 'move' : 'default';

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.body.style.userSelect = '';
        document.body.style.cursor = '';
      };
    }
  }, [isDragging, isResizing, handleMouseMove, handleMouseUp]);

  // Window sizing — three modes:
  //  • user-maximized (props.max): true edge-to-edge fullscreen
  //  • mobile auto-fullscreen (isMobile): clamped between header and dock
  //  • normal: uses tracked state width/height
  const effectiveMax = props.max || isMobile;
  const mobileFullScreenHeight = Math.max(MIN_FULLSCREEN_HEIGHT, winHeight - minMarginY - dockSize - DOCK_GAP);
  const width = effectiveMax ? winWidth : state.width;
  const height = props.max ? winHeight : isMobile ? mobileFullScreenHeight : state.height;
  const windowX = effectiveMax ? 0 : state.x;
  const windowY = effectiveMax ? 0 : state.y;

  const disableMax = props.aspectRatio !== undefined || isMobile;
  const round = effectiveMax ? 'rounded-none' : 'rounded-lg';
  const border = effectiveMax ? '' : 'border border-gray-500/30';
  const minimized = props.min ? 'opacity-0 invisible transition-opacity duration-300' : '';

  const children = React.cloneElement(props.children as React.ReactElement<any>, { ...props });

  return (
    <motion.div
      ref={windowRef}
      className={`absolute overflow-hidden ${round} ${border} shadow-lg shadow-black/30 ${minimized} ${isDragging ? 'select-none' : ''} ${isMinimizing ? 'pointer-events-none' : ''}`}
      style={{
        zIndex: props.z,
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={
        isClosing
          ? { opacity: 0, scale: 0.6, rotate: -5 }
          : isMinimizing
            ? {
                opacity: 0,
                scale: 0.1,
                y: winHeight * 0.8,
                x: windowX + width / 2,
                transformOrigin: 'center bottom',
              }
            : isMaximizing
              ? {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  width: winWidth,
                  height: winHeight,
                  x: 0,
                }
              : {
                  opacity: 1,
                  scale: 1,
                  width: width,
                  height: height,
                  x: windowX,
                  y: windowY,
                }
      }
      transition={{
        duration: isClosing ? 0.3 : isMinimizing ? 0.3 : isMaximizing ? 0.35 : 0,
        ease: isMinimizing ? 'easeIn' : 'easeInOut',
      }}
      id={`window-${props.id}`}
      onMouseDown={() => props.focus(props.id)}
    >
      <div
        className="bg-lighterGray dark:bg-neutral-800 dark:text-neutral-100 window-bar text-center bg-c-200 cursor-move select-none"
        onMouseDown={handleMouseDown}
        onDoubleClick={() => !disableMax && props.setMax(props.id)}
        onScroll={e => e.stopPropagation()}
        onWheel={e => e.stopPropagation()}
        style={{
          userSelect: 'none',
          WebkitUserSelect: 'none',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '29px',
          zIndex: 100,
          borderTopLeftRadius: 'inherit',
          borderTopRightRadius: 'inherit',
        }}
      >
        <TrafficLights
          id={props.id}
          max={props.max}
          aspectRatio={props.aspectRatio}
          disableMax={disableMax}
          setMax={props.setMax}
          setMin={props.setMin}
          close={props.close}
          onMinimize={handleMinimizeAnimation}
          onClose={handleCloseAnimation}
          onMaximize={handleMaximizeAnimation}
        />

        {/* Mobile Sidebar Toggle - positioned on the right side of traffic lights */}
        {props.withSidebar && isMobile && (
          <button
            onClick={e => {
              e.stopPropagation();
              setIsSidebarOpen(true);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-md hover:bg-gray-200/50 transition-colors z-50   pointer-events-auto"
            aria-label="Open sidebar"
            style={{ pointerEvents: 'auto' }}
          >
            <IcoMoonIcon name="menu" className="text-gray-700 text-sm pointer-events-none" />
          </button>
        )}

        <span className="text-center font-semibold text-[12px] w-full pointer-events-none">{props.title}</span>
      </div>
      {/* Content */}
      {!isMinimizing && (
        <div
          className="flex flex-1 overflow-hidden bg-white dark:bg-neutral-900 dark:text-neutral-100"
          style={{
            height: `calc(100% - 27px)`,
            marginTop: '27px',
            position: 'relative',
            borderBottomLeftRadius: 'inherit',
            borderBottomRightRadius: 'inherit',
          }}
          onMouseDown={e => {
            props.focus(props.id);
            e.stopPropagation();
          }}
        >
          {/* Sidebar toggle moved to header on mobile */}

          {/* Sidebar - desktop */}
          {props.withSidebar && (
            <div
              className="hidden sm:block w-[250px] bg-lighterGray dark:bg-neutral-800 dark:text-neutral-100 px-5 pb-5 overflow-hidden relative"
              onMouseDown={e => {
                props.focus(props.id);
                e.stopPropagation();
              }}
            >
              {/* Sidebar Content */}
              <div className="h-full overflow-y-auto no-scroll-bar relative z-0">
                <SidebarContent openApp={props.openApp} />
              </div>
            </div>
          )}

          {/* Sidebar - mobile */}
          <AnimatePresence>
            {props.withSidebar && isSidebarOpen && (
              <>
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="fixed inset-0 bg-black/50 z-[9998]"
                  onClick={() => setIsSidebarOpen(false)}
                />

                {/* Sidebar */}
                <motion.div
                  initial={{ x: '-100%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: '-100%', opacity: 0 }}
                  transition={{
                    duration: 0.4,
                    ease: [0.25, 0.46, 0.45, 0.94],
                    opacity: { duration: 0.3 },
                  }}
                  className="fixed top-0 left-0 w-[280px] h-full bg-lighterGray dark:bg-neutral-800 dark:text-neutral-100 shadow-2xl z-[9999] flex flex-col"
                  onMouseDown={e => {
                    props.focus(props.id);
                    e.stopPropagation();
                  }}
                >
                  {/* Header with close button */}
                  <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-white/10">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-neutral-100">Navigation</h3>
                    <button
                      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
                      onClick={() => setIsSidebarOpen(false)}
                      aria-label="Close sidebar"
                    >
                      <IcoMoonIcon name="close" className="text-lg text-gray-600 dark:text-neutral-300 hover:text-gray-800 dark:hover:text-white" />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="flex-1 overflow-y-auto no-scroll-bar p-4">
                    <SidebarContent openApp={props.openApp} onNavigate={() => setIsSidebarOpen(false)} />
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Main content */}
          <div className="flex-1 overflow-auto bg-white dark:bg-neutral-900 dark:text-neutral-100">{children}</div>
        </div>
      )}

      {!effectiveMax && (
        <>
          {/* Corner handles */}
          <div className="absolute bottom-0 right-0 w-3 h-3 cursor-se-resize" onMouseDown={e => handleResizeStart(e, 'se')} />
          <div className="absolute bottom-0 left-0 w-3 h-3 cursor-sw-resize" onMouseDown={e => handleResizeStart(e, 'sw')} />
          <div className="absolute top-0 right-0 w-3 h-3 cursor-ne-resize" onMouseDown={e => handleResizeStart(e, 'ne')} />
          <div className="absolute top-0 left-0 w-3 h-3 cursor-nw-resize" onMouseDown={e => handleResizeStart(e, 'nw')} />

          {/* Edge handles */}
          <div className="absolute top-0 left-3 right-3 h-1 cursor-n-resize" onMouseDown={e => handleResizeStart(e, 'n')} />
          <div className="absolute bottom-0 left-3 right-3 h-1 cursor-s-resize" onMouseDown={e => handleResizeStart(e, 's')} />
          <div className="absolute left-0 top-3 bottom-3 w-1 cursor-w-resize" onMouseDown={e => handleResizeStart(e, 'w')} />
          <div className="absolute right-0 top-3 bottom-3 w-1 cursor-e-resize" onMouseDown={e => handleResizeStart(e, 'e')} />
        </>
      )}
    </motion.div>
  );
};

export default Window;
