import Styles from './NavBar.module.scss'
import Logo from "../../assets/haveyouplayed-logo.svg?react"
import RoundArrow from "../../assets/vectorIcons/round-arrow.svg?react"
import { useState } from 'react'

function NavBar() {
    const [showNavBar, setShowNavBar] = useState<boolean>(false)

    function handleToggleShowNavBar() {
        setShowNavBar(!showNavBar)
    }

    function handleHideNavBar() {
        setShowNavBar(false)
        document.getElementById("navBarTabDestination")?.focus() // Specify element to focus for better UX for a11y
    }

    return (
        <>
            <header className={`${Styles.container} ${showNavBar ? undefined : Styles.containerNoEvents}`} onClick={showNavBar ? handleHideNavBar : undefined}>
                <button onClick={handleToggleShowNavBar} className={`${Styles.toggleNavBarButton} ${showNavBar ? Styles.expandedNavBarButton : ""}`} data-cy="toggle-navbar-btn">
                    <h1>
                        <Logo aria-label="Have you played logo" className={Styles.logoAppearance}/>
                        <span className={Styles.logoA11y}>Have you played</span>
                    </h1>
                    <RoundArrow className={`${Styles.roundArrow} ${showNavBar ? Styles.roundArrowLeft : ""}`}/>
                </button>
                <nav className={showNavBar ? Styles.navIsVisible : Styles.navIsHidden}>
                    <a href='#' className={Styles.logoWideViewPort}>
                        <Logo aria-label='Have you played logo' className={Styles.logoAppearance}/>
                        <span className={Styles.logoA11y}>Have you played</span>
                    </a>
                    <a href='#home-about' data-cy="link-to-home-about">Home & About</a>
                    <a href='#library' data-cy="link-to-library">Library</a>
                    <a href='#contact' data-cy="link-to-contact">Contact</a>
                </nav>
            </header>
        </>
    )
}

export default NavBar