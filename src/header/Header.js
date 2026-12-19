import React, { useState } from 'react'
import './Header.css'

const Header = ({setCurrentPage}) => {
	// Массив пунктов меню (как на фото)
	const navItems = ['Главная', 'Авиабилеты',  'Жилье', 'Статьи'];

	// Состояние для активного пункта меню
	const [activeItem, setActiveItem] = useState('Главная');

	//состояние для меню звонильников
	const[isMenuOpen, setIsMenuOpen]=useState(false);

	// Обработчик клика по пункту меню
  const  handleNavClick=(item)=>{
		setActiveItem(item);
	if (item === 'Авиабилеты') {
		setCurrentPage('tickets')
		//переключаем на страницу авиабилетов
	} else if (item === 'Статьи') {
		setCurrentPage('articles')
		//переключаем на страницу статей
	} else if (item === 'Жилье') {
		setCurrentPage('housing')
		//переключаем на страницу жилья
	}else{
		setCurrentPage('main')
		//возвращаем на главную
	}
}

const toggleMenu=()=>{
	setIsMenuOpen(!isMenuOpen)
};
	return (
		<header className='header'>
			{/*  Логотип */}
			<div className='header-logo' onClick={() => handleNavClick('Главная')}>
				<div className='header-logo-title'>Friends</div>
				<div className='header-logo-subtitle'>Новые маста, новые друзья</div>
			</div>

			{/* навигация для звонильниковю кнопка бургер */}
			<button className={`header-burger ${isMenuOpen ? 'header-burger-open' : ''}`}
			onClick={toggleMenu}
			aria-label="Открыть меню">
				<span></span>
				<span></span>
				<span></span>
			</button>
			{/*  Навигация (меню) */}
			<ul className={`header-nav ${isMenuOpen ? 'header-nav-open' : " "}`}>
				{navItems.map((item) => (
					<li
						key={item}
						className={`header-nav-item ${activeItem === item ? 'header-nav-item-active' : ''}`}
						onClick={() => handleNavClick(item)}
					>
						{item}
					</li>
				))}
			</ul>

			
		</header>
	)
}

export default Header
