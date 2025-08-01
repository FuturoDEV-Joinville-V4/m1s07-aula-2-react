import './header.css'
import reactImagem from '../assets/react.svg'

// const nameCompany = "Amoratec"

export function Header() {
    return (
        <header className='container'>
            {/* Logotipo */}
            <img src={reactImagem} />
            {/* Navegação */}
            <nav>
                <a href="#">Início</a>
                <a href="#">Sobre mim</a>
                <a href="#">Blog</a>
                <a href="#">Contato</a>
            </nav>
        </header>
    )
}