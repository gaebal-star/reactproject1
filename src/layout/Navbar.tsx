import React from 'react'
import { NavLink } from 'react-router-dom'

// 외부 스타일을 typescript 모듈로 불러오기
import style from './navbar.module.css'
import DropdownNav from './DropdownNav'
// 설치한 라우터의 경로에 맞게 링크(Link) 네비게이션(메뉴)를 설정한다.
// Layout.tsx에서 사용될 메뉴
const Navbar: React.FC = () => {
    const commonLinkClass = ({isActive} : {isActive:boolean}) => {
        return isActive ? `${style.link} ${style.active}` : style.link;
    }
    return (
        <nav className={style.navbar}>
            <NavLink to="/" className={commonLinkClass}>Home</NavLink>
            <NavLink to="/example" className={commonLinkClass}>예시</NavLink>
            <NavLink to="/gallery" className={commonLinkClass}>내용2</NavLink>
            <NavLink to="/chart" className={commonLinkClass}>내용3</NavLink>
            <NavLink to="/diary" className={commonLinkClass}>내용4</NavLink>
            <NavLink to="/project/memberList" className={commonLinkClass}>내용4</NavLink>
            <DropdownNav />
        </nav>
    )
}

export default Navbar