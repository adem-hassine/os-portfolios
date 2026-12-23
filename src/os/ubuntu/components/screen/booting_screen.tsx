interface BootingScreenProps {
    visible: boolean;
    isShutDown: boolean;
    turnOn: () => void;
}


function BootingScreen({ visible, isShutDown, turnOn }: BootingScreenProps) {
    return (
        <div
            style={visible || isShutDown ? { zIndex: 100 } : { zIndex: -20 }}
            className={
                (visible || isShutDown ? ' visible opacity-100 ' : ' invisible opacity-0 ') +
                ' absolute inset-0 m-0 flex h-screen w-screen select-none flex-col items-center justify-center gap-12 overflow-hidden bg-black transition-opacity duration-500'
            }
        >
            <img
                width="120"
                height="120"
                className="h-24 w-24 md:h-28 md:w-28"
                src="/ubuntu/themes/Yaru/status/cof_orange_hex.svg"
                alt="Ubuntu Logo"
            />

            {isShutDown ? (
                <button
                    type="button"
                    onClick={turnOn}
                    aria-label="Power on"
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-white outline-none hover:bg-gray-200"
                >
                    <img
                        width="28"
                        height="28"
                        className="w-7"
                        src="/ubuntu/themes/Yaru/status/power-button.svg"
                        alt="Power"
                    />
                </button>
            ) : (
                <div className="ubuntu-boot-dots flex items-center gap-2" role="status" aria-label="Loading">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                </div>
            )}

            <img
                width="90"
                height="24"
                className="absolute bottom-10 w-24 opacity-90"
                src="/ubuntu/themes/Yaru/status/ubuntu_white_hex.svg"
                alt="Ubuntu Name"
            />

            <style>{`
                .ubuntu-boot-dots span {
                    display: inline-block;
                    width: 10px;
                    height: 10px;
                    border-radius: 9999px;
                    background: #E95420;
                    opacity: 0.25;
                    animation: ubuntuBootDot 1.2s infinite ease-in-out;
                }
                .ubuntu-boot-dots span:nth-child(2) { animation-delay: 0.15s; }
                .ubuntu-boot-dots span:nth-child(3) { animation-delay: 0.3s; }
                .ubuntu-boot-dots span:nth-child(4) { animation-delay: 0.45s; }
                .ubuntu-boot-dots span:nth-child(5) { animation-delay: 0.6s; }
                @keyframes ubuntuBootDot {
                    0%, 60%, 100% { opacity: 0.25; transform: scale(0.85); }
                    30% { opacity: 1; transform: scale(1); }
                }
            `}</style>
        </div>
    );
}

export default BootingScreen
