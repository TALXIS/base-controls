import React from 'react'
import { getLazyMountStyles } from './styles'

export interface ILazyMountProps {
    children: React.ReactNode
}

/** Renders its children once it comes near the viewport, and keeps them from then on. */
export const LazyMount = (props: ILazyMountProps) => {
    const styles = React.useMemo(() => getLazyMountStyles(), [])
    const rootRef = React.useRef<HTMLDivElement>(null)
    const [isNear, setIsNear] = React.useState(false)

    React.useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting)) {
                setIsNear(true)
                observer.disconnect()
            }
        }, { rootMargin: '200px' })
        observer.observe(rootRef.current!)
        return () => observer.disconnect()
    }, [])

    return <div ref={rootRef} className={styles.root}>{isNear && props.children}</div>
}
