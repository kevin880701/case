import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faHouse,
	faUser,
	faFolder,
	faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

import Logo from "./logo";
import "./styles/navBar.css";

const NavBar = (props) => {
	const { active } = props;

	const mobileItems = [
		{ id: "home", to: "/", icon: faHouse, label: "首頁" },
		{ id: "about", to: "/about", icon: faUser, label: "關於" },
		{ id: "projects", to: "/projects", icon: faFolder, label: "專案" },
		{ id: "contact", to: "/contact", icon: faEnvelope, label: "聯絡" },
	];

	return (
		<React.Fragment>
			{/* 桌面版頂部導覽列 */}
			<div className="nav-container">
				<nav className="navbar" aria-label="Main navigation">
					<div className="nav-background">
						<ul className="nav-list">
							<li
								className={
									active === "home"
										? "nav-item active"
										: "nav-item"
								}
							>
								<Link to="/">Home</Link>
							</li>
							<li
								className={
									active === "about"
										? "nav-item active"
										: "nav-item"
								}
							>
								<Link to="/about">About</Link>
							</li>
							<li
								className={
									active === "projects"
										? "nav-item active"
										: "nav-item"
								}
							>
								<Link to="/projects">Projects</Link>
							</li>
							<li
								className={
									active === "contact"
										? "nav-item active"
										: "nav-item"
								}
							>
								<Link to="/contact">Contact</Link>
							</li>
						</ul>
					</div>
				</nav>
			</div>

			{/* 手機版精簡頂部 Header */}
			<header className="mobile-header">
				<Link to="/" className="mobile-header-brand" aria-label="Hao-Ran Liu">
					<Logo width={32} link={false} />
					<span className="mobile-header-name">Hao-Ran Liu</span>
				</Link>
			</header>

			{/* 手機版底部浮動膠囊導覽列 */}
			<nav className="mobile-bottom-nav" aria-label="Mobile navigation">
				{mobileItems.map((item) => {
					const isActive = active === item.id;
					return (
						<Link
							key={item.id}
							to={item.to}
							className={
								isActive
									? "mobile-bottom-nav-item active"
									: "mobile-bottom-nav-item"
							}
							aria-current={isActive ? "page" : undefined}
						>
							<FontAwesomeIcon icon={item.icon} className="mobile-bottom-nav-icon" aria-hidden="true" />
							<span className="mobile-bottom-nav-label">{item.label}</span>
						</Link>
					);
				})}
			</nav>
		</React.Fragment>
	);
};

export default NavBar;
