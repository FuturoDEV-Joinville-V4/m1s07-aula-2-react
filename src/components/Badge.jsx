import './badge.css'
/** 
 * variant - Variações de estilização do badge
 * success => green
 * undefined => 
 * info => blue
 */
/**
 * 
 * @param {Object} props 
 * @param {string} props.children Texto do badge
 * @param {string} props.variant Variação de cores
 * @returns 
 */
export function Badge({ children, variant }) {

    return <span className={`container_badge ${variant ?? ''}`}>{children}</span>   
}