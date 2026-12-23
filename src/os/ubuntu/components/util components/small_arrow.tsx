import 'react'

interface SmallArrowProps {
    angle?: 'up' | 'down' | 'left' | 'right';
    className?: string;
}

export default function SmallArrow({ angle = 'up' }: SmallArrowProps) {
    return (
        <div className={" arrow-custom-" + angle}></div>
    )
}
