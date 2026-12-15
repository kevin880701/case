import React, { useEffect } from "react";
import { Helmet } from "react-helmet";

import NavBar from "../components/common/navBar";
import Footer from "../components/common/footer";
import Logo from "../components/common/logo";
import Skills from "../components/homepage/skills";

import INFO from "../data/user";

const About = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<React.Fragment>
			<Helmet>
				<title>{`About | ${INFO.main.title}`}</title>
			</Helmet>

			<div className="page-content">
				<NavBar active="about" />
				<div className="content-wrapper">
					<div className="projects-logo-container">
						<div className="projects-logo">
							<Logo width={46} />
						</div>
					</div>

					<div className="projects-container">
						<div className="title projects-title">
							技術專長與開發能力
						</div>

						<div className="subtitle projects-subtitle">
							具備全端開發、系統架構設計及 AI 應用整合經驗，開發領域涵蓋行動應用程式、Web 平台、後端系統與雲端基礎架構。擁有從需求分析、技術規劃、系統開發到部署維運的完整實務經驗。
						</div>

						<Skills />
					</div>

					<div className="page-footer">
						<Footer />
					</div>
				</div>
			</div>
		</React.Fragment>
	);
};

export default About;
