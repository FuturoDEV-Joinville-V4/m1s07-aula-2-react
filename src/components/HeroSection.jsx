import './herosection.css'
/** 
 * bg = #181818
 * props => 
 * title => texto branco #FFFFFF
 * subtitle => texto azul #1B8CFF
 * description => descrição 
 */
// props => destructuring -> sintaxe = { nome } = props
export function HeroSection(props) {
    const { title, subtitle, description } = props

    return (
        <div className='container_hero_section'>
            <h1>{title}</h1>
            <h2>{subtitle}</h2>
            <p>{description}</p>
        </div>
    )
}